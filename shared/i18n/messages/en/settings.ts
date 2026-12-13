/** en - settings messages. Keys are prefixed 'settings.'; see shared/i18n/index.ts for the syntax. */
const messages: Record<string, string> = {
  // Language card (src/pages/settings/LanguageSection.tsx, src/context/LanguageContext.tsx)
  'settings.language.title': 'Language',
  'settings.language.label': 'Interface language',
  'settings.language.hint':
    'The whole diary switches to the chosen language immediately. Before signing in the choice is kept on this device; after signing in it is saved to your account.',
  'settings.language.changed': 'Language updated: {language}',
  'settings.language.saveFailed': 'The language was changed on this device, but saving it to the account failed.',

  // Page titles (src/pages/SettingsPage.tsx, BackupPage.tsx)
  'settings.title': 'Settings',
  'settings.backup.pageTitle': 'Backup, restore and export',
  'settings.actionCancelled': 'The operation was cancelled.',

  // Account card (src/pages/settings/AccountSection.tsx, ProfileEditor.tsx, ChangePasswordDialog.tsx)
  'settings.account.title': 'Account',
  'settings.account.anonymousText':
    'Account, security, reminder and data settings are available after signing in. Display preferences are kept on this device even without an account.',
  'settings.account.setEmail': 'Set',
  'settings.account.setEmailTitle': 'Set e-mail address',
  'settings.account.emailSaved': 'The e-mail address was saved.',
  'settings.account.editDetails': 'Edit details',
  'settings.account.editDetailsHint': 'The first name is also used in the greeting at the top of the diary.',
  'settings.account.emailPassword': 'Your account password',
  'settings.account.emailPasswordHint': 'Needed to change the e-mail address, because password-reset e-mails are sent to it.',
  'settings.account.profileSaved': 'Your details were saved.',
  'settings.account.noChanges': 'Nothing was changed.',
  'settings.account.changePassword': 'Change password',
  'settings.account.logout': 'Log out',
  'settings.account.logoutQuestion': 'Log out of the diary? To come back you will need to enter your username and password.',
  'settings.account.oldPassword': 'Old password',
  'settings.account.newPassword': 'New password',
  'settings.account.confirmNewPassword': 'Confirm new password',
  'settings.account.newPasswordHint': 'At least {min} characters, with letters and digits',
  'settings.account.passwordChanged': 'The password was changed successfully',
  'settings.account.wrongOldPassword': 'The old password is incorrect. Please try again.',
  'settings.account.passwordChangeHint': 'Changing the password re-encrypts the diary and signs out every other device.',
  // Account ID row (hosted server only): the server owner copies it to turn the owner cards on.
  'settings.account.accountId': 'Account ID',
  'settings.account.copyAccountId': 'Copy account ID',
  'settings.account.accountIdCopied': 'Account ID copied',
  'settings.account.accountIdCopyFailed': 'Copying failed. Select the account ID and copy it by hand.',
  'settings.account.accountIdHint': 'Only the server owner needs this, to turn on the owner cards.',

  // Connected devices (src/pages/settings/SessionsList.tsx)
  'settings.devices.title': 'Connected devices',
  'settings.devices.hint': 'All the devices currently signed in to this account. Disconnecting a device ends its session immediately.',
  'settings.devices.current': 'Current device',
  'settings.devices.remembered': 'Remember me',
  'settings.devices.unknown': 'Unnamed device',
  'settings.devices.connectedAt': 'Signed in',
  'settings.devices.lastSeen': 'Last activity',
  'settings.devices.revoke': 'Disconnect',
  'settings.devices.revokeName': 'Disconnect {device}',
  'settings.devices.none': 'No connected devices.',
  'settings.devices.revoked': 'The device "{device}" was disconnected.',

  // Display card (src/pages/settings/DisplaySection.tsx)
  'settings.display.title': 'Display',
  'settings.display.theme': 'Theme',
  'settings.display.themeOption.system': 'Follow the system',
  'settings.display.themeOption.light': 'Light',
  'settings.display.themeOption.dark': 'Dark',
  'settings.display.themeOption.highContrast': 'High contrast',
  'settings.display.themeChanged': 'Theme updated: {label}',
  'settings.display.fontScale': 'Text size',
  'settings.display.fontScaleOption.small': 'Small ({percent}%)',
  'settings.display.fontScaleOption.normal': 'Normal ({percent}%)',
  'settings.display.fontScaleOption.large': 'Large ({percent}%)',
  'settings.display.fontScaleOption.veryLarge': 'Very large ({percent}%)',
  'settings.display.fontScaleOption.huge': 'Huge ({percent}%)',
  'settings.display.fontScaleOption.custom': 'Custom ({percent}%)',
  'settings.display.fontScaleChanged': 'Text size updated: {label}',
  'settings.display.reduceMotion': 'Reduce motion',
  'settings.display.reduceMotionHint': 'Turns off animations and transitions in the interface.',
  'settings.display.reduceMotionOn': 'Reduce motion turned on.',
  'settings.display.reduceMotionOff': 'Reduce motion turned off.',
  'settings.display.firstDayOfWeek': 'First day of the week',
  'settings.display.sunday': 'Sunday',
  'settings.display.monday': 'Monday',
  'settings.display.firstDayChanged': 'The week will start on {label}.',
  'settings.display.anonymousHint': 'Preferences are kept in this browser. After signing in they are saved to your account.',

  // Security card (src/pages/settings/SecuritySection.tsx)
  'settings.security.title': 'Security',
  'settings.security.autoLock': 'Auto-lock after inactivity',
  'settings.security.autoLockHint': 'After the chosen time the diary shows a lock screen and asks for the password. You stay signed in.',
  'settings.security.autoLockOff': 'Off',
  'settings.security.autoLockChanged': 'Auto-lock: {label}',
  'settings.security.lockNow': 'Lock now',
  'settings.security.lockNowHint': 'You can also lock at any moment with Ctrl+L.',

  // Reminders card (src/pages/settings/RemindersSection.tsx)
  'settings.reminders.title': 'Reminders',
  'settings.reminders.enabled': 'Show reminders',
  'settings.reminders.hint': 'Reminders are local notifications only - on the computer or in the browser where the diary is open. Nothing is sent out.',
  'settings.reminders.hintPhone': 'On this phone a reminder arrives as a notification, also when the app is closed. Reminders are created on the phone itself; nothing is sent out.',
  'settings.reminders.explanation': 'A habit\'s reminder time is set on the habits page, and an event\'s reminder in the event itself in the calendar. While this option is off, no reminder is shown.',
  'settings.reminders.on': 'Reminders turned on.',
  'settings.reminders.off': 'Reminders turned off.',
  'settings.reminders.habitsLink': 'Go to the habits page',

  // Privacy card (src/pages/settings/PrivacySection.tsx)
  // Link to the privacy policy page of the diary server (src/components/legal/PrivacyPolicyLink.tsx)
  'settings.privacy.policyLink': 'Privacy Policy',
  'settings.privacy.termsLink': 'Terms of Use',
  'settings.privacy.title': 'Privacy',
  'settings.privacy.offlineLabel': 'Offline privacy mode',
  'settings.privacy.offlineHint': 'When this is on, the app itself may not open any network connection except to its own local server. Turn it off only if you use remote access.',
  'settings.privacy.offlineOn': 'Offline privacy mode turned on.',
  'settings.privacy.offlineOff': 'Offline privacy mode turned off.',
  // Data card (src/pages/settings/DataSection.tsx)
  'settings.data.title': 'Data',
  'settings.data.reassurance': 'Your diary data is stored in your personal account and encrypted end to end.',
  'settings.data.seedDemo': 'Load sample data',
  'settings.data.seedDemoTitle': 'Load sample data?',
  'settings.data.seedDemoMessage':
    'The diary is empty right now. About {days} days of fictional entries and habits will be created, so you can get a feel for the insights, the statistics and the search. You can edit and delete them like any other entry.',
  'settings.data.seedDemoConfirm': 'Load',
  'settings.data.seedDemoDone':
    'Loaded {entries, plural, one {# entry} other {# entries}}, {habits, plural, one {# habit} other {# habits}} and {logs, plural, one {# habit log} other {# habit logs}}.',

  // Delete account card - the last card of the page (src/pages/settings/DeleteAccountSection.tsx)
  'settings.deleteAccount.title': 'Delete account',
  'settings.deleteAccount.warning':
    'Deleting your account permanently erases it together with its diary, habits, calendar events and settings, and signs it out on every device. It cannot be restored. Backup files you saved elsewhere are not affected.',
  'settings.deleteAccount.button': 'Delete account',
  'settings.deleteAccount.dialogTitle': 'Delete the account "{username}"?',
  'settings.deleteAccount.passwordHint': 'To confirm, enter the account password.',
  'settings.deleteAccount.understand': 'I understand that this cannot be undone',
  'settings.deleteAccount.confirm': 'Delete account permanently',
  'settings.deleteAccount.done': 'All the data and the account were deleted.',
  'settings.deleteAccount.wrongPassword': 'The password is incorrect. Please try again.',
  'settings.deleteAccount.ownerRemote':
    'Your account owns remote access on this computer. Deleting it turns remote access off and erases its settings (DuckDNS address and token, certificate); the oldest remaining account becomes the owner and can set it up again.',
  'settings.deleteAccount.ownerMail':
    'Your account owns the e-mail for password reset on this computer. Deleting it turns sending e-mails off and erases its settings (sending account and App Password); the oldest remaining account becomes the owner and can set it up again.',
  'settings.deleteAccount.ownerBoth':
    'Your account owns remote access and the e-mail for password reset on this computer. Deleting it turns both off and erases their settings (DuckDNS address and token, certificate, sending account and App Password); the oldest remaining account becomes their owner and can set them up again.',
  // The owner line on the Your Personal Diary server (hosted mode): its owner is DIARY_OWNER_ID only, and deleting
  // the owner erases the mail settings and the addresses chosen for the website (the address written on it and the
  // address of its "Contact us" form), and promotes nobody (server/src/hosted/owner.ts, server/src/hosted/site-contact.ts,
  // docs/API.md "בעלות"). It names the page exactly as its title: "Owner settings" (shell.route.ownerSettings). A
  // connected domain is not bound to the owner account, so it keeps working (docs/server-tasks/OWNER-PAGE.md, decision
  // I.17); if the Domain card waits for a later version, the sentence "A connected domain keeps working." is left out.
  'settings.deleteAccount.ownerHosted':
    'Your account is the owner of the diary server. Deleting it stops the password reset e-mails for all accounts and the messages of the website\'s "Contact us" form, and erases the e-mail settings (sending account and App Password) and the addresses you chose for the website, which then shows its original address again. A connected domain keeps working. No other account becomes the owner, so nobody can open the "Owner settings" page or prepare a server archive. If you register again, your new account gets a new account ID, and DIARY_OWNER_ID must be set to it on the server again.',

  // Diagnostics card (src/pages/settings/DiagnosticsSection.tsx, desktop only)
  'settings.diagnostics.title': 'Diagnostics',
  'settings.diagnostics.hint': 'Technical information about the local server running in the background. Useful if something is not working.',
  'settings.diagnostics.uiVersion': 'Interface version',
  'settings.diagnostics.serverVersion': 'Server version',
  'settings.diagnostics.port': 'Port',
  'settings.diagnostics.lanStatus': 'Network access',
  'settings.diagnostics.lanOn': 'On',
  'settings.diagnostics.lanOff': 'Off',
  'settings.diagnostics.startedAt': 'Started',
  'settings.diagnostics.showServerLog': 'Show server log',
  'settings.diagnostics.hideServerLog': 'Hide server log',
  'settings.diagnostics.serverLog': 'Server log',
  'settings.diagnostics.serverLogEmpty': 'The server log is empty.',
  'settings.diagnostics.serverLogLoaded': 'Server log loaded: {count, plural, one {# line} other {# lines}}.',
  'settings.diagnostics.serverLogFailed': 'The server log could not be read.',
  'settings.diagnostics.restartServer': 'Restart the server',
  'settings.diagnostics.restartTitle': 'Restarting the server',
  'settings.diagnostics.restartMessage':
    'The local server will be closed and started again, and the interface will reload to reconnect to it. If "Remember me" was not checked, you may need to sign in again.',
  'settings.diagnostics.restartConfirm': 'Restart',
  'settings.diagnostics.restarting': 'The server is restarting. The interface will reload in a moment.',
  'settings.diagnostics.restartFailed': 'Restarting the server failed.',

  // Data card: phone (LAN) access, desktop only (src/pages/settings/LanAccessSection.tsx)
  'settings.lan.title': 'Phone access on the home network',
  'settings.lan.label': 'Phone access on the home network',
  'settings.lan.hint': 'The local server will also listen on the home Wi-Fi network, so the same diary can be opened from the phone. The data never leaves the house.',
  'settings.lan.onlyFromComputer': 'Phone access can be turned on or off only from the computer where the diary is installed.',
  'settings.lan.enabled': 'Phone access turned on.',
  'settings.lan.disabled': 'Phone access turned off.',
  'settings.lan.ownerOnly': 'Only the account that owns this computer (the first account created on it) can turn phone access on or off.',
  'settings.lan.statusOn': 'Phone access is on.',
  'settings.lan.statusOff': 'Phone access is off.',
  'settings.lan.confirmTitle': 'Turn on phone access',
  'settings.lan.confirmMessage': 'Phones and computers on the home network will be able to open the sign-in page of the diary. To confirm, enter your account password.',
  'settings.lan.urlsTitle': 'Addresses to open on the phone',
  'settings.lan.noUrls': 'No network address was found. Make sure the computer is connected to Wi-Fi and try again.',
  'settings.lan.copy': 'Copy',
  'settings.lan.copyName': 'Copy {url}',
  'settings.lan.copied': 'The address {url} was copied.',
  'settings.lan.copyFailed': 'Copying failed. You can select the address and copy it manually.',
  'settings.lan.instructionsTitle': 'How to connect from the phone',
  'settings.lan.instructions.sameNetwork': 'Make sure the phone is connected to the same Wi-Fi network as the computer.',
  'settings.lan.instructions.openUrl': "Open one of the addresses above in the phone's browser and sign in with the same username and password.",
  'settings.lan.instructions.firewall': 'The first time, Windows Firewall may ask for permission - allow access on private networks only.',
  'settings.lan.instructions.sameServer': 'The phone sees exactly what is done on the computer, because both work against the same local server.',

  // Backup page: backup card (src/pages/settings/BackupCreateSection.tsx)
  'settings.backup.title': 'Backup',
  'settings.backup.explanation':
    'The backup file is an encrypted copy of the whole diary (entries, habits, calendar events and settings) in the .mpd format. Keep it somewhere safe - for example on an external drive. Without the password it cannot be opened.',
  'settings.backup.ownPassword': 'Different password for the backup',
  'settings.backup.ownPasswordHint': 'By default the backup is encrypted with the account password. You can choose a different password for this file only.',
  'settings.backup.password': 'Backup password',
  'settings.backup.passwordConfirm': 'Confirm backup password',
  'settings.backup.create': 'Create backup file',
  'settings.backup.fileFilter': 'Encrypted backup file',
  'settings.backup.created': 'Backup created: {fileName} ({size}).',

  // Backup page: restore card (src/pages/settings/RestoreSection.tsx)
  'settings.restore.title': 'Restore from backup',
  'settings.restore.explanation': 'Restoring replaces the current diary with the contents of the backup file. The account password does not change.',
  'settings.restore.pickFile': 'Choose backup file',
  'settings.restore.fileField': 'Backup file',
  'settings.restore.fileHint': 'An .mpd file created on this page.',
  'settings.restore.chosenFile': 'File',
  'settings.restore.fileSize': 'Size',
  'settings.restore.fileStatus': 'Status',
  'settings.restore.inspecting': 'Checking the file…',
  'settings.restore.action': 'Restore from the backup',
  'settings.restore.confirmTitle': 'Restore from the backup?',
  'settings.restore.warning':
    'The current diary - all the entries, habits, calendar events and settings - will be replaced with the contents of the backup file. This cannot be undone. It is recommended to create a backup of the current diary first.',
  'settings.restore.confirm': 'Restore',
  'settings.restore.done': 'Restore complete: {entries, plural, one {# entry} other {# entries}} and {habits, plural, one {# habit} other {# habits}}.',
  'settings.restore.needFile': 'Choose a backup file',
  'settings.restore.invalidFile': 'The chosen file is not a valid backup file',

  // Backup page: export card (src/pages/settings/ExportSection.tsx)
  'settings.export.title': 'Export',
  'settings.export.explanation':
    'Export creates a readable (unencrypted) file of the entries, for example for reading, printing or use in another program. Store it accordingly. In TXT, JSON and PDF the file also contains the calendar events.',
  'settings.export.format': 'Format',
  'settings.export.formatOption.txt': 'TXT - text',
  'settings.export.formatOption.csv': 'CSV - table',
  'settings.export.formatOption.json': 'JSON - full data',
  'settings.export.formatOption.pdf': 'PDF - document',
  'settings.export.formatHint.txt': 'A plain text file that opens on any computer and phone',
  'settings.export.formatHint.csv': 'For opening in Excel or a spreadsheet',
  'settings.export.formatHint.json': 'Every field, suitable for moving to another program',
  'settings.export.formatHint.pdf': 'A formatted document for reading and printing',
  'settings.export.filter.txt': 'Text file',
  'settings.export.filter.csv': 'CSV file',
  'settings.export.filter.json': 'JSON file',
  'settings.export.filter.pdf': 'PDF document',
  'settings.export.from': 'From date',
  'settings.export.to': 'To date',
  'settings.export.rangeHint': 'Leave empty to export the whole diary.',
  'settings.export.rangeError': 'The end date must be the same as the start date or after it',
  'settings.export.includeHabits': 'Include habits and logs',
  'settings.export.includeHabitsCsv': 'A CSV file contains the entries only. Habits are included in TXT, JSON and PDF.',
  'settings.export.action': 'Export',
  'settings.export.done': 'Export complete: {count, plural, one {# entry} other {# entries}}.',
  'settings.export.doneWithFile': 'Export complete: {count, plural, one {# entry} other {# entries}}. {fileName}',
  'settings.export.downloaded': 'Export complete. The file {fileName} was downloaded.',

  // Remote access card (src/pages/settings/RemoteAccessSection.tsx; the Privacy card's confirmation in PrivacySection.tsx)
  'settings.remote.title': 'Remote access',
  'settings.remote.intro':
    'Open your diary from anywhere - your phone or another computer - at your own DuckDNS address. The diary stays on this computer and nothing is uploaded to a cloud: this computer answers over an encrypted HTTPS connection.',
  'settings.remote.switchLabel': 'Allow access from the internet',
  'settings.remote.switchHint':
    "Off by default. While it is on, this computer contacts DuckDNS (to keep your address pointing here) and Let's Encrypt (for the security certificate), so offline privacy mode is turned off.",
  'settings.remote.enabled': 'Remote access was turned on. Setting it up can take about two minutes; the status below updates by itself.',
  'settings.remote.disabled': 'Remote access was turned off. The diary can no longer be opened from the internet.',
  'settings.remote.offlineTurnedOff': "Offline privacy mode was turned off, because remote access connects to DuckDNS and Let's Encrypt.",
  'settings.remote.detailsTitle': 'Connection details',
  'settings.remote.hostname': 'DuckDNS address',
  'settings.remote.hostnameHint': 'The name you created at duckdns.org, for example yourpersonaldiary.duckdns.org.',
  'settings.remote.hostnameInvalid': 'Enter a DuckDNS name such as yourpersonaldiary.duckdns.org (English letters, digits and hyphens).',
  'settings.remote.token': 'DuckDNS token',
  'settings.remote.tokenHint':
    'Shown at the top of your page at duckdns.org after signing in. It is stored encrypted on this computer and is never shown again.',
  'settings.remote.tokenSaved': 'A token is saved. Leave the field empty to keep it, or enter a new token to replace it.',
  'settings.remote.tokenMissing': 'Enter your DuckDNS token.',
  'settings.remote.tokenInvalid': 'A DuckDNS token looks like xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx (digits and the letters a to f).',
  'settings.remote.showToken': 'Show token',
  'settings.remote.publicPort': 'Port on the router',
  'settings.remote.publicPortHint':
    'The port the internet uses to reach this computer. 443 is the standard HTTPS port; change it only if your internet provider blocks it.',
  'settings.remote.portInvalid': 'Enter a whole number between 1 and 65535.',
  'settings.remote.upnp': 'Open the router port automatically (UPnP)',
  'settings.remote.upnpHint': 'Works with most home routers. If it does not, the instructions below explain how to open the port by hand.',
  'settings.remote.save': 'Save details',
  'settings.remote.saved': 'The remote access details were saved.',
  'settings.remote.test': 'Test connection',
  'settings.remote.testTitle': 'Connection test results',
  'settings.remote.testDone': 'Connection test finished: {passed} of {total} checks passed.',
  'settings.remote.statusTitle': 'Status',
  'settings.remote.busy': 'Setting up remote access. This can take about two minutes; the list updates by itself.',
  'settings.remote.ready': "Remote access is ready. Your diary's address: {url}",
  'settings.remote.failed': 'Remote access could not be set up: {message}',
  'settings.remote.lastError': 'Last problem: {message}',
  'settings.remote.nextRetry': 'Next automatic attempt: {time}.',
  'settings.remote.stepAt': 'Updated {time}',
  'settings.remote.state.idle': 'Not started',
  'settings.remote.state.running': 'In progress',
  'settings.remote.state.ok': 'Done',
  'settings.remote.state.error': 'Failed',
  'settings.remote.state.warning': 'Warning',
  'settings.remote.state.skipped': 'Skipped',
  'settings.remote.step.duckdns': 'DuckDNS address',
  'settings.remote.step.certificate': "Security certificate (Let's Encrypt)",
  'settings.remote.step.listener': 'Secure connection (HTTPS)',
  'settings.remote.step.upnp': 'Router port',
  'settings.remote.check.duckdns': 'DuckDNS update',
  'settings.remote.check.upnp': 'Router (UPnP)',
  'settings.remote.check.dns': 'Address lookup (DNS)',
  'settings.remote.check.https': 'HTTPS connection',
  'settings.remote.publicIp': 'Public IP address',
  'settings.remote.unknown': 'Unknown',
  'settings.remote.certificate': 'Certificate',
  'settings.remote.certificateValid':
    'Valid until {date} ({days, plural, one {# day left} other {# days left}}), issued by {issuer}. It is renewed automatically.',
  'settings.remote.certificateStaging': "This is a test certificate (Let's Encrypt staging); browsers will warn about it.",
  'settings.remote.noCertificate': 'No certificate yet.',
  'settings.remote.renew': 'Renew certificate',
  'settings.remote.renewStarted': 'Certificate renewal started. It can take about two minutes.',
  'settings.remote.urlTitle': "Your diary's address",
  'settings.remote.urlHint': 'Open this address on your phone or on any computer, then sign in with your username and password.',
  'settings.remote.noUrl': 'The address appears here once the secure connection is ready.',
  'settings.remote.qrLabel': 'QR code of the address {url}',
  'settings.remote.qrHint': 'Scan the code with the phone camera to open the address.',
  'settings.remote.instructionsTitle': 'How it works and what you need',
  'settings.remote.instructions.account':
    'Create a free account at duckdns.org, add a name (for example yourpersonaldiary) and copy the token shown on the page.',
  'settings.remote.instructions.enter':
    'Enter the name and the token above, tick "Allow access from the internet", type your account password and select Save.',
  'settings.remote.instructions.firstCertificate': 'The first certificate can take about two minutes. The status list updates by itself.',
  'settings.remote.instructions.keepOn': 'Keep this computer on and the diary app open: the diary can only be reached while both are running.',
  'settings.remote.instructions.manualForward':
    "If the router port cannot be opened automatically, open your router's settings and forward external port {publicPort} (TCP) to this computer's address {ip}, port {port}.",
  'settings.remote.instructions.manualForwardNoIp':
    "If the router port cannot be opened automatically, open your router's settings and forward external port {publicPort} (TCP) to this computer (its address on the home network), port {port}.",
  'settings.remote.instructions.signIn': 'On the phone, open the address and sign in with your username and password - everything you wrote is there.',
  'settings.remote.instructions.firewall':
    'If Windows Firewall asks whether to allow diary-server.exe (part of Your Personal Diary), allow it (this may need an administrator’s approval). Otherwise connections from the internet are blocked.',
  'settings.remote.instructions.atHome':
    'At home, on the same network, the internet address may not open (many routers do not support this). There, use "Phone access on the home network" instead.',
  'settings.remote.privacyNote':
    "Privacy: your entries stay on this computer and travel only, encrypted, to the devices you sign in from. DuckDNS learns this computer's public IP address and Let's Encrypt learns your address name. Anyone who knows the address can reach the sign-in page, so use a strong password; repeated wrong passwords lock sign-ins from other devices for 15 minutes (this computer can always sign in). New accounts cannot be created over the internet.",
  'settings.remote.offlineConflictTitle': 'Turn on offline privacy mode?',
  'settings.remote.offlineConflictMessage':
    "Offline privacy mode does not allow the connections remote access needs (DuckDNS and Let's Encrypt). Turning it on also turns remote access off, and the diary can no longer be opened from the internet.",
  'settings.remote.offlineConflictConfirm': 'Turn off remote access',
  'settings.remote.disabledByOffline': 'Remote access was turned off.',
  'settings.remote.offlineConflictPassword': 'Enter your account password to turn remote access off.',
  // Ownership and the locked card (only the account that set remote access up can view or change it).
  'settings.remote.ownerNote': 'Only your account can view or change these settings. Other accounts on this computer do not see this card.',
  'settings.remote.setupOwnerNote': 'The account that saves these settings becomes the only account on this computer that can view or change them.',
  'settings.remote.currentTitle': 'Current settings',
  'settings.remote.summary.state': 'Remote access',
  'settings.remote.summary.on': 'On',
  'settings.remote.summary.off': 'Off',
  'settings.remote.summary.tokenSaved': 'Saved (encrypted, never shown)',
  'settings.remote.summary.upnp': 'Opening the router port',
  'settings.remote.summary.upnpAuto': 'Automatic (UPnP)',
  'settings.remote.summary.upnpManual': 'By hand, in the router settings',
  'settings.remote.lockedHint': 'The settings are locked. To change them, select "Change settings" and enter your account password.',
  'settings.remote.change': 'Change settings',
  'settings.remote.unlockTitle': 'Change remote access settings',
  'settings.remote.unlockMessage':
    'To protect your diary, enter your account password before changing where and how it can be reached from the internet.',
  'settings.remote.unlocked': 'The settings are open for editing. Change the details, then select Save.',
  'settings.remote.editCancelled': 'No changes were made. The settings are locked again.',
  'settings.remote.savedLocked': 'The remote access settings were saved and locked again.',
  'settings.remote.password': 'Your account password',
  'settings.remote.passwordHint': 'Needed to save. From then on only this account can view or change remote access.',
  'settings.remote.passwordMissing': 'Enter your account password.',
  'settings.remote.wrongPassword': 'The password is incorrect.',
  // E-mail for password reset (src/pages/settings/MailSection.tsx; owner-only, locked after setup, like remote access).
  'settings.mail.title': 'E-mail for password reset',
  'settings.mail.intro':
    'When someone forgets their password, the diary e-mails them a link and a code for choosing a new one. For that, the diary needs an e-mail account to send from - for example the Gmail address you created for the diary.',
  'settings.mail.ownerNote': 'Only your account can view or change these settings. Other accounts on this computer do not see this card.',
  // The Mail card on a hosted server (MailSettingsView.hostedRule; docs/server-tasks/OWNER-PAGE.md B.13): one of these
  // two paragraphs, right after the owner note. Translator note: {address} is the website's original address (an
  // e-mail address, shown left to right): keep it at the end, after the colon.
  'settings.mail.hostedRule':
    "Every change here is reported by e-mail to your account address and to the website's original address. On this server, e-mail is sent only through Gmail, and only from the website's original address: {address}",
  // The same, when the release has no original address (only the Gmail rule applies)
  'settings.mail.hostedRuleGmail':
    'On this server, e-mail is sent only through Gmail. Every change here is reported by e-mail to your account address.',
  'settings.mail.setupOwnerNote': 'The account that saves these settings becomes the only account on this computer that can view or change them.',
  'settings.mail.switchLabel': 'Send password-reset e-mails',
  'settings.mail.switchHint': 'While this is on, the diary connects to the mail server only to send password-reset e-mails and test e-mails.',
  'settings.mail.detailsTitle': 'Sending account',
  'settings.mail.address': 'Gmail address',
  'settings.mail.addressHint': 'The e-mails are sent from this address, with the sender name "Your Personal Diary".',
  'settings.mail.addressInvalid': 'Enter a valid e-mail address.',
  'settings.mail.appPassword': 'App Password',
  'settings.mail.appPasswordHint': 'The 16-letter App Password Google created for the diary - not your normal Gmail password. Spaces do not matter.',
  'settings.mail.appPasswordSaved': 'An App Password is saved (encrypted, never shown). Leave the field empty to keep it.',
  'settings.mail.appPasswordMissing': 'Enter the App Password.',
  'settings.mail.appPasswordGmail': 'A Gmail App Password has 16 letters. Your normal Gmail password does not work here.',
  'settings.mail.advanced': 'Advanced: mail server',
  'settings.mail.host': 'Outgoing mail server (SMTP)',
  'settings.mail.hostHint': 'For Gmail: smtp.gmail.com',
  'settings.mail.hostInvalid': 'Enter the name of the mail server, for example smtp.gmail.com.',
  'settings.mail.port': 'Port',
  'settings.mail.portHint': '465 with SSL/TLS, 587 with STARTTLS',
  'settings.mail.portInvalid': 'Enter a port number from 1 to 65535.',
  'settings.mail.security': 'Encryption',
  'settings.mail.security.tls': 'SSL/TLS (usually port 465)',
  'settings.mail.security.starttls': 'STARTTLS (usually port 587)',
  'settings.mail.password': 'Your account password',
  'settings.mail.passwordHint':
    'The password of your diary account. Needed to save; from then on only this account can view or change these settings.',
  'settings.mail.passwordMissing': 'Enter your account password.',
  'settings.mail.wrongPassword': 'The password is incorrect.',
  'settings.mail.saved': 'The e-mail settings were saved.',
  'settings.mail.savedLocked': 'The e-mail settings were saved and locked.',
  'settings.mail.enabled': 'Password-reset e-mails are on. Select "Send test e-mail" to check them.',
  'settings.mail.disabled': 'Password-reset e-mails are off.',
  'settings.mail.notReady': 'E-mails cannot be sent yet: the details are incomplete. Select "Change settings" to complete them.',
  'settings.mail.currentTitle': 'Current settings',
  'settings.mail.summary.state': 'Password-reset e-mails',
  'settings.mail.summary.on': 'On',
  'settings.mail.summary.off': 'Off',
  'settings.mail.summary.address': 'Sent from',
  'settings.mail.summary.appPassword': 'App Password',
  'settings.mail.summary.appPasswordSaved': 'Saved (encrypted, never shown)',
  'settings.mail.summary.server': 'Mail server',
  'settings.mail.summary.serverValue': '{host}, port {port}, {security}',
  'settings.mail.lockedHint': 'The settings are locked. To change them, select "Change settings" and enter your account password.',
  'settings.mail.change': 'Change settings',
  'settings.mail.unlockTitle': 'Change the e-mail settings',
  'settings.mail.unlockMessage':
    'To protect your diary, enter your account password before changing the account the diary sends e-mails from.',
  'settings.mail.unlocked': 'The settings are open for editing. Change the details, then select Save.',
  'settings.mail.editCancelled': 'No changes were made. The settings are locked again.',
  'settings.mail.test': 'Send test e-mail',
  'settings.mail.testHint': 'Sends a short e-mail to your own address: {email}.',
  'settings.mail.testNoEmail': 'Your account has no e-mail address yet. Add one in Settings > Account to receive the test e-mail.',
  'settings.mail.testSent': 'A test e-mail was sent to {email}. Check the inbox (and the spam folder).',
  'settings.mail.testFailed': 'The test e-mail could not be sent. {message}',
  'settings.mail.instructionsTitle': 'How to get a Gmail App Password',
  'settings.mail.instructions.signIn': 'Sign in to the Gmail account the diary will send from, at myaccount.google.com.',
  'settings.mail.instructions.twoStep':
    'Open "Security" and turn on 2-Step Verification. Google offers App Passwords only to accounts with 2-Step Verification.',
  'settings.mail.instructions.create':
    'Open myaccount.google.com/apppasswords (or search your Google Account for "App passwords"), type a name such as "Your Personal Diary" and select "Create".',
  'settings.mail.instructions.copy':
    'Google shows a 16-letter password once. Type it into the "App Password" field here (spaces do not matter), enter your account password and select "Save".',
  'settings.mail.instructions.test': 'Select "Send test e-mail" and check that it arrives in your inbox.',
  'settings.mail.whyAppPassword':
    'Why an App Password? Google refuses the normal Gmail password for mail programs, so it does not work here. An App Password can only be used for mail, and you can revoke it in your Google Account at any time.',
  'settings.mail.privacyNote':
    'The App Password is stored encrypted on this computer and is never shown again. The e-mails contain only the reset link and code - never anything from your diary.',

  // Your Personal Diary server (src/pages/settings/PrivacySection.tsx; the published apps, the web UI it serves)
  'settings.hosted.reassurance': 'Your diary is stored on the Your Personal Diary server and encrypted with your password.',
  'settings.hosted.serverAddress': 'Diary server: {host}',
  'settings.hosted.offlineHint': 'When this is on, the app itself may not open any network connection except to the diary server.',
  // Server card (src/pages/settings/ServerSection.tsx): hosted server, its owner only (docs/android-tasks/SERVER-CARD.md)
  'settings.server.title': 'Server',
  'settings.server.intro': 'The state of the Your Personal Diary server. Only you, as its owner, see this card.',
  'settings.server.refresh': 'Refresh',
  'settings.server.refreshed': 'The server status was updated.',
  'settings.server.version': 'Version',
  'settings.server.uptime': 'Running for',
  'settings.server.accounts': 'Accounts',
  'settings.server.accountsValue': '{count} of at most {max}',
  'settings.server.registrations': 'New accounts in the last 24 hours',
  'settings.server.disk': 'Disk',
  'settings.server.diskValue': '{used} used, {free} free ({percent})',
  'settings.server.diskLow':
    'Only {percent} of the disk is free. Enlarge the disk soon ("Disk size", below): when the disk is full, changes can no longer be saved.',
  // "Enough for" row (ServerStatus.capacity, 2026-11-13): {count} picks the plural form; {users}, {atQuota} and {max} arrive formatted with the grouping of the language
  'settings.server.capacity': 'Enough for',
  'settings.server.capacityValue':
    'About {count, plural, one {{users} user} other {{users} users}} (writing every day for two to three years); at least {atQuota} even if every diary fills its {quota} quota',
  'settings.server.capacityValueNoQuota':
    'About {count, plural, one {{users} user} other {{users} users}} (writing every day for two to three years)',
  'settings.server.capacityHint':
    'How it is estimated: each account takes about {copies} times its diary on the disk (the diary and its safety copy, and both again in each of the two server archives), {percent} of the disk stays free, and a diary counts as {size}. Today the average diary is {average}.',
  'settings.server.capacityHintNoDiaries':
    'How it is estimated: each account takes about {copies} times its diary on the disk (the diary and its safety copy, and both again in each of the two server archives), {percent} of the disk stays free, and a diary counts as {size}. There are no diaries yet.',
  'settings.server.capacityNote':
    'The account limit ({max}) is higher than this estimate. Before the number of accounts gets close to the estimate, enlarge the disk ("Disk size", below) or lower DIARY_MAX_ACCOUNTS (see the runbook).',
  'settings.server.storage': 'Saving to the disk',
  'settings.server.storageOk': 'OK',
  'settings.server.storageFailed': 'Not OK - saving is failing',
  'settings.server.storageAlert':
    'The server cannot save changes to its disk right now. Check the free space and the log (see the runbook).',
  'settings.server.lastSave': 'Last successful save',
  'settings.server.noSaveYet': 'None since the server started',
  'settings.server.memory': 'Memory in use',
  'settings.server.gigabytes': '{value} GB',
  'settings.server.lastArchive': 'Last server archive',
  'settings.server.noArchive': 'None yet',
  'settings.server.archiveDueNone': 'There is no server archive yet. Prepare one below and download it to your computer.',
  'settings.server.archiveDueOld':
    'The last server archive is more than {days} days old. Prepare a new one below and download it to your computer.',
  'settings.server.archive.title': 'Server archive',
  'settings.server.archive.intro':
    'An encrypted copy of all the data on the server, for restoring it after a disaster. It is written to the server\'s disk, which keeps the 2 newest; you then download it to your computer with a command in your own PowerShell window. It can never be downloaded through the website or the app.',
  'settings.server.archive.listTitle': 'Archives on the server',
  'settings.server.archive.created': 'Prepared',
  'settings.server.archive.size': 'Size',
  'settings.server.archive.download': 'Download command',
  'settings.server.archive.check': 'Check command',
  'settings.server.archive.copyDownload': 'Copy the download command',
  'settings.server.archive.copyCheck': 'Copy the check command',
  'settings.server.archive.copied': 'The command was copied.',
  'settings.server.archive.copyFailed': 'Copying failed. Select the command and copy it by hand.',
  'settings.server.archive.stepsTitle': 'How to download the archive',
  'settings.server.archive.step.open': 'On your computer, open PowerShell in the folder where you want to keep the file.',
  'settings.server.archive.step.download': 'Paste the download command and press Enter.',
  'settings.server.archive.step.check': 'Paste the check command and press Enter. It must print True; if not, download the file again.',
  'settings.server.archive.step.keep':
    'Keep the file offline (for example on an external drive) and the passphrase in a separate safe place.',
  'settings.server.archive.prepare': 'Prepare server archive',
  'settings.server.archive.formTitle': 'Prepare a new archive',
  'settings.server.archive.password': 'Your account password',
  'settings.server.archive.passphrase': 'Archive passphrase',
  'settings.server.archive.passphraseHint':
    'At least {min} characters. Not your account password - choose a separate one and write it down.',
  'settings.server.archive.passphraseRepeat': 'Archive passphrase again',
  'settings.server.archive.passphraseWarning': 'The passphrase is needed to restore the archive and cannot be recovered.',
  'settings.server.archive.passwordMissing': 'Enter your account password.',
  'settings.server.archive.passphraseShort': 'The passphrase must be at least {min} characters long.',
  'settings.server.archive.passphraseLong': 'The passphrase can be at most {max} characters long.',
  'settings.server.archive.passphraseMismatch': 'The two passphrases are not the same.',
  'settings.server.archive.submit': 'Prepare archive',
  'settings.server.archive.preparing': 'Preparing the archive. This can take a minute - keep this page open.',
  'settings.server.archive.ready': 'The archive {name} ({size}) is ready. Download it now with the command below.',
  'settings.server.archive.busy': 'An archive is being prepared right now.',
  'settings.server.archive.nextAt': 'The next archive can be prepared from {time}.',
  // Deletion request by e-mail (src/pages/settings/DeletionRequest.tsx, docs/android-tasks/ADMIN-TOOL.md item 3): the card builds two commands and sends nothing
  'settings.server.deletion.title': 'Deletion request by e-mail',
  'settings.server.deletion.intro':
    'For someone who cannot sign in and asks by e-mail to have their account deleted. The app itself cannot look up or delete accounts: type the address here and the card builds two commands for PowerShell on your computer, which work only with your Fly login. Nothing you type here is sent anywhere.',
  'settings.server.deletion.check': 'Check that the request came from the address registered in the account.',
  'settings.server.deletion.email': 'The requester\'s e-mail address',
  'settings.server.deletion.waiting': 'The commands appear here once you type a complete e-mail address.',
  'settings.server.deletion.encoded':
    'This address has characters that PowerShell would change, so the commands carry it encoded (b64:...); the tool decodes it.',
  'settings.server.deletion.find': 'Step 1: find the account',
  'settings.server.deletion.findHint':
    'Paste it into PowerShell and press Enter. It changes nothing: it shows the account\'s username, e-mail address, registration date and diary size.',
  'settings.server.deletion.copyFind': 'Copy the find command',
  'settings.server.deletion.username': 'Username shown by the find command',
  'settings.server.deletion.usernameHint': 'Type it exactly as shown; the delete command then appears below.',
  'settings.server.deletion.usernameInvalid': 'This is not a username: a username has 3 to 32 letters, digits, dots, hyphens or underscores.',
  'settings.server.deletion.delete': 'Step 2: delete the account',
  'settings.server.deletion.deleteHint':
    'Run it only after checking the address. It deletes the account and its diary for good - this cannot be undone. Note the date it prints in your log.',
  'settings.server.deletion.copyDelete': 'Copy the delete command',
  // Files on the Downloads page (src/pages/settings/ServerDownloads.tsx, docs/server-tasks/SERVER-CARD-V2.md A4): the owner publishes and removes installation files
  'settings.server.downloads.title': 'Files on the Downloads page',
  'settings.server.downloads.intro':
    'The installation files that the Downloads page of the website offers for each system, the newest version first - the ones that came with a server update and the ones you uploaded here.',
  'settings.server.downloads.platform': 'System',
  'settings.server.downloads.platform.windows': 'Windows',
  'settings.server.downloads.platform.android': 'Android',
  'settings.server.downloads.platform.mac': 'Mac',
  'settings.server.downloads.version': 'Version',
  'settings.server.downloads.size': 'Size',
  'settings.server.downloads.date': 'Date',
  'settings.server.downloads.source': 'Where it came from',
  'settings.server.downloads.source.image': 'Came with a server update',
  'settings.server.downloads.source.uploaded': 'Uploaded',
  'settings.server.downloads.empty': 'No file for this system yet.',
  'settings.server.downloads.remove': 'Remove',
  'settings.server.downloads.removeName': 'Remove version {version} for {platform}',
  'settings.server.downloads.removeTitle': 'Remove version {version} for {platform}?',
  'settings.server.downloads.removeUploaded': 'The file {file} is deleted from the server and is no longer offered on the Downloads page.',
  'settings.server.downloads.removeImage':
    'The file {file} came with a server update. It is no longer offered on the Downloads page, also after later server updates.',
  'settings.server.downloads.removeAgain': 'You can publish this version again later with "Publish a new version".',
  'settings.server.downloads.removed': 'Version {version} for {platform} was removed from the Downloads page.',
  // When the file being removed is the only one of its system (versions removed earlier do not come back)
  'settings.server.downloads.removeLast':
    'This is the only file for {platform}. After removing it, the Downloads page offers no installation file for {platform} until you publish a new one. Versions removed earlier do not come back.',
  'settings.server.downloads.removedLast': 'The Downloads page now offers no installation file for {platform} until you publish a new one.',
  'settings.server.downloads.emailNotConfigured':
    'No e-mail is sent when a file is published or removed: sending e-mail is not set up (the "E-mail for password reset" card).',
  'settings.server.downloads.emailNoAddress':
    'No e-mail is sent when a file is published or removed: your account has no e-mail address (Settings > Account).',
  'settings.server.downloads.publishTitle': 'Publish a new version',
  'settings.server.downloads.publishIntro':
    'The server gives the file its public name and checks that it really is an installation file for the chosen system before the Downloads page offers it.',
  'settings.server.downloads.limits': 'At least {minMb} MB and at most {maxMb} MB per file. Uploads in the last 24 hours: {usedToday} of {perDay}.',
  'settings.server.downloads.versionHint': 'Three numbers with dots between them. Filled in with the version of this app ({version}).',
  'settings.server.downloads.file': 'Installation file',
  'settings.server.downloads.fileHint': 'A {extension} file.',
  'settings.server.downloads.fileMissing': 'Choose the installation file.',
  'settings.server.downloads.fileWrongType': 'Choose a {extension} file for {platform}.',
  'settings.server.downloads.removeOlder': 'Remove the older versions of this system',
  'settings.server.downloads.removeOlderHint': 'Once the new file is published, the Downloads page no longer offers the older versions of this system.',
  'settings.server.downloads.upload': 'Upload',
  'settings.server.downloads.progress': 'Upload progress',
  'settings.server.downloads.uploading': 'Uploading… {percent}',
  'settings.server.downloads.checking': 'Checking the file…',
  'settings.server.downloads.cancel': 'Cancel the upload',
  'settings.server.downloads.cancelled': 'The upload was cancelled. Nothing was published.',
  'settings.server.downloads.interrupted': 'The upload was interrupted. Check the connection and try again.',
  'settings.server.downloads.passwordAgain': 'To try again, enter your password again: every upload needs it.',
  'settings.server.downloads.busy': 'Another file is being uploaded right now.',
  'settings.server.downloads.published': 'Version {version} for {platform} is now on the Downloads page.',
  'settings.server.downloads.removedOlder': 'Removed from the page at the same time: {versions}.',
  // What happened to the e-mail about an action of an owner card: the files above and the disk below, and a change of
  // the address of the "Contact us" form (the Website card, settings.site.contact.*)
  'settings.server.email.sent': 'An e-mail about it was sent to your account address.',
  'settings.server.email.notConfigured': 'No e-mail was sent about it: sending e-mail is not set up (the "E-mail for password reset" card).',
  'settings.server.email.noAddress': 'No e-mail was sent about it: your account has no e-mail address (Settings > Account).',
  'settings.server.email.failed': 'The e-mail about it could not be sent.',
  // Disk size (src/pages/settings/ServerDisk.tsx, docs/server-tasks/SERVER-CARD-V2.md B3): {cost} arrives formatted as US dollars, {time} as a date and time
  'settings.server.diskSize.title': 'Disk size',
  'settings.server.diskSize.intro':
    'The disk of the server holds every diary and the server archives. You can enlarge it here: first a backup copy (snapshot) of the disk is made, then the disk is enlarged. When sending e-mail is set up, you get an e-mail about every change.',
  'settings.server.diskSize.sizeNow': 'Size now',
  'settings.server.diskSize.used': 'In use',
  'settings.server.diskSize.usedValue': '{used} of {total} ({percent})',
  'settings.server.diskSize.costNow': 'Monthly cost now',
  'settings.server.diskSize.changesLeft': 'Changes left today',
  'settings.server.diskSize.changesLeftValue': '{left} of {max}',
  'settings.server.diskSize.noChangesLeft': 'The disk can be changed at most {max, plural, one {# time} other {# times}} in 24 hours, and no change is left now.',
  'settings.server.diskSize.nextChangeAt': 'The next change can start on {time}.',
  'settings.server.diskSize.atMax': 'The disk already has the largest size this server allows ({max} GB).',
  'settings.server.diskSize.formTitle': 'Enlarge the disk',
  'settings.server.diskSize.newSize': 'New size (GB)',
  'settings.server.diskSize.newSizeHint': 'A whole number from {min} to {max}.',
  'settings.server.diskSize.newSizeInvalid': 'Enter a whole number of GB from {min} to {max}.',
  'settings.server.diskSize.cost': 'Monthly cost of {size} GB: about {cost}.',
  'settings.server.diskSize.onlyGrow': 'The disk can only grow; it cannot be made smaller again.',
  'settings.server.diskSize.enlarge': 'Enlarge',
  'settings.server.diskSize.changeTitle': 'Enlarging from {fromGb} GB to {toGb} GB',
  'settings.server.diskSize.changeStarted': 'Started on {time}.',
  'settings.server.diskSize.step.snapshot': 'Backup copy (snapshot) of the disk',
  'settings.server.diskSize.step.extend': 'Enlarging the disk',
  'settings.server.diskSize.step.use': 'The server uses the new size',
  'settings.server.diskSize.stepState.done': 'done',
  'settings.server.diskSize.stepState.current': 'in progress',
  'settings.server.diskSize.stepState.pending': 'not yet',
  'settings.server.diskSize.stepState.restart': 'after a restart',
  'settings.server.diskSize.stepLine': '{step}: {state}',
  'settings.server.diskSize.state.snapshot':
    'A backup copy (snapshot) of the disk is being made. This can take up to an hour; nothing has been changed yet.',
  'settings.server.diskSize.state.extending': 'The backup copy is ready. The disk is being enlarged.',
  'settings.server.diskSize.state.waiting': 'The disk was enlarged. Waiting until the server sees the new size (at most 2 minutes).',
  'settings.server.diskSize.state.needsRestart': 'The disk was enlarged to {toGb} GB. The server uses the new size only after a restart.',
  'settings.server.diskSize.state.restarting':
    'The server is restarting. The app loses the connection for a moment; this card keeps asking until the server answers again.',
  'settings.server.diskSize.state.done': 'Done: the disk was enlarged from {fromGb} GB to {toGb} GB, and the server uses the new size.',
  'settings.server.diskSize.state.failed': 'Enlarging the disk from {fromGb} GB to {toGb} GB did not succeed.',
  'settings.server.diskSize.restartHint':
    'The server stops for about a minute: everyone using the diary loses the connection meanwhile. If you signed in without "Remember me", you will need to sign in again afterwards.',
  'settings.server.diskSize.restart': 'Restart the server now',
  'settings.server.diskSize.notAnswering': 'The server is not answering right now. The card keeps asking.',
  'settings.server.diskSize.setupCommand': 'Set-up line for PowerShell',
  'settings.server.diskSize.setupHint':
    'Run it once in PowerShell on your own computer. It creates the Fly.io key that enlarging the disk needs, limits it, checks it and stores it on the server - at once (the server restarts for about a minute) or with the next update of the server. The key can read the app, back up and enlarge this disk and change its settings, and start, stop or restart the server; it cannot delete anything. Whoever got hold of it could enlarge the disk beyond the limit of this card, which raises the monthly bill.',
  'settings.server.diskSize.copySetup': 'Copy the set-up line',
  'settings.server.diskSize.historyTitle': 'Changes so far',
  'settings.server.diskSize.historyItem': '{fromGb} GB to {toGb} GB: {state} ({time})',
  'settings.server.diskSize.status.snapshot': 'backup copy being made',
  'settings.server.diskSize.status.extending': 'being enlarged',
  'settings.server.diskSize.status.waiting': 'waiting for the new size',
  'settings.server.diskSize.status.needsRestart': 'waiting for a restart',
  'settings.server.diskSize.status.restarting': 'restarting',
  'settings.server.diskSize.status.done': 'done',
  'settings.server.diskSize.status.failed': 'did not succeed',
  // Required update (src/pages/settings/ServerAppUpdate.tsx, app version 1.1.0): the owner sets per platform the oldest version that may still be used. {version} = a version a.b.c, {platform} = Android, iPhone, Windows or Mac (never translated)
  'settings.server.update.title': 'Required update',
  'settings.server.update.intro': 'Here you decide from which version an app must be updated. Someone with an older version sees one screen that asks to update, and cannot go on until then.',
  'settings.server.update.warning': 'Turn this on only after the store already offers the new version to everyone. If you turn it on earlier, people with the old version are locked out and have nothing to install.',
  'settings.server.update.offline': 'Without a connection the app keeps working; the request to update appears when it reaches the server.',
  'settings.server.update.platform.android': 'Android',
  'settings.server.update.platform.ios': 'iPhone',
  'settings.server.update.platform.windows': 'Windows',
  'settings.server.update.platform.mac': 'Mac',
  'settings.server.update.versionLabel': 'Oldest version that may still be used',
  'settings.server.update.versionHint': 'For example 1.1.0. Empty: no update is required.',
  'settings.server.update.newestHint': 'Newest file on the Downloads page: {version}',
  'settings.server.update.stateOff': 'No update is required',
  'settings.server.update.stateOn': 'Versions older than {version} must update',
  'settings.server.update.save': 'Save',
  'settings.server.update.saveFor': 'Save the rule for {platform}',
  'settings.server.update.turnOff': 'Turn off',
  'settings.server.update.turnOffFor': 'Turn off the rule for {platform}',
  'settings.server.update.saved': 'Saved.',
  'settings.server.update.turnedOff': 'Turned off.',
  'settings.server.update.invalidVersion': 'Write a version such as 1.1.0.',
  'settings.server.update.tooNew': 'This version is newer than the server\'s own ({version}). Nobody has it yet.',
  'settings.server.update.tooOld': 'The oldest version that can be set here is {version}.',
  'settings.server.update.emailNotConfigured': 'No e-mail is sent when a rule is changed: sending e-mail is not set up (the "E-mail for password reset" card).',
  'settings.server.update.emailNoAddress': 'No e-mail is sent when a rule is changed: your account has no e-mail address (Settings > Account).',

  // Website card (src/pages/settings/SiteSection.tsx, docs/server-tasks/SITE-CARD.md): hosted server, its owner only,
  // on the Owner settings page. Three parts: the address written on the website (the settings.site.shown.* keys at the
  // end of this file), where the messages of the website's "Contact us" form arrive, and the files of the Downloads
  // page (the settings.server.downloads.* keys above, shown in this card now). Notes for translators:
  // - "Website" (settings.site.title) is the card's name; the other texts quote it exactly.
  // - "Contact us" is exactly contact.heading of site/content/site-<language>.json: the form's name on the website.
  // - "Files on the Downloads page" is exactly settings.server.downloads.title, and "E-mail for password reset" is
  //   exactly settings.mail.title.
  // - "Cancel the change", quoted inside other sentences, is exactly that button (settings.site.contact.cancelChange).
  //   "Set the form back to the website's address" (settings.site.contact.back) and "Back to the original address"
  //   (settings.site.shown.back) are quoted in server.ts and in settings.site.shown.sendingOff.
  // - "Settings > Account" is settings.title, " > " and settings.account.title: the Account card stays in Settings.
  // - Keep {address} and {published} (e-mail addresses, always shown left to right) at the end of the sentence, after
  //   a colon where the English has one.
  // - In right-to-left languages write "gmail.com", never "@gmail.com", right after a letter of the language: a
  //   leading "@" is a neutral character and jumps to the wrong side.
  // - Address the person as the rest of this catalogue does (the informal form).
  // {date} = a long date; {time} = a clock time on the device; {message} = the server's sentence about a failed e-mail.
  // The Server card's pointer, where the files of the Downloads page used to be (src/pages/settings/ServerSection.tsx)
  'settings.server.siteMoved': 'The files of the Downloads page are now in the "Website" card.',
  'settings.site.title': 'Website',
  'settings.site.intro':
    'The website of Your Personal Diary: the e-mail address written on it, where the messages of its "Contact us" form arrive, and the files of its Downloads page. Only you, as its owner, see this card.',
  'settings.site.refreshed': 'The details of the website were updated.',
  // The "Contact us" form: where its messages arrive now
  'settings.site.contact.title': 'The "Contact us" form',
  'settings.site.contact.arrivesAt': 'The messages of this form arrive at: {address}',
  'settings.site.contact.isPublished': 'This is the address written on the website.',
  'settings.site.contact.isOwn': 'You chose this address on {date}.',
  'settings.site.contact.none':
    'No address is set, so the form cannot deliver messages: everyone who sends one sees a page saying that it was not sent.',
  'settings.site.contact.savedUnreadable':
    'The address you chose could not be read on the server, so the messages of this form go to the address written on the website. To use your address again, change it here.',
  'settings.site.contact.onlyFormNow':
    'Only the messages of this form go there. The website, the privacy policy and the terms of use still show the address written on the website: {published}',
  'settings.site.contact.keepReading':
    'People who write to that address directly - for example to delete an account, or with a question about privacy - still reach it, so keep reading that mailbox too.',
  'settings.site.contact.sendingOff':
    'The form cannot send messages now: sending e-mail is not set up (the "E-mail for password reset" card). Until it is, everyone who sends a message sees a page saying that it was not sent, and the address cannot be changed.',
  'settings.site.contact.formOff':
    'The form is switched off on this server: everyone who sends a message sees a page saying that it was not sent, and nothing is sent. It is switched on again on the server itself (DIARY_CONTACT_FORM; see the runbook).',
  'settings.site.contact.olderServer': 'Changing the address of this form needs a newer version of the server.',
  'settings.site.contact.noAddress':
    'Your account has no e-mail address (Settings > Account), so the e-mail about a change goes only to the original address of the website.',
  // A new address: the form that sends a code to it
  'settings.site.contact.change': 'Change the address of the form',
  'settings.site.contact.formTitle': 'A new address for the form',
  'settings.site.contact.onlyFormNew':
    'Only the messages of this form will go to the new address. The website, the privacy policy and the terms of use keep showing the address written on the website: {published}',
  'settings.site.contact.newAddress': 'New address',
  'settings.site.contact.newAddressHint':
    'Only a Gmail address (ending in @gmail.com). A code is sent to it, and the messages start arriving there only after you type the code here.',
  'settings.site.contact.duty':
    'Choose a Gmail mailbox that only you read, and do not forward its mail to another provider: the privacy policy promises this to the people who write. Messages that already arrived stay where they are; answer them from there.',
  'settings.site.contact.repeat': 'New address again',
  'settings.site.contact.mismatch': 'The two addresses are not the same.',
  'settings.site.contact.invalid': 'Enter a valid e-mail address, for example name@gmail.com.',
  'settings.site.contact.latinOnly':
    'An e-mail address has only English letters, digits and a few signs. Check that the keyboard is set to English.',
  'settings.site.contact.notGmail':
    "Only a Gmail address can be used here: the privacy policy says that the website's mailbox is a Gmail mailbox. Another provider needs a change of the privacy policy first, in a new version of the website.",
  'settings.site.contact.sameAsNow': 'The messages of this form already arrive at this address.',
  'settings.site.contact.noticeHint':
    'After every change, an e-mail about it goes to your account address and to the original address of the website.',
  'settings.site.contact.sendCode': 'Send a code to the new address',
  'settings.site.contact.cancelled': 'No change was made.',
  'settings.site.contact.codeFailed': 'The code could not be sent, so nothing changed. {message}',
  // The change that waits for its code (on every device of the owner)
  'settings.site.contact.pendingTitle': 'Confirm the new address',
  'settings.site.contact.codeSent': 'A code was sent to the new address: {address}',
  'settings.site.contact.codeUntil': 'Type it here by {time}. Until you do, the messages still arrive at the address above.',
  'settings.site.contact.noMail':
    'No e-mail after a few minutes? Look in the spam folder too. If the address is wrong, select "Cancel the change" and start again.',
  'settings.site.contact.pendingNotYou':
    'Did not ask for this change? Select "Cancel the change" and change your password (Settings > Account).',
  'settings.site.contact.resend': 'Send the code again',
  'settings.site.contact.resent': 'The same code was sent again. It works until {time}.',
  'settings.site.contact.cancelChange': 'Cancel the change',
  'settings.site.contact.changeCancelled': 'The change was cancelled. The messages still arrive at the address above.',
  // Results (each followed by the outcome of the e-mail about it: settings.server.email.*, or
  // settings.site.contact.noAddress when the account has no e-mail address and the copy went to the original address
  // of the website)
  'settings.site.contact.changed': 'Done: the messages of this form now arrive at {address}.',
  'settings.site.contact.checkIt': 'To see it work, send yourself a message with the "Contact us" form on the website.',
  'settings.site.contact.publishedTyped':
    'This is the address written on the website, so no code was needed: the messages of this form arrive there again.',
  // Set the form back to the address written on the website (a confirmation dialog with the account password). The
  // two names differ from the buttons of the address written on the website (settings.site.shown.change and .back):
  // both parts are in one card, and a list of buttons reads them side by side.
  'settings.site.contact.back': "Set the form back to the website's address",
  'settings.site.contact.backTitle': "Set the form back to the website's address?",
  'settings.site.contact.backMessage': 'The messages of this form will arrive again at the address written on the website: {published}',
  'settings.site.contact.backConfirm': 'Go back',
  'settings.site.contact.backDone': 'Done: the messages of this form arrive again at the address written on the website: {published}',

  // Owner settings (docs/server-tasks/OWNER-PAGE.md) ----------------------------------------------------------------
  // The page of settings that only the hosted server's owner sees, the pointer card in Settings, the address written
  // on the website (a new part of the Website card) and the Domain card. Notes for translators, for every key below:
  // - Quoted names are exact copies of these keys: "Owner settings" = shell.route.ownerSettings; "Settings" (the menu
  //   item) = shell.nav.settings; "Website" = settings.site.title; "Domain" = settings.domain.title; "Server" =
  //   settings.server.title; "E-mail for password reset" = settings.mail.title; "Contact us" = contact.heading of
  //   site/content/site-<language>.json; "Back to the original address" = settings.site.shown.back; "Check now" =
  //   settings.domain.checkNow.
  // - Keep in English in every language: Your Personal Diary, Gmail, gmail.com, Fly.io, Cloudflare, Let's Encrypt,
  //   PowerShell; DNS, HTTPS, IPv4, IPv6, A, AAAA, CNAME, CAA, TTL, www, @, YES and DIARY_OWNER_ID; and Cloudflare's
  //   own screen words: Domain Registration, DNS, Records, Add record, Type, Name, IPv4 address, IPv6 address, Target,
  //   Proxy status, DNS only, Proxied, TTL, Auto, Save, Import and Export. A translation may come before such a screen
  //   word, with the English in parentheses, as the Hebrew does. No text names a setting by a colour ("grey cloud",
  //   "orange cloud"): the texts use the words Proxied and DNS only.
  // - Keep the placeholders that hold an address, a host or a domain ({published}, {original}, {address}, {host},
  //   {domain}, {name}) at the end of the sentence, after a colon.
  // - In right-to-left languages write "gmail.com", never "@gmail.com", right after a letter of the language.
  // - Write the buttons and the sentences in the style of the rest of this catalogue (its form of address, its button
  //   labels and its dash " - ").
  // The Owner settings page (src/pages/OwnerSettingsPage.tsx) and its pointer card in Settings (the card's title is
  // shell.route.ownerSettings). settings.owner.loadFailed is followed by the button shell.retry ("Try again").
  'settings.owner.intro': 'The settings of the diary server and of its website. Only you, as the owner, see this page.',
  'settings.owner.loadFailed': 'The details of the diary server could not be read.',
  'settings.owner.notOwnerNow':
    'The diary server does not count this account as its owner right now, so there is nothing to show here. The owner is set on the server itself (DIARY_OWNER_ID).',
  'settings.ownerPointer.text':
    'The "E-mail for password reset", "Website", "Domain" and "Server" cards are on the "Owner settings" page, which only you see. It is right after "Settings" in the menu.',
  'settings.ownerPointer.open': 'Open Owner settings',
  // The Website card: the address written on the website (src/pages/settings/SiteShown.tsx), the first part of the
  // card. "The address written on the website" is the phrase of the card's other part (settings.site.contact.*); "the
  // original address" is the one the release wrote into the pages. Keep {published}, {original} and {address} (e-mail
  // addresses, shown left to right) at the end, after a colon. {time} = a clock time on the device.
  // settings.site.contact.otherWaiting is shown in the part of the "Contact us" form. Reused in this part:
  // settings.site.contact.isOwn, .newAddress, .repeat, .mismatch, .invalid, .latinOnly, .duty, .sendCode,
  // .pendingTitle, .codeSent, .noMail, .resend, .resent, .cancelChange, .backConfirm, and settings.server.email.*.
  'settings.site.shown.title': 'The address written on the website',
  'settings.site.shown.now': 'The website shows this address: {published}',
  'settings.site.shown.isOriginal': 'This is the original address of the website.',
  'settings.site.shown.where':
    'It is written on the pages of the website, on the page that says a message was not sent, and in the privacy policy, the terms of use, the support page and the account-deletion page, in all 20 languages.',
  'settings.site.shown.storesKeep':
    'The app pages in Google Play and the Microsoft Store keep showing the original address until you change it there yourself: {original}',
  'settings.site.shown.keepReading':
    'Keep reading the original mailbox too: people who wrote to it before may write to it again, and an e-mail about every change of these addresses goes there.',
  'settings.site.shown.unreadable':
    'The address you chose for the website could not be read on the server, so the website shows its original address. To show your address again, change it here.',
  'settings.site.shown.unavailable':
    'The address written on the website cannot be changed on this server: its pages do not hold the original address (see the runbook).',
  'settings.site.shown.sendingOff':
    'A new address needs a code by e-mail, and sending e-mail is not set up (the "E-mail for password reset" card). "Back to the original address" still works.',
  'settings.site.shown.otherWaiting':
    'A change of the address of the "Contact us" form waits for its code. To change the address written on the website, first confirm or cancel that change.',
  // Shown in the part of the "Contact us" form while a change of the address written on the website waits for its code
  'settings.site.contact.otherWaiting':
    'A change of the address written on the website waits for its code. To change the address of this form, first confirm or cancel that change.',
  // Shown in either part of the card in place of its "Change" button while the change form of the other part is open
  // (the card opens one form at a time); the button comes back when that form closes
  'settings.site.otherFormOpen': 'Another change is open in this card. Finish it or cancel it first.',
  'settings.site.shown.change': 'Change the address written on the website',
  'settings.site.shown.formTitle': 'A new address for the website',
  'settings.site.shown.hint':
    'Only a Gmail address, with only English letters, digits and dots before the "@". A code is sent to it, and the website shows it only after you type the code here.',
  'settings.site.shown.formFollows': 'The messages of the "Contact us" form will arrive at the new address too.',
  'settings.site.shown.formStays': 'The messages of the "Contact us" form keep arriving at the address you chose for the form: {address}',
  'settings.site.shown.notGmailName':
    'Before the "@", a Gmail address has only English letters, digits and dots, with no two dots in a row and no dot at the start or the end.',
  'settings.site.shown.sameAsNow': 'The website already shows this address.',
  'settings.site.shown.codeUntil': 'Type it here by {time}. Until you do, the website keeps showing the address above.',
  'settings.site.shown.changeCancelled': 'The change was cancelled. The website keeps showing the address above.',
  // Results (each followed by the outcome of the e-mail about it, as in the part of the form)
  'settings.site.shown.changed': 'Done: the website now shows this address: {address}',
  'settings.site.shown.changedForm': 'The messages of the "Contact us" form arrive there too.',
  'settings.site.shown.changedFormStays': 'The messages of the "Contact us" form still arrive at the address you chose for the form: {address}',
  'settings.site.shown.checkIt': 'To see it, open a page of the website again, for example the privacy policy: the new address is written there.',
  'settings.site.shown.originalTyped': 'This is the original address of the website, so no code was needed: the website shows it again.',
  // Back to the original address (a confirmation dialog with the account password; its button is settings.site.contact.backConfirm)
  'settings.site.shown.back': 'Back to the original address',
  'settings.site.shown.backTitle': 'Go back to the original address?',
  'settings.site.shown.backMessage': 'The website will show its original address again: {original}',
  'settings.site.shown.backFormFollows': 'The messages of the "Contact us" form will arrive there again too.',
  'settings.site.shown.backDone': 'Done: the website shows its original address again: {original}',
  // The Domain card (src/pages/settings/DomainSection.tsx): an address of the owner's own for the website. Keep
  // Cloudflare's English screen words (above); the Hebrew adds a translation before some of them, with the English in
  // parentheses. {host} is the server's own address (yourpersonaldiary.fly.dev); {domain} and {name} are domain names;
  // {address} is "https://" followed by the domain - keep them at the end, after a colon. {time} is a clock time on the
  // device when the moment is today, and a date and a clock time otherwise (for example "12 December 2026, 14:30"):
  // the sentence must read well with both. {n} and {count} are numbers; {state} is one of the settings.domain.state.*
  // sentences. Reused: shell.sync.action.copied and .copyFailed (Copy), server.site.passwordRequired and
  // .wrongPassword, settings.server.email.* (the e-mail outcome) and shell.retry. In a right-to-left language, put a
  // LEFT-TO-RIGHT MARK (U+200E, written \u200E) right after "https://" in settings.domain.nameHint: without it the line
  // shows "//:https".
  // The frame and the domain key
  'settings.domain.title': 'Domain',
  'settings.domain.intro':
    'An address of your own for the website, for example yourpersonaldiary.app. The apps and the e-mails keep using the address of the server: {host}',
  'settings.domain.olderServer': 'Connecting a domain needs a newer version of the server.',
  'settings.domain.notOnFly': 'This server does not run on Fly.io, so a domain cannot be connected from the app.',
  'settings.domain.key.missing': 'The server has no domain key yet. Make it with the line below; this card then shows the next step by itself.',
  'settings.domain.key.invalid': 'The domain key on the server is not a valid Fly.io key. Make it again with the line below.',
  'settings.domain.key.refused': 'Fly.io refused the domain key: it may have been revoked or have expired. Make it again with the line below.',
  // The group label, the Copy button and the description of the set-up line (its own, not the disk part's)
  'settings.domain.key.setupCommand': 'Set-up line for the domain key',
  'settings.domain.key.copySetup': 'Copy the domain key line',
  'settings.domain.key.hint':
    'Run it once in PowerShell on your own computer. The server then restarts for about a minute, and this card shows the next step by itself.',
  // A paragraph after the set-up line
  'settings.domain.key.risk':
    'The line creates a Fly.io key, limits it, checks it and stores it on the server. The key can read the app and add, check and delete its security certificates; according to the tests at Fly.io, it cannot change anything else. Whoever got hold of it could delete the certificates of your domain (the domain then stops working until it is connected again) or add certificates for other names: the first ten in your Fly.io account are free; each further one costs $0.10 a month, and a wildcard $1 a month, with no limit on their number.',
  // Announced (politely) when the key became ready while the card was open
  'settings.domain.key.readyNow': 'The domain key is ready.',
  // The form that connects a domain
  'settings.domain.connectTitle': 'Connect a domain',
  'settings.domain.before':
    'Buy the domain first, at Cloudflare (Domain Registration), and check there that automatic renewal is on. Then type its name here.',
  'settings.domain.name': 'Domain name',
  'settings.domain.nameHint': 'Without https:// and without www, for example yourpersonaldiary.app',
  'settings.domain.www': 'Also with www in front',
  'settings.domain.connect': 'Connect the domain',
  'settings.domain.error.empty': 'Type the domain name.',
  'settings.domain.error.latinOnly': 'A domain name has only English letters, digits, dots and hyphens. Check that the keyboard is set to English.',
  'settings.domain.error.bad': 'This is not a valid domain name. Compare it with the name you bought.',
  'settings.domain.error.oneWord': 'A domain name has at least two parts with a dot between them, for example yourpersonaldiary.app',
  'settings.domain.error.ip': 'Type the domain name, not a numeric address.',
  'settings.domain.error.ours': 'This name already belongs to the server or cannot be bought. Type the domain you bought.',
  'settings.domain.error.wildcard': 'A name with * cannot be connected here. Type the domain itself.',
  // Announced (politely) when the name typed was cleaned (a scheme, a path, a trailing dot or "www." removed)
  'settings.domain.note.cleaned': 'Only the domain name is used: {name}',
  // Step 1: the records. connectedNow is only announced (politely): after Connect, once the focus is on the step-1
  // heading, or when the records arrive later.
  'settings.domain.connectedNow': 'Fly.io now knows your domain. Next, add the records below at Cloudflare.',
  'settings.domain.wwwFailed': 'Fly.io did not take the name with www yet. Select "Check now" in a few minutes to try again.',
  'settings.domain.step1Title': 'Step 1: add these records at Cloudflare',
  'settings.domain.step1Intro':
    'In Cloudflare, open your domain, then DNS, then Records. For each record below, select "Add record", fill in every field as shown here - Proxy status must say DNS only - and select Save. Every value has its own Copy button.',
  // Shown in step 1 in place of the list while Fly.io has not given the records yet; after a Connect whose answer has
  // no records it is also announced (politely) in place of connectedNow
  'settings.domain.recordsPending': 'Fly.io has not given the records yet. The card asks again by itself and shows them here.',
  // The heading of each record group, and the names of its rows (the values of Proxy status and TTL are "DNS only" and
  // "Auto", in English)
  'settings.domain.record.label': 'Record {n} of {count}',
  'settings.domain.record.type': 'Type',
  'settings.domain.record.name': 'Name',
  'settings.domain.record.apex': '@ means the domain itself: type @ as it is.',
  'settings.domain.record.ipv4': 'IPv4 address',
  'settings.domain.record.ipv6': 'IPv6 address',
  'settings.domain.record.target': 'Target',
  'settings.domain.record.copyName': 'Copy the name of record {n}',
  'settings.domain.record.copyValue': 'Copy the value of record {n}',
  'settings.domain.record.proxy': 'Proxy status',
  'settings.domain.record.ttl': 'TTL',
  'settings.domain.dnsOnly': 'Check in every record that Proxy status says DNS only, not Proxied.',
  // A button after the list: the records as the lines of a zone file, for Cloudflare's Import
  'settings.domain.copyZone': 'Copy the records as a zone file',
  // Step 2: the certificate and the state of each name
  'settings.domain.step2Title': 'Step 2: wait for the security certificate',
  'settings.domain.step2Intro':
    'After you save the records, select "Check now". Getting the certificates usually takes a few minutes; while this card is open, it follows them by itself and says every change.',
  // Announced only (a name, then its new state)
  'settings.domain.status.announce': '{name}: {state}',
  'settings.domain.state.waitingDns': 'Waiting for the records. After you save them, select "Check now".',
  'settings.domain.state.proxied':
    'The name does not point to the server yet. In Cloudflare, set Proxy status of each record of this name to DNS only, not Proxied, and compare its value with the value shown here.',
  'settings.domain.state.wrongAddress': 'The name points to another address. Compare each record of this name with the values shown here.',
  'settings.domain.state.missingAaaa': 'The AAAA record is missing. Fly.io needs it to see that the domain is yours.',
  'settings.domain.state.issuing': 'The records are right. Fly.io is getting the security certificate, usually within a few minutes.',
  'settings.domain.state.ready': 'Ready: the name works with HTTPS.',
  'settings.domain.state.rateLimited': "Let's Encrypt, which issues the certificate, asked to wait until {time}. Nothing to do: Fly.io tries again by itself.",
  'settings.domain.state.stalled':
    'This takes longer than usual. Check the records at Cloudflare, and that their Proxy status is DNS only; if it is still not ready tomorrow, see the runbook.',
  'settings.domain.state.caa': "A CAA record at Cloudflare does not allow Let's Encrypt. Delete that record, or add letsencrypt.org to it.",
  // Fly.io's own English sentence follows (lang="en")
  'settings.domain.state.flyProblem': 'Fly.io reports a problem with this name. Its own words, in English, follow.',
  'settings.domain.state.notApex':
    'This name is a part of a larger domain, so its records would need another name than @. This card connects whole domains only: remove it and type the domain you bought.',
  'settings.domain.state.notAtFly': 'Fly.io does not know this name. Select "Check now" to add it again.',
  'settings.domain.checkedAt': 'Last checked at {time}.',
  'settings.domain.checkNow': 'Check now',
  // Announced (politely)
  'settings.domain.checkWait': 'Fly.io can be asked about this domain again at {time}.',
  'settings.domain.noChange': 'Checked: nothing changed.',
  // Ready ({time} of reached: a hint only, with its date when it is not today)
  'settings.domain.works': 'Your domain works: {address}',
  'settings.domain.copyAddress': 'Copy the address',
  'settings.domain.reached': 'A visit through your domain reached the server at {time}.',
  'settings.domain.rootNote': 'The address opens the website. The apps and the e-mails keep using the address of the server.',
  // Removal (a confirmation dialog with the account password)
  'settings.domain.remove': 'Remove the domain',
  'settings.domain.removeTitle': 'Remove the domain?',
  'settings.domain.removeMessage': 'The server will stop answering at this domain, and its certificates at Fly.io will be deleted: {domain}',
  'settings.domain.removeNote':
    'The domain stays yours at Cloudflare. Connecting the same name more than five times in one week can delay its certificate by days.',
  'settings.domain.removeConfirm': 'Remove',
  'settings.domain.removed':
    'Done: the domain was removed. Now delete its records at Cloudflare (DNS > Records), so that the name cannot later lead to an address the server no longer has.',
  'settings.domain.removedFlyKept':
    "Done: the server no longer answers at the domain. Fly.io could not be reached to delete its certificates; they cost nothing, and they can be deleted later in the Fly.io dashboard. Now delete the domain's records at Cloudflare (DNS > Records), so that the name cannot later lead to an address the server no longer has.",
  // Trouble (notAnswering is announced politely while the server restarts: the card keeps its last view)
  'settings.domain.notAnswering': 'The server does not answer right now; the card keeps asking.',
  'settings.domain.flyUnavailable': 'Fly.io did not answer, so the state below may be old. The card keeps asking.',
  'settings.domain.flyChanged':
    'Fly.io answered in a way this server does not know, so the card cannot add or delete certificates now. A domain that works keeps working (see the runbook).',
};
export default messages;
