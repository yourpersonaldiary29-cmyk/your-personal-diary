/** pt - settings messages. Keys are prefixed 'settings.'; see shared/i18n/index.ts for the syntax. */
const messages: Record<string, string> = {
  // Language card (src/pages/settings/LanguageSection.tsx, src/context/LanguageContext.tsx)
  'settings.language.title': 'Idioma',
  'settings.language.label': 'Idioma da interface',
  'settings.language.hint':
    'Todo o diário muda de imediato para o idioma escolhido. Antes de iniciar sessão, a escolha fica guardada neste dispositivo; depois de iniciar sessão, é guardada na sua conta.',
  'settings.language.changed': 'Idioma atualizado: {language}',
  'settings.language.saveFailed': 'O idioma foi alterado neste dispositivo, mas não foi possível guardá-lo na conta.',

  // Page titles (src/pages/SettingsPage.tsx, BackupPage.tsx)
  'settings.title': 'Definições',
  'settings.backup.pageTitle': 'Cópia de segurança, restauro e exportação',
  'settings.actionCancelled': 'A operação foi cancelada.',

  // Account card (src/pages/settings/AccountSection.tsx, ProfileEditor.tsx, ChangePasswordDialog.tsx)
  'settings.account.title': 'Conta',
  'settings.account.anonymousText':
    'As definições de conta, segurança, lembretes e dados ficam disponíveis depois de iniciar sessão. As preferências de apresentação ficam guardadas neste dispositivo, mesmo sem conta.',
  'settings.account.setEmail': 'Definir',
  'settings.account.setEmailTitle': 'Definir o endereço de e-mail',
  'settings.account.emailSaved': 'O endereço de e-mail foi guardado.',
  'settings.account.editDetails': 'Editar dados',
  'settings.account.editDetailsHint': 'O nome próprio também é usado na saudação no topo do diário.',
  'settings.account.emailPassword': 'A palavra-passe da sua conta',
  'settings.account.emailPasswordHint': 'Necessária para alterar o endereço de e-mail, porque os e-mails para repor a palavra-passe são enviados para ele.',
  'settings.account.profileSaved': 'Os seus dados foram guardados.',
  'settings.account.noChanges': 'Não foi alterado nada.',
  'settings.account.changePassword': 'Alterar a palavra-passe',
  'settings.account.logout': 'Terminar sessão',
  'settings.account.logoutQuestion':
    'Pretende terminar a sessão no diário? Para voltar, terá de introduzir o nome de utilizador e a palavra-passe.',
  'settings.account.oldPassword': 'Palavra-passe atual',
  'settings.account.newPassword': 'Nova palavra-passe',
  'settings.account.confirmNewPassword': 'Confirmar a nova palavra-passe',
  'settings.account.newPasswordHint': 'Pelo menos {min} carateres, com letras e algarismos',
  'settings.account.passwordChanged': 'A palavra-passe foi alterada com sucesso',
  'settings.account.wrongOldPassword': 'A palavra-passe atual está incorreta. Tente novamente.',
  'settings.account.passwordChangeHint': 'Ao alterar a palavra-passe, o diário volta a ser encriptado e a sessão é terminada em todos os outros dispositivos.',
  // Account ID row (hosted server only): the server owner copies it to turn the owner cards on.
  'settings.account.accountId': 'ID da conta',
  'settings.account.copyAccountId': 'Copiar ID da conta',
  'settings.account.accountIdCopied': 'ID da conta copiado',
  'settings.account.accountIdCopyFailed': 'Não foi possível copiar. Selecione o ID da conta e copie-o manualmente.',
  'settings.account.accountIdHint': 'Só o proprietário do servidor precisa disto, para ativar os cartões do proprietário.',

  // Connected devices (src/pages/settings/SessionsList.tsx)
  'settings.devices.title': 'Dispositivos ligados',
  'settings.devices.hint':
    'Todos os dispositivos com sessão iniciada nesta conta neste momento. Ao desligar um dispositivo, a respetiva sessão termina de imediato.',
  'settings.devices.current': 'Este dispositivo',
  'settings.devices.remembered': 'Manter sessão iniciada',
  'settings.devices.unknown': 'Dispositivo sem nome',
  'settings.devices.connectedAt': 'Início de sessão',
  'settings.devices.lastSeen': 'Última atividade',
  'settings.devices.revoke': 'Desligar',
  'settings.devices.revokeName': 'Desligar {device}',
  'settings.devices.none': 'Não há dispositivos ligados.',
  'settings.devices.revoked': 'O dispositivo «{device}» foi desligado.',

  // Display card (src/pages/settings/DisplaySection.tsx)
  'settings.display.title': 'Apresentação',
  'settings.display.theme': 'Tema',
  'settings.display.themeOption.system': 'Igual ao sistema',
  'settings.display.themeOption.light': 'Claro',
  'settings.display.themeOption.dark': 'Escuro',
  'settings.display.themeOption.highContrast': 'Alto contraste',
  'settings.display.themeChanged': 'Tema atualizado: {label}',
  'settings.display.fontScale': 'Tamanho do texto',
  'settings.display.fontScaleOption.small': 'Pequeno ({percent}%)',
  'settings.display.fontScaleOption.normal': 'Normal ({percent}%)',
  'settings.display.fontScaleOption.large': 'Grande ({percent}%)',
  'settings.display.fontScaleOption.veryLarge': 'Muito grande ({percent}%)',
  'settings.display.fontScaleOption.huge': 'Enorme ({percent}%)',
  'settings.display.fontScaleOption.custom': 'Personalizado ({percent}%)',
  'settings.display.fontScaleChanged': 'Tamanho do texto atualizado: {label}',
  'settings.display.reduceMotion': 'Reduzir o movimento',
  'settings.display.reduceMotionHint': 'Desativa as animações e as transições da interface.',
  'settings.display.reduceMotionOn': 'A redução de movimento foi ativada.',
  'settings.display.reduceMotionOff': 'A redução de movimento foi desativada.',
  'settings.display.firstDayOfWeek': 'Primeiro dia da semana',
  'settings.display.sunday': 'Domingo',
  'settings.display.monday': 'Segunda-feira',
  'settings.display.firstDayChanged': 'Primeiro dia da semana atualizado: {label}.',
  'settings.display.anonymousHint': 'As preferências ficam guardadas neste navegador. Depois de iniciar sessão, são guardadas na sua conta.',

  // Security card (src/pages/settings/SecuritySection.tsx)
  'settings.security.title': 'Segurança',
  'settings.security.autoLock': 'Bloqueio automático por inatividade',
  'settings.security.autoLockHint':
    'Decorrido o tempo escolhido, o diário mostra um ecrã de bloqueio e pede a palavra-passe. A sessão mantém-se iniciada.',
  'settings.security.autoLockOff': 'Desativado',
  'settings.security.autoLockChanged': 'Bloqueio automático: {label}',
  'settings.security.lockNow': 'Bloquear agora',
  'settings.security.lockNowHint': 'Também pode bloquear em qualquer momento com Ctrl+L.',

  // Reminders card (src/pages/settings/RemindersSection.tsx)
  'settings.reminders.title': 'Lembretes',
  'settings.reminders.enabled': 'Mostrar lembretes',
  'settings.reminders.hint':
    'Os lembretes são apenas notificações locais, no computador ou no navegador onde o diário está aberto. Nada é enviado para fora.',
  'settings.reminders.hintPhone':
    'Neste telemóvel, o lembrete chega como notificação, mesmo com a aplicação fechada. Os lembretes são criados no próprio telemóvel; nada é enviado para fora.',
  'settings.reminders.explanation':
    'A hora do lembrete de um hábito é definida na página de hábitos, e o lembrete de um evento no próprio evento, no calendário. Enquanto esta opção estiver desativada, não é mostrado nenhum lembrete.',
  'settings.reminders.on': 'Os lembretes foram ativados.',
  'settings.reminders.off': 'Os lembretes foram desativados.',
  'settings.reminders.habitsLink': 'Ir para a página de hábitos',

  // Privacy card (src/pages/settings/PrivacySection.tsx)
  // Link to the privacy policy page of the diary server (src/components/legal/PrivacyPolicyLink.tsx)
  'settings.privacy.policyLink': 'Política de privacidade',
  'settings.privacy.termsLink': 'Termos de utilização',
  'settings.privacy.title': 'Privacidade',
  'settings.privacy.offlineLabel': 'Modo de privacidade offline',
  'settings.privacy.offlineHint':
    'Com esta opção ativada, a própria aplicação não pode abrir nenhuma ligação de rede, exceto ao seu servidor local. Desative-a apenas se utilizar o acesso remoto.',
  'settings.privacy.offlineOn': 'O modo de privacidade offline foi ativado.',
  'settings.privacy.offlineOff': 'O modo de privacidade offline foi desativado.',
  // Data card (src/pages/settings/DataSection.tsx)
  'settings.data.title': 'Dados',
  'settings.data.reassurance': 'Os dados do seu diário são guardados na sua conta pessoal e encriptados de ponta a ponta.',
  'settings.data.seedDemo': 'Carregar dados de exemplo',
  'settings.data.seedDemoTitle': 'Carregamento de dados de exemplo',
  'settings.data.seedDemoMessage':
    'De momento, o diário está vazio. Serão criados cerca de {days} dias de entradas e hábitos fictícios, para que possa ter uma ideia das observações, das estatísticas e da pesquisa. Pode editá-los e eliminá-los como qualquer outra entrada.',
  'settings.data.seedDemoConfirm': 'Carregar',
  'settings.data.seedDemoDone':
    'Foram carregados {entries, plural, one {# entrada} other {# entradas}}, {habits, plural, one {# hábito} other {# hábitos}} e {logs, plural, one {# registo de hábito} other {# registos de hábitos}}.',

  // Delete account card - the last card of the page (src/pages/settings/DeleteAccountSection.tsx)
  'settings.deleteAccount.title': 'Eliminar a conta',
  'settings.deleteAccount.warning':
    'Eliminar a sua conta apaga-a definitivamente, juntamente com o diário, os hábitos, os eventos do calendário e as definições, e termina a sessão em todos os dispositivos. Não é possível restaurá-la. Os ficheiros de cópia de segurança que guardou noutro local não são afetados.',
  'settings.deleteAccount.button': 'Eliminar a conta',
  'settings.deleteAccount.dialogTitle': 'Eliminar a conta «{username}»?',
  'settings.deleteAccount.passwordHint': 'Para confirmar, introduza a palavra-passe da conta.',
  'settings.deleteAccount.understand': 'Compreendo que esta ação não pode ser anulada',
  'settings.deleteAccount.confirm': 'Eliminar a conta definitivamente',
  'settings.deleteAccount.done': 'Todos os dados e a conta foram eliminados.',
  'settings.deleteAccount.wrongPassword': 'A palavra-passe está incorreta. Tente novamente.',
  'settings.deleteAccount.ownerRemote':
    'A sua conta é a proprietária do acesso remoto neste computador. Ao eliminá-la, o acesso remoto é desligado e as respetivas definições (endereço e token do DuckDNS, certificado) são apagadas; a conta mais antiga que restar passa a ser a proprietária e pode configurá-lo de novo.',
  'settings.deleteAccount.ownerMail':
    'A sua conta é a proprietária do e-mail para repor a palavra-passe neste computador. Ao eliminá-la, o envio de e-mails é desligado e as respetivas definições (conta de envio e palavra-passe de app) são apagadas; a conta mais antiga que restar passa a ser a proprietária e pode configurá-lo de novo.',
  'settings.deleteAccount.ownerBoth':
    'A sua conta é a proprietária do acesso remoto e do e-mail para repor a palavra-passe neste computador. Ao eliminá-la, ambos são desligados e as respetivas definições (endereço e token do DuckDNS, certificado, conta de envio e palavra-passe de app) são apagadas; a conta mais antiga que restar passa a ser a proprietária e pode configurá-los de novo.',
  // The owner line on the Your Personal Diary server (hosted mode): its owner is DIARY_OWNER_ID only, and deleting
  // the owner erases the mail settings and the addresses chosen for the website (the address written on it and the
  // address of its "Contact us" form), and promotes nobody (server/src/hosted/owner.ts, server/src/hosted/site-contact.ts,
  // docs/API.md "בעלות"). It names the page exactly as its title: "Owner settings" (shell.route.ownerSettings). A
  // connected domain is not bound to the owner account, so it keeps working (docs/server-tasks/OWNER-PAGE.md, decision
  // I.17); if the Domain card waits for a later version, the sentence "A connected domain keeps working." is left out.
  'settings.deleteAccount.ownerHosted':
    'A sua conta é a proprietária do servidor do diário. Ao eliminá-la, deixam de ser enviados os e-mails para repor a palavra-passe a todas as contas, as mensagens do formulário «Contacte-nos» do site deixam de chegar, e são apagadas as definições do e-mail (conta de envio e palavra-passe de app) e os endereços que escolheu para o site, que volta então a mostrar o endereço original. Um domínio ligado continua a funcionar. Nenhuma outra conta passa a ser a proprietária, por isso ninguém poderá abrir a página «Definições do proprietário» nem preparar um arquivo do servidor. Se se registar novamente, a nova conta terá um novo ID da conta, e será preciso voltar a definir DIARY_OWNER_ID com ele no servidor.',

  // Diagnostics card (src/pages/settings/DiagnosticsSection.tsx, desktop only)
  'settings.diagnostics.title': 'Diagnóstico',
  'settings.diagnostics.hint':
    'Informações técnicas sobre o servidor local que é executado em segundo plano. Úteis se algo não estiver a funcionar.',
  'settings.diagnostics.uiVersion': 'Versão da interface',
  'settings.diagnostics.serverVersion': 'Versão do servidor',
  'settings.diagnostics.port': 'Porta',
  'settings.diagnostics.lanStatus': 'Acesso pela rede',
  'settings.diagnostics.lanOn': 'Ativado',
  'settings.diagnostics.lanOff': 'Desativado',
  'settings.diagnostics.startedAt': 'Iniciado',
  'settings.diagnostics.showServerLog': 'Mostrar o registo do servidor',
  'settings.diagnostics.hideServerLog': 'Ocultar o registo do servidor',
  'settings.diagnostics.serverLog': 'Registo do servidor',
  'settings.diagnostics.serverLogEmpty': 'O registo do servidor está vazio.',
  'settings.diagnostics.serverLogLoaded': 'Registo do servidor carregado: {count, plural, one {# linha} other {# linhas}}.',
  'settings.diagnostics.serverLogFailed': 'Não foi possível ler o registo do servidor.',
  'settings.diagnostics.restartServer': 'Reiniciar o servidor',
  'settings.diagnostics.restartTitle': 'Reinício do servidor',
  'settings.diagnostics.restartMessage':
    'O servidor local será fechado e iniciado novamente, e a interface será recarregada para voltar a ligar-se a ele. Se a opção «Manter sessão iniciada» não estava assinalada, poderá ter de iniciar sessão novamente.',
  'settings.diagnostics.restartConfirm': 'Reiniciar',
  'settings.diagnostics.restarting': 'O servidor está a reiniciar. A interface será recarregada dentro de momentos.',
  'settings.diagnostics.restartFailed': 'Não foi possível reiniciar o servidor.',

  // Data card: phone (LAN) access, desktop only (src/pages/settings/LanAccessSection.tsx)
  'settings.lan.title': 'Acesso a partir do telemóvel na rede de casa',
  'settings.lan.label': 'Acesso a partir do telemóvel na rede de casa',
  'settings.lan.hint':
    'O servidor local passa também a escutar na rede Wi-Fi de casa, para que o mesmo diário possa ser aberto no telemóvel. Os dados nunca saem de casa.',
  'settings.lan.onlyFromComputer':
    'O acesso a partir do telemóvel só pode ser ativado ou desativado no computador onde o diário está instalado.',
  'settings.lan.enabled': 'O acesso a partir do telemóvel foi ativado.',
  'settings.lan.disabled': 'O acesso a partir do telemóvel foi desativado.',
  'settings.lan.ownerOnly': 'Só a conta proprietária deste computador (a primeira conta criada nele) pode ativar ou desativar o acesso pelo telemóvel.',
  'settings.lan.statusOn': 'O acesso pelo telemóvel está ativado.',
  'settings.lan.statusOff': 'O acesso pelo telemóvel está desativado.',
  'settings.lan.confirmTitle': 'Ativar o acesso pelo telemóvel',
  'settings.lan.confirmMessage': 'Os telemóveis e computadores da rede de casa poderão abrir a página de início de sessão do diário. Para confirmar, introduza a palavra-passe da sua conta.',
  'settings.lan.urlsTitle': 'Endereços a abrir no telemóvel',
  'settings.lan.noUrls': 'Não foi encontrado nenhum endereço de rede. Verifique se o computador está ligado ao Wi-Fi e tente novamente.',
  'settings.lan.copy': 'Copiar',
  'settings.lan.copyName': 'Copiar {url}',
  'settings.lan.copied': 'O endereço {url} foi copiado.',
  'settings.lan.copyFailed': 'Não foi possível copiar. Pode selecionar o endereço e copiá-lo manualmente.',
  'settings.lan.instructionsTitle': 'Como ligar a partir do telemóvel',
  'settings.lan.instructions.sameNetwork': 'Verifique se o telemóvel está ligado à mesma rede Wi-Fi que o computador.',
  'settings.lan.instructions.openUrl':
    'Abra um dos endereços acima no navegador do telemóvel e inicie sessão com o mesmo nome de utilizador e a mesma palavra-passe.',
  'settings.lan.instructions.firewall':
    'Na primeira vez, a Firewall do Windows pode pedir autorização: permita o acesso apenas em redes privadas.',
  'settings.lan.instructions.sameServer':
    'O telemóvel vê exatamente o que é feito no computador, porque ambos trabalham com o mesmo servidor local.',

  // Backup page: backup card (src/pages/settings/BackupCreateSection.tsx)
  'settings.backup.title': 'Cópia de segurança',
  'settings.backup.explanation':
    'O ficheiro de cópia de segurança é uma cópia encriptada de todo o diário (entradas, hábitos, eventos do calendário e definições) no formato .mpd. Guarde-o num local seguro, por exemplo num disco externo. Sem a palavra-passe, não pode ser aberto.',
  'settings.backup.ownPassword': 'Outra palavra-passe para a cópia de segurança',
  'settings.backup.ownPasswordHint':
    'Por predefinição, a cópia de segurança é encriptada com a palavra-passe da conta. Pode escolher outra palavra-passe apenas para este ficheiro.',
  'settings.backup.password': 'Palavra-passe da cópia de segurança',
  'settings.backup.passwordConfirm': 'Confirmar a palavra-passe da cópia de segurança',
  'settings.backup.create': 'Criar ficheiro de cópia de segurança',
  'settings.backup.fileFilter': 'Ficheiro de cópia de segurança encriptado',
  'settings.backup.created': 'Cópia de segurança criada: {fileName} ({size}).',

  // Backup page: restore card (src/pages/settings/RestoreSection.tsx)
  'settings.restore.title': 'Restaurar a partir de uma cópia de segurança',
  'settings.restore.explanation':
    'O restauro substitui o diário atual pelo conteúdo do ficheiro de cópia de segurança. A palavra-passe da conta não muda.',
  'settings.restore.pickFile': 'Escolher ficheiro de cópia de segurança',
  'settings.restore.fileField': 'Ficheiro de cópia de segurança',
  'settings.restore.fileHint': 'Um ficheiro .mpd criado nesta página.',
  'settings.restore.chosenFile': 'Ficheiro',
  'settings.restore.fileSize': 'Tamanho',
  'settings.restore.fileStatus': 'Estado',
  'settings.restore.inspecting': 'A verificar o ficheiro…',
  'settings.restore.action': 'Restaurar a partir da cópia de segurança',
  'settings.restore.confirmTitle': 'Restaurar a partir da cópia de segurança?',
  'settings.restore.warning':
    'O diário atual (todas as entradas, hábitos, eventos do calendário e definições) será substituído pelo conteúdo do ficheiro de cópia de segurança. Esta ação não pode ser anulada. Recomenda-se criar primeiro uma cópia de segurança do diário atual.',
  'settings.restore.confirm': 'Restaurar',
  'settings.restore.done':
    'Restauro concluído: {entries, plural, one {# entrada} other {# entradas}} e {habits, plural, one {# hábito} other {# hábitos}}.',
  'settings.restore.needFile': 'Escolha um ficheiro de cópia de segurança',
  'settings.restore.invalidFile': 'O ficheiro escolhido não é um ficheiro de cópia de segurança válido',

  // Backup page: export card (src/pages/settings/ExportSection.tsx)
  'settings.export.title': 'Exportar',
  'settings.export.explanation':
    'A exportação cria um ficheiro legível (não encriptado) com as entradas, por exemplo para ler, imprimir ou usar noutro programa. Guarde-o com o devido cuidado. Em TXT, JSON e PDF, o ficheiro inclui também os eventos do calendário.',
  'settings.export.format': 'Formato',
  'settings.export.formatOption.txt': 'TXT: texto',
  'settings.export.formatOption.csv': 'CSV: tabela',
  'settings.export.formatOption.json': 'JSON: dados completos',
  'settings.export.formatOption.pdf': 'PDF: documento',
  'settings.export.formatHint.txt': 'Um ficheiro de texto simples que abre em qualquer computador ou telemóvel',
  'settings.export.formatHint.csv': 'Para abrir no Excel ou numa folha de cálculo',
  'settings.export.formatHint.json': 'Todos os campos, adequado para passar os dados para outro programa',
  'settings.export.formatHint.pdf': 'Um documento formatado para ler e imprimir',
  'settings.export.filter.txt': 'Ficheiro de texto',
  'settings.export.filter.csv': 'Ficheiro CSV',
  'settings.export.filter.json': 'Ficheiro JSON',
  'settings.export.filter.pdf': 'Documento PDF',
  'settings.export.from': 'Data inicial',
  'settings.export.to': 'Data final',
  'settings.export.rangeHint': 'Deixe em branco para exportar todo o diário.',
  'settings.export.rangeError': 'A data final tem de ser igual ou posterior à data inicial',
  'settings.export.includeHabits': 'Incluir hábitos e registos',
  'settings.export.includeHabitsCsv': 'Um ficheiro CSV contém apenas as entradas. Os hábitos são incluídos em TXT, JSON e PDF.',
  'settings.export.action': 'Exportar',
  'settings.export.done': 'Exportação concluída: {count, plural, one {# entrada} other {# entradas}}.',
  'settings.export.doneWithFile': 'Exportação concluída: {count, plural, one {# entrada} other {# entradas}}. {fileName}',
  'settings.export.downloaded': 'Exportação concluída. O ficheiro {fileName} foi transferido.',

  // Remote access card (src/pages/settings/RemoteAccessSection.tsx; the Privacy card's confirmation in PrivacySection.tsx)
  'settings.remote.title': 'Acesso remoto',
  'settings.remote.intro':
    'Abra o seu diário em qualquer lugar (no telemóvel ou noutro computador) no seu próprio endereço DuckDNS. O diário fica neste computador e nada é enviado para uma nuvem: este computador responde através de uma ligação HTTPS encriptada.',
  'settings.remote.switchLabel': 'Permitir o acesso a partir da internet',
  'settings.remote.switchHint':
    "Desativado por predefinição. Enquanto estiver ativado, este computador contacta o DuckDNS (para manter o seu endereço a apontar para aqui) e o Let's Encrypt (para o certificado de segurança), pelo que o modo de privacidade offline é desativado.",
  'settings.remote.enabled':
    'O acesso remoto foi ativado. A configuração pode demorar cerca de dois minutos; o estado abaixo é atualizado automaticamente.',
  'settings.remote.disabled': 'O acesso remoto foi desativado. O diário já não pode ser aberto a partir da internet.',
  'settings.remote.offlineTurnedOff':
    "O modo de privacidade offline foi desativado, porque o acesso remoto liga-se ao DuckDNS e ao Let's Encrypt.",
  'settings.remote.detailsTitle': 'Dados de ligação',
  'settings.remote.hostname': 'Endereço DuckDNS',
  'settings.remote.hostnameHint': 'O nome que criou em duckdns.org, por exemplo yourpersonaldiary.duckdns.org.',
  'settings.remote.hostnameInvalid':
    'Introduza um nome DuckDNS como yourpersonaldiary.duckdns.org (letras do alfabeto inglês, algarismos e hífenes).',
  'settings.remote.token': 'Token do DuckDNS',
  'settings.remote.tokenHint':
    'Aparece no topo da sua página em duckdns.org depois de iniciar sessão. Fica guardado encriptado neste computador e nunca mais é mostrado.',
  'settings.remote.tokenSaved': 'Há um token guardado. Deixe o campo em branco para o manter ou introduza um novo token para o substituir.',
  'settings.remote.tokenMissing': 'Introduza o seu token do DuckDNS.',
  'settings.remote.tokenInvalid':
    'Um token do DuckDNS tem este aspeto: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx (algarismos e as letras de a a f).',
  'settings.remote.showToken': 'Mostrar o token',
  'settings.remote.publicPort': 'Porta no router',
  'settings.remote.publicPortHint':
    'A porta através da qual a internet chega a este computador. A 443 é a porta HTTPS padrão; altere-a apenas se o seu fornecedor de internet a bloquear.',
  'settings.remote.portInvalid': 'Introduza um número inteiro entre 1 e 65535.',
  'settings.remote.upnp': 'Abrir a porta do router automaticamente (UPnP)',
  'settings.remote.upnpHint':
    'Funciona com a maioria dos routers domésticos. Se não funcionar, as instruções abaixo explicam como abrir a porta manualmente.',
  'settings.remote.save': 'Guardar dados',
  'settings.remote.saved': 'Os dados do acesso remoto foram guardados.',
  'settings.remote.test': 'Testar a ligação',
  'settings.remote.testTitle': 'Resultados do teste de ligação',
  'settings.remote.testDone': 'Teste de ligação concluído: {passed} de {total} verificações bem-sucedidas.',
  'settings.remote.statusTitle': 'Estado',
  'settings.remote.busy': 'A configurar o acesso remoto. Pode demorar cerca de dois minutos; a lista é atualizada automaticamente.',
  'settings.remote.ready': 'O acesso remoto está pronto. O endereço do seu diário: {url}',
  'settings.remote.failed': 'Não foi possível configurar o acesso remoto: {message}',
  'settings.remote.lastError': 'Último problema: {message}',
  'settings.remote.nextRetry': 'Próxima tentativa automática: {time}.',
  'settings.remote.stepAt': 'Atualizado: {time}',
  'settings.remote.state.idle': 'Não iniciado',
  'settings.remote.state.running': 'Em curso',
  'settings.remote.state.ok': 'Concluído',
  'settings.remote.state.error': 'Falhou',
  'settings.remote.state.warning': 'Aviso',
  'settings.remote.state.skipped': 'Ignorado',
  'settings.remote.step.duckdns': 'Endereço DuckDNS',
  'settings.remote.step.certificate': "Certificado de segurança (Let's Encrypt)",
  'settings.remote.step.listener': 'Ligação segura (HTTPS)',
  'settings.remote.step.upnp': 'Porta do router',
  'settings.remote.check.duckdns': 'Atualização do DuckDNS',
  'settings.remote.check.upnp': 'Router (UPnP)',
  'settings.remote.check.dns': 'Resolução do endereço (DNS)',
  'settings.remote.check.https': 'Ligação HTTPS',
  'settings.remote.publicIp': 'Endereço IP público',
  'settings.remote.unknown': 'Desconhecido',
  'settings.remote.certificate': 'Certificado',
  'settings.remote.certificateValid':
    'Válido até {date} ({days, plural, one {falta # dia} other {faltam # dias}}), emitido por {issuer}. É renovado automaticamente.',
  'settings.remote.certificateStaging':
    "Este é um certificado de teste (ambiente de testes do Let's Encrypt); os navegadores vão mostrar um aviso.",
  'settings.remote.noCertificate': 'Ainda não há nenhum certificado.',
  'settings.remote.renew': 'Renovar o certificado',
  'settings.remote.renewStarted': 'A renovação do certificado foi iniciada. Pode demorar cerca de dois minutos.',
  'settings.remote.urlTitle': 'O endereço do seu diário',
  'settings.remote.urlHint': 'Abra este endereço no telemóvel ou em qualquer computador e inicie sessão com o seu nome de utilizador e a sua palavra-passe.',
  'settings.remote.noUrl': 'O endereço aparece aqui quando a ligação segura estiver pronta.',
  'settings.remote.qrLabel': 'Código QR do endereço {url}',
  'settings.remote.qrHint': 'Leia o código com a câmara do telemóvel para abrir o endereço.',
  'settings.remote.instructionsTitle': 'Como funciona e o que é necessário',
  'settings.remote.instructions.account':
    'Crie uma conta gratuita em duckdns.org, adicione um nome (por exemplo, yourpersonaldiary) e copie o token apresentado na página.',
  'settings.remote.instructions.enter':
    'Introduza acima o nome e o token, assinale «Permitir o acesso a partir da internet», escreva a palavra-passe da sua conta e selecione Guardar.',
  'settings.remote.instructions.firstCertificate':
    'O primeiro certificado pode demorar cerca de dois minutos. A lista de estado é atualizada automaticamente.',
  'settings.remote.instructions.keepOn':
    'Mantenha este computador ligado e a aplicação do diário aberta: o diário só está acessível enquanto ambos estiverem a funcionar.',
  'settings.remote.instructions.manualForward':
    'Se não for possível abrir a porta do router automaticamente, abra as definições do router e reencaminhe a porta externa {publicPort} (TCP) para o endereço deste computador, {ip}, porta {port}.',
  'settings.remote.instructions.manualForwardNoIp':
    'Se não for possível abrir a porta do router automaticamente, abra as definições do router e reencaminhe a porta externa {publicPort} (TCP) para este computador (o seu endereço na rede de casa), porta {port}.',
  'settings.remote.instructions.signIn':
    'No telemóvel, abra o endereço e inicie sessão com o seu nome de utilizador e a sua palavra-passe: está lá tudo o que escreveu.',
  'settings.remote.instructions.firewall':
    'Se a Firewall do Windows perguntar se pretende permitir o diary-server.exe (parte do Your Personal Diary), permita-o (pode ser necessária a aprovação de um administrador). Caso contrário, as ligações a partir da internet ficam bloqueadas.',
  'settings.remote.instructions.atHome':
    'Em casa, na mesma rede, o endereço de internet pode não abrir (muitos routers não o suportam). Nesse caso, utilize antes o «Acesso a partir do telemóvel na rede de casa».',
  'settings.remote.privacyNote':
    "Privacidade: as suas entradas ficam neste computador e só viajam, encriptadas, para os dispositivos em que inicia sessão. O DuckDNS fica a conhecer o endereço IP público deste computador e o Let's Encrypt fica a conhecer o nome do seu endereço. Qualquer pessoa que conheça o endereço pode chegar à página de início de sessão, por isso utilize uma palavra-passe forte; várias palavras-passe erradas seguidas bloqueiam os inícios de sessão a partir de outros dispositivos durante 15 minutos (neste computador é sempre possível iniciar sessão). Não é possível criar novas contas através da internet.",
  'settings.remote.offlineConflictTitle': 'Ativar o modo de privacidade offline?',
  'settings.remote.offlineConflictMessage':
    "O modo de privacidade offline não permite as ligações de que o acesso remoto precisa (DuckDNS e Let's Encrypt). Ao ativá-lo, o acesso remoto também é desativado e o diário deixa de poder ser aberto a partir da internet.",
  'settings.remote.offlineConflictConfirm': 'Desativar o acesso remoto',
  'settings.remote.disabledByOffline': 'O acesso remoto foi desativado.',
  'settings.remote.offlineConflictPassword': 'Introduza a palavra-passe da sua conta para desativar o acesso remoto.',
  // Ownership and the locked card (only the account that set remote access up can view or change it).
  'settings.remote.ownerNote':
    'Apenas a sua conta pode ver ou alterar estas definições. As outras contas deste computador não veem este cartão.',
  'settings.remote.setupOwnerNote':
    'A conta que guardar estas definições passa a ser a única conta deste computador que as pode ver ou alterar.',
  'settings.remote.currentTitle': 'Definições atuais',
  'settings.remote.summary.state': 'Acesso remoto',
  'settings.remote.summary.on': 'Ativado',
  'settings.remote.summary.off': 'Desativado',
  'settings.remote.summary.tokenSaved': 'Guardado (encriptado, nunca é mostrado)',
  'settings.remote.summary.upnp': 'Abertura da porta do router',
  'settings.remote.summary.upnpAuto': 'Automática (UPnP)',
  'settings.remote.summary.upnpManual': 'Manual, nas definições do router',
  'settings.remote.lockedHint':
    'As definições estão bloqueadas. Para as alterar, selecione «Alterar definições» e introduza a palavra-passe da sua conta.',
  'settings.remote.change': 'Alterar definições',
  'settings.remote.unlockTitle': 'Alterar as definições do acesso remoto',
  'settings.remote.unlockMessage':
    'Para proteger o seu diário, introduza a palavra-passe da sua conta antes de alterar a partir de onde e de que forma pode ser acedido pela internet.',
  'settings.remote.unlocked': 'As definições podem ser editadas. Altere os dados e selecione Guardar.',
  'settings.remote.editCancelled': 'Não foram feitas alterações. As definições voltaram a ficar bloqueadas.',
  'settings.remote.savedLocked': 'As definições do acesso remoto foram guardadas e voltaram a ficar bloqueadas.',
  'settings.remote.password': 'A palavra-passe da sua conta',
  'settings.remote.passwordHint': 'Necessária para guardar. A partir daí, só esta conta poderá ver ou alterar o acesso remoto.',
  'settings.remote.passwordMissing': 'Introduza a palavra-passe da sua conta.',
  'settings.remote.wrongPassword': 'A palavra-passe está incorreta.',
  // E-mail for password reset (src/pages/settings/MailSection.tsx; owner-only, locked after setup, like remote access).
  'settings.mail.title': 'E-mail para repor a palavra-passe',
  'settings.mail.intro':
    'Quando alguém se esquece da palavra-passe, o diário envia-lhe por e-mail uma ligação e um código para escolher uma nova. Para isso, o diário precisa de uma conta de e-mail a partir da qual enviar, por exemplo o endereço Gmail que criou para o diário.',
  'settings.mail.ownerNote':
    'Apenas a sua conta pode ver ou alterar estas definições. As outras contas deste computador não veem este cartão.',
  // The Mail card on a hosted server (MailSettingsView.hostedRule; docs/server-tasks/OWNER-PAGE.md B.13): one of these
  // two paragraphs, right after the owner note. Translator note: {address} is the website's original address (an
  // e-mail address, shown left to right): keep it at the end, after the colon.
  'settings.mail.hostedRule':
    'Cada alteração aqui é comunicada por e-mail para o endereço da sua conta e para o endereço original do site. Neste servidor, o e-mail só é enviado através do Gmail, e apenas a partir do endereço original do site: {address}',
  // The same, when the release has no original address (only the Gmail rule applies)
  'settings.mail.hostedRuleGmail':
    'Neste servidor, o e-mail só é enviado através do Gmail. Cada alteração aqui é comunicada por e-mail para o endereço da sua conta.',
  'settings.mail.setupOwnerNote':
    'A conta que guardar estas definições passa a ser a única conta deste computador que as pode ver ou alterar.',
  'settings.mail.switchLabel': 'Enviar e-mails de reposição da palavra-passe',
  'settings.mail.switchHint':
    'Enquanto esta opção estiver ativada, o diário liga-se ao servidor de e-mail apenas para enviar e-mails de reposição da palavra-passe e e-mails de teste.',
  'settings.mail.detailsTitle': 'Conta de envio',
  'settings.mail.address': 'Endereço Gmail',
  'settings.mail.addressHint':
    'Os e-mails são enviados a partir deste endereço, com o nome de remetente «Your Personal Diary».',
  'settings.mail.addressInvalid': 'Introduza um endereço de e-mail válido.',
  'settings.mail.appPassword': 'Palavra-passe de app',
  'settings.mail.appPasswordHint':
    'A palavra-passe de app de 16 letras que a Google criou para o diário, e não a sua palavra-passe normal do Gmail. Os espaços não importam.',
  'settings.mail.appPasswordSaved':
    'Está guardada uma palavra-passe de app (encriptada, nunca é mostrada). Deixe o campo vazio para a manter.',
  'settings.mail.appPasswordMissing': 'Introduza a palavra-passe de app.',
  'settings.mail.appPasswordGmail':
    'Uma palavra-passe de app do Gmail tem 16 letras. A sua palavra-passe normal do Gmail não funciona aqui.',
  'settings.mail.advanced': 'Avançado: servidor de e-mail',
  'settings.mail.host': 'Servidor de envio (SMTP)',
  'settings.mail.hostHint': 'Para o Gmail: smtp.gmail.com',
  'settings.mail.hostInvalid': 'Introduza o nome do servidor de e-mail, por exemplo smtp.gmail.com.',
  'settings.mail.port': 'Porta',
  'settings.mail.portHint': '465 com SSL/TLS, 587 com STARTTLS',
  'settings.mail.portInvalid': 'Introduza um número de porta de 1 a 65535.',
  'settings.mail.security': 'Encriptação',
  'settings.mail.security.tls': 'SSL/TLS (normalmente porta 465)',
  'settings.mail.security.starttls': 'STARTTLS (normalmente porta 587)',
  'settings.mail.password': 'A palavra-passe da sua conta',
  'settings.mail.passwordHint':
    'A palavra-passe da sua conta do diário. Necessária para guardar; a partir daí, só esta conta poderá ver ou alterar estas definições.',
  'settings.mail.passwordMissing': 'Introduza a palavra-passe da sua conta.',
  'settings.mail.wrongPassword': 'A palavra-passe está incorreta.',
  'settings.mail.saved': 'As definições de e-mail foram guardadas.',
  'settings.mail.savedLocked': 'As definições de e-mail foram guardadas e bloqueadas.',
  'settings.mail.enabled':
    'O envio de e-mails de reposição da palavra-passe está ativado. Selecione «Enviar e-mail de teste» para o verificar.',
  'settings.mail.disabled': 'O envio de e-mails de reposição da palavra-passe está desativado.',
  'settings.mail.notReady':
    'Ainda não é possível enviar e-mails: os dados estão incompletos. Selecione «Alterar definições» para os completar.',
  'settings.mail.currentTitle': 'Definições atuais',
  'settings.mail.summary.state': 'Envio de e-mails de reposição',
  'settings.mail.summary.on': 'Ativado',
  'settings.mail.summary.off': 'Desativado',
  'settings.mail.summary.address': 'Enviado a partir de',
  'settings.mail.summary.appPassword': 'Palavra-passe de app',
  'settings.mail.summary.appPasswordSaved': 'Guardada (encriptada, nunca é mostrada)',
  'settings.mail.summary.server': 'Servidor de e-mail',
  'settings.mail.summary.serverValue': '{host}, porta {port}, {security}',
  'settings.mail.lockedHint':
    'As definições estão bloqueadas. Para as alterar, selecione «Alterar definições» e introduza a palavra-passe da sua conta.',
  'settings.mail.change': 'Alterar definições',
  'settings.mail.unlockTitle': 'Alterar as definições de e-mail',
  'settings.mail.unlockMessage':
    'Para proteger o seu diário, introduza a palavra-passe da sua conta antes de alterar a conta a partir da qual o diário envia e-mails.',
  'settings.mail.unlocked': 'As definições podem ser editadas. Altere os dados e selecione Guardar.',
  'settings.mail.editCancelled': 'Não foram feitas alterações. As definições voltaram a ficar bloqueadas.',
  'settings.mail.test': 'Enviar e-mail de teste',
  'settings.mail.testHint': 'Envia um e-mail curto para o seu próprio endereço: {email}.',
  'settings.mail.testNoEmail':
    'A sua conta ainda não tem endereço de e-mail. Adicione um em Definições > Conta para receber o e-mail de teste.',
  'settings.mail.testSent':
    'Foi enviado um e-mail de teste para {email}. Verifique a caixa de entrada (e a pasta de spam).',
  'settings.mail.testFailed': 'Não foi possível enviar o e-mail de teste. {message}',
  'settings.mail.instructionsTitle': 'Como obter uma palavra-passe de app do Gmail',
  'settings.mail.instructions.signIn':
    'Inicie sessão em myaccount.google.com com a conta Gmail a partir da qual o diário vai enviar.',
  'settings.mail.instructions.twoStep':
    'Abra «Segurança» e ative a validação em dois passos. A Google só oferece palavras-passe de apps a contas com validação em dois passos.',
  'settings.mail.instructions.create':
    'Abra myaccount.google.com/apppasswords (ou procure «Palavras-passe de apps» na sua Conta Google), escreva um nome como «Your Personal Diary» e selecione «Criar».',
  'settings.mail.instructions.copy':
    'A Google mostra uma única vez uma palavra-passe de 16 letras. Escreva-a aqui no campo «Palavra-passe de app» (os espaços não importam), introduza a palavra-passe da sua conta e selecione «Guardar».',
  'settings.mail.instructions.test': 'Selecione «Enviar e-mail de teste» e confirme que chega à sua caixa de entrada.',
  'settings.mail.whyAppPassword':
    'Porquê uma palavra-passe de app? A Google recusa a palavra-passe normal do Gmail em programas de e-mail, por isso ela não funciona aqui. Uma palavra-passe de app só pode ser usada para e-mail e pode revogá-la na sua Conta Google a qualquer momento.',
  'settings.mail.privacyNote':
    'A palavra-passe de app é guardada encriptada neste computador e nunca volta a ser mostrada. Os e-mails contêm apenas a ligação e o código de reposição, nunca nada do seu diário.',

  // Your Personal Diary server (src/pages/settings/PrivacySection.tsx; the published apps, the web UI it serves)
  'settings.hosted.reassurance': 'O seu diário é guardado no servidor Your Personal Diary e encriptado com a sua palavra-passe.',
  'settings.hosted.serverAddress': 'Servidor do diário: {host}',
  'settings.hosted.offlineHint': 'Com esta opção ativada, a própria aplicação não pode abrir nenhuma ligação de rede, exceto ao servidor do diário.',
  // Server card (src/pages/settings/ServerSection.tsx): hosted server, its owner only (docs/android-tasks/SERVER-CARD.md)
  'settings.server.title': 'Servidor',
  'settings.server.intro': 'O estado do servidor do Your Personal Diary. Apenas o proprietário do servidor vê este cartão.',
  'settings.server.refresh': 'Atualizar',
  'settings.server.refreshed': 'O estado do servidor foi atualizado.',
  'settings.server.version': 'Versão',
  'settings.server.uptime': 'Tempo em funcionamento',
  'settings.server.accounts': 'Contas',
  'settings.server.accountsValue': '{count} de um máximo de {max}',
  'settings.server.registrations': 'Contas novas nas últimas 24 horas',
  'settings.server.disk': 'Disco',
  'settings.server.diskValue': '{used} usados, {free} livres ({percent})',
  'settings.server.diskLow':
    'Só {percent} do disco está livre. Aumente o disco em breve («Tamanho do disco», mais abaixo): quando o disco fica cheio, deixa de ser possível guardar alterações.',
  // "Enough for" row (ServerStatus.capacity, 2026-11-13): {count} picks the plural form; {users}, {atQuota} and {max} arrive formatted with the grouping of the language
  'settings.server.capacity': 'Suficiente para',
  'settings.server.capacityValue':
    'Cerca de {count, plural, one {{users} utilizador} many {{users} de utilizadores} other {{users} utilizadores}} (a escrever todos os dias durante dois a três anos); pelo menos {atQuota} mesmo que cada diário esgote a quota de {quota}',
  'settings.server.capacityValueNoQuota':
    'Cerca de {count, plural, one {{users} utilizador} many {{users} de utilizadores} other {{users} utilizadores}} (a escrever todos os dias durante dois a três anos)',
  'settings.server.capacityHint':
    'Como é calculado: cada conta ocupa no disco cerca de {copies, plural, one {# vez} other {# vezes}} o tamanho do seu diário (o diário e a sua cópia de segurança, e ambos outra vez em cada um dos dois arquivos do servidor), {percent} do disco fica livre e cada diário conta como {size}. Hoje o diário médio tem {average}.',
  'settings.server.capacityHintNoDiaries':
    'Como é calculado: cada conta ocupa no disco cerca de {copies, plural, one {# vez} other {# vezes}} o tamanho do seu diário (o diário e a sua cópia de segurança, e ambos outra vez em cada um dos dois arquivos do servidor), {percent} do disco fica livre e cada diário conta como {size}. Ainda não há diários.',
  'settings.server.capacityNote':
    'O limite de contas ({max}) é superior a esta estimativa. Antes de o número de contas se aproximar da estimativa, aumente o disco («Tamanho do disco», mais abaixo) ou reduza DIARY_MAX_ACCOUNTS (consulte o manual de operações).',
  'settings.server.storage': 'Gravação no disco',
  'settings.server.storageOk': 'Normal',
  'settings.server.storageFailed': 'Com falhas: a gravação está a falhar',
  'settings.server.storageAlert':
    'Neste momento o servidor não consegue gravar alterações no disco. Verifique o espaço livre e o registo (consulte o manual de operações).',
  'settings.server.lastSave': 'Última gravação bem-sucedida',
  'settings.server.noSaveYet': 'Nenhuma desde que o servidor arrancou',
  'settings.server.memory': 'Memória em uso',
  'settings.server.gigabytes': '{value} GB',
  'settings.server.lastArchive': 'Último arquivo do servidor',
  'settings.server.noArchive': 'Ainda nenhum',
  'settings.server.archiveDueNone': 'Ainda não existe nenhum arquivo do servidor. Prepare um abaixo e transfira-o para o seu computador.',
  'settings.server.archiveDueOld':
    'O último arquivo do servidor tem mais de {days} dias. Prepare um novo abaixo e transfira-o para o seu computador.',
  'settings.server.archive.title': 'Arquivo do servidor',
  'settings.server.archive.intro':
    'Uma cópia cifrada de todos os dados do servidor, para o restaurar depois de um desastre. É gravada no disco do servidor, que guarda os 2 mais recentes, e depois é transferida para o seu computador com um comando na sua própria janela do PowerShell. Nunca pode ser transferida através do site nem da aplicação.',
  'settings.server.archive.listTitle': 'Arquivos no servidor',
  'settings.server.archive.created': 'Preparado em',
  'settings.server.archive.size': 'Tamanho',
  'settings.server.archive.download': 'Comando de transferência',
  'settings.server.archive.check': 'Comando de verificação',
  'settings.server.archive.copyDownload': 'Copiar o comando de transferência',
  'settings.server.archive.copyCheck': 'Copiar o comando de verificação',
  'settings.server.archive.copied': 'O comando foi copiado.',
  'settings.server.archive.copyFailed': 'Não foi possível copiar. Selecione o comando e copie-o manualmente.',
  'settings.server.archive.stepsTitle': 'Como transferir o arquivo',
  'settings.server.archive.step.open': 'No seu computador, abra o PowerShell na pasta onde quer guardar o ficheiro.',
  'settings.server.archive.step.download': 'Cole o comando de transferência e prima Enter.',
  'settings.server.archive.step.check':
    'Cole o comando de verificação e prima Enter. Tem de mostrar True; caso contrário, transfira o ficheiro novamente.',
  'settings.server.archive.step.keep': 'Guarde o ficheiro offline (por exemplo, num disco externo) e a frase-passe noutro local seguro.',
  'settings.server.archive.prepare': 'Preparar arquivo do servidor',
  'settings.server.archive.formTitle': 'Preparar um novo arquivo',
  'settings.server.archive.password': 'A palavra-passe da sua conta',
  'settings.server.archive.passphrase': 'Frase-passe do arquivo',
  'settings.server.archive.passphraseHint': 'Pelo menos {min} caracteres. Não é a palavra-passe da sua conta: escolha outra e anote-a.',
  'settings.server.archive.passphraseRepeat': 'Repita a frase-passe do arquivo',
  'settings.server.archive.passphraseWarning': 'A frase-passe é necessária para restaurar o arquivo e não pode ser recuperada.',
  'settings.server.archive.passwordMissing': 'Introduza a palavra-passe da sua conta.',
  'settings.server.archive.passphraseShort': 'A frase-passe do arquivo tem de ter pelo menos {min} caracteres.',
  'settings.server.archive.passphraseLong': 'A frase-passe do arquivo pode ter no máximo {max} caracteres.',
  'settings.server.archive.passphraseMismatch': 'As duas frases-passe não são iguais.',
  'settings.server.archive.submit': 'Preparar arquivo',
  'settings.server.archive.preparing': 'A preparar o arquivo. Pode demorar um minuto - mantenha esta página aberta.',
  'settings.server.archive.ready': 'O arquivo {name} ({size}) está pronto. Transfira-o agora com o comando abaixo.',
  'settings.server.archive.busy': 'Está a ser preparado um arquivo neste momento.',
  'settings.server.archive.nextAt': 'O próximo arquivo pode ser preparado a partir das {time}.',
  // Deletion request by e-mail (src/pages/settings/DeletionRequest.tsx, docs/android-tasks/ADMIN-TOOL.md item 3): the card builds two commands and sends nothing
  'settings.server.deletion.title': 'Pedido de eliminação por e-mail',
  'settings.server.deletion.intro':
    'Para quem não consegue iniciar sessão e pede por e-mail que a sua conta seja eliminada. A própria aplicação não pode procurar nem eliminar contas: escreva aqui o endereço e o cartão prepara dois comandos para o PowerShell no seu computador, que só funcionam com o seu início de sessão no Fly. Nada do que escrever aqui é enviado para lado nenhum.',
  'settings.server.deletion.check': 'Verifique se o pedido veio do endereço registado na conta.',
  'settings.server.deletion.email': 'Endereço de e-mail de quem faz o pedido',
  'settings.server.deletion.waiting': 'Os comandos aparecem aqui assim que escrever um endereço de e-mail completo.',
  'settings.server.deletion.encoded':
    'Este endereço tem carateres que o PowerShell alteraria, por isso os comandos levam-no codificado (b64:...); a ferramenta descodifica-o.',
  'settings.server.deletion.find': 'Passo 1: encontrar a conta',
  'settings.server.deletion.findHint':
    'Cole-o no PowerShell e prima Enter. Não altera nada: mostra o nome de utilizador da conta, o endereço de e-mail, a data de registo e o tamanho do diário.',
  'settings.server.deletion.copyFind': 'Copiar o comando de pesquisa',
  'settings.server.deletion.username': 'Nome de utilizador mostrado pelo comando de pesquisa',
  'settings.server.deletion.usernameHint': 'Escreva-o exatamente como foi mostrado; o comando de eliminação aparece então por baixo.',
  'settings.server.deletion.usernameInvalid':
    'Isto não é um nome de utilizador: um nome de utilizador tem de 3 a 32 letras, algarismos, pontos, hífenes ou sublinhados.',
  'settings.server.deletion.delete': 'Passo 2: eliminar a conta',
  'settings.server.deletion.deleteHint':
    'Execute-o só depois de verificar o endereço. Elimina a conta e o diário definitivamente; não é possível anular. Anote no seu registo a data que ele mostra.',
  'settings.server.deletion.copyDelete': 'Copiar o comando de eliminação',
  // Files on the Downloads page, the e-mail lines and Disk size in the Server card (ServerDownloads.tsx, ServerDisk.tsx)
  'settings.server.downloads.title': 'Ficheiros da página Transferências',
  'settings.server.downloads.intro':
    'Os ficheiros de instalação que a página Transferências do site oferece para cada sistema, do mais recente para o mais antigo: os que vieram com uma atualização do servidor e os que carregou aqui.',
  'settings.server.downloads.platform': 'Sistema',
  'settings.server.downloads.platform.windows': 'Windows',
  'settings.server.downloads.platform.android': 'Android',
  'settings.server.downloads.platform.mac': 'Mac',
  'settings.server.downloads.version': 'Versão',
  'settings.server.downloads.size': 'Tamanho',
  'settings.server.downloads.date': 'Data',
  'settings.server.downloads.source': 'Origem',
  'settings.server.downloads.source.image': 'Veio com uma atualização do servidor',
  'settings.server.downloads.source.uploaded': 'Carregado',
  'settings.server.downloads.empty': 'Ainda não há nenhum ficheiro para este sistema.',
  'settings.server.downloads.remove': 'Remover',
  'settings.server.downloads.removeName': 'Remover a versão {version} para {platform}',
  'settings.server.downloads.removeTitle': 'Remover a versão {version} para {platform}?',
  'settings.server.downloads.removeUploaded': 'O ficheiro {file} é eliminado do servidor e deixa de ser oferecido na página Transferências.',
  'settings.server.downloads.removeImage':
    'O ficheiro {file} veio com uma atualização do servidor. Deixa de ser oferecido na página Transferências, também depois de futuras atualizações do servidor.',
  'settings.server.downloads.removeAgain': 'Mais tarde pode voltar a publicar esta versão com «Publicar uma nova versão».',
  'settings.server.downloads.removed': 'A versão {version} para {platform} foi removida da página Transferências.',
  'settings.server.downloads.removeLast':
    'Este é o único ficheiro para {platform}. Depois de o remover, a página Transferências não oferece nenhum ficheiro de instalação para {platform} até publicar um novo. As versões removidas antes não voltam.',
  'settings.server.downloads.removedLast': 'A página Transferências não oferece agora nenhum ficheiro de instalação para {platform} até publicar um novo.',
  'settings.server.downloads.emailNotConfigured':
    'Não é enviado nenhum e-mail quando um ficheiro é publicado ou removido: o envio de e-mail não está configurado (o cartão «E-mail para repor a palavra-passe»).',
  'settings.server.downloads.emailNoAddress':
    'Não é enviado nenhum e-mail quando um ficheiro é publicado ou removido: a sua conta não tem endereço de e-mail (Definições > Conta).',
  'settings.server.downloads.publishTitle': 'Publicar uma nova versão',
  'settings.server.downloads.publishIntro':
    'O servidor dá ao ficheiro o seu nome público e verifica se é mesmo um ficheiro de instalação para o sistema escolhido antes de a página Transferências o oferecer.',
  'settings.server.downloads.limits': 'Pelo menos {minMb} MB e no máximo {maxMb} MB por ficheiro. Carregamentos nas últimas 24 horas: {usedToday} de {perDay}.',
  'settings.server.downloads.versionHint': 'Três números separados por pontos. Vem preenchido com a versão desta aplicação ({version}).',
  'settings.server.downloads.file': 'Ficheiro de instalação',
  'settings.server.downloads.fileHint': 'Um ficheiro {extension}.',
  'settings.server.downloads.fileMissing': 'Escolha o ficheiro de instalação.',
  'settings.server.downloads.fileWrongType': 'Escolha um ficheiro {extension} para {platform}.',
  'settings.server.downloads.removeOlder': 'Remover as versões anteriores deste sistema',
  'settings.server.downloads.removeOlderHint': 'Depois de o novo ficheiro ser publicado, a página Transferências deixa de oferecer as versões anteriores deste sistema.',
  'settings.server.downloads.upload': 'Carregar',
  'settings.server.downloads.progress': 'Progresso do carregamento',
  'settings.server.downloads.uploading': 'A carregar… {percent}',
  'settings.server.downloads.checking': 'A verificar o ficheiro…',
  'settings.server.downloads.cancel': 'Cancelar o carregamento',
  'settings.server.downloads.cancelled': 'O carregamento foi cancelado. Nada foi publicado.',
  'settings.server.downloads.interrupted': 'O carregamento foi interrompido. Verifique a ligação e tente novamente.',
  'settings.server.downloads.passwordAgain': 'Para tentar novamente, introduza outra vez a sua palavra-passe: cada carregamento precisa dela.',
  'settings.server.downloads.busy': 'Neste momento está a ser carregado outro ficheiro.',
  'settings.server.downloads.published': 'A versão {version} para {platform} já está na página Transferências.',
  'settings.server.downloads.removedOlder': 'Removidas da página ao mesmo tempo: {versions}.',
  'settings.server.email.sent': 'Foi enviado um e-mail sobre isto para o endereço da sua conta.',
  'settings.server.email.notConfigured': 'Não foi enviado nenhum e-mail sobre isto: o envio de e-mail não está configurado (o cartão «E-mail para repor a palavra-passe»).',
  'settings.server.email.noAddress': 'Não foi enviado nenhum e-mail sobre isto: a sua conta não tem endereço de e-mail (Definições > Conta).',
  'settings.server.email.failed': 'Não foi possível enviar o e-mail sobre isto.',
  'settings.server.diskSize.title': 'Tamanho do disco',
  'settings.server.diskSize.intro':
    'O disco do servidor guarda todos os diários e os arquivos do servidor. Pode aumentá-lo aqui: primeiro é feita uma cópia de segurança (snapshot) do disco e depois o disco é aumentado. Se o envio de e-mail estiver configurado, recebe um e-mail sobre cada alteração.',
  'settings.server.diskSize.sizeNow': 'Tamanho atual',
  'settings.server.diskSize.used': 'Em uso',
  'settings.server.diskSize.usedValue': '{used} de {total} ({percent})',
  'settings.server.diskSize.costNow': 'Custo mensal atual',
  'settings.server.diskSize.changesLeft': 'Alterações restantes hoje',
  'settings.server.diskSize.changesLeftValue': '{left} de {max}',
  'settings.server.diskSize.noChangesLeft': 'O disco pode ser alterado no máximo {max, plural, one {# vez} other {# vezes}} em 24 horas, e neste momento não resta nenhuma alteração.',
  'settings.server.diskSize.nextChangeAt': 'A próxima alteração pode começar a partir de {time}.',
  'settings.server.diskSize.atMax': 'O disco já tem o tamanho máximo que este servidor permite ({max} GB).',
  'settings.server.diskSize.formTitle': 'Aumentar o disco',
  'settings.server.diskSize.newSize': 'Novo tamanho (GB)',
  'settings.server.diskSize.newSizeHint': 'Um número inteiro de {min} a {max}.',
  'settings.server.diskSize.newSizeInvalid': 'Introduza um número inteiro de GB de {min} a {max}.',
  'settings.server.diskSize.cost': 'Custo mensal de {size} GB: cerca de {cost}.',
  'settings.server.diskSize.onlyGrow': 'O disco só pode crescer; não pode voltar a ser reduzido.',
  'settings.server.diskSize.enlarge': 'Aumentar',
  'settings.server.diskSize.changeTitle': 'Aumento de {fromGb} GB para {toGb} GB',
  'settings.server.diskSize.changeStarted': 'Iniciado em {time}.',
  'settings.server.diskSize.step.snapshot': 'Cópia de segurança (snapshot) do disco',
  'settings.server.diskSize.step.extend': 'Aumento do disco',
  'settings.server.diskSize.step.use': 'O servidor usa o novo tamanho',
  'settings.server.diskSize.stepState.done': 'concluído',
  'settings.server.diskSize.stepState.current': 'em curso',
  'settings.server.diskSize.stepState.pending': 'ainda não',
  'settings.server.diskSize.stepState.restart': 'após um reinício',
  'settings.server.diskSize.stepLine': '{step}: {state}',
  'settings.server.diskSize.state.snapshot':
    'Está a ser feita uma cópia de segurança (snapshot) do disco. Pode demorar até uma hora; ainda não foi alterado nada.',
  'settings.server.diskSize.state.extending': 'A cópia de segurança está pronta. O disco está a ser aumentado.',
  'settings.server.diskSize.state.waiting': 'O disco foi aumentado. A aguardar que o servidor veja o novo tamanho (no máximo 2 minutos).',
  'settings.server.diskSize.state.needsRestart': 'O disco foi aumentado para {toGb} GB. O servidor só usa o novo tamanho após um reinício.',
  'settings.server.diskSize.state.restarting':
    'O servidor está a reiniciar. A aplicação perde a ligação por um momento; este cartão continua a perguntar até o servidor voltar a responder.',
  'settings.server.diskSize.state.done': 'Concluído: o disco foi aumentado de {fromGb} GB para {toGb} GB e o servidor usa o novo tamanho.',
  'settings.server.diskSize.state.failed': 'Não foi possível aumentar o disco de {fromGb} GB para {toGb} GB.',
  'settings.server.diskSize.restartHint':
    'O servidor para durante cerca de um minuto: entretanto, todos os que usam o diário perdem a ligação. Se iniciou sessão sem «Manter sessão iniciada», terá de iniciar sessão novamente depois.',
  'settings.server.diskSize.restart': 'Reiniciar o servidor agora',
  'settings.server.diskSize.notAnswering': 'O servidor não está a responder neste momento. O cartão continua a perguntar.',
  'settings.server.diskSize.setupCommand': 'Linha de configuração para o PowerShell',
  'settings.server.diskSize.setupHint':
    'Execute-a uma vez no PowerShell no seu próprio computador. Cria a chave do Fly.io de que o aumento do disco precisa, limita-a, verifica-a e guarda-a no servidor: de imediato (o servidor reinicia durante cerca de um minuto) ou com a próxima atualização do servidor. A chave pode ler a aplicação, fazer cópias de segurança deste disco, aumentá-lo e alterar as suas definições, e iniciar, parar ou reiniciar o servidor; não pode eliminar nada. Quem a obtivesse poderia aumentar o disco para além do limite deste cartão, o que aumenta a fatura mensal.',
  'settings.server.diskSize.copySetup': 'Copiar a linha de configuração',
  'settings.server.diskSize.historyTitle': 'Alterações até agora',
  'settings.server.diskSize.historyItem': '{fromGb} GB para {toGb} GB: {state} ({time})',
  'settings.server.diskSize.status.snapshot': 'a fazer a cópia de segurança',
  'settings.server.diskSize.status.extending': 'a aumentar',
  'settings.server.diskSize.status.waiting': 'a aguardar o novo tamanho',
  'settings.server.diskSize.status.needsRestart': 'a aguardar um reinício',
  'settings.server.diskSize.status.restarting': 'a reiniciar',
  'settings.server.diskSize.status.done': 'concluído',
  'settings.server.diskSize.status.failed': 'sem êxito',
  // Required update (src/pages/settings/ServerAppUpdate.tsx, app version 1.1.0): the owner sets per platform the oldest version that may still be used. {version} = a version a.b.c, {platform} = Android, iPhone, Windows or Mac (never translated)
  'settings.server.update.title': 'Atualização obrigatória',
  'settings.server.update.intro': 'Aqui decide a partir de que versão uma aplicação tem de ser atualizada. Quem tiver uma versão mais antiga vê um único ecrã que pede para atualizar, e não pode continuar até o fazer.',
  'settings.server.update.warning': 'Ative isto só depois de a loja já oferecer a nova versão a todos. Se o ativar antes, quem tem a versão antiga deixa de conseguir entrar e não tem nada para instalar.',
  'settings.server.update.offline': 'Sem ligação, a aplicação continua a funcionar; o pedido para atualizar aparece quando ela chega ao servidor.',
  'settings.server.update.platform.android': 'Android',
  'settings.server.update.platform.ios': 'iPhone',
  'settings.server.update.platform.windows': 'Windows',
  'settings.server.update.platform.mac': 'Mac',
  'settings.server.update.versionLabel': 'Versão mais antiga que ainda pode ser usada',
  'settings.server.update.versionHint': 'Por exemplo 1.1.0. Vazio: não há atualização obrigatória.',
  'settings.server.update.newestHint': 'Ficheiro mais recente na página Transferências: {version}',
  'settings.server.update.stateOff': 'Não há atualização obrigatória',
  'settings.server.update.stateOn': 'As versões anteriores à {version} têm de ser atualizadas',
  'settings.server.update.save': 'Guardar',
  'settings.server.update.saveFor': 'Guardar a regra para {platform}',
  'settings.server.update.turnOff': 'Desativar',
  'settings.server.update.turnOffFor': 'Desativar a regra para {platform}',
  'settings.server.update.saved': 'Guardado.',
  'settings.server.update.turnedOff': 'Desativado.',
  'settings.server.update.invalidVersion': 'Escreva uma versão como 1.1.0.',
  'settings.server.update.tooNew': 'Esta versão é mais recente do que a do servidor ({version}). Ainda ninguém a tem.',
  'settings.server.update.tooOld': 'A versão mais antiga que pode ser definida aqui é a {version}.',
  'settings.server.update.emailNotConfigured': 'Não é enviado nenhum e-mail quando uma regra é alterada: o envio de e-mail não está configurado (o cartão «E-mail para repor a palavra-passe»).',
  'settings.server.update.emailNoAddress': 'Não é enviado nenhum e-mail quando uma regra é alterada: a sua conta não tem endereço de e-mail (Definições > Conta).',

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
  'settings.server.siteMoved': 'Os ficheiros da página Transferências estão agora no cartão «Site».',
  'settings.site.title': 'Site',
  'settings.site.intro':
    'O site do Your Personal Diary: o endereço de e-mail indicado no site, o endereço onde chegam as mensagens do formulário «Contacte-nos» e os ficheiros da página Transferências. Apenas o proprietário do site vê este cartão.',
  'settings.site.refreshed': 'Os dados do site foram atualizados.',
  // The "Contact us" form: where its messages arrive now
  'settings.site.contact.title': 'O formulário «Contacte-nos»',
  'settings.site.contact.arrivesAt': 'As mensagens deste formulário chegam a: {address}',
  'settings.site.contact.isPublished': 'Este é o endereço indicado no site.',
  'settings.site.contact.isOwn': 'Escolheu este endereço em {date}.',
  'settings.site.contact.none':
    'Não há nenhum endereço definido, por isso o formulário não consegue entregar mensagens: quem enviar uma mensagem vê uma página a informar que não foi enviada.',
  'settings.site.contact.savedUnreadable':
    'Não foi possível ler no servidor o endereço que escolheu, por isso as mensagens deste formulário vão para o endereço indicado no site. Para voltar a usar o seu endereço, altere-o aqui.',
  'settings.site.contact.onlyFormNow':
    'Só as mensagens deste formulário vão para lá. O site, a política de privacidade e os termos de utilização continuam a mostrar o endereço indicado no site: {published}',
  'settings.site.contact.keepReading':
    'As mensagens de quem escreve diretamente para esse endereço - por exemplo, para eliminar uma conta ou com uma pergunta sobre privacidade - continuam a chegar lá, por isso continue também a ler essa caixa de correio.',
  'settings.site.contact.sendingOff':
    'O formulário não consegue enviar mensagens agora: o envio de e-mail não está configurado (o cartão «E-mail para repor a palavra-passe»). Enquanto não estiver configurado, quem enviar uma mensagem vê uma página a informar que não foi enviada, e não é possível alterar o endereço.',
  'settings.site.contact.formOff':
    'O formulário está desativado neste servidor: quem enviar uma mensagem vê uma página a informar que não foi enviada, e nada é enviado. Volta a ser ativado no próprio servidor (DIARY_CONTACT_FORM; consulte o manual de operações).',
  'settings.site.contact.olderServer': 'Para alterar o endereço deste formulário, é necessária uma versão mais recente do servidor.',
  'settings.site.contact.noAddress':
    'A sua conta não tem endereço de e-mail (Definições > Conta), por isso o e-mail sobre uma alteração só é enviado para o endereço original do site.',
  // A new address: the form that sends a code to it
  'settings.site.contact.change': 'Alterar o endereço do formulário',
  'settings.site.contact.formTitle': 'Novo endereço para o formulário',
  'settings.site.contact.onlyFormNew':
    'Só as mensagens deste formulário passarão a ir para o novo endereço. O site, a política de privacidade e os termos de utilização continuam a mostrar o endereço indicado no site: {published}',
  'settings.site.contact.newAddress': 'Novo endereço',
  'settings.site.contact.newAddressHint':
    'Apenas um endereço Gmail (terminado em @gmail.com). É enviado um código para esse endereço, e as mensagens só começam a chegar lá depois de introduzir o código aqui.',
  'settings.site.contact.duty':
    'Escolha uma caixa de correio do Gmail que mais ninguém leia e não reencaminhe o correio dela para outro fornecedor: a política de privacidade promete isto a quem escreve. As mensagens que já chegaram ficam onde estão; responda-lhes a partir de lá.',
  'settings.site.contact.repeat': 'Repita o novo endereço',
  'settings.site.contact.mismatch': 'Os dois endereços não são iguais.',
  'settings.site.contact.invalid': 'Introduza um endereço de e-mail válido, por exemplo name@gmail.com.',
  'settings.site.contact.latinOnly':
    'Um endereço de e-mail só tem letras sem acentos (a-z), algarismos e alguns sinais. Retire as letras com acento ou cedilha e verifique o idioma do teclado.',
  'settings.site.contact.notGmail':
    'Aqui só pode ser usado um endereço Gmail: a política de privacidade indica que a caixa de correio do site é uma caixa de correio do Gmail. Outro fornecedor exige primeiro uma alteração da política de privacidade, numa nova versão do site.',
  'settings.site.contact.sameAsNow': 'As mensagens deste formulário já chegam a este endereço.',
  'settings.site.contact.noticeHint':
    'Depois de cada alteração, é enviado um e-mail sobre ela para o endereço da sua conta e para o endereço original do site.',
  'settings.site.contact.sendCode': 'Enviar um código para o novo endereço',
  'settings.site.contact.cancelled': 'Não foi feita nenhuma alteração.',
  'settings.site.contact.codeFailed': 'Não foi possível enviar o código, por isso nada foi alterado. {message}',
  // The change that waits for its code (on every device of the owner)
  'settings.site.contact.pendingTitle': 'Confirmar o novo endereço',
  'settings.site.contact.codeSent': 'Foi enviado um código para o novo endereço: {address}',
  'settings.site.contact.codeUntil': 'Introduza-o aqui até {time}. Enquanto não o fizer, as mensagens continuam a chegar ao endereço acima.',
  'settings.site.contact.noMail':
    'O e-mail não chegou ao fim de alguns minutos? Procure também na pasta de spam. Se o endereço estiver errado, selecione «Cancelar a alteração» e comece de novo.',
  'settings.site.contact.pendingNotYou':
    'Não pediu esta alteração? Selecione «Cancelar a alteração» e altere a sua palavra-passe (Definições > Conta).',
  'settings.site.contact.resend': 'Enviar o código novamente',
  'settings.site.contact.resent': 'O mesmo código foi enviado novamente. É válido até {time}.',
  'settings.site.contact.cancelChange': 'Cancelar a alteração',
  'settings.site.contact.changeCancelled': 'A alteração foi cancelada. As mensagens continuam a chegar ao endereço acima.',
  // Results (each followed by the outcome of the e-mail about it: settings.server.email.*, or
  // settings.site.contact.noAddress when the account has no e-mail address and the copy went to the original address
  // of the website)
  'settings.site.contact.changed': 'Concluído: as mensagens deste formulário chegam agora a {address}.',
  'settings.site.contact.checkIt': 'Para ver se funciona, envie uma mensagem a si próprio com o formulário «Contacte-nos» do site.',
  'settings.site.contact.publishedTyped':
    'Este é o endereço indicado no site, por isso não foi preciso nenhum código: as mensagens deste formulário voltam a chegar lá.',
  // Set the form back to the address written on the website (a confirmation dialog with the account password). The
  // two names differ from the buttons of the address written on the website (settings.site.shown.change and .back):
  // both parts are in one card, and a list of buttons reads them side by side.
  'settings.site.contact.back': 'Repor no formulário o endereço indicado no site',
  'settings.site.contact.backTitle': 'Repor no formulário o endereço indicado no site?',
  'settings.site.contact.backMessage': 'As mensagens deste formulário voltarão a chegar ao endereço indicado no site: {published}',
  'settings.site.contact.backConfirm': 'Voltar',
  'settings.site.contact.backDone': 'Concluído: as mensagens deste formulário voltam a chegar ao endereço indicado no site: {published}',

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
  'settings.owner.intro': 'As definições do servidor do diário e do respetivo site. Apenas o proprietário vê esta página.',
  'settings.owner.loadFailed': 'Não foi possível ler os dados do servidor do diário.',
  'settings.owner.notOwnerNow':
    'Neste momento, o servidor do diário não considera esta conta como a sua proprietária, por isso não há nada para mostrar aqui. O proprietário é definido no próprio servidor (DIARY_OWNER_ID).',
  'settings.ownerPointer.text':
    'Os cartões «E-mail para repor a palavra-passe», «Site», «Domínio» e «Servidor» estão na página «Definições do proprietário», que só é visível para si. Está no menu, logo a seguir a «Definições».',
  'settings.ownerPointer.open': 'Abrir as Definições do proprietário',
  // The Website card: the address written on the website (src/pages/settings/SiteShown.tsx), the first part of the
  // card. "The address written on the website" is the phrase of the card's other part (settings.site.contact.*); "the
  // original address" is the one the release wrote into the pages. Keep {published}, {original} and {address} (e-mail
  // addresses, shown left to right) at the end, after a colon. {time} = a clock time on the device.
  // settings.site.contact.otherWaiting is shown in the part of the "Contact us" form. Reused in this part:
  // settings.site.contact.isOwn, .newAddress, .repeat, .mismatch, .invalid, .latinOnly, .duty, .sendCode,
  // .pendingTitle, .codeSent, .noMail, .resend, .resent, .cancelChange, .backConfirm, and settings.server.email.*.
  'settings.site.shown.title': 'O endereço indicado no site',
  'settings.site.shown.now': 'O site mostra este endereço: {published}',
  'settings.site.shown.isOriginal': 'Este é o endereço original do site.',
  'settings.site.shown.where':
    'Está indicado nas páginas do site, na página que informa que uma mensagem não foi enviada e na política de privacidade, nos termos de utilização, na página de suporte e na página de eliminação de conta, em todos os 20 idiomas.',
  'settings.site.shown.storesKeep':
    'As páginas da aplicação no Google Play e na Microsoft Store continuam a mostrar o endereço original até que seja o próprio a alterá-lo lá: {original}',
  'settings.site.shown.keepReading':
    'Continue também a ler a caixa de correio original: quem lhe escreveu antes pode voltar a escrever-lhe, e para lá vai um e-mail sobre cada alteração destes endereços.',
  'settings.site.shown.unreadable':
    'Não foi possível ler no servidor o endereço que escolheu para o site, por isso o site mostra o endereço original. Para voltar a mostrar o seu endereço, altere-o aqui.',
  'settings.site.shown.unavailable':
    'Não é possível alterar neste servidor o endereço indicado no site: as páginas do site não contêm o endereço original (consulte o manual de operações).',
  'settings.site.shown.sendingOff':
    'Um novo endereço precisa de um código por e-mail, e o envio de e-mail não está configurado (o cartão «E-mail para repor a palavra-passe»). «Voltar ao endereço original» continua a funcionar.',
  'settings.site.shown.otherWaiting':
    'Uma alteração do endereço do formulário «Contacte-nos» está à espera do código. Para alterar o endereço indicado no site, confirme ou cancele primeiro essa alteração.',
  // Shown in the part of the "Contact us" form while a change of the address written on the website waits for its code
  'settings.site.contact.otherWaiting':
    'Uma alteração do endereço indicado no site está à espera do código. Para alterar o endereço deste formulário, confirme ou cancele primeiro essa alteração.',
  // Shown in either part of the card in place of its "Change" button while the change form of the other part is open
  // (the card opens one form at a time); the button comes back when that form closes
  'settings.site.otherFormOpen': 'Está aberta outra alteração neste cartão. Conclua-a ou cancele-a primeiro.',
  'settings.site.shown.change': 'Alterar o endereço indicado no site',
  'settings.site.shown.formTitle': 'Novo endereço para o site',
  'settings.site.shown.hint':
    'Apenas um endereço Gmail, só com letras sem acentos (a-z), algarismos e pontos antes do «@». É enviado um código para esse endereço, e o site só o mostra depois de introduzir o código aqui.',
  'settings.site.shown.formFollows': 'As mensagens do formulário «Contacte-nos» também passarão a chegar ao novo endereço.',
  'settings.site.shown.formStays': 'As mensagens do formulário «Contacte-nos» continuam a chegar ao endereço que escolheu para o formulário: {address}',
  'settings.site.shown.notGmailName':
    'Antes do «@», um endereço Gmail só tem letras sem acentos (a-z), algarismos e pontos, sem dois pontos seguidos e sem ponto no início ou no fim.',
  'settings.site.shown.sameAsNow': 'O site já mostra este endereço.',
  'settings.site.shown.codeUntil': 'Introduza-o aqui até {time}. Enquanto não o fizer, o site continua a mostrar o endereço acima.',
  'settings.site.shown.changeCancelled': 'A alteração foi cancelada. O site continua a mostrar o endereço acima.',
  // Results (each followed by the outcome of the e-mail about it, as in the part of the form)
  'settings.site.shown.changed': 'Concluído: o site mostra agora este endereço: {address}',
  'settings.site.shown.changedForm': 'As mensagens do formulário «Contacte-nos» também chegam lá.',
  'settings.site.shown.changedFormStays': 'As mensagens do formulário «Contacte-nos» continuam a chegar ao endereço que escolheu para o formulário: {address}',
  'settings.site.shown.checkIt': 'Para o ver, abra novamente uma página do site, por exemplo a política de privacidade: o novo endereço está lá indicado.',
  'settings.site.shown.originalTyped': 'Este é o endereço original do site, por isso não foi preciso nenhum código: o site volta a mostrá-lo.',
  // Back to the original address (a confirmation dialog with the account password; its button is settings.site.contact.backConfirm)
  'settings.site.shown.back': 'Voltar ao endereço original',
  'settings.site.shown.backTitle': 'Voltar ao endereço original?',
  'settings.site.shown.backMessage': 'O site voltará a mostrar o endereço original: {original}',
  'settings.site.shown.backFormFollows': 'As mensagens do formulário «Contacte-nos» também voltarão a chegar lá.',
  'settings.site.shown.backDone': 'Concluído: o site volta a mostrar o endereço original: {original}',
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
  'settings.domain.title': 'Domínio',
  'settings.domain.intro':
    'Um endereço próprio para o site, por exemplo yourpersonaldiary.app. As aplicações e os e-mails continuam a usar o endereço do servidor: {host}',
  'settings.domain.olderServer': 'Para ligar um domínio, é necessária uma versão mais recente do servidor.',
  'settings.domain.notOnFly': 'Este servidor não funciona no Fly.io, por isso não é possível ligar um domínio a partir da aplicação.',
  'settings.domain.key.missing': 'O servidor ainda não tem uma chave do domínio. Crie-a com a linha abaixo; depois, este cartão mostra sozinho o passo seguinte.',
  'settings.domain.key.invalid': 'A chave do domínio no servidor não é uma chave válida do Fly.io. Crie-a novamente com a linha abaixo.',
  'settings.domain.key.refused': 'O Fly.io recusou a chave do domínio: pode ter sido revogada ou ter expirado. Crie-a novamente com a linha abaixo.',
  // The group label, the Copy button and the description of the set-up line (its own, not the disk part's)
  'settings.domain.key.setupCommand': 'Linha de configuração da chave do domínio',
  'settings.domain.key.copySetup': 'Copiar a linha da chave do domínio',
  'settings.domain.key.hint':
    'Execute-a uma vez no PowerShell no seu próprio computador. Depois, o servidor reinicia durante cerca de um minuto, e este cartão mostra sozinho o passo seguinte.',
  // A paragraph after the set-up line
  'settings.domain.key.risk':
    'A linha cria uma chave do Fly.io, limita-a, verifica-a e guarda-a no servidor. A chave pode ler a aplicação e adicionar, verificar e eliminar os respetivos certificados de segurança; segundo os testes no Fly.io, não pode alterar mais nada. Quem a obtivesse poderia eliminar os certificados do seu domínio (o domínio deixa então de funcionar até ser ligado novamente) ou adicionar certificados para outros nomes: os dez primeiros na sua conta do Fly.io são gratuitos; cada um a mais custa 0,10 dólares americanos por mês, e um certificado para todos os subdomínios (wildcard) 1 dólar americano por mês, sem limite de quantidade.',
  // Announced (politely) when the key became ready while the card was open
  'settings.domain.key.readyNow': 'A chave do domínio está pronta.',
  // The form that connects a domain
  'settings.domain.connectTitle': 'Ligar um domínio',
  'settings.domain.before':
    'Primeiro, compre o domínio no Cloudflare (Domain Registration) e verifique lá que a renovação automática está ativada. Depois, introduza aqui o nome do domínio.',
  'settings.domain.name': 'Nome do domínio',
  'settings.domain.nameHint': 'Sem https:// e sem www, por exemplo yourpersonaldiary.app',
  'settings.domain.www': 'Também com www à frente',
  'settings.domain.connect': 'Ligar o domínio',
  'settings.domain.error.empty': 'Introduza o nome do domínio.',
  'settings.domain.error.latinOnly': 'Um nome de domínio só tem letras sem acentos (a-z), algarismos, pontos e hífenes. Retire as letras com acento ou cedilha e verifique o idioma do teclado.',
  'settings.domain.error.bad': 'Este não é um nome de domínio válido. Compare-o com o nome que comprou.',
  'settings.domain.error.oneWord': 'Um nome de domínio tem pelo menos duas partes separadas por um ponto, por exemplo yourpersonaldiary.app',
  'settings.domain.error.ip': 'Introduza o nome do domínio, não um endereço numérico.',
  'settings.domain.error.ours': 'Este nome já pertence ao servidor ou não pode ser comprado. Introduza o domínio que comprou.',
  'settings.domain.error.wildcard': 'Não é possível ligar aqui um nome com *. Introduza o próprio domínio.',
  // Announced (politely) when the name typed was cleaned (a scheme, a path, a trailing dot or "www." removed)
  'settings.domain.note.cleaned': 'É usado apenas o nome do domínio: {name}',
  // Step 1: the records. connectedNow is only announced (politely): after Connect, once the focus is on the step-1
  // heading, or when the records arrive later.
  'settings.domain.connectedNow': 'O Fly.io já conhece o seu domínio. A seguir, adicione no Cloudflare os registos abaixo.',
  'settings.domain.wwwFailed': 'O Fly.io ainda não aceitou o nome com www. Para tentar novamente, selecione «Verificar agora» dentro de alguns minutos.',
  'settings.domain.step1Title': 'Passo 1: adicione estes registos no Cloudflare',
  'settings.domain.step1Intro':
    'No Cloudflare, abra o seu domínio, depois DNS e depois Records. Para cada registo abaixo, selecione «Add record», preencha todos os campos como aqui indicado - em Proxy status tem de estar DNS only - e selecione Save. Cada valor tem o seu próprio botão de cópia.',
  // Shown in step 1 in place of the list while Fly.io has not given the records yet; after a Connect whose answer has
  // no records it is also announced (politely) in place of connectedNow
  'settings.domain.recordsPending': 'O Fly.io ainda não forneceu os registos. O cartão volta a perguntar sozinho e mostra-os aqui.',
  // The heading of each record group, and the names of its rows (the values of Proxy status and TTL are "DNS only" and
  // "Auto", in English)
  'settings.domain.record.label': 'Registo {n} de {count}',
  'settings.domain.record.type': 'Tipo (Type)',
  'settings.domain.record.name': 'Nome (Name)',
  'settings.domain.record.apex': '@ significa o próprio domínio: introduza @ tal como está.',
  'settings.domain.record.ipv4': 'Endereço IPv4 (IPv4 address)',
  'settings.domain.record.ipv6': 'Endereço IPv6 (IPv6 address)',
  'settings.domain.record.target': 'Destino (Target)',
  'settings.domain.record.copyName': 'Copiar o nome do registo {n}',
  'settings.domain.record.copyValue': 'Copiar o valor do registo {n}',
  'settings.domain.record.proxy': 'Estado do proxy (Proxy status)',
  'settings.domain.record.ttl': 'TTL',
  'settings.domain.dnsOnly': 'Verifique em cada registo que Proxy status indica DNS only, e não Proxied.',
  // A button after the list: the records as the lines of a zone file, for Cloudflare's Import
  'settings.domain.copyZone': 'Copiar os registos como ficheiro de zona (zone file)',
  // Step 2: the certificate and the state of each name
  'settings.domain.step2Title': 'Passo 2: aguarde o certificado de segurança',
  'settings.domain.step2Intro':
    'Depois de guardar os registos, selecione «Verificar agora». A obtenção dos certificados demora normalmente alguns minutos; enquanto este cartão estiver aberto, acompanha-os sozinho e anuncia cada alteração.',
  // Announced only (a name, then its new state)
  'settings.domain.status.announce': '{name}: {state}',
  'settings.domain.state.waitingDns': 'À espera dos registos. Depois de os guardar, selecione «Verificar agora».',
  'settings.domain.state.proxied':
    'O nome ainda não aponta para o servidor. No Cloudflare, defina o Proxy status de cada registo deste nome como DNS only, e não Proxied, e compare o respetivo valor com o valor aqui indicado.',
  'settings.domain.state.wrongAddress': 'O nome aponta para outro endereço. Compare cada registo deste nome com os valores aqui indicados.',
  'settings.domain.state.missingAaaa': 'Falta o registo AAAA. O Fly.io precisa dele para confirmar que o domínio é seu.',
  'settings.domain.state.issuing': 'Os registos estão corretos. O Fly.io está a obter o certificado de segurança, normalmente em poucos minutos.',
  'settings.domain.state.ready': 'Pronto: o nome funciona com HTTPS.',
  'settings.domain.state.rateLimited': "O Let's Encrypt, que emite o certificado, pediu para aguardar até {time}. Não é preciso fazer nada: o Fly.io volta a tentar sozinho.",
  'settings.domain.state.stalled':
    'Isto está a demorar mais do que o habitual. Verifique os registos no Cloudflare e se o respetivo Proxy status é DNS only; se amanhã ainda não estiver pronto, consulte o manual de operações.',
  'settings.domain.state.caa': "Um registo CAA no Cloudflare não permite o Let's Encrypt. Elimine esse registo ou adicione-lhe letsencrypt.org.",
  // Fly.io's own English sentence follows (lang="en")
  'settings.domain.state.flyProblem': 'O Fly.io indica um problema com este nome. Seguem-se as palavras do próprio Fly.io, em inglês.',
  'settings.domain.state.notApex':
    'Este nome faz parte de um domínio maior, por isso os respetivos registos precisariam de um nome diferente de @. Este cartão só liga domínios completos: remova-o e introduza o domínio que comprou.',
  'settings.domain.state.notAtFly': 'O Fly.io não conhece este nome. Para o adicionar novamente, selecione «Verificar agora».',
  'settings.domain.checkedAt': 'Última verificação: {time}.',
  'settings.domain.checkNow': 'Verificar agora',
  // Announced (politely)
  'settings.domain.checkWait': 'Próxima consulta possível ao Fly.io sobre este domínio: {time}.',
  'settings.domain.noChange': 'Verificado: nada mudou.',
  // Ready ({time} of reached: a hint only, with its date when it is not today)
  'settings.domain.works': 'O seu domínio funciona: {address}',
  'settings.domain.copyAddress': 'Copiar o endereço',
  'settings.domain.reached': 'Chegou ao servidor uma visita através do seu domínio: {time}.',
  'settings.domain.rootNote': 'O endereço abre o site. As aplicações e os e-mails continuam a usar o endereço do servidor.',
  // Removal (a confirmation dialog with the account password)
  'settings.domain.remove': 'Remover o domínio',
  'settings.domain.removeTitle': 'Remover o domínio?',
  'settings.domain.removeMessage': 'O servidor deixará de responder neste domínio, e os respetivos certificados no Fly.io serão eliminados: {domain}',
  'settings.domain.removeNote':
    'O domínio continua a ser seu no Cloudflare. Ligar o mesmo nome mais de cinco vezes numa semana pode atrasar o respetivo certificado vários dias.',
  'settings.domain.removeConfirm': 'Remover',
  'settings.domain.removed':
    'Concluído: o domínio foi removido. Agora elimine os respetivos registos no Cloudflare (DNS > Records), para que o nome não possa levar mais tarde a um endereço que já não pertence ao servidor.',
  'settings.domain.removedFlyKept':
    'Concluído: o servidor já não responde no domínio. Não foi possível contactar o Fly.io para eliminar os respetivos certificados; não custam nada e podem ser eliminados mais tarde no painel do Fly.io. Agora elimine os registos do domínio no Cloudflare (DNS > Records), para que o nome não possa levar mais tarde a um endereço que já não pertence ao servidor.',
  // Trouble (notAnswering is announced politely while the server restarts: the card keeps its last view)
  'settings.domain.notAnswering': 'O servidor não está a responder neste momento; o cartão continua a perguntar.',
  'settings.domain.flyUnavailable': 'O Fly.io não respondeu, por isso o estado abaixo pode estar desatualizado. O cartão continua a perguntar.',
  'settings.domain.flyChanged':
    'O Fly.io respondeu de uma forma que este servidor não conhece, por isso o cartão não pode adicionar nem eliminar certificados por agora. Um domínio que funciona continua a funcionar (consulte o manual de operações).',
};
export default messages;
