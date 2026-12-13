<#
.SYNOPSIS
  Sets up the domain key of the "Domain" card (Owner settings) - run by the OWNER, once, in his own PowerShell window.

.DESCRIPTION
  Your Personal Diary, hosted mode (docs/server-tasks/OWNER-PAGE.md C.3). The Fly.io answers it expects were recorded
  on the staging server on 2026-12-12, with temporary keys that were revoked right after.

  The Domain card can connect a domain of your own to the website only with a Fly.io key that is stored on the
  server as the secret DIARY_FLY_DOMAIN_TOKEN. The card shows the line that runs this script, with -Now. The script
  makes that key, limits it, tests it and stores it:

    1. It checks that flyctl is signed in to Fly.io with your own account (flyctl auth whoami).
    2. It creates a deploy token for the app, valid 5 years, named "Website domain card" with the time it was made
       (UTC), for example "Website domain card 2026-12-14 09:00 UTC".
    3. It limits that token (flyctl tokens attenuate, one macaroon caveat): a change through Fly.io's GraphQL API is
       allowed only if it is addCertificate, checkCertificate or deleteCertificate; no command may run in the
       machine; everything else may only be read.
    4. It tests the limited key with requests that leave nothing behind: it reads the app's list of certificates
       (Machines API), then adds, checks and deletes a test name, diary-key-check-<8 random hex>.example.com
       (GraphQL), and asks for one change the key must not make - removing the secret
       DIARY_DOMAIN_KEY_CHECK_NEVER_SET, which was never set. Fly.io must refuse that one. The script never sends
       an HTTP DELETE. If any step fails, nothing is stored; if the test name may still be at Fly.io, the script
       removes it with your own sign-in (flyctl certs remove) and says so.
    5. It stores the key with "flyctl secrets import" (on standard input): at once with -Now (the server restarts,
       about a minute), or for the next update of the server with -Stage. Without either, it asks.
    6. After a store that applies the key at once (-Now, or NOW typed at the question), it names your earlier keys
       of the Domain card (name and expiry date) and asks whether to revoke them. Only YES revokes them, and only
       those. A key of a run that stopped is among them.

  The key is never shown on the screen, never written to a file, never put on a command line and never logged:
  it lives only in variables of this script, and reaches flyctl in the child process's own environment
  (FLY_API_TOKEN) or on its standard input, and Fly.io in the Authorization header of the test. The script never
  shows your e-mail address either (flyctl names it in "auth whoami" and in "tokens list").

  The risk that remains: whoever got hold of the key - for example by breaking into the server - could, without
  your password and without the card, delete your domain's certificates (the domain then stops working until it is
  connected again in the card; the fly.dev address keeps working) or add certificates for other names to the app
  (Fly.io pricing: each organization's first ten are free, each further one costs $0.10 a month, a wildcard one $1
  a month). According to the tests at Fly.io it cannot change anything else - not the secrets, machines, disks or
  addresses - and cannot run a command in the server. It cannot touch the domain at Cloudflare either. If you
  suspect that, revoke the key at once (below).

  To turn the card's key off: flyctl secrets unset DIARY_FLY_DOMAIN_TOKEN --app yourpersonaldiary
                              (the server restarts, about a minute)
  To revoke the key by hand:  flyctl tokens list -a yourpersonaldiary, then flyctl tokens revoke <ID> of the key
                              named "Website domain card ...". Each run of this script makes a new one, also a run
                              that stopped; the newest stored one is the key in use.

.PARAMETER App            Fly app name. Default: yourpersonaldiary (the staging server: yourpersonaldiary-staging)
.PARAMETER Now            Store the key and apply it at once (the server restarts, about a minute). The card's line
                          always carries it.
.PARAMETER Stage          Store the key for the next update of the server, without a restart now.
                          Without -Now or -Stage the script asks.
.PARAMETER DryRun         Print what would run. Calls nothing, creates nothing, stores nothing.
.PARAMETER FlyctlPath     flyctl executable. Default: %USERPROFILE%\.fly\bin\flyctl.exe
.PARAMETER FunctionsOnly  For the tests (scripts/hosted/set-domain-key.test.mjs): when the script is
                          dot-sourced, it defines its functions and stops.

.EXAMPLE
  powershell -NoProfile -ExecutionPolicy Bypass -File "C:\Users\AVI\Projects\my-personal-diary\scripts\hosted\set-domain-key.ps1" -Now
  .\scripts\hosted\set-domain-key.ps1 -Now -App yourpersonaldiary-staging
  .\scripts\hosted\set-domain-key.ps1 -DryRun
#>
[CmdletBinding()]
param(
  [string]$App = 'yourpersonaldiary',
  [switch]$Now,
  [switch]$Stage,
  [switch]$DryRun,
  [string]$FlyctlPath = (Join-Path $env:USERPROFILE '.fly\bin\flyctl.exe'),
  [switch]$FunctionsOnly
)

Set-StrictMode -Version 2
$ErrorActionPreference = 'Stop'

# The two Fly.io endpoints of the self-test, the ones the server's Domain card uses: the Machines API for reads (the
# disk button's host), and the GraphQL API for the certificate changes (server/src/hosted/fly-certs.ts).
$ApiBase = 'https://api.machines.dev/v1'
$GraphqlUrl = 'https://api.fly.io/graphql'
# The name of every key this script makes starts with this; each one also carries the time it was made (UTC), so the
# keys can be told apart in "flyctl tokens list" and the earlier ones found (step 6).
$TokenPrefix = 'Website domain card'
$TokenName = "$TokenPrefix $([DateTime]::UtcNow.ToString('yyyy-MM-dd HH:mm', [System.Globalization.CultureInfo]::InvariantCulture)) UTC"
# Set just before flyctl is asked to make the deploy token (it may exist from then on, also when this window is
# stopped while flyctl works - a stop does not stop flyctl): every stop after that says how to revoke it.
$MadeToken = ''
$RevokeAdviceShown = $false
# True while flyctl stores the key: a stop then cannot tell whether it was stored.
$Storing = $false
# 5 years, as the disk key (set-disk-key.ps1).
$TokenExpiry = '43800h'
# The one caveat of the key (a superfly/macaroon caveat set), exactly the one the staging probes of 2026-12-12 tested
# (key K1): an operation that is a GraphQL change ("Mutations") may only be addCertificate, checkCertificate or
# deleteCertificate; an operation that runs a command in the machine ("Commands") meets the empty list and is refused;
# every other operation falls to "else" and may only read ("r"). The probes showed that Fly.io checks every change of
# a GraphQL document against the list, under any operation name and any alias. No Apps caveat in front of it: that one
# was not probed (decision 20). The deploy token itself is limited to the one app.
$KeyCaveats = '[{"type":"IfPresent","body":{"ifs":[{"type":"Mutations","body":{"mutations":["addCertificate","checkCertificate","deleteCertificate"]}},{"type":"Commands","body":[]}],"else":"r"}}]'
# The four GraphQL documents of the self-test, exactly as the staging probes sent them ("appId" holds the app NAME).
# The fourth is the change the key must NOT make: removing a secret that was never set.
$GqlAdd = 'mutation($appId: ID!, $hostname: String!) { addCertificate(appId: $appId, hostname: $hostname) { certificate { hostname configured clientStatus dnsValidationHostname dnsValidationTarget isApex validationErrors { errorCode message remediation timestamp } } check { aRecords aaaaRecords cnameRecords dnsProvider resolvedAddresses } } }'
$GqlCheck = 'mutation($input: CheckCertificateInput!) { checkCertificate(input: $input) { certificate { hostname configured acmeDnsConfigured acmeAlpnConfigured clientStatus dnsProvider dnsValidationHostname dnsValidationTarget isApex isWildcard issued { nodes { type expiresAt } } validationErrors { errorCode message remediation timestamp } } check { aRecords aaaaRecords cnameRecords soa dnsProvider dnsVerificationRecord resolvedAddresses } } }'
$GqlDelete = 'mutation($appId: ID!, $hostname: String!) { deleteCertificate(appId: $appId, hostname: $hostname) { app { name } certificate { hostname id } } }'
$GqlUnset = 'mutation($input: UnsetSecretsInput!) { unsetSecrets(input: $input) { release { id version } } }'
# The field of each document's answer (data.<field>).
$GqlFields = @{ 'add' = 'addCertificate'; 'check' = 'checkCertificate'; 'delete' = 'deleteCertificate'; 'unset' = 'unsetSecrets' }
$NeverSetKey = 'DIARY_DOMAIN_KEY_CHECK_NEVER_SET'
# This run's test name (set by the self-test), and whether it may be at Fly.io now: true from just before the add is
# sent until Fly.io deleted it (or refused to add it). While it is true, a stop removes it or says how.
$CheckName = ''
$CheckMayExist = $false
$CheckAdviceShown = $false
# The IDs that "tokens revoke" may name: empty until you typed YES for the earlier keys of step 6, then exactly those.
$RevokeIds = @()
$Http = $null

function Say([string]$Message) { Write-Host "[domain-key] $Message" }

# What to do about the deploy token of a run that stopped before the key was stored: it may exist at Fly.io and is
# stored nowhere, so nothing is urgent. The next run that stores a key at once offers it with the earlier keys (step 6):
# no table to read and no ID to type. Every line fits a window of 120 columns (for the app yourpersonaldiary).
function Write-TokenAdvice {
  Write-Host "[domain-key] The deploy token '$($script:MadeToken)' may exist at Fly.io. It is stored nowhere." -ForegroundColor Red
  Write-Host '[domain-key] The next run that stores a key at once asks at its end whether to revoke it: type YES there.' -ForegroundColor Red
  Write-Host "[domain-key] Or revoke it by hand: flyctl tokens list -a $App, then flyctl tokens revoke <ID> of its row." -ForegroundColor Red
}

# A stop: the reason, what became of the key and of the deploy token - and $Next, what to do now, as the LAST line
# (JAWS reads the last line first when you go back up from the prompt).
function Stop-Setup([string]$Message, [switch]$MayBeStored, [string]$Next = '') {
  Write-Host "[domain-key] STOPPED: $Message" -ForegroundColor Red
  if ($MayBeStored) {
    # flyctl may have stored the key before it failed (for example while it restarted the server).
    $script:RevokeAdviceShown = $true
    Write-Host '[domain-key] It is not certain whether the key was stored. Run this script again to the end: it stores a new key.' -ForegroundColor Red
    Write-Host "[domain-key] At its end it offers to revoke the earlier keys, this run's key included: type YES." -ForegroundColor Red
  } else {
    Write-Host '[domain-key] Nothing was stored on the server: the Domain card stays as it was.' -ForegroundColor Red
    if ($script:MadeToken) {
      $script:RevokeAdviceShown = $true
      Write-TokenAdvice
    }
  }
  if ($Next) { Write-Host "[domain-key] $Next" -ForegroundColor Red }
  exit 1
}

# The last word of a run that ended some other way (Ctrl+C, for example): the headline first, then the test name if it
# may still be at Fly.io, and the deploy token if it may exist - each once.
function Write-StopAdvice {
  $nameLeft = ($script:CheckMayExist -and $script:CheckName -and -not $script:CheckAdviceShown)
  $tokenLeft = ($script:MadeToken -and -not $script:RevokeAdviceShown)
  if (-not $nameLeft -and -not $tokenLeft) { return }
  if ($tokenLeft -and $script:Storing) {
    # flyctl goes on storing the key after a Ctrl+C in this window: it may be stored and in use.
    $script:RevokeAdviceShown = $true
    Write-Host '[domain-key] STOPPED while the key was being stored: it may or may not be stored now.' -ForegroundColor Red
    Write-Host '[domain-key] Run this script again to the end: it stores a new key.' -ForegroundColor Red
    Write-Host "[domain-key] At its end it offers to revoke the earlier keys, this run's key included: type YES." -ForegroundColor Red
    return
  }
  Write-Host '[domain-key] STOPPED before the end.' -ForegroundColor Red
  if ($nameLeft) {
    $script:CheckAdviceShown = $true
    Write-Host "[domain-key] The test name $($script:CheckName) may still be at Fly.io." -ForegroundColor Red
    Write-Host "[domain-key] To remove it, run: flyctl certs remove $($script:CheckName) --app $App --yes" -ForegroundColor Red
    Write-Host '[domain-key] If the name is already gone, flyctl only answers with an error, and nothing changes.' -ForegroundColor Red
  }
  if ($tokenLeft) {
    $script:RevokeAdviceShown = $true
    Write-TokenAdvice
  }
}

# The value of the first of $Names that a parsed JSON object has, or $null (strict mode forbids reading a missing one).
function Get-Prop($Object, [string[]]$Names) {
  if ($null -eq $Object -or $Object -isnot [System.Management.Automation.PSCustomObject]) { return $null }
  foreach ($name in $Names) {
    $property = $Object.PSObject.Properties[$name]
    if ($null -ne $property) { return $property.Value }
  }
  return $null
}

# Whatever ConvertFrom-Json gave (nothing, one object, an array) as an array. Assign the result to a variable first:
# piped straight from the function, the list would arrive as one object.
function ConvertTo-List($Value) {
  if ($null -eq $Value) { return , @() }
  if ($Value -is [System.Array]) { return , $Value }
  return , @($Value)
}

# The Authorization header value: a "FlyV1 " token as it is, any other one with "Bearer " - as the server does it.
function Get-FlyAuthorization([string]$Token) {
  $t = $Token.Trim()
  if ($t.StartsWith('FlyV1 ', [System.StringComparison]::Ordinal)) { return $t }
  return "Bearer $t"
}

# The first token line flyctl printed, as an Authorization value ("FlyV1 fm2_..."); $null when there is none.
function Find-TokenLine([string]$Text) {
  foreach ($line in ($Text -split "`r?`n")) {
    $l = $line.Trim()
    if ($l -cmatch '^FlyV1 \S+$') { return $l }
    if ($l -cmatch '^fm\d_\S+$') { return "FlyV1 $l" }
  }
  return $null
}

# A message of flyctl, safe to show: every value in $Secrets, anything that looks like a token, and every e-mail
# address (flyctl names your account's) are hidden.
function Protect-Text([string]$Text, [string[]]$Secrets = @()) {
  if (-not $Text) { return '' }
  $out = $Text
  foreach ($secret in $Secrets) { if ($secret) { $out = $out.Replace($secret, '<hidden>') } }
  $out = [regex]::Replace($out, 'FlyV1\s+\S+', 'FlyV1 <hidden>')
  $out = [regex]::Replace($out, '\b(?:fm|fo|fa)\d_[A-Za-z0-9+/=_,-]+', '<hidden>')
  $out = [regex]::Replace($out, '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}', '<e-mail>')
  return $out.Trim()
}

# Whether a test name is one this script makes: diary-key-check-<8 hex>.example.com. \z: the very end (a .NET $ would
# also allow one newline after it).
function Test-CheckName([string]$Name) {
  return ($Name -cmatch '^diary-key-check-[0-9a-f]{8}\.example\.com\z')
}

# A new test name: 8 random hexadecimal digits under example.com, a domain that can never be anybody's.
function New-CheckName {
  return ('diary-key-check-' + [guid]::NewGuid().ToString('N').Substring(0, 8) + '.example.com')
}

# Whether a flyctl command line is one of this script's, and nothing more. The new deploy token goes only to "tokens
# attenuate" (in that program's FLY_API_TOKEN) and the stored line only to "secrets import" (on its standard input);
# every other command runs with your own sign-in and no input. "tokens revoke" only for an ID of the earlier keys you
# typed YES for; "certs remove" only for this run's test name. Nothing else is ever revoked, removed, unset or deleted.
function Test-FlyctlCall([string]$Arguments, [bool]$WithToken = $false, [bool]$WithInput = $false, [string]$ForApp = $App) {
  if ($ForApp -cnotmatch '^[a-z0-9][a-z0-9-]{0,62}\z') { return $false }
  if ($WithToken) { return (-not $WithInput -and $Arguments -cmatch '^tokens attenuate --file "[^"\r\n]*\\diary-domain-key-caveats-[0-9a-f]{32}\.json"\z') }
  if ($WithInput) { return ($Arguments -ceq "secrets import --app $ForApp" -or $Arguments -ceq "secrets import --app $ForApp --stage") }
  if ($Arguments -ceq 'auth whoami') { return $true }
  if ($Arguments -ceq "tokens create deploy --app $ForApp --name `"$TokenName`" --expiry $TokenExpiry") { return $true }
  if ($Arguments -ceq "tokens list --app $ForApp") { return $true }
  if ($Arguments -cmatch '^tokens revoke ([A-Za-z0-9_][A-Za-z0-9_-]{0,79})\z') { return (@($script:RevokeIds) -ccontains $Matches[1]) }
  if ((Test-CheckName $script:CheckName) -and $Arguments -ceq "certs remove $($script:CheckName) --app $ForApp --yes") { return $true }
  return $false
}

# Runs flyctl with $Arguments and returns ExitCode, StdOut and StdErr; nothing is shown. Only through Invoke-Flyctl,
# after its guard. $Token, when given, goes into the CHILD's own environment only (FLY_API_TOKEN); $StdinText to its
# input. flyctl's output is read as UTF-8: its tables separate their cells with U+2502.
function Start-Flyctl {
  param([Parameter(Mandatory = $true)][string]$Arguments, [string]$Token = '', [string]$StdinText = '')
  $psi = New-Object System.Diagnostics.ProcessStartInfo
  $psi.FileName = $FlyctlPath
  $psi.Arguments = $Arguments
  $psi.UseShellExecute = $false
  $psi.CreateNoWindow = $true
  $psi.RedirectStandardOutput = $true
  $psi.RedirectStandardError = $true
  $psi.RedirectStandardInput = $true
  $psi.StandardOutputEncoding = New-Object System.Text.UTF8Encoding $false
  $psi.StandardErrorEncoding = New-Object System.Text.UTF8Encoding $false
  # Your own sign-in unless this call is about the new key: no token left in the environment by chance.
  foreach ($name in @('FLY_API_TOKEN', 'FLY_ACCESS_TOKEN')) {
    if ($psi.EnvironmentVariables.ContainsKey($name)) { $psi.EnvironmentVariables.Remove($name) }
  }
  if ($Token) { $psi.EnvironmentVariables['FLY_API_TOKEN'] = $Token }
  $previousInputEncoding = [Console]::InputEncoding
  try {
    # As in set-secrets.ps1: Windows PowerShell 5.1 builds the child's standard input from the console encoding,
    # and a UTF-8 console with a byte-order mark would send one before the first line.
    [Console]::InputEncoding = New-Object System.Text.UTF8Encoding $false
    $proc = [System.Diagnostics.Process]::Start($psi)
    $outTask = $proc.StandardOutput.ReadToEndAsync()
    $errTask = $proc.StandardError.ReadToEndAsync()
    if ($StdinText) { $proc.StandardInput.Write($StdinText) }
    $proc.StandardInput.Close()
    $proc.WaitForExit()
    return [pscustomobject]@{ ExitCode = $proc.ExitCode; StdOut = [string]$outTask.Result; StdErr = [string]$errTask.Result }
  } finally {
    [Console]::InputEncoding = $previousInputEncoding
  }
}

# Runs one of this script's flyctl commands (Test-FlyctlCall) - never a secret on that line.
function Invoke-Flyctl {
  param([Parameter(Mandatory = $true)][string]$Arguments, [string]$Token = '', [string]$StdinText = '')
  if (-not (Test-FlyctlCall $Arguments ([bool]$Token) ([bool]$StdinText))) { throw "refused: flyctl $Arguments is not one of this script's commands" }
  return (Start-Flyctl -Arguments $Arguments -Token $Token -StdinText $StdinText)
}

# The limited key: the deploy token with the caveat, by "flyctl tokens attenuate". The caveat goes through a temporary
# file (the constant above - no secret); the token through flyctl's own environment.
function New-AttenuatedToken([string]$DeployToken) {
  $file = Join-Path ([System.IO.Path]::GetTempPath()) ('diary-domain-key-caveats-' + [guid]::NewGuid().ToString('N') + '.json')
  [System.IO.File]::WriteAllText($file, $KeyCaveats, (New-Object System.Text.UTF8Encoding $false))
  try {
    $result = Invoke-Flyctl -Arguments "tokens attenuate --file `"$file`"" -Token $DeployToken
  } finally {
    Remove-Item -LiteralPath $file -Force -ErrorAction SilentlyContinue
  }
  $token = $null
  if ($result.ExitCode -eq 0) { $token = Find-TokenLine $result.StdOut }
  if (-not $token) { throw ('flyctl could not limit the key: ' + (Protect-Text $result.StdErr @($DeployToken))) }
  return $token
}

# The JSON body of one of the four documents, with its variables: this app, this run's test name, or the one secret
# name that was never set. The query text never comes from outside.
function New-GraphqlBody {
  param([Parameter(Mandatory = $true)][string]$Operation, [string]$Hostname = '', [string]$ForApp = $App)
  if ($ForApp -cnotmatch '^[a-z0-9][a-z0-9-]{0,62}\z') { throw 'refused: the app name is not valid' }
  if ($Operation -ceq 'unset') {
    $variables = [ordered]@{ 'input' = [ordered]@{ 'appId' = $ForApp; 'keys' = @($NeverSetKey) } }
    return (ConvertTo-Json -Compress -Depth 8 -InputObject ([ordered]@{ 'query' = $GqlUnset; 'variables' = $variables }))
  }
  if (-not (Test-CheckName $Hostname)) { throw 'refused: the test name is not one this script makes' }
  if ($Operation -ceq 'add') { $query = $GqlAdd; $variables = [ordered]@{ 'appId' = $ForApp; 'hostname' = $Hostname } }
  elseif ($Operation -ceq 'check') { $query = $GqlCheck; $variables = [ordered]@{ 'input' = [ordered]@{ 'appId' = $ForApp; 'hostname' = $Hostname } } }
  elseif ($Operation -ceq 'delete') { $query = $GqlDelete; $variables = [ordered]@{ 'appId' = $ForApp; 'hostname' = $Hostname } }
  else { throw "refused: '$Operation' is not one of the four documents" }
  return (ConvertTo-Json -Compress -Depth 8 -InputObject ([ordered]@{ 'query' = $query; 'variables' = $variables }))
}

# Whether a request is one of the self-test's, and nothing more: GET of this app's list of certificates (no body), or
# POST to the GraphQL URL with exactly one of the bodies this run may send - addCertificate, checkCertificate or
# deleteCertificate of this run's test name, or the refused change. No DELETE, no other path, host, app or document.
function Test-SelfTestRequest([string]$Method, [string]$Url, [string]$Body = '', [string]$ForApp = $App) {
  if ($ForApp -cnotmatch '^[a-z0-9][a-z0-9-]{0,62}\z') { return $false }
  if ($Method -ceq 'GET') { return ($Url -ceq "$ApiBase/apps/$ForApp/certificates" -and $Body -ceq '') }
  if ($Method -cne 'POST' -or $Url -cne $GraphqlUrl) { return $false }
  if ($Body -ceq (New-GraphqlBody -Operation 'unset' -ForApp $ForApp)) { return $true }
  if (-not (Test-CheckName $script:CheckName)) { return $false }
  foreach ($operation in @('add', 'check', 'delete')) {
    if ($Body -ceq (New-GraphqlBody -Operation $operation -Hostname $script:CheckName -ForApp $ForApp)) { return $true }
  }
  return $false
}

# The one place that talks to Fly.io over HTTP: only through Invoke-FlyRequest, after its guard. $Token goes into the
# Authorization header only. A redirect is not followed, so the key never reaches another host. Status 0 = no answer.
function Send-FlyRequest {
  param([string]$Method, [string]$Url, [string]$Token, [string]$Body = '')
  if ($Method -cnotin @('GET', 'POST')) { throw "refused: this script sends only GET and POST, never $Method" }
  if ($null -eq $script:Http) {
    Add-Type -AssemblyName System.Net.Http
    [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12
    $handler = New-Object System.Net.Http.HttpClientHandler
    $handler.AllowAutoRedirect = $false
    $script:Http = New-Object System.Net.Http.HttpClient -ArgumentList $handler
    $script:Http.Timeout = [TimeSpan]::FromSeconds(30)
    # At most 1 MiB of an answer, as the server's own Fly.io transports (the answers here are a few KB): a larger one
    # fails inside the try below and counts as no answer.
    $script:Http.MaxResponseContentBufferSize = 1MB
  }
  $request = New-Object System.Net.Http.HttpRequestMessage -ArgumentList (New-Object System.Net.Http.HttpMethod -ArgumentList $Method), $Url
  try {
    [void]$request.Headers.TryAddWithoutValidation('Authorization', (Get-FlyAuthorization $Token))
    if ($Body) { $request.Content = New-Object System.Net.Http.StringContent -ArgumentList $Body, ([System.Text.Encoding]::UTF8), 'application/json' }
    $response = $script:Http.SendAsync($request).GetAwaiter().GetResult()
    $text = $response.Content.ReadAsStringAsync().GetAwaiter().GetResult()
    return [pscustomobject]@{ Status = [int]$response.StatusCode; Body = [string]$text }
  } catch {
    return [pscustomobject]@{ Status = 0; Body = '' }
  } finally {
    $request.Dispose()
  }
}

# One request of the self-test with $Token in the Authorization header: only the requests of Test-SelfTestRequest -
# this script never sends a DELETE.
function Invoke-FlyRequest {
  param([Parameter(Mandatory = $true)][string]$Method, [Parameter(Mandatory = $true)][string]$Url, [Parameter(Mandatory = $true)][string]$Token, [string]$Body = '')
  if ($Method -cnotin @('GET', 'POST')) { throw "refused: this script sends only GET and POST, never $Method" }
  if (-not (Test-SelfTestRequest $Method $Url $Body)) { throw "refused: $Method $Url is not one of the self-test's requests" }
  return (Send-FlyRequest -Method $Method -Url $Url -Token $Token -Body $Body)
}

# What the answer to the read of the list means: 'ok'; 'unauthorized' (Fly.io refused the key); 'not-found';
# 'unreachable' (no answer); 'server-error'; 'invalid' (anything else).
function Get-ProbeVerdict([int]$Status, [string]$Body = '') {
  if ($Status -eq 0) { return 'unreachable' }
  if ($Status -eq 401 -or $Status -eq 403) { return 'unauthorized' }
  if ($Status -ge 200 -and $Status -lt 300) { return 'ok' }
  if ($Status -eq 404) { return 'not-found' }
  if ($Status -ge 500) { return 'server-error' }
  if ($Body -match '\bunauthori[sz]ed\b|\bnot authori[sz]ed\b|\bpermission denied\b') { return 'unauthorized' }
  return 'invalid'
}

# The first extensions.code of a GraphQL answer's errors, or '' (for the stop message).
function Get-GraphqlCode([string]$Body) {
  try { $json = ConvertFrom-Json -InputObject $Body } catch { return '' }
  $errors = ConvertTo-List (Get-Prop $json @('errors'))
  foreach ($e in $errors) {
    $code = [string](Get-Prop (Get-Prop $e @('extensions')) @('code'))
    if ($code -cmatch '^[A-Z_]{1,40}\z') { return $code }
  }
  return ''
}

# What a GraphQL answer to addCertificate, checkCertificate or deleteCertificate means: 'ok' only for data.<field>
# holding the certificate of $Hostname and no error. Fly.io answers a refusal with HTTP 200 and the error code
# UNAUTHORIZED, and a name it does not know with NOT_FOUND (both recorded on staging): the codes count first, the
# English message only when no code is known. HTTP 401 and 403 mean 'unauthorized' too.
function Get-GraphqlVerdict([int]$Status, [string]$Body, [string]$Field, [string]$Hostname) {
  if ($Status -eq 0) { return 'unreachable' }
  if ($Status -eq 401 -or $Status -eq 403) { return 'unauthorized' }
  if ($Status -ge 500) { return 'server-error' }
  if ($Status -ne 200) { return 'invalid' }
  try { $json = ConvertFrom-Json -InputObject $Body } catch { return 'invalid' }
  if ($json -isnot [System.Management.Automation.PSCustomObject]) { return 'invalid' }
  # Into a variable first: piped straight from the function, the list would arrive as one object.
  $errors = ConvertTo-List (Get-Prop $json @('errors'))
  if ($errors.Count -gt 0) {
    $codes = @($errors | ForEach-Object { [string](Get-Prop (Get-Prop $_ @('extensions')) @('code')) })
    if ($codes -ccontains 'UNAUTHORIZED') { return 'unauthorized' }
    if ($codes -ccontains 'NOT_FOUND') { return 'not-found' }
    $messages = @($errors | ForEach-Object { [string](Get-Prop $_ @('message')) }) -join ' '
    if ($messages -match '\bnot authori[sz]ed\b|\bunauthori[sz]ed\b') { return 'unauthorized' }
    if ($messages -match '\bnot found\b|\bcould not find\b') { return 'not-found' }
    return 'invalid'
  }
  $certificate = Get-Prop (Get-Prop (Get-Prop $json @('data')) @($Field)) @('certificate')
  if ($Hostname -and [string](Get-Prop $certificate @('hostname')) -ceq $Hostname) { return 'ok' }
  return 'invalid'
}

# What the answer to the change the key must NOT make means: 'refused' only for Fly.io's refusal as the staging probes
# recorded it - HTTP 200, an error whose extensions.code is UNAUTHORIZED, and data.unsetSecrets null. 'allowed' when
# data.unsetSecrets holds an answer (Fly.io made the change); otherwise 'unreachable', 'server-error' or 'invalid'.
function Get-RefusedWriteVerdict([int]$Status, [string]$Body = '') {
  if ($Status -eq 0) { return 'unreachable' }
  if ($Status -ge 500) { return 'server-error' }
  if ($Status -ne 200) { return 'invalid' }
  try { $json = ConvertFrom-Json -InputObject $Body } catch { return 'invalid' }
  if ($json -isnot [System.Management.Automation.PSCustomObject]) { return 'invalid' }
  if ($null -ne (Get-Prop (Get-Prop $json @('data')) @('unsetSecrets'))) { return 'allowed' }
  $errors = ConvertTo-List (Get-Prop $json @('errors'))
  foreach ($e in $errors) {
    if ([string](Get-Prop (Get-Prop $e @('extensions')) @('code')) -ceq 'UNAUTHORIZED') { return 'refused' }
  }
  return 'invalid'
}

# Whether a GraphQL answer holds anything in data.<field>. Fly.io answers the allowed part of a document next to an
# error of a refused part (probe 3b of the staging probes): an add refused this way may still have made the name.
function Test-AnswerField([string]$Body, [string]$Field) {
  try { $json = ConvertFrom-Json -InputObject $Body } catch { return $false }
  return ($null -ne (Get-Prop (Get-Prop $json @('data')) @($Field)))
}

function New-CheckResult([string]$Step, [string]$Verdict, [int]$Status, [string]$Code = '') {
  return [pscustomobject]@{ Ok = ($Verdict -eq 'ok' -and $Step -eq ''); Step = $Step; Verdict = $Verdict; Status = $Status; Code = $Code }
}

# The self-test of a limited key, a round trip that leaves nothing behind (decision 20; Fly.io looks a certificate up
# BEFORE it checks the key, so a name that does not exist tells nothing): read the app's list of certificates; add,
# check and delete $Hostname, each answered with that name and no error; then the change the key must not make, which
# must be refused. Stops at the first step that fails. Returns Ok and, when a step fails, its step, verdict, HTTP
# status and GraphQL code.
function Test-DomainKey([string]$Token, [string]$App, [string]$Hostname) {
  $answer = Invoke-FlyRequest -Method 'GET' -Url "$ApiBase/apps/$App/certificates" -Token $Token
  $verdict = Get-ProbeVerdict $answer.Status $answer.Body
  if ($verdict -eq 'ok' -and $answer.Status -ne 200) { $verdict = 'invalid' }
  if ($verdict -ne 'ok') { return (New-CheckResult 'list' $verdict $answer.Status) }
  foreach ($step in @('add', 'check', 'delete')) {
    $body = New-GraphqlBody -Operation $step -Hostname $Hostname -ForApp $App
    # From just before the add is sent: a stop while it runs may leave the name at Fly.io.
    if ($step -eq 'add') { $script:CheckMayExist = $true }
    $answer = Invoke-FlyRequest -Method 'POST' -Url $GraphqlUrl -Token $Token -Body $body
    $verdict = Get-GraphqlVerdict $answer.Status $answer.Body $GqlFields[$step] $Hostname
    # Fly.io refused the add (or did not find the app): it made nothing - unless its answer also holds the certificate
    # (Test-AnswerField), then the name may be there. The delete worked, or found nothing: none is left.
    if ($step -eq 'add' -and $verdict -in @('unauthorized', 'not-found') -and -not (Test-AnswerField $answer.Body $GqlFields[$step])) { $script:CheckMayExist = $false }
    if ($step -eq 'delete' -and $verdict -in @('ok', 'not-found')) { $script:CheckMayExist = $false }
    if ($verdict -ne 'ok') { return (New-CheckResult $step $verdict $answer.Status (Get-GraphqlCode $answer.Body)) }
  }
  $answer = Invoke-FlyRequest -Method 'POST' -Url $GraphqlUrl -Token $Token -Body (New-GraphqlBody -Operation 'unset' -ForApp $App)
  $verdict = Get-RefusedWriteVerdict $answer.Status $answer.Body
  if ($verdict -ne 'refused') { return (New-CheckResult 'refused-write' $verdict $answer.Status (Get-GraphqlCode $answer.Body)) }
  return (New-CheckResult '' 'ok' $answer.Status)
}

# Removes the test name with YOUR OWN sign-in (flyctl certs remove, without FLY_API_TOKEN) when the self-test may have
# left it at Fly.io, and says what happened. Returns $true when nothing is left to do.
function Remove-CheckName([string]$App) {
  if (-not $script:CheckMayExist -or -not $script:CheckName) { return $true }
  $name = $script:CheckName
  Say "The test name $name may still be at Fly.io. Removing it with your sign-in..."
  $removed = $null
  try { $removed = Invoke-Flyctl -Arguments "certs remove $name --app $App --yes" } catch { $removed = $null }
  if ($null -ne $removed -and $removed.ExitCode -eq 0) {
    $script:CheckMayExist = $false
    Say 'Removed: the test name is gone from Fly.io.'
    return $true
  }
  $script:CheckAdviceShown = $true
  # flyctl also fails when the name is not there at all (for example when the add never reached Fly.io): the command
  # alone is safe to run, no table to read first.
  if ($null -ne $removed) { Say "flyctl could not remove it: $(Protect-Text $removed.StdErr)" }
  Say "To remove it, run: flyctl certs remove $name --app $App --yes"
  Say 'If the name is already gone, flyctl only answers with an error, and nothing changes.'
  return $false
}

# Step 4: a new test name, the self-test with the limited key, and the clean-up when it failed.
function Invoke-SelfTest([string]$Token, [string]$App) {
  $script:CheckName = New-CheckName
  $script:CheckMayExist = $false
  $script:CheckAdviceShown = $false
  $result = Test-DomainKey -Token $Token -App $App -Hostname $script:CheckName
  if (-not $result.Ok) {
    Say 'The key did not pass the test.'
    [void](Remove-CheckName -App $App)
  }
  return $result
}

function Get-StepText([string]$Step) {
  switch ($Step) {
    'list' { return "reading the app's certificates" }
    'add' { return 'adding the test name' }
    'check' { return 'checking the test name' }
    'delete' { return 'deleting the test name' }
    'refused-write' { return 'testing a change that the key must not make' }
    default { return $Step }
  }
}

# What a failed self-test means, in plain words: the reason only (Get-VerdictNext says what to do).
function Get-VerdictText($Result) {
  $what = Get-StepText $Result.Step
  $detail = "HTTP $($Result.Status)"
  if ($Result.Code) { $detail += ", $($Result.Code)" }
  switch ($Result.Verdict) {
    'unauthorized' { return "Fly.io refused the limited key for $what ($detail)." }
    'not-found' { return "Fly.io answered 'not found' for $what ($detail)." }
    'unreachable' { return "Fly.io did not answer while $what." }
    'server-error' { return "Fly.io answered with an error while $what ($detail)." }
    'allowed' { return "Fly.io ALLOWED a change that the key must never make ($detail): the key is not limited enough." }
    default { return "Fly.io answered unexpectedly for $what ($detail)." }
  }
}

# What to do after a failed self-test: the last line of the stop. Running the script again makes another deploy token,
# so only the stops with a cause you can fix say so; every other one sends you to Claude first.
function Get-VerdictNext($Result) {
  switch ($Result.Verdict) {
    'unreachable' { return 'Check the internet connection, then run this script again.' }
    'server-error' { return 'Run this script again in a few minutes.' }
    'not-found' { if ($Result.Step -eq 'list' -or $Result.Step -eq 'add') { return "Check that the app '$App' exists, then run this script again." } }
  }
  return 'Tell Claude before you run this script again.'
}

# The rows of "flyctl tokens list --app <app>". flyctl v0.5.12 prints a table there, no JSON: the title line
# 'Tokens for app "<app>":', a row of column names, then one row per key with ID, NAME, CREATED BY, EXPIRES AT and
# REVOKED AT, separated by U+2502 and padded with spaces; a revoked key stays listed, with its REVOKED AT time.
# Returns Id, Name, Expires and Revoked of each key row - never CREATED BY, which holds your e-mail address. A row
# that does not have exactly five cells (a name with U+2502 in it) or whose ID is not an ID (K1-PROBES.md: letters,
# digits, _ and -, at most 80) is left out: it cannot be read safely.
function ConvertFrom-TokenTable([string]$Text) {
  $rows = New-Object System.Collections.ArrayList
  $bar = [string][char]0x2502
  foreach ($line in ($Text -split "`r?`n")) {
    if (-not $line.Contains($bar)) { continue }
    $cells = @($line.Split([char]0x2502) | ForEach-Object { $_.Trim() })
    if ($cells.Count -ne 5) { continue }
    if ($cells[0] -eq 'ID' -and $cells[1] -eq 'NAME') { continue }
    if ($cells[0] -cnotmatch '^[A-Za-z0-9_-]{1,80}\z' -or -not $cells[1]) { continue }
    [void]$rows.Add([pscustomobject]@{ Id = $cells[0]; Name = $cells[1]; Expires = $cells[3]; Revoked = $cells[4] })
  }
  return , @($rows.ToArray())
}

# The earlier keys of the Domain card among those rows: not revoked, named "Website domain card ...", and not named as
# the key this run made (two runs in the same minute share a name: such a key is never offered, it may be the new one).
function Select-EarlierKeys($Rows, [string]$NewName) {
  $prefix = "$TokenPrefix "
  $selected = @($Rows | Where-Object { $null -ne $_ -and -not $_.Revoked -and $_.Name.StartsWith($prefix, [System.StringComparison]::Ordinal) -and $_.Name -cne $NewName })
  return , $selected
}

# The date of an EXPIRES AT cell ("2031-12-12 09:00:41 +0000 UTC" -> "2031-12-12").
function Get-ExpiryText([string]$Expires) {
  if ($Expires -cmatch '^([0-9]{4}-[0-9]{2}-[0-9]{2})') { return $Matches[1] }
  return 'unknown'
}

# One answer typed in this window, trimmed; '' when there is none (no console, or its input was closed).
function Read-Answer([string]$Prompt) {
  try { $answer = Read-Host $Prompt } catch { return '' }
  if ($null -eq $answer) { return '' }
  return ([string]$answer).Trim()
}

# Step 6, after a store that applies the key at once: the earlier keys of the Domain card, by name and expiry date
# only, and the question. YES revokes exactly those keys; anything else keeps them. A first run lists nothing and asks
# nothing. A key whose ID starts with a dash is named with how to revoke it by hand, never revoked here: flyctl would
# read that ID as an option. Returns $true when the list was read.
function Invoke-EarlierKeys([string]$App, [string]$NewName) {
  Say 'Looking for earlier domain keys...'
  $listed = Invoke-Flyctl -Arguments "tokens list --app $App"
  if ($listed.ExitCode -ne 0) {
    Say "flyctl could not list the keys: $(Protect-Text $listed.StdErr)"
    return $false
  }
  # Into variables first: piped straight from a function, a list would arrive as one object.
  $rows = ConvertFrom-TokenTable $listed.StdOut
  $listed = $null
  # The key this run made is always in the list (flyctl lists every key of the app, revoked ones too). A list without
  # a row of exactly its name could not be read: another table of a later flyctl, or a cut or wrapped name - which
  # could even make the new key look like an earlier one. Then nothing is offered and nothing is said about earlier
  # keys; the final lines say how to revoke them by hand.
  if (@($rows | Where-Object { $_.Name -ceq $NewName }).Count -eq 0) {
    Say 'The list of keys could not be read: the new key is not in it, so this script revokes nothing.'
    return $false
  }
  $earlier = Select-EarlierKeys $rows $NewName
  if ($earlier.Count -eq 0) {
    Say 'There are no earlier domain keys.'
    return $true
  }
  if ($earlier.Count -eq 1) { Say 'There is 1 earlier domain key:' } else { Say "There are $($earlier.Count) earlier domain keys:" }
  foreach ($key in $earlier) { Say "$(Protect-Text $key.Name), expires $(Get-ExpiryText $key.Expires)." }
  $offered = @($earlier | Where-Object { $_.Id -cnotmatch '^-' })
  foreach ($key in @($earlier | Where-Object { $_.Id -cmatch '^-' })) {
    Say "This script does not revoke $(Protect-Text $key.Name): its ID starts with a dash."
    Say "To revoke it: flyctl tokens list -a $App, then flyctl tokens revoke -- <ID> of its row."
  }
  if ($offered.Count -eq 0) { return $true }
  if ($offered.Count -lt $earlier.Count) {
    if ($offered.Count -eq 1) { Say 'Revoke the one key that this script can revoke? Type YES and press Enter; Enter alone keeps it.' }
    else { Say "Revoke the $($offered.Count) keys that this script can revoke? Type YES and press Enter; Enter alone keeps them." }
  }
  elseif ($offered.Count -eq 1) { Say 'Revoke this earlier key? Type YES and press Enter; Enter alone keeps it.' }
  else { Say "Revoke these $($offered.Count) earlier keys? Type YES and press Enter; Enter alone keeps them." }
  $answer = Read-Answer '[domain-key] Your answer'
  if ($answer.ToUpperInvariant() -cne 'YES') {
    Say "Kept. To revoke one: flyctl tokens list -a $App, then flyctl tokens revoke <ID> of its row."
    return $true
  }
  $script:RevokeIds = @($offered | ForEach-Object { [string]$_.Id })
  try {
    foreach ($key in $offered) {
      $revoked = Invoke-Flyctl -Arguments "tokens revoke $($key.Id)"
      if ($revoked.ExitCode -eq 0) { Say "Revoked: $(Protect-Text $key.Name)." }
      else { Say "Could not revoke $(Protect-Text $key.Name): $(Protect-Text $revoked.StdErr)" }
    }
  } finally {
    $script:RevokeIds = @()
  }
  return $true
}

# The final lines: what the key is, what it can do, how to revoke it by hand and how to turn it off. Every line fits a
# window of 120 columns (for the app yourpersonaldiary), so that no word is cut in two.
function Write-Done([string]$App, [bool]$AppliedNow, [bool]$EarlierRead) {
  Say 'Done. The domain key is stored on the server as the secret DIARY_FLY_DOMAIN_TOKEN.'
  if ($AppliedNow) { Say 'The Domain card shows the next step by itself within about a minute.' }
  else { Say 'The server starts using it with its next update. Until then nothing changes.' }
  Say "The key is the deploy token named `"$TokenName`"."
  Say "It can read the app and add, check and delete the app's security certificates."
  Say 'According to the tests at Fly.io, it cannot change anything else.'
  Say "Whoever got hold of it, for example by breaking into the server, could delete your domain's certificates."
  Say 'The domain would then stop working until it is connected again in the card.'
  Say 'They could also add certificates for other names, which can cost money at Fly.io.'
  Say "If you suspect that, revoke the key at once: flyctl tokens list -a $App,"
  Say "then flyctl tokens revoke <ID> of the key named `"$TokenName`"."
  Say "To turn the card's key off: flyctl secrets unset DIARY_FLY_DOMAIN_TOKEN --app $App"
  Say 'The server then restarts, for about a minute.'
  if (-not $EarlierRead) {
    Say 'Every run of this script makes a new key.'
    if ($AppliedNow) { Say "This one is in use now. Revoke the earlier `"$TokenPrefix ...`" keys the same way." }
    else { Say "Once this one is in use, revoke the earlier `"$TokenPrefix ...`" keys the same way." }
  }
}

# Steps 1 to 6 (the parameters and the dry run are checked before).
function Invoke-Setup {
  # 1. Your own sign-in. Its answer names your e-mail address: never shown.
  $whoami = Invoke-Flyctl -Arguments 'auth whoami'
  $signedIn = ($whoami.ExitCode -eq 0)
  $whoami = $null
  if (-not $signedIn) { Stop-Setup 'flyctl could not confirm your sign-in to Fly.io.' -Next 'Run flyctl auth login, then this script again.' }

  # Steps 2 to 5 run while a deploy token may exist at Fly.io: an unexpected error is a stop that names the token and
  # how to revoke it, and a run that ends without either (Ctrl+C at the question of step 5, for example) still names it.
  $deployToken = $null
  $limitedToken = $null
  $applyNow = [bool]$Now
  $finished = $false
  try {
    # 2. The deploy token (in memory only) ----------------------------------------------------------------------
    Say "Creating the deploy token '$TokenName' (valid 5 years)..."
    # From here on every stop names the token: flyctl may make it even when this window is stopped while it works.
    $script:MadeToken = $TokenName
    $created = Invoke-Flyctl -Arguments "tokens create deploy --app $App --name `"$TokenName`" --expiry $TokenExpiry"
    if ($created.ExitCode -eq 0) { $deployToken = Find-TokenLine $created.StdOut }
    $createdError = Protect-Text $created.StdErr
    $created = $null
    if (-not $deployToken) {
      Stop-Setup "flyctl could not create the deploy token: $createdError" -Next 'Tell Claude before you run this script again.'
    }

    # 3. Limit it -------------------------------------------------------------------------------------------------
    Say "Limiting it to the app's security certificates..."
    try {
      $limitedToken = New-AttenuatedToken -DeployToken $deployToken
    } catch {
      $limitError = Protect-Text $_.Exception.Message @($deployToken)
      $deployToken = $null
      Stop-Setup $limitError -Next 'Tell Claude before you run this script again.'
    }
    $deployToken = $null

    # 4. The self-test --------------------------------------------------------------------------------------------
    Say 'Testing the limited key at Fly.io with a test name. This takes a few seconds.'
    $check = Invoke-SelfTest -Token $limitedToken -App $App
    if (-not $check.Ok) {
      $limitedToken = $null
      Stop-Setup (Get-VerdictText $check) -Next (Get-VerdictNext $check)
    }
    Say 'The key passed the test.'
    Say "Fly.io let it add, check and delete a test name, and refused it a change of the app's secrets."

    # 5. Store it -------------------------------------------------------------------------------------------------
    if (-not $Now -and -not $Stage) {
      Say 'When should the server start using the key?'
      Say 'Just press Enter: with the next update of the server, with no interruption now.'
      Say 'Type NOW and press Enter: now. The server restarts, and the diary is away for about a minute.'
      $choice = Read-Answer '[domain-key] Your choice'
      $applyNow = ($choice.ToUpperInvariant() -ceq 'NOW')
    }
    $importArguments = "secrets import --app $App"
    if (-not $applyNow) { $importArguments += ' --stage' }
    if ($applyNow) { Say 'Storing the key and restarting the server, for about a minute...' } else { Say 'Storing the key for the next update of the server...' }
    # A stop while flyctl stores the key cannot tell whether it was stored: Write-StopAdvice says what to do then.
    $script:Storing = $true
    $stored = Invoke-Flyctl -Arguments $importArguments -StdinText ("DIARY_FLY_DOMAIN_TOKEN=$limitedToken`n")
    $script:Storing = $false
    $storedOk = ($stored.ExitCode -eq 0)
    $storedError = Protect-Text $stored.StdErr @($limitedToken)
    $limitedToken = $null
    $stored = $null
    [GC]::Collect()
    if (-not $storedOk) { Stop-Setup "flyctl secrets import failed: $storedError" -MayBeStored }
    # flyctl returns only once the server restarted with the key (it waits for the restart unless told not to): said
    # before the question about the earlier keys, which may wait a while for an answer.
    if ($applyNow) { Say 'Stored. The server restarted with the new key.' }
    $finished = $true
  } catch {
    # Any message of an unexpected error is shown with every token in it hidden; a test name left behind is removed.
    $unexpected = Protect-Text $_.Exception.Message @($deployToken, $limitedToken)
    $deployToken = $null
    $limitedToken = $null
    [void](Remove-CheckName -App $App)
    Stop-Setup "an unexpected error: $unexpected" -Next 'Tell Claude before you run this script again.'
  } finally {
    if (-not $finished) { Write-StopAdvice }
  }

  # 6. The earlier keys, once the new one is in use ------------------------------------------------------------------
  $earlierRead = $false
  if ($applyNow) {
    try {
      $earlierRead = Invoke-EarlierKeys -App $App -NewName $TokenName
    } catch {
      Say "The earlier domain keys could not be listed or revoked: $(Protect-Text $_.Exception.Message)"
    }
  }
  Write-Done -App $App -AppliedNow $applyNow -EarlierRead $earlierRead
}

if ($FunctionsOnly) { return }

# ------------------------------------------------------------------------------------------------------------------
if ($App -cnotmatch '^[a-z0-9][a-z0-9-]{0,62}\z') { Stop-Setup "'$App' is not a valid Fly app name" }
if ($Now -and $Stage) { Stop-Setup 'use either -Now or -Stage, not both' }

Say "The domain key of the Domain card, for the Fly app '$App'."
if ($DryRun) {
  Say 'DRY RUN - nothing is called, created or stored. This is what the script would do:'
  Say "1. `"$FlyctlPath`" auth whoami  (your own sign-in)"
  Say "2. `"$FlyctlPath`" tokens create deploy --app $App --name `"$TokenName`" --expiry $TokenExpiry  (kept in memory, never shown)"
  Say "3. `"$FlyctlPath`" tokens attenuate --file <caveats file>  (the token only in that program's FLY_API_TOKEN)"
  Say "   caveats: IfPresent [Mutations addCertificate, checkCertificate, deleteCertificate; Commands none], else 'r' - no Apps caveat"
  Say "4. the self-test with the limited key: GET $ApiBase/apps/$App/certificates,"
  Say "   then POST $GraphqlUrl with addCertificate, checkCertificate and deleteCertificate of diary-key-check-<8 random hex>.example.com,"
  Say "   then unsetSecrets of $NeverSetKey, which Fly.io must refuse (UNAUTHORIZED). Never an HTTP DELETE."
  Say "   If the test name stays at Fly.io: `"$FlyctlPath`" certs remove <test name> --app $App --yes  (your own sign-in)"
  Say '   A failed step stops the script before anything is stored.'
  $importShown = "secrets import --app $App"
  if ($Stage) { $importShown += ' --stage' } elseif (-not $Now) { $importShown += ' [--stage, as you answer]' }
  Say "5. `"$FlyctlPath`" $importShown  (DIARY_FLY_DOMAIN_TOKEN=<hidden> on standard input)"
  Say "6. after a store that applies the key now: `"$FlyctlPath`" tokens list --app $App, then tokens revoke <ID> of the earlier keys named '$TokenPrefix ...', only after YES"
  Say 'Dry run finished: nothing was called.'
  exit 0
}

if (-not (Test-Path -LiteralPath $FlyctlPath -PathType Leaf)) { Stop-Setup "flyctl was not found at $FlyctlPath (install it, or pass -FlyctlPath <path>)" }

Invoke-Setup
exit 0
