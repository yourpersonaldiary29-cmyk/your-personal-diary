/** fr - settings messages. Keys are prefixed 'settings.'; see shared/i18n/index.ts for the syntax. */
const messages: Record<string, string> = {
  // Language card (src/pages/settings/LanguageSection.tsx, src/context/LanguageContext.tsx)
  'settings.language.title': 'Langue',
  'settings.language.label': 'Langue de l’interface',
  'settings.language.hint':
    'Tout le journal passe immédiatement à la langue choisie. Avant la connexion, ce choix est conservé sur cet appareil ; après la connexion, il est enregistré dans votre compte.',
  'settings.language.changed': 'Langue mise à jour : {language}',
  'settings.language.saveFailed': 'La langue a été changée sur cet appareil, mais son enregistrement dans le compte a échoué.',

  // Page titles (src/pages/SettingsPage.tsx, BackupPage.tsx)
  'settings.title': 'Paramètres',
  'settings.backup.pageTitle': 'Sauvegarde, restauration et export',
  'settings.actionCancelled': 'L’opération a été annulée.',

  // Account card (src/pages/settings/AccountSection.tsx, ProfileEditor.tsx, ChangePasswordDialog.tsx)
  'settings.account.title': 'Compte',
  'settings.account.anonymousText':
    'Les paramètres du compte, de sécurité, des rappels et des données sont disponibles après la connexion. Les préférences d’affichage sont conservées sur cet appareil, même sans compte.',
  'settings.account.setEmail': 'Définir',
  'settings.account.setEmailTitle': 'Définir l’adresse e-mail',
  'settings.account.emailSaved': 'L’adresse e-mail a été enregistrée.',
  'settings.account.editDetails': 'Modifier les informations',
  'settings.account.editDetailsHint': 'Le prénom est aussi utilisé dans le message d’accueil en haut du journal.',
  'settings.account.emailPassword': 'Mot de passe de votre compte',
  'settings.account.emailPasswordHint': 'Nécessaire pour changer l’adresse e-mail, car les e-mails de réinitialisation du mot de passe y sont envoyés.',
  'settings.account.profileSaved': 'Vos informations ont été enregistrées.',
  'settings.account.noChanges': 'Aucune modification n’a été apportée.',
  'settings.account.changePassword': 'Changer le mot de passe',
  'settings.account.logout': 'Se déconnecter',
  'settings.account.logoutQuestion': 'Se déconnecter du journal ? Pour revenir, il faudra saisir votre nom d’utilisateur et votre mot de passe.',
  'settings.account.oldPassword': 'Ancien mot de passe',
  'settings.account.newPassword': 'Nouveau mot de passe',
  'settings.account.confirmNewPassword': 'Confirmer le nouveau mot de passe',
  'settings.account.newPasswordHint': 'Au moins {min} caractères, avec des lettres et des chiffres',
  'settings.account.passwordChanged': 'Le mot de passe a bien été changé',
  'settings.account.wrongOldPassword': 'L’ancien mot de passe est incorrect. Veuillez réessayer.',
  'settings.account.passwordChangeHint': 'Changer le mot de passe rechiffre le journal et déconnecte tous les autres appareils.',
  // Account ID row (hosted server only): the server owner copies it to turn the owner cards on.
  'settings.account.accountId': 'Identifiant du compte',
  'settings.account.copyAccountId': 'Copier l’identifiant du compte',
  'settings.account.accountIdCopied': 'Identifiant du compte copié',
  'settings.account.accountIdCopyFailed': 'La copie a échoué. Sélectionnez l’identifiant du compte et copiez-le manuellement.',
  'settings.account.accountIdHint': 'Seul le propriétaire du serveur en a besoin, pour activer les cartes du propriétaire.',

  // Connected devices (src/pages/settings/SessionsList.tsx)
  'settings.devices.title': 'Appareils connectés',
  'settings.devices.hint': 'Tous les appareils actuellement connectés à ce compte. Déconnecter un appareil met fin immédiatement à sa session.',
  'settings.devices.current': 'Cet appareil',
  'settings.devices.remembered': 'Se souvenir de moi',
  'settings.devices.unknown': 'Appareil sans nom',
  'settings.devices.connectedAt': 'Connexion',
  'settings.devices.lastSeen': 'Dernière activité',
  'settings.devices.revoke': 'Déconnecter',
  'settings.devices.revokeName': 'Déconnecter {device}',
  'settings.devices.none': 'Aucun appareil connecté.',
  'settings.devices.revoked': 'L’appareil « {device} » a été déconnecté.',

  // Display card (src/pages/settings/DisplaySection.tsx)
  'settings.display.title': 'Affichage',
  'settings.display.theme': 'Thème',
  'settings.display.themeOption.system': 'Suivre le système',
  'settings.display.themeOption.light': 'Clair',
  'settings.display.themeOption.dark': 'Sombre',
  'settings.display.themeOption.highContrast': 'Contraste élevé',
  'settings.display.themeChanged': 'Thème mis à jour : {label}',
  'settings.display.fontScale': 'Taille du texte',
  'settings.display.fontScaleOption.small': 'Petite ({percent} %)',
  'settings.display.fontScaleOption.normal': 'Normale ({percent} %)',
  'settings.display.fontScaleOption.large': 'Grande ({percent} %)',
  'settings.display.fontScaleOption.veryLarge': 'Très grande ({percent} %)',
  'settings.display.fontScaleOption.huge': 'Immense ({percent} %)',
  'settings.display.fontScaleOption.custom': 'Personnalisée ({percent} %)',
  'settings.display.fontScaleChanged': 'Taille du texte mise à jour : {label}',
  'settings.display.reduceMotion': 'Réduire les animations',
  'settings.display.reduceMotionHint': 'Désactive les animations et les transitions de l’interface.',
  'settings.display.reduceMotionOn': 'Réduction des animations activée.',
  'settings.display.reduceMotionOff': 'Réduction des animations désactivée.',
  'settings.display.firstDayOfWeek': 'Premier jour de la semaine',
  'settings.display.sunday': 'Dimanche',
  'settings.display.monday': 'Lundi',
  'settings.display.firstDayChanged': 'Premier jour de la semaine : {label}.',
  'settings.display.anonymousHint': 'Les préférences sont conservées dans ce navigateur. Après la connexion, elles sont enregistrées dans votre compte.',

  // Security card (src/pages/settings/SecuritySection.tsx)
  'settings.security.title': 'Sécurité',
  'settings.security.autoLock': 'Verrouillage automatique après inactivité',
  'settings.security.autoLockHint': 'Passé le délai choisi, le journal affiche un écran de verrouillage et demande le mot de passe. Votre session reste ouverte.',
  'settings.security.autoLockOff': 'Désactivé',
  'settings.security.autoLockChanged': 'Verrouillage automatique : {label}',
  'settings.security.lockNow': 'Verrouiller maintenant',
  'settings.security.lockNowHint': 'Vous pouvez aussi verrouiller à tout moment avec Ctrl+L.',

  // Reminders card (src/pages/settings/RemindersSection.tsx)
  'settings.reminders.title': 'Rappels',
  'settings.reminders.enabled': 'Afficher les rappels',
  'settings.reminders.hint': 'Les rappels sont uniquement des notifications locales - sur l’ordinateur ou dans le navigateur où le journal est ouvert. Rien n’est envoyé à l’extérieur.',
  'settings.reminders.hintPhone': 'Sur ce téléphone, un rappel arrive sous forme de notification, même quand l’application est fermée. Les rappels sont créés sur le téléphone lui-même ; rien n’est envoyé à l’extérieur.',
  'settings.reminders.explanation': 'L’heure du rappel d’une habitude se règle sur la page des habitudes, et le rappel d’un événement dans l’événement lui-même, dans le calendrier. Tant que cette option est désactivée, aucun rappel n’est affiché.',
  'settings.reminders.on': 'Rappels activés.',
  'settings.reminders.off': 'Rappels désactivés.',
  'settings.reminders.habitsLink': 'Aller à la page des habitudes',

  // Privacy card (src/pages/settings/PrivacySection.tsx)
  // Link to the privacy policy page of the diary server (src/components/legal/PrivacyPolicyLink.tsx)
  'settings.privacy.policyLink': 'Politique de confidentialité',
  'settings.privacy.termsLink': 'Conditions d’utilisation',
  'settings.privacy.title': 'Confidentialité',
  'settings.privacy.offlineLabel': 'Mode confidentialité hors ligne',
  'settings.privacy.offlineHint': 'Lorsqu’il est activé, l’application ne peut ouvrir aucune connexion réseau, sauf vers son propre serveur local. Ne le désactivez que si vous utilisez l’accès à distance.',
  'settings.privacy.offlineOn': 'Mode confidentialité hors ligne activé.',
  'settings.privacy.offlineOff': 'Mode confidentialité hors ligne désactivé.',
  // Data card (src/pages/settings/DataSection.tsx)
  'settings.data.title': 'Données',
  'settings.data.reassurance': 'Les données de votre journal sont conservées dans votre compte personnel et chiffrées de bout en bout.',
  'settings.data.seedDemo': 'Charger des données d’exemple',
  'settings.data.seedDemoTitle': 'Chargement de données d’exemple',
  'settings.data.seedDemoMessage':
    'Le journal est vide pour le moment. Environ {days} jours d’entrées et d’habitudes fictives vont être créés pour vous permettre de découvrir les observations, les statistiques et la recherche. Vous pourrez les modifier et les supprimer comme n’importe quelle autre entrée.',
  'settings.data.seedDemoConfirm': 'Charger',
  'settings.data.seedDemoDone':
    'Données chargées : {entries, plural, one {# entrée} other {# entrées}}, {habits, plural, one {# habitude} other {# habitudes}} et {logs, plural, one {# suivi d’habitude} other {# suivis d’habitudes}}.',

  // Delete account card - the last card of the page (src/pages/settings/DeleteAccountSection.tsx)
  'settings.deleteAccount.title': 'Supprimer le compte',
  'settings.deleteAccount.warning':
    'La suppression de votre compte l’efface définitivement avec son journal, ses habitudes, ses événements du calendrier et ses paramètres, et le déconnecte de tous les appareils. Il ne pourra pas être restauré. Les fichiers de sauvegarde que vous avez enregistrés ailleurs ne sont pas concernés.',
  'settings.deleteAccount.button': 'Supprimer le compte',
  'settings.deleteAccount.dialogTitle': 'Supprimer le compte « {username} » ?',
  'settings.deleteAccount.passwordHint': 'Pour confirmer, saisissez le mot de passe du compte.',
  'settings.deleteAccount.understand': 'Je comprends que cette action est irréversible',
  'settings.deleteAccount.confirm': 'Supprimer définitivement le compte',
  'settings.deleteAccount.done': 'Toutes les données et le compte ont été supprimés.',
  'settings.deleteAccount.wrongPassword': 'Mot de passe incorrect. Veuillez réessayer.',
  'settings.deleteAccount.ownerRemote':
    'Votre compte est le propriétaire de l’accès à distance sur cet ordinateur. Sa suppression désactive l’accès à distance et efface ses paramètres (adresse et jeton DuckDNS, certificat) ; le plus ancien des comptes restants en devient propriétaire et peut le configurer à nouveau.',
  'settings.deleteAccount.ownerMail':
    'Votre compte est le propriétaire de l’e-mail de réinitialisation du mot de passe sur cet ordinateur. Sa suppression désactive l’envoi d’e-mails et efface ses paramètres (compte d’envoi et mot de passe d’application) ; le plus ancien des comptes restants en devient propriétaire et peut le configurer à nouveau.',
  'settings.deleteAccount.ownerBoth':
    'Votre compte est le propriétaire de l’accès à distance et de l’e-mail de réinitialisation du mot de passe sur cet ordinateur. Sa suppression désactive les deux et efface leurs paramètres (adresse et jeton DuckDNS, certificat, compte d’envoi et mot de passe d’application) ; le plus ancien des comptes restants en devient propriétaire et peut les configurer à nouveau.',
  // The owner line on the Your Personal Diary server (hosted mode): its owner is DIARY_OWNER_ID only, and deleting
  // the owner erases the mail settings and the addresses chosen for the website (the address written on it and the
  // address of its "Contact us" form), and promotes nobody (server/src/hosted/owner.ts, server/src/hosted/site-contact.ts,
  // docs/API.md "בעלות"). It names the page exactly as its title: "Owner settings" (shell.route.ownerSettings). A
  // connected domain is not bound to the owner account, so it keeps working (docs/server-tasks/OWNER-PAGE.md, decision
  // I.17); if the Domain card waits for a later version, the sentence "A connected domain keeps working." is left out.
  'settings.deleteAccount.ownerHosted':
    'Votre compte est le propriétaire du serveur du journal. Sa suppression arrête les e-mails de réinitialisation du mot de passe pour tous les comptes et les messages du formulaire « Nous contacter » du site, et efface les paramètres de l’e-mail (compte d’envoi et mot de passe d’application) ainsi que les adresses que vous avez choisies pour le site, qui affiche alors de nouveau son adresse d’origine. Un domaine connecté continue de fonctionner. Aucun autre compte ne devient propriétaire, donc personne ne pourra ouvrir la page « Paramètres du propriétaire » ni préparer une archive du serveur. Si vous vous réinscrivez, votre nouveau compte aura un nouvel identifiant de compte, et il faudra de nouveau le définir comme DIARY_OWNER_ID sur le serveur.',

  // Diagnostics card (src/pages/settings/DiagnosticsSection.tsx, desktop only)
  'settings.diagnostics.title': 'Diagnostic',
  'settings.diagnostics.hint': 'Informations techniques sur le serveur local qui fonctionne en arrière-plan. Utile si quelque chose ne marche pas.',
  'settings.diagnostics.uiVersion': 'Version de l’interface',
  'settings.diagnostics.serverVersion': 'Version du serveur',
  'settings.diagnostics.port': 'Port',
  'settings.diagnostics.lanStatus': 'Accès réseau',
  'settings.diagnostics.lanOn': 'Activé',
  'settings.diagnostics.lanOff': 'Désactivé',
  'settings.diagnostics.startedAt': 'Démarrage',
  'settings.diagnostics.showServerLog': 'Afficher le journal du serveur',
  'settings.diagnostics.hideServerLog': 'Masquer le journal du serveur',
  'settings.diagnostics.serverLog': 'Journal du serveur',
  'settings.diagnostics.serverLogEmpty': 'Le journal du serveur est vide.',
  'settings.diagnostics.serverLogLoaded': 'Journal du serveur chargé : {count, plural, one {# ligne} other {# lignes}}.',
  'settings.diagnostics.serverLogFailed': 'Impossible de lire le journal du serveur.',
  'settings.diagnostics.restartServer': 'Redémarrer le serveur',
  'settings.diagnostics.restartTitle': 'Redémarrage du serveur',
  'settings.diagnostics.restartMessage':
    'Le serveur local va être fermé puis relancé, et l’interface se rechargera pour s’y reconnecter. Si « Se souvenir de moi » n’était pas coché, il faudra peut-être vous reconnecter.',
  'settings.diagnostics.restartConfirm': 'Redémarrer',
  'settings.diagnostics.restarting': 'Le serveur redémarre. L’interface va se recharger dans un instant.',
  'settings.diagnostics.restartFailed': 'Le redémarrage du serveur a échoué.',

  // Data card: phone (LAN) access, desktop only (src/pages/settings/LanAccessSection.tsx)
  'settings.lan.title': 'Accès depuis le téléphone sur le réseau domestique',
  'settings.lan.label': 'Accès depuis le téléphone sur le réseau domestique',
  'settings.lan.hint': 'Le serveur local sera aussi accessible sur le réseau Wi-Fi de la maison, pour ouvrir le même journal depuis le téléphone. Les données ne quittent jamais la maison.',
  'settings.lan.onlyFromComputer': 'L’accès depuis le téléphone ne peut être activé ou désactivé que depuis l’ordinateur sur lequel le journal est installé.',
  'settings.lan.enabled': 'Accès depuis le téléphone activé.',
  'settings.lan.disabled': 'Accès depuis le téléphone désactivé.',
  'settings.lan.ownerOnly': 'Seul le compte propriétaire de cet ordinateur (le premier compte créé dessus) peut activer ou désactiver l’accès depuis le téléphone.',
  'settings.lan.statusOn': 'L’accès depuis le téléphone est activé.',
  'settings.lan.statusOff': 'L’accès depuis le téléphone est désactivé.',
  'settings.lan.confirmTitle': 'Activer l’accès depuis le téléphone',
  'settings.lan.confirmMessage': 'Les téléphones et ordinateurs du réseau domestique pourront ouvrir la page de connexion du journal. Pour confirmer, saisissez le mot de passe de votre compte.',
  'settings.lan.urlsTitle': 'Adresses à ouvrir sur le téléphone',
  'settings.lan.noUrls': 'Aucune adresse réseau n’a été trouvée. Vérifiez que l’ordinateur est connecté au Wi-Fi, puis réessayez.',
  'settings.lan.copy': 'Copier',
  'settings.lan.copyName': 'Copier {url}',
  'settings.lan.copied': 'L’adresse {url} a été copiée.',
  'settings.lan.copyFailed': 'La copie a échoué. Vous pouvez sélectionner l’adresse et la copier manuellement.',
  'settings.lan.instructionsTitle': 'Se connecter depuis le téléphone',
  'settings.lan.instructions.sameNetwork': 'Vérifiez que le téléphone est connecté au même réseau Wi-Fi que l’ordinateur.',
  'settings.lan.instructions.openUrl': 'Ouvrez l’une des adresses ci-dessus dans le navigateur du téléphone et connectez-vous avec le même nom d’utilisateur et le même mot de passe.',
  'settings.lan.instructions.firewall': 'La première fois, le pare-feu Windows peut demander une autorisation - autorisez l’accès uniquement sur les réseaux privés.',
  'settings.lan.instructions.sameServer': 'Le téléphone voit exactement ce qui est fait sur l’ordinateur, car les deux utilisent le même serveur local.',

  // Backup page: backup card (src/pages/settings/BackupCreateSection.tsx)
  'settings.backup.title': 'Sauvegarde',
  'settings.backup.explanation':
    'Le fichier de sauvegarde est une copie chiffrée de tout le journal (entrées, habitudes, événements du calendrier et paramètres) au format .mpd. Conservez-le en lieu sûr - par exemple sur un disque externe. Il ne peut pas être ouvert sans le mot de passe.',
  'settings.backup.ownPassword': 'Mot de passe distinct pour la sauvegarde',
  'settings.backup.ownPasswordHint': 'Par défaut, la sauvegarde est chiffrée avec le mot de passe du compte. Vous pouvez choisir un autre mot de passe pour ce fichier uniquement.',
  'settings.backup.password': 'Mot de passe de la sauvegarde',
  'settings.backup.passwordConfirm': 'Confirmer le mot de passe de la sauvegarde',
  'settings.backup.create': 'Créer un fichier de sauvegarde',
  'settings.backup.fileFilter': 'Fichier de sauvegarde chiffré',
  'settings.backup.created': 'Sauvegarde créée : {fileName} ({size}).',

  // Backup page: restore card (src/pages/settings/RestoreSection.tsx)
  'settings.restore.title': 'Restaurer une sauvegarde',
  'settings.restore.explanation': 'La restauration remplace le journal actuel par le contenu du fichier de sauvegarde. Le mot de passe du compte ne change pas.',
  'settings.restore.pickFile': 'Choisir un fichier de sauvegarde',
  'settings.restore.fileField': 'Fichier de sauvegarde',
  'settings.restore.fileHint': 'Un fichier .mpd créé sur cette page.',
  'settings.restore.chosenFile': 'Fichier',
  'settings.restore.fileSize': 'Taille',
  'settings.restore.fileStatus': 'État',
  'settings.restore.inspecting': 'Vérification du fichier…',
  'settings.restore.action': 'Restaurer la sauvegarde',
  'settings.restore.confirmTitle': 'Restaurer la sauvegarde ?',
  'settings.restore.warning':
    'Le journal actuel - toutes les entrées, habitudes, événements du calendrier et paramètres - sera remplacé par le contenu du fichier de sauvegarde. Cette action est irréversible. Il est conseillé de sauvegarder d’abord le journal actuel.',
  'settings.restore.confirm': 'Restaurer',
  'settings.restore.done': 'Restauration terminée : {entries, plural, one {# entrée} other {# entrées}} et {habits, plural, one {# habitude} other {# habitudes}}.',
  'settings.restore.needFile': 'Choisissez un fichier de sauvegarde',
  'settings.restore.invalidFile': 'Le fichier choisi n’est pas un fichier de sauvegarde valide',

  // Backup page: export card (src/pages/settings/ExportSection.tsx)
  'settings.export.title': 'Export',
  'settings.export.explanation':
    'L’export crée un fichier lisible (non chiffré) des entrées, par exemple pour les lire, les imprimer ou les utiliser dans un autre programme. Conservez-le en conséquence. Dans les formats TXT, JSON et PDF, le fichier contient aussi les événements du calendrier.',
  'settings.export.format': 'Format',
  'settings.export.formatOption.txt': 'TXT - texte',
  'settings.export.formatOption.csv': 'CSV - tableau',
  'settings.export.formatOption.json': 'JSON - données complètes',
  'settings.export.formatOption.pdf': 'PDF - document',
  'settings.export.formatHint.txt': 'Un simple fichier texte qui s’ouvre sur n’importe quel ordinateur ou téléphone',
  'settings.export.formatHint.csv': 'À ouvrir dans Excel ou un tableur',
  'settings.export.formatHint.json': 'Tous les champs, pour passer à un autre programme',
  'settings.export.formatHint.pdf': 'Un document mis en page, pour la lecture et l’impression',
  'settings.export.filter.txt': 'Fichier texte',
  'settings.export.filter.csv': 'Fichier CSV',
  'settings.export.filter.json': 'Fichier JSON',
  'settings.export.filter.pdf': 'Document PDF',
  'settings.export.from': 'Du',
  'settings.export.to': 'Au',
  'settings.export.rangeHint': 'Laissez vide pour exporter tout le journal.',
  'settings.export.rangeError': 'La date de fin doit être identique ou postérieure à la date de début',
  'settings.export.includeHabits': 'Inclure les habitudes et leurs suivis',
  'settings.export.includeHabitsCsv': 'Un fichier CSV ne contient que les entrées. Les habitudes sont incluses dans les formats TXT, JSON et PDF.',
  'settings.export.action': 'Exporter',
  'settings.export.done': 'Export terminé : {count, plural, one {# entrée} other {# entrées}}.',
  'settings.export.doneWithFile': 'Export terminé : {count, plural, one {# entrée} other {# entrées}}. {fileName}',
  'settings.export.downloaded': 'Export terminé. Le fichier {fileName} a été téléchargé.',

  // Remote access card (src/pages/settings/RemoteAccessSection.tsx; the Privacy card's confirmation in PrivacySection.tsx)
  'settings.remote.title': 'Accès à distance',
  'settings.remote.intro':
    'Ouvrez votre journal où que vous soyez - depuis votre téléphone ou un autre ordinateur - à votre propre adresse DuckDNS. Le journal reste sur cet ordinateur et rien n’est envoyé dans un cloud : c’est cet ordinateur qui répond, via une connexion HTTPS chiffrée.',
  'settings.remote.switchLabel': 'Autoriser l’accès depuis Internet',
  'settings.remote.switchHint':
    'Désactivé par défaut. Tant qu’il est activé, cet ordinateur contacte DuckDNS (pour que votre adresse continue de pointer ici) et Let’s Encrypt (pour le certificat de sécurité) ; le mode confidentialité hors ligne est donc désactivé.',
  'settings.remote.enabled': 'L’accès à distance a été activé. La configuration peut prendre environ deux minutes ; l’état ci-dessous se met à jour tout seul.',
  'settings.remote.disabled': 'L’accès à distance a été désactivé. Le journal ne peut plus être ouvert depuis Internet.',
  'settings.remote.offlineTurnedOff': 'Le mode confidentialité hors ligne a été désactivé, car l’accès à distance se connecte à DuckDNS et à Let’s Encrypt.',
  'settings.remote.detailsTitle': 'Informations de connexion',
  'settings.remote.hostname': 'Adresse DuckDNS',
  'settings.remote.hostnameHint': 'Le nom que vous avez créé sur duckdns.org, par exemple yourpersonaldiary.duckdns.org.',
  'settings.remote.hostnameInvalid': 'Saisissez un nom DuckDNS comme yourpersonaldiary.duckdns.org (lettres latines sans accents, chiffres et traits d’union).',
  'settings.remote.token': 'Jeton DuckDNS',
  'settings.remote.tokenHint':
    'Affiché en haut de votre page sur duckdns.org après connexion. Il est conservé chiffré sur cet ordinateur et n’est plus jamais affiché.',
  'settings.remote.tokenSaved': 'Un jeton est enregistré. Laissez le champ vide pour le conserver, ou saisissez un nouveau jeton pour le remplacer.',
  'settings.remote.tokenMissing': 'Saisissez votre jeton DuckDNS.',
  'settings.remote.tokenInvalid': 'Un jeton DuckDNS ressemble à xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx (des chiffres et les lettres a à f).',
  'settings.remote.showToken': 'Afficher le jeton',
  'settings.remote.publicPort': 'Port sur le routeur',
  'settings.remote.publicPortHint':
    'Le port par lequel Internet atteint cet ordinateur. 443 est le port HTTPS standard ; ne le changez que si votre fournisseur d’accès le bloque.',
  'settings.remote.portInvalid': 'Saisissez un nombre entier entre 1 et 65535.',
  'settings.remote.upnp': 'Ouvrir automatiquement le port du routeur (UPnP)',
  'settings.remote.upnpHint': 'Fonctionne avec la plupart des routeurs domestiques. Sinon, les instructions ci-dessous expliquent comment ouvrir le port manuellement.',
  'settings.remote.save': 'Enregistrer les informations',
  'settings.remote.saved': 'Les informations d’accès à distance ont été enregistrées.',
  'settings.remote.test': 'Tester la connexion',
  'settings.remote.testTitle': 'Résultats du test de connexion',
  'settings.remote.testDone': 'Test de connexion terminé : {passed} vérifications réussies sur {total}.',
  'settings.remote.statusTitle': 'État',
  'settings.remote.busy': 'Configuration de l’accès à distance en cours. Cela peut prendre environ deux minutes ; la liste se met à jour toute seule.',
  'settings.remote.ready': 'L’accès à distance est prêt. Adresse de votre journal : {url}',
  'settings.remote.failed': 'Impossible de configurer l’accès à distance : {message}',
  'settings.remote.lastError': 'Dernier problème : {message}',
  'settings.remote.nextRetry': 'Prochaine tentative automatique : {time}.',
  'settings.remote.stepAt': 'Mis à jour : {time}',
  'settings.remote.state.idle': 'Non démarré',
  'settings.remote.state.running': 'En cours',
  'settings.remote.state.ok': 'Terminé',
  'settings.remote.state.error': 'Échec',
  'settings.remote.state.warning': 'Avertissement',
  'settings.remote.state.skipped': 'Ignoré',
  'settings.remote.step.duckdns': 'Adresse DuckDNS',
  'settings.remote.step.certificate': 'Certificat de sécurité (Let’s Encrypt)',
  'settings.remote.step.listener': 'Connexion sécurisée (HTTPS)',
  'settings.remote.step.upnp': 'Port du routeur',
  'settings.remote.check.duckdns': 'Mise à jour DuckDNS',
  'settings.remote.check.upnp': 'Routeur (UPnP)',
  'settings.remote.check.dns': 'Résolution de l’adresse (DNS)',
  'settings.remote.check.https': 'Connexion HTTPS',
  'settings.remote.publicIp': 'Adresse IP publique',
  'settings.remote.unknown': 'Inconnue',
  'settings.remote.certificate': 'Certificat',
  'settings.remote.certificateValid':
    'Valide jusqu’au {date} ({days, plural, one {encore # jour} other {encore # jours}}), délivré par {issuer}. Il est renouvelé automatiquement.',
  'settings.remote.certificateStaging': 'Il s’agit d’un certificat de test (Let’s Encrypt staging) ; les navigateurs afficheront un avertissement.',
  'settings.remote.noCertificate': 'Pas encore de certificat.',
  'settings.remote.renew': 'Renouveler le certificat',
  'settings.remote.renewStarted': 'Le renouvellement du certificat a commencé. Il peut prendre environ deux minutes.',
  'settings.remote.urlTitle': 'Adresse de votre journal',
  'settings.remote.urlHint': 'Ouvrez cette adresse sur votre téléphone ou sur n’importe quel ordinateur, puis connectez-vous avec votre nom d’utilisateur et votre mot de passe.',
  'settings.remote.noUrl': 'L’adresse apparaîtra ici dès que la connexion sécurisée sera prête.',
  'settings.remote.qrLabel': 'Code QR de l’adresse {url}',
  'settings.remote.qrHint': 'Scannez le code avec l’appareil photo du téléphone pour ouvrir l’adresse.',
  'settings.remote.instructionsTitle': 'Fonctionnement et prérequis',
  'settings.remote.instructions.account':
    'Créez un compte gratuit sur duckdns.org, ajoutez un nom (par exemple yourpersonaldiary) et copiez le jeton affiché sur la page.',
  'settings.remote.instructions.enter':
    'Saisissez le nom et le jeton ci-dessus, cochez « Autoriser l’accès depuis Internet », tapez le mot de passe de votre compte et sélectionnez Enregistrer.',
  'settings.remote.instructions.firstCertificate': 'Le premier certificat peut prendre environ deux minutes. La liste d’état se met à jour toute seule.',
  'settings.remote.instructions.keepOn': 'Laissez cet ordinateur allumé et l’application du journal ouverte : le journal n’est accessible que lorsque les deux fonctionnent.',
  'settings.remote.instructions.manualForward':
    'Si le port du routeur ne peut pas être ouvert automatiquement, ouvrez les paramètres de votre routeur et redirigez le port externe {publicPort} (TCP) vers l’adresse de cet ordinateur {ip}, port {port}.',
  'settings.remote.instructions.manualForwardNoIp':
    'Si le port du routeur ne peut pas être ouvert automatiquement, ouvrez les paramètres de votre routeur et redirigez le port externe {publicPort} (TCP) vers cet ordinateur (son adresse sur le réseau domestique), port {port}.',
  'settings.remote.instructions.signIn': 'Sur le téléphone, ouvrez l’adresse et connectez-vous avec votre nom d’utilisateur et votre mot de passe - tout ce que vous avez écrit s’y trouve.',
  'settings.remote.instructions.firewall':
    'Si le pare-feu Windows demande s’il faut autoriser diary-server.exe (qui fait partie de Your Personal Diary), autorisez-le (l’accord d’un administrateur peut être nécessaire). Sinon, les connexions depuis Internet sont bloquées.',
  'settings.remote.instructions.atHome':
    'À la maison, sur le même réseau, l’adresse Internet peut ne pas s’ouvrir (beaucoup de routeurs ne le permettent pas). Utilisez alors plutôt « Accès depuis le téléphone sur le réseau domestique ».',
  'settings.remote.privacyNote':
    'Confidentialité : vos entrées restent sur cet ordinateur et ne circulent, chiffrées, que vers les appareils depuis lesquels vous vous connectez. DuckDNS connaît l’adresse IP publique de cet ordinateur et Let’s Encrypt connaît le nom de votre adresse. Toute personne qui connaît l’adresse peut atteindre la page de connexion : utilisez donc un mot de passe robuste. Après plusieurs mots de passe erronés, les connexions depuis les autres appareils sont bloquées pendant 15 minutes (cet ordinateur peut toujours se connecter). Il est impossible de créer un compte via Internet.',
  'settings.remote.offlineConflictTitle': 'Activer le mode confidentialité hors ligne ?',
  'settings.remote.offlineConflictMessage':
    'Le mode confidentialité hors ligne n’autorise pas les connexions dont l’accès à distance a besoin (DuckDNS et Let’s Encrypt). L’activer désactive aussi l’accès à distance, et le journal ne pourra plus être ouvert depuis Internet.',
  'settings.remote.offlineConflictConfirm': 'Désactiver l’accès à distance',
  'settings.remote.disabledByOffline': 'L’accès à distance a été désactivé.',
  'settings.remote.offlineConflictPassword': 'Saisissez le mot de passe de votre compte pour désactiver l’accès à distance.',
  // Ownership and the locked card (only the account that set remote access up can view or change it).
  'settings.remote.ownerNote': 'Seul votre compte peut consulter ou modifier ces paramètres. Les autres comptes de cet ordinateur ne voient pas cette carte.',
  'settings.remote.setupOwnerNote': 'Le compte qui enregistre ces paramètres devient le seul compte de cet ordinateur à pouvoir les consulter ou les modifier.',
  'settings.remote.currentTitle': 'Paramètres actuels',
  'settings.remote.summary.state': 'Accès à distance',
  'settings.remote.summary.on': 'Activé',
  'settings.remote.summary.off': 'Désactivé',
  'settings.remote.summary.tokenSaved': 'Enregistré (chiffré, jamais affiché)',
  'settings.remote.summary.upnp': 'Ouverture du port du routeur',
  'settings.remote.summary.upnpAuto': 'Automatique (UPnP)',
  'settings.remote.summary.upnpManual': 'Manuelle, dans les paramètres du routeur',
  'settings.remote.lockedHint': 'Les paramètres sont verrouillés. Pour les modifier, sélectionnez « Modifier les paramètres » et saisissez le mot de passe de votre compte.',
  'settings.remote.change': 'Modifier les paramètres',
  'settings.remote.unlockTitle': 'Modifier les paramètres d’accès à distance',
  'settings.remote.unlockMessage':
    'Pour protéger votre journal, saisissez le mot de passe de votre compte avant de modifier où et comment il est accessible depuis Internet.',
  'settings.remote.unlocked': 'Les paramètres sont modifiables. Changez les informations, puis sélectionnez Enregistrer.',
  'settings.remote.editCancelled': 'Aucune modification n’a été apportée. Les paramètres sont de nouveau verrouillés.',
  'settings.remote.savedLocked': 'Les paramètres d’accès à distance ont été enregistrés et de nouveau verrouillés.',
  'settings.remote.password': 'Mot de passe de votre compte',
  'settings.remote.passwordHint': 'Nécessaire pour enregistrer. Ensuite, seul ce compte pourra consulter ou modifier l’accès à distance.',
  'settings.remote.passwordMissing': 'Saisissez le mot de passe de votre compte.',
  'settings.remote.wrongPassword': 'Le mot de passe est incorrect.',
  // E-mail for password reset (src/pages/settings/MailSection.tsx; owner-only, locked after setup, like remote access).
  'settings.mail.title': 'E-mail de réinitialisation du mot de passe',
  'settings.mail.intro':
    'Quand quelqu’un oublie son mot de passe, le journal lui envoie par e-mail un lien et un code pour en choisir un nouveau. Pour cela, le journal a besoin d’un compte de messagerie depuis lequel envoyer, par exemple l’adresse Gmail que vous avez créée pour le journal.',
  'settings.mail.ownerNote':
    'Seul votre compte peut consulter ou modifier ces paramètres. Les autres comptes de cet ordinateur ne voient pas cette carte.',
  // The Mail card on a hosted server (MailSettingsView.hostedRule; docs/server-tasks/OWNER-PAGE.md B.13): one of these
  // two paragraphs, right after the owner note. Translator note: {address} is the website's original address (an
  // e-mail address, shown left to right): keep it at the end, after the colon.
  'settings.mail.hostedRule':
    'Chaque modification faite ici est signalée par e-mail à l’adresse de votre compte et à l’adresse d’origine du site. Sur ce serveur, les e-mails sont envoyés uniquement via Gmail, et uniquement depuis l’adresse d’origine du site : {address}',
  // The same, when the release has no original address (only the Gmail rule applies)
  'settings.mail.hostedRuleGmail':
    'Sur ce serveur, les e-mails sont envoyés uniquement via Gmail. Chaque modification faite ici est signalée par e-mail à l’adresse de votre compte.',
  'settings.mail.setupOwnerNote':
    'Le compte qui enregistre ces paramètres devient le seul compte de cet ordinateur à pouvoir les consulter ou les modifier.',
  'settings.mail.switchLabel': 'Envoyer les e-mails de réinitialisation du mot de passe',
  'settings.mail.switchHint':
    'Tant que cette option est activée, le journal se connecte au serveur de messagerie uniquement pour envoyer les e-mails de réinitialisation du mot de passe et les e-mails de test.',
  'settings.mail.detailsTitle': 'Compte d’envoi',
  'settings.mail.address': 'Adresse Gmail',
  'settings.mail.addressHint':
    'Les e-mails sont envoyés depuis cette adresse, avec le nom d’expéditeur « Your Personal Diary ».',
  'settings.mail.addressInvalid': 'Saisissez une adresse e-mail valide.',
  'settings.mail.appPassword': 'Mot de passe d’application',
  'settings.mail.appPasswordHint':
    'Le mot de passe d’application de 16 lettres que Google a créé pour le journal, et non votre mot de passe Gmail habituel. Les espaces n’ont pas d’importance.',
  'settings.mail.appPasswordSaved':
    'Un mot de passe d’application est enregistré (chiffré, jamais affiché). Laissez le champ vide pour le conserver.',
  'settings.mail.appPasswordMissing': 'Saisissez le mot de passe d’application.',
  'settings.mail.appPasswordGmail':
    'Un mot de passe d’application Gmail compte 16 lettres. Votre mot de passe Gmail habituel ne fonctionne pas ici.',
  'settings.mail.advanced': 'Avancé : serveur de messagerie',
  'settings.mail.host': 'Serveur d’envoi (SMTP)',
  'settings.mail.hostHint': 'Pour Gmail : smtp.gmail.com',
  'settings.mail.hostInvalid': 'Saisissez le nom du serveur de messagerie, par exemple smtp.gmail.com.',
  'settings.mail.port': 'Port',
  'settings.mail.portHint': '465 avec SSL/TLS, 587 avec STARTTLS',
  'settings.mail.portInvalid': 'Saisissez un numéro de port compris entre 1 et 65535.',
  'settings.mail.security': 'Chiffrement',
  'settings.mail.security.tls': 'SSL/TLS (généralement port 465)',
  'settings.mail.security.starttls': 'STARTTLS (généralement port 587)',
  'settings.mail.password': 'Mot de passe de votre compte',
  'settings.mail.passwordHint':
    'Le mot de passe de votre compte du journal. Nécessaire pour enregistrer ; ensuite, seul ce compte pourra consulter ou modifier ces paramètres.',
  'settings.mail.passwordMissing': 'Saisissez le mot de passe de votre compte.',
  'settings.mail.wrongPassword': 'Le mot de passe est incorrect.',
  'settings.mail.saved': 'Les paramètres d’e-mail ont été enregistrés.',
  'settings.mail.savedLocked': 'Les paramètres d’e-mail ont été enregistrés et verrouillés.',
  'settings.mail.enabled':
    'L’envoi des e-mails de réinitialisation est activé. Sélectionnez « Envoyer un e-mail de test » pour le vérifier.',
  'settings.mail.disabled': 'L’envoi des e-mails de réinitialisation est désactivé.',
  'settings.mail.notReady':
    'Les e-mails ne peuvent pas encore être envoyés : les informations sont incomplètes. Sélectionnez « Modifier les paramètres » pour les compléter.',
  'settings.mail.currentTitle': 'Paramètres actuels',
  'settings.mail.summary.state': 'Envoi des e-mails de réinitialisation',
  'settings.mail.summary.on': 'Activé',
  'settings.mail.summary.off': 'Désactivé',
  'settings.mail.summary.address': 'Envoyé depuis',
  'settings.mail.summary.appPassword': 'Mot de passe d’application',
  'settings.mail.summary.appPasswordSaved': 'Enregistré (chiffré, jamais affiché)',
  'settings.mail.summary.server': 'Serveur de messagerie',
  'settings.mail.summary.serverValue': '{host}, port {port}, {security}',
  'settings.mail.lockedHint':
    'Les paramètres sont verrouillés. Pour les modifier, sélectionnez « Modifier les paramètres » et saisissez le mot de passe de votre compte.',
  'settings.mail.change': 'Modifier les paramètres',
  'settings.mail.unlockTitle': 'Modifier les paramètres d’e-mail',
  'settings.mail.unlockMessage':
    'Pour protéger votre journal, saisissez le mot de passe de votre compte avant de modifier le compte depuis lequel le journal envoie des e-mails.',
  'settings.mail.unlocked': 'Les paramètres sont modifiables. Changez les informations, puis sélectionnez Enregistrer.',
  'settings.mail.editCancelled': 'Aucune modification n’a été apportée. Les paramètres sont de nouveau verrouillés.',
  'settings.mail.test': 'Envoyer un e-mail de test',
  'settings.mail.testHint': 'Envoie un court e-mail à votre propre adresse : {email}.',
  'settings.mail.testNoEmail':
    'Votre compte n’a pas encore d’adresse e-mail. Ajoutez-en une dans Paramètres > Compte pour recevoir l’e-mail de test.',
  'settings.mail.testSent':
    'Un e-mail de test a été envoyé à {email}. Vérifiez la boîte de réception (et le dossier des spams).',
  'settings.mail.testFailed': 'L’e-mail de test n’a pas pu être envoyé. {message}',
  'settings.mail.instructionsTitle': 'Obtenir un mot de passe d’application Gmail',
  'settings.mail.instructions.signIn':
    'Connectez-vous sur myaccount.google.com au compte Gmail depuis lequel le journal enverra les e-mails.',
  'settings.mail.instructions.twoStep':
    'Ouvrez « Sécurité » et activez la validation en deux étapes. Google ne propose des mots de passe d’application qu’aux comptes qui utilisent la validation en deux étapes.',
  'settings.mail.instructions.create':
    'Ouvrez myaccount.google.com/apppasswords (ou recherchez « Mots de passe des applications » dans votre compte Google), saisissez un nom comme « Your Personal Diary » et sélectionnez « Créer ».',
  'settings.mail.instructions.copy':
    'Google affiche une seule fois un mot de passe de 16 lettres. Saisissez-le ici dans le champ « Mot de passe d’application » (les espaces n’ont pas d’importance), saisissez le mot de passe de votre compte et sélectionnez « Enregistrer ».',
  'settings.mail.instructions.test':
    'Sélectionnez « Envoyer un e-mail de test » et vérifiez qu’il arrive dans votre boîte de réception.',
  'settings.mail.whyAppPassword':
    'Pourquoi un mot de passe d’application ? Google refuse le mot de passe Gmail habituel dans les logiciels de messagerie ; il ne fonctionne donc pas ici. Un mot de passe d’application ne sert qu’à la messagerie et vous pouvez le révoquer à tout moment dans votre compte Google.',
  'settings.mail.privacyNote':
    'Le mot de passe d’application est enregistré chiffré sur cet ordinateur et n’est plus jamais affiché. Les e-mails ne contiennent que le lien et le code de réinitialisation, jamais rien de votre journal.',

  // Your Personal Diary server (src/pages/settings/PrivacySection.tsx; the published apps, the web UI it serves)
  'settings.hosted.reassurance': 'Votre journal est conservé sur le serveur Your Personal Diary et chiffré avec votre mot de passe.',
  'settings.hosted.serverAddress': 'Serveur du journal : {host}',
  'settings.hosted.offlineHint': 'Lorsqu’il est activé, l’application ne peut ouvrir aucune connexion réseau, sauf vers le serveur du journal.',
  // Server card (src/pages/settings/ServerSection.tsx): hosted server, its owner only (docs/android-tasks/SERVER-CARD.md)
  'settings.server.title': 'Serveur',
  'settings.server.intro': 'L’état du serveur Your Personal Diary. Vous seul, en tant que propriétaire, voyez cette carte.',
  'settings.server.refresh': 'Actualiser',
  'settings.server.refreshed': 'L’état du serveur a été actualisé.',
  'settings.server.version': 'Version',
  'settings.server.uptime': 'Durée de fonctionnement',
  'settings.server.accounts': 'Comptes',
  'settings.server.accountsValue': '{count} sur {max} au maximum',
  'settings.server.registrations': 'Nouveaux comptes au cours des dernières 24 heures',
  'settings.server.disk': 'Disque',
  'settings.server.diskValue': '{used} utilisés, {free} libres ({percent})',
  'settings.server.diskLow':
    'Il ne reste que {percent} d’espace libre sur le disque. Agrandissez bientôt le disque (« Taille du disque », ci-dessous) : quand le disque est plein, les modifications ne peuvent plus être enregistrées.',
  // "Enough for" row (ServerStatus.capacity, 2026-11-13): {count} picks the plural form; {users}, {atQuota} and {max} arrive formatted with the grouping of the language
  'settings.server.capacity': 'Suffisant pour',
  'settings.server.capacityValue':
    'Environ {count, plural, one {{users} utilisateur} many {{users} d’utilisateurs} other {{users} utilisateurs}} (en écrivant chaque jour pendant deux à trois ans) ; au moins {atQuota} même si chaque journal remplit son quota de {quota}',
  'settings.server.capacityValueNoQuota':
    'Environ {count, plural, one {{users} utilisateur} many {{users} d’utilisateurs} other {{users} utilisateurs}} (en écrivant chaque jour pendant deux à trois ans)',
  'settings.server.capacityHint':
    'Comment c’est estimé : chaque compte occupe sur le disque environ {copies} fois la taille de son journal (le journal et sa copie de sécurité, puis les deux à nouveau dans chacune des deux archives du serveur), {percent} du disque reste libre et chaque journal compte pour {size}. Aujourd’hui, un journal fait en moyenne {average}.',
  'settings.server.capacityHintNoDiaries':
    'Comment c’est estimé : chaque compte occupe sur le disque environ {copies} fois la taille de son journal (le journal et sa copie de sécurité, puis les deux à nouveau dans chacune des deux archives du serveur), {percent} du disque reste libre et chaque journal compte pour {size}. Il n’y a pas encore de journal.',
  'settings.server.capacityNote':
    'La limite de comptes ({max}) est supérieure à cette estimation. Avant que le nombre de comptes n’approche de l’estimation, agrandissez le disque (« Taille du disque », ci-dessous) ou baissez DIARY_MAX_ACCOUNTS (voir le manuel d’exploitation).',
  'settings.server.storage': 'Enregistrement sur le disque',
  'settings.server.storageOk': 'Normal',
  'settings.server.storageFailed': 'En échec : l’enregistrement échoue',
  'settings.server.storageAlert':
    'Le serveur ne parvient pas à enregistrer les modifications sur son disque en ce moment. Vérifiez l’espace libre et le journal (voir le manuel d’exploitation).',
  'settings.server.lastSave': 'Dernier enregistrement réussi',
  'settings.server.noSaveYet': 'Aucun depuis le démarrage du serveur',
  'settings.server.memory': 'Mémoire utilisée',
  'settings.server.gigabytes': '{value} Go',
  'settings.server.lastArchive': 'Dernière archive du serveur',
  'settings.server.noArchive': 'Aucune pour l’instant',
  'settings.server.archiveDueNone':
    'Il n’existe encore aucune archive du serveur. Préparez-en une ci-dessous et téléchargez-la sur votre ordinateur.',
  'settings.server.archiveDueOld':
    'La dernière archive du serveur date de plus de {days} jours. Préparez-en une nouvelle ci-dessous et téléchargez-la sur votre ordinateur.',
  'settings.server.archive.title': 'Archive du serveur',
  'settings.server.archive.intro':
    'Une copie chiffrée de toutes les données du serveur, pour le restaurer après une catastrophe. Elle est écrite sur le disque du serveur, qui conserve les 2 plus récentes ; vous la téléchargez ensuite sur votre ordinateur avec une commande dans votre propre fenêtre PowerShell. Elle n’est jamais téléchargeable par le site ou l’application.',
  'settings.server.archive.listTitle': 'Archives sur le serveur',
  'settings.server.archive.created': 'Préparée le',
  'settings.server.archive.size': 'Taille',
  'settings.server.archive.download': 'Commande de téléchargement',
  'settings.server.archive.check': 'Commande de vérification',
  'settings.server.archive.copyDownload': 'Copier la commande de téléchargement',
  'settings.server.archive.copyCheck': 'Copier la commande de vérification',
  'settings.server.archive.copied': 'La commande a été copiée.',
  'settings.server.archive.copyFailed': 'La copie a échoué. Sélectionnez la commande et copiez-la manuellement.',
  'settings.server.archive.stepsTitle': 'Comment télécharger l’archive',
  'settings.server.archive.step.open': 'Sur votre ordinateur, ouvrez PowerShell dans le dossier où vous voulez garder le fichier.',
  'settings.server.archive.step.download': 'Collez la commande de téléchargement et appuyez sur Entrée.',
  'settings.server.archive.step.check':
    'Collez la commande de vérification et appuyez sur Entrée. Elle doit afficher True ; sinon, téléchargez à nouveau le fichier.',
  'settings.server.archive.step.keep':
    'Conservez le fichier hors ligne (par exemple sur un disque externe) et la phrase secrète dans un autre endroit sûr.',
  'settings.server.archive.prepare': 'Préparer une archive du serveur',
  'settings.server.archive.formTitle': 'Préparer une nouvelle archive',
  'settings.server.archive.password': 'Mot de passe de votre compte',
  'settings.server.archive.passphrase': 'Phrase secrète de l’archive',
  'settings.server.archive.passphraseHint':
    'Au moins {min} caractères. Pas le mot de passe de votre compte : choisissez-en une autre et notez-la.',
  'settings.server.archive.passphraseRepeat': 'Phrase secrète de l’archive, à nouveau',
  'settings.server.archive.passphraseWarning':
    'La phrase secrète est indispensable pour restaurer l’archive et ne peut pas être récupérée.',
  'settings.server.archive.passwordMissing': 'Saisissez le mot de passe de votre compte.',
  'settings.server.archive.passphraseShort': 'La phrase secrète de l’archive doit comporter au moins {min} caractères.',
  'settings.server.archive.passphraseLong': 'La phrase secrète de l’archive peut comporter au plus {max} caractères.',
  'settings.server.archive.passphraseMismatch': 'Les deux phrases secrètes ne sont pas identiques.',
  'settings.server.archive.submit': 'Préparer l’archive',
  'settings.server.archive.preparing': 'Préparation de l’archive. Cela peut prendre une minute : gardez cette page ouverte.',
  'settings.server.archive.ready': 'L’archive {name} ({size}) est prête. Téléchargez-la maintenant avec la commande ci-dessous.',
  'settings.server.archive.busy': 'Une archive est en cours de préparation.',
  'settings.server.archive.nextAt': 'La prochaine archive pourra être préparée à partir de {time}.',
  // Deletion request by e-mail (src/pages/settings/DeletionRequest.tsx, docs/android-tasks/ADMIN-TOOL.md item 3): the card builds two commands and sends nothing
  'settings.server.deletion.title': 'Demande de suppression par e-mail',
  'settings.server.deletion.intro':
    'Pour une personne qui ne peut pas se connecter et demande par e-mail la suppression de son compte. L’application elle-même ne peut ni rechercher ni supprimer des comptes : saisissez ici l’adresse, et la carte prépare deux commandes pour PowerShell sur votre ordinateur, qui ne fonctionnent qu’avec votre connexion Fly. Rien de ce que vous saisissez ici n’est envoyé nulle part.',
  'settings.server.deletion.check': 'Vérifiez que la demande provient de l’adresse enregistrée dans le compte.',
  'settings.server.deletion.email': 'Adresse e-mail de la personne qui fait la demande',
  'settings.server.deletion.waiting': 'Les commandes apparaissent ici dès que vous avez saisi une adresse e-mail complète.',
  'settings.server.deletion.encoded':
    'Cette adresse contient des caractères que PowerShell modifierait ; les commandes la transmettent donc encodée (b64:...), et l’outil la décode.',
  'settings.server.deletion.find': 'Étape 1 : trouver le compte',
  'settings.server.deletion.findHint':
    'Collez-la dans PowerShell et appuyez sur Entrée. Elle ne modifie rien : elle affiche le nom d’utilisateur du compte, son adresse e-mail, sa date d’inscription et la taille de son journal.',
  'settings.server.deletion.copyFind': 'Copier la commande de recherche',
  'settings.server.deletion.username': 'Nom d’utilisateur affiché par la commande de recherche',
  'settings.server.deletion.usernameHint': 'Saisissez-le exactement tel qu’il s’affiche ; la commande de suppression apparaît alors en dessous.',
  'settings.server.deletion.usernameInvalid':
    'Ce n’est pas un nom d’utilisateur : un nom d’utilisateur compte de 3 à 32 lettres, chiffres, points, traits d’union ou tirets bas.',
  'settings.server.deletion.delete': 'Étape 2 : supprimer le compte',
  'settings.server.deletion.deleteHint':
    'Exécutez-la seulement après avoir vérifié l’adresse. Elle supprime définitivement le compte et son journal ; c’est irréversible. Notez dans votre registre la date qu’elle affiche.',
  'settings.server.deletion.copyDelete': 'Copier la commande de suppression',
  // Files on the Downloads page, the e-mail lines and Disk size in the Server card (ServerDownloads.tsx, ServerDisk.tsx)
  'settings.server.downloads.title': 'Fichiers de la page Téléchargements',
  'settings.server.downloads.intro':
    'Les fichiers d’installation que la page Téléchargements du site propose pour chaque système, de la version la plus récente à la plus ancienne : ceux qui sont arrivés avec une mise à jour du serveur et ceux que vous avez envoyés ici.',
  'settings.server.downloads.platform': 'Système',
  'settings.server.downloads.platform.windows': 'Windows',
  'settings.server.downloads.platform.android': 'Android',
  'settings.server.downloads.platform.mac': 'Mac',
  'settings.server.downloads.version': 'Version',
  'settings.server.downloads.size': 'Taille',
  'settings.server.downloads.date': 'Date',
  'settings.server.downloads.source': 'Provenance',
  'settings.server.downloads.source.image': 'Arrivé avec une mise à jour du serveur',
  'settings.server.downloads.source.uploaded': 'Envoyé',
  'settings.server.downloads.empty': 'Aucun fichier pour ce système pour le moment.',
  'settings.server.downloads.remove': 'Retirer',
  'settings.server.downloads.removeName': 'Retirer la version {version} pour {platform}',
  'settings.server.downloads.removeTitle': 'Retirer la version {version} pour {platform} ?',
  'settings.server.downloads.removeUploaded': 'Le fichier {file} est supprimé du serveur et n’est plus proposé sur la page Téléchargements.',
  'settings.server.downloads.removeImage':
    'Le fichier {file} est arrivé avec une mise à jour du serveur. Il n’est plus proposé sur la page Téléchargements, y compris après les mises à jour suivantes du serveur.',
  'settings.server.downloads.removeAgain': 'Vous pourrez publier à nouveau cette version plus tard avec « Publier une nouvelle version ».',
  'settings.server.downloads.removed': 'La version {version} pour {platform} a été retirée de la page Téléchargements.',
  'settings.server.downloads.removeLast':
    'C’est le seul fichier pour {platform}. Une fois ce fichier retiré, la page Téléchargements ne proposera plus aucun fichier d’installation pour {platform} tant que vous n’en aurez pas publié un nouveau. Les versions retirées auparavant ne reviennent pas.',
  'settings.server.downloads.removedLast':
    'La page Téléchargements ne propose plus aucun fichier d’installation pour {platform} tant que vous n’en publiez pas un nouveau.',
  'settings.server.downloads.emailNotConfigured':
    'Aucun e-mail n’est envoyé quand un fichier est publié ou retiré : l’envoi d’e-mails n’est pas configuré (la carte « E-mail de réinitialisation du mot de passe »).',
  'settings.server.downloads.emailNoAddress':
    'Aucun e-mail n’est envoyé quand un fichier est publié ou retiré : votre compte n’a pas d’adresse e-mail (Paramètres > Compte).',
  'settings.server.downloads.publishTitle': 'Publier une nouvelle version',
  'settings.server.downloads.publishIntro':
    'Le serveur donne au fichier son nom public et vérifie qu’il s’agit bien d’un fichier d’installation pour le système choisi avant que la page Téléchargements le propose.',
  'settings.server.downloads.limits': 'Au moins {minMb} Mo et au plus {maxMb} Mo par fichier. Envois au cours des dernières 24 heures : {usedToday} sur {perDay}.',
  'settings.server.downloads.versionHint': 'Trois nombres séparés par des points. Prérempli avec la version de cette application ({version}).',
  'settings.server.downloads.file': 'Fichier d’installation',
  'settings.server.downloads.fileHint': 'Un fichier {extension}.',
  'settings.server.downloads.fileMissing': 'Choisissez le fichier d’installation.',
  'settings.server.downloads.fileWrongType': 'Choisissez un fichier {extension} pour {platform}.',
  'settings.server.downloads.removeOlder': 'Retirer les versions précédentes de ce système',
  'settings.server.downloads.removeOlderHint': 'Une fois le nouveau fichier publié, la page Téléchargements ne propose plus les versions précédentes de ce système.',
  'settings.server.downloads.upload': 'Envoyer',
  'settings.server.downloads.progress': 'Progression de l’envoi',
  'settings.server.downloads.uploading': 'Envoi en cours… {percent}',
  'settings.server.downloads.checking': 'Vérification du fichier…',
  'settings.server.downloads.cancel': 'Annuler l’envoi',
  'settings.server.downloads.cancelled': 'L’envoi a été annulé. Rien n’a été publié.',
  'settings.server.downloads.interrupted': 'L’envoi a été interrompu. Vérifiez la connexion et réessayez.',
  'settings.server.downloads.passwordAgain': 'Pour réessayer, saisissez de nouveau votre mot de passe : chaque envoi en a besoin.',
  'settings.server.downloads.busy': 'Un autre fichier est en cours d’envoi.',
  'settings.server.downloads.published': 'La version {version} pour {platform} est maintenant sur la page Téléchargements.',
  'settings.server.downloads.removedOlder': 'Retirées de la page en même temps : {versions}.',
  'settings.server.email.sent': 'Un e-mail à ce sujet a été envoyé à l’adresse de votre compte.',
  'settings.server.email.notConfigured': 'Aucun e-mail n’a été envoyé à ce sujet : l’envoi d’e-mails n’est pas configuré (la carte « E-mail de réinitialisation du mot de passe »).',
  'settings.server.email.noAddress': 'Aucun e-mail n’a été envoyé à ce sujet : votre compte n’a pas d’adresse e-mail (Paramètres > Compte).',
  'settings.server.email.failed': 'L’e-mail à ce sujet n’a pas pu être envoyé.',
  'settings.server.diskSize.title': 'Taille du disque',
  'settings.server.diskSize.intro':
    'Le disque du serveur contient tous les journaux et les archives du serveur. Vous pouvez l’agrandir ici : une copie de sauvegarde (snapshot) du disque est d’abord créée, puis le disque est agrandi. Si l’envoi d’e-mails est configuré, vous recevez un e-mail à chaque modification.',
  'settings.server.diskSize.sizeNow': 'Taille actuelle',
  'settings.server.diskSize.used': 'Utilisé',
  'settings.server.diskSize.usedValue': '{used} sur {total} ({percent})',
  'settings.server.diskSize.costNow': 'Coût mensuel actuel',
  'settings.server.diskSize.changesLeft': 'Modifications restantes aujourd’hui',
  'settings.server.diskSize.changesLeftValue': '{left} sur {max}',
  'settings.server.diskSize.noChangesLeft': 'Le disque peut être modifié au plus {max, plural, one {# fois} other {# fois}} en 24 heures, et il ne reste plus aucune modification pour le moment.',
  'settings.server.diskSize.nextChangeAt': 'La prochaine modification pourra commencer à partir de {time}.',
  'settings.server.diskSize.atMax': 'Le disque a déjà la taille maximale que ce serveur autorise ({max} Go).',
  'settings.server.diskSize.formTitle': 'Agrandir le disque',
  'settings.server.diskSize.newSize': 'Nouvelle taille (Go)',
  'settings.server.diskSize.newSizeHint': 'Un nombre entier de {min} à {max}.',
  'settings.server.diskSize.newSizeInvalid': 'Saisissez un nombre entier de Go de {min} à {max}.',
  'settings.server.diskSize.cost': 'Coût mensuel de {size} Go : environ {cost}.',
  'settings.server.diskSize.onlyGrow': 'Le disque ne peut que grandir ; il ne peut plus être réduit.',
  'settings.server.diskSize.enlarge': 'Agrandir',
  'settings.server.diskSize.changeTitle': 'Agrandissement de {fromGb} Go à {toGb} Go',
  'settings.server.diskSize.changeStarted': 'Commencé le {time}.',
  'settings.server.diskSize.step.snapshot': 'Copie de sauvegarde (snapshot) du disque',
  'settings.server.diskSize.step.extend': 'Agrandissement du disque',
  'settings.server.diskSize.step.use': 'Le serveur utilise la nouvelle taille',
  'settings.server.diskSize.stepState.done': 'terminé',
  'settings.server.diskSize.stepState.current': 'en cours',
  'settings.server.diskSize.stepState.pending': 'pas encore',
  'settings.server.diskSize.stepState.restart': 'après un redémarrage',
  'settings.server.diskSize.stepLine': '{step} : {state}',
  'settings.server.diskSize.state.snapshot':
    'Une copie de sauvegarde (snapshot) du disque est en cours de création. Cela peut prendre jusqu’à une heure ; rien n’a encore été modifié.',
  'settings.server.diskSize.state.extending': 'La copie de sauvegarde est prête. Le disque est en cours d’agrandissement.',
  'settings.server.diskSize.state.waiting': 'Le disque a été agrandi. En attente que le serveur voie la nouvelle taille (2 minutes au plus).',
  'settings.server.diskSize.state.needsRestart': 'Le disque a été agrandi à {toGb} Go. Le serveur n’utilise la nouvelle taille qu’après un redémarrage.',
  'settings.server.diskSize.state.restarting':
    'Le serveur redémarre. L’application perd la connexion un instant ; cette carte continue d’interroger le serveur jusqu’à ce qu’il réponde de nouveau.',
  'settings.server.diskSize.state.done': 'Terminé : le disque a été agrandi de {fromGb} Go à {toGb} Go, et le serveur utilise la nouvelle taille.',
  'settings.server.diskSize.state.failed': 'L’agrandissement du disque de {fromGb} Go à {toGb} Go n’a pas réussi.',
  'settings.server.diskSize.restartHint':
    'Le serveur s’arrête pendant environ une minute : pendant ce temps, toutes les personnes qui utilisent le journal perdent la connexion. Si la connexion s’est faite sans « Se souvenir de moi », vous devrez vous reconnecter ensuite.',
  'settings.server.diskSize.restart': 'Redémarrer le serveur maintenant',
  'settings.server.diskSize.notAnswering': 'Le serveur ne répond pas pour le moment. La carte continue de l’interroger.',
  'settings.server.diskSize.setupCommand': 'Ligne de configuration pour PowerShell',
  'settings.server.diskSize.setupHint':
    'Exécutez-la une fois dans PowerShell sur votre propre ordinateur. Elle crée la clé Fly.io dont l’agrandissement du disque a besoin, la limite, la vérifie et l’enregistre sur le serveur - tout de suite (le serveur redémarre pendant environ une minute) ou avec la prochaine mise à jour du serveur. La clé peut lire l’application, sauvegarder et agrandir ce disque et modifier ses paramètres, et démarrer, arrêter ou redémarrer le serveur ; elle ne peut rien supprimer. Quiconque s’en emparerait pourrait agrandir le disque au-delà de la limite de cette carte, ce qui augmente la facture mensuelle.',
  'settings.server.diskSize.copySetup': 'Copier la ligne de configuration',
  'settings.server.diskSize.historyTitle': 'Modifications effectuées',
  'settings.server.diskSize.historyItem': '{fromGb} Go à {toGb} Go : {state} ({time})',
  'settings.server.diskSize.status.snapshot': 'copie de sauvegarde en cours',
  'settings.server.diskSize.status.extending': 'agrandissement en cours',
  'settings.server.diskSize.status.waiting': 'en attente de la nouvelle taille',
  'settings.server.diskSize.status.needsRestart': 'en attente d’un redémarrage',
  'settings.server.diskSize.status.restarting': 'redémarrage en cours',
  'settings.server.diskSize.status.done': 'terminé',
  'settings.server.diskSize.status.failed': 'échec',
  // Required update (src/pages/settings/ServerAppUpdate.tsx, app version 1.1.0): the owner sets per platform the oldest version that may still be used. {version} = a version a.b.c, {platform} = Android, iPhone, Windows or Mac (never translated)
  'settings.server.update.title': 'Mise à jour obligatoire',
  'settings.server.update.intro': 'Ici, vous décidez à partir de quelle version une application doit être mise à jour. Une personne qui a une version plus ancienne voit un seul écran qui lui demande de faire la mise à jour, et ne peut pas continuer avant de l’avoir faite.',
  'settings.server.update.warning': 'N’activez ceci qu’une fois que la boutique propose déjà la nouvelle version à tout le monde. Si vous l’activez plus tôt, les personnes qui ont l’ancienne version sont bloquées et n’ont rien à installer.',
  'settings.server.update.offline': 'Sans connexion, l’application continue de fonctionner ; la demande de mise à jour apparaît quand elle atteint le serveur.',
  'settings.server.update.platform.android': 'Android',
  'settings.server.update.platform.ios': 'iPhone',
  'settings.server.update.platform.windows': 'Windows',
  'settings.server.update.platform.mac': 'Mac',
  'settings.server.update.versionLabel': 'Plus ancienne version encore autorisée',
  'settings.server.update.versionHint': 'Par exemple 1.1.0. Vide : aucune mise à jour n’est obligatoire.',
  'settings.server.update.newestHint': 'Fichier le plus récent sur la page Téléchargements : {version}',
  'settings.server.update.stateOff': 'Aucune mise à jour n’est obligatoire',
  'settings.server.update.stateOn': 'Les versions antérieures à {version} doivent être mises à jour',
  'settings.server.update.save': 'Enregistrer',
  'settings.server.update.saveFor': 'Enregistrer la règle pour {platform}',
  'settings.server.update.turnOff': 'Désactiver',
  'settings.server.update.turnOffFor': 'Désactiver la règle pour {platform}',
  'settings.server.update.saved': 'Enregistré.',
  'settings.server.update.turnedOff': 'Désactivé.',
  'settings.server.update.invalidVersion': 'Saisissez une version comme 1.1.0.',
  'settings.server.update.tooNew': 'Cette version est plus récente que celle du serveur ({version}). Personne ne l’a encore.',
  'settings.server.update.tooOld': 'La plus ancienne version qui peut être définie ici est la {version}.',
  'settings.server.update.emailNotConfigured': 'Aucun e-mail n’est envoyé quand une règle est modifiée : l’envoi d’e-mails n’est pas configuré (la carte « E-mail de réinitialisation du mot de passe »).',
  'settings.server.update.emailNoAddress': 'Aucun e-mail n’est envoyé quand une règle est modifiée : votre compte n’a pas d’adresse e-mail (Paramètres > Compte).',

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
  'settings.server.siteMoved': 'Les fichiers de la page Téléchargements se trouvent désormais dans la carte « Site web ».',
  'settings.site.title': 'Site web',
  'settings.site.intro':
    'Le site web de Your Personal Diary : l’adresse e-mail qui y est indiquée, l’adresse où arrivent les messages de son formulaire « Nous contacter », et les fichiers de sa page Téléchargements. Vous seul, en tant que propriétaire, voyez cette carte.',
  'settings.site.refreshed': 'Les informations du site ont été actualisées.',
  // The "Contact us" form: where its messages arrive now
  'settings.site.contact.title': 'Le formulaire « Nous contacter »',
  'settings.site.contact.arrivesAt': 'Les messages de ce formulaire arrivent à l’adresse : {address}',
  'settings.site.contact.isPublished': 'C’est l’adresse indiquée sur le site.',
  'settings.site.contact.isOwn': 'Vous avez choisi cette adresse le {date}.',
  'settings.site.contact.none':
    'Aucune adresse n’est définie, donc le formulaire ne peut pas transmettre les messages : toute personne qui en envoie un voit une page indiquant qu’il n’a pas été envoyé.',
  'settings.site.contact.savedUnreadable':
    'L’adresse que vous avez choisie n’a pas pu être lue sur le serveur, donc les messages de ce formulaire vont à l’adresse indiquée sur le site. Pour utiliser de nouveau votre adresse, changez-la ici.',
  'settings.site.contact.onlyFormNow':
    'Seuls les messages de ce formulaire y arrivent. Le site, la politique de confidentialité et les conditions d’utilisation affichent toujours l’adresse indiquée sur le site : {published}',
  'settings.site.contact.keepReading':
    'Les messages des personnes qui écrivent directement à cette adresse (par exemple pour supprimer un compte, ou pour une question sur la confidentialité) y arrivent toujours : continuez donc à consulter aussi cette boîte de réception.',
  'settings.site.contact.sendingOff':
    'Le formulaire ne peut pas envoyer de messages pour le moment : l’envoi d’e-mails n’est pas configuré (la carte « E-mail de réinitialisation du mot de passe »). Tant qu’il ne l’est pas, toute personne qui envoie un message voit une page indiquant qu’il n’a pas été envoyé, et l’adresse ne peut pas être changée.',
  'settings.site.contact.formOff':
    'Le formulaire est désactivé sur ce serveur : toute personne qui envoie un message voit une page indiquant qu’il n’a pas été envoyé, et rien n’est envoyé. On le réactive sur le serveur lui-même (DIARY_CONTACT_FORM ; voir le manuel d’exploitation).',
  'settings.site.contact.olderServer': 'Pour changer l’adresse de ce formulaire, il faut une version plus récente du serveur.',
  'settings.site.contact.noAddress':
    'Votre compte n’a pas d’adresse e-mail (Paramètres > Compte), donc l’e-mail concernant une modification est envoyé uniquement à l’adresse d’origine du site.',
  // A new address: the form that sends a code to it
  'settings.site.contact.change': 'Changer l’adresse du formulaire',
  'settings.site.contact.formTitle': 'Une nouvelle adresse pour le formulaire',
  'settings.site.contact.onlyFormNew':
    'Seuls les messages de ce formulaire iront à la nouvelle adresse. Le site, la politique de confidentialité et les conditions d’utilisation continueront d’afficher l’adresse indiquée sur le site : {published}',
  'settings.site.contact.newAddress': 'Nouvelle adresse',
  'settings.site.contact.newAddressHint':
    'Uniquement une adresse Gmail (qui se termine par @gmail.com). Un code y est envoyé, et les messages n’y arrivent qu’une fois que vous avez saisi le code ici.',
  'settings.site.contact.duty':
    'Choisissez une boîte Gmail que vous êtes seul à lire, et ne transférez pas ses e-mails vers un autre fournisseur : la politique de confidentialité le promet aux personnes qui écrivent. Les messages déjà reçus restent dans leur boîte actuelle ; répondez-y depuis celle-ci.',
  'settings.site.contact.repeat': 'Nouvelle adresse, à nouveau',
  'settings.site.contact.mismatch': 'Les deux adresses ne sont pas identiques.',
  'settings.site.contact.invalid': 'Saisissez une adresse e-mail valide, par exemple name@gmail.com.',
  'settings.site.contact.latinOnly':
    'Une adresse e-mail ne contient que des lettres latines sans accents, des chiffres et quelques signes. Vérifiez que le clavier est réglé sur l’anglais.',
  'settings.site.contact.notGmail':
    'Seule une adresse Gmail peut être utilisée ici : la politique de confidentialité indique que la boîte de réception du site est une boîte Gmail. Pour un autre fournisseur, il faut d’abord modifier la politique de confidentialité, dans une nouvelle version du site.',
  'settings.site.contact.sameAsNow': 'Les messages de ce formulaire arrivent déjà à cette adresse.',
  'settings.site.contact.noticeHint':
    'Après chaque modification, un e-mail à ce sujet est envoyé à l’adresse de votre compte et à l’adresse d’origine du site.',
  'settings.site.contact.sendCode': 'Envoyer un code à la nouvelle adresse',
  'settings.site.contact.cancelled': 'Aucune modification n’a été faite.',
  'settings.site.contact.codeFailed': 'Le code n’a pas pu être envoyé, donc rien n’a changé. {message}',
  // The change that waits for its code (on every device of the owner)
  'settings.site.contact.pendingTitle': 'Confirmer la nouvelle adresse',
  'settings.site.contact.codeSent': 'Un code a été envoyé à la nouvelle adresse : {address}',
  'settings.site.contact.codeUntil': 'Saisissez-le ici avant {time}. Tant que ce n’est pas fait, les messages continuent d’arriver à l’adresse ci-dessus.',
  'settings.site.contact.noMail':
    'Pas d’e-mail après quelques minutes ? Regardez aussi dans le dossier des spams. Si l’adresse est fausse, sélectionnez « Annuler la modification » et recommencez.',
  'settings.site.contact.pendingNotYou':
    'Vous n’avez pas demandé cette modification ? Sélectionnez « Annuler la modification » et changez votre mot de passe (Paramètres > Compte).',
  'settings.site.contact.resend': 'Renvoyer le code',
  'settings.site.contact.resent': 'Le même code a été renvoyé. Il est valable jusqu’à {time}.',
  'settings.site.contact.cancelChange': 'Annuler la modification',
  'settings.site.contact.changeCancelled': 'La modification a été annulée. Les messages arrivent toujours à l’adresse ci-dessus.',
  // Results (each followed by the outcome of the e-mail about it: settings.server.email.*, or
  // settings.site.contact.noAddress when the account has no e-mail address and the copy went to the original address
  // of the website)
  'settings.site.contact.changed': 'Terminé : les messages de ce formulaire arrivent désormais à {address}.',
  'settings.site.contact.checkIt': 'Pour vérifier que cela fonctionne, envoyez-vous un message avec le formulaire « Nous contacter » du site.',
  'settings.site.contact.publishedTyped':
    'C’est l’adresse indiquée sur le site, donc aucun code n’a été nécessaire : les messages de ce formulaire y arrivent de nouveau.',
  // Set the form back to the address written on the website (a confirmation dialog with the account password). The
  // two names differ from the buttons of the address written on the website (settings.site.shown.change and .back):
  // both parts are in one card, and a list of buttons reads them side by side.
  'settings.site.contact.back': 'Ramener le formulaire à l’adresse du site',
  'settings.site.contact.backTitle': 'Ramener le formulaire à l’adresse du site ?',
  'settings.site.contact.backMessage': 'Les messages de ce formulaire arriveront de nouveau à l’adresse indiquée sur le site : {published}',
  'settings.site.contact.backConfirm': 'Revenir',
  'settings.site.contact.backDone': 'Terminé : les messages de ce formulaire arrivent de nouveau à l’adresse indiquée sur le site : {published}',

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
  'settings.owner.intro': 'Les paramètres du serveur du journal et de son site web. Vous seul, en tant que propriétaire, voyez cette page.',
  'settings.owner.loadFailed': 'Les informations du serveur du journal n’ont pas pu être lues.',
  'settings.owner.notOwnerNow':
    'Le serveur du journal ne considère pas ce compte comme son propriétaire pour le moment, donc il n’y a rien à afficher ici. Le propriétaire se définit sur le serveur lui-même (DIARY_OWNER_ID).',
  'settings.ownerPointer.text':
    'Les cartes « E-mail de réinitialisation du mot de passe », « Site web », « Domaine » et « Serveur » se trouvent sur la page « Paramètres du propriétaire », que vous seul voyez. Elle figure juste après « Paramètres » dans le menu.',
  'settings.ownerPointer.open': 'Ouvrir les Paramètres du propriétaire',
  // The Website card: the address written on the website (src/pages/settings/SiteShown.tsx), the first part of the
  // card. "The address written on the website" is the phrase of the card's other part (settings.site.contact.*); "the
  // original address" is the one the release wrote into the pages. Keep {published}, {original} and {address} (e-mail
  // addresses, shown left to right) at the end, after a colon. {time} = a clock time on the device.
  // settings.site.contact.otherWaiting is shown in the part of the "Contact us" form. Reused in this part:
  // settings.site.contact.isOwn, .newAddress, .repeat, .mismatch, .invalid, .latinOnly, .duty, .sendCode,
  // .pendingTitle, .codeSent, .noMail, .resend, .resent, .cancelChange, .backConfirm, and settings.server.email.*.
  'settings.site.shown.title': 'L’adresse indiquée sur le site',
  'settings.site.shown.now': 'Le site affiche cette adresse : {published}',
  'settings.site.shown.isOriginal': 'C’est l’adresse d’origine du site.',
  'settings.site.shown.where':
    'Elle est indiquée sur les pages du site, sur la page qui signale qu’un message n’a pas été envoyé, ainsi que dans la politique de confidentialité, les conditions d’utilisation, la page d’assistance et la page de suppression de compte, dans les 20 langues.',
  'settings.site.shown.storesKeep':
    'Les pages de l’application sur Google Play et dans le Microsoft Store continuent d’afficher l’adresse d’origine tant que vous ne la changez pas vous-même là-bas : {original}',
  'settings.site.shown.keepReading':
    'Continuez à consulter aussi la boîte de réception d’origine : les personnes qui y ont écrit auparavant peuvent y écrire de nouveau, et un e-mail y est envoyé à chaque modification de ces adresses.',
  'settings.site.shown.unreadable':
    'L’adresse que vous avez choisie pour le site n’a pas pu être lue sur le serveur, donc le site affiche son adresse d’origine. Pour afficher de nouveau votre adresse, changez-la ici.',
  'settings.site.shown.unavailable':
    'L’adresse indiquée sur le site ne peut pas être changée sur ce serveur : ses pages ne contiennent pas l’adresse d’origine (voir le manuel d’exploitation).',
  'settings.site.shown.sendingOff':
    'Une nouvelle adresse nécessite un code par e-mail, et l’envoi d’e-mails n’est pas configuré (la carte « E-mail de réinitialisation du mot de passe »). « Revenir à l’adresse d’origine » fonctionne toujours.',
  'settings.site.shown.otherWaiting':
    'Une modification de l’adresse du formulaire « Nous contacter » attend son code. Pour changer l’adresse indiquée sur le site, confirmez ou annulez d’abord cette modification.',
  // Shown in the part of the "Contact us" form while a change of the address written on the website waits for its code
  'settings.site.contact.otherWaiting':
    'Une modification de l’adresse indiquée sur le site attend son code. Pour changer l’adresse de ce formulaire, confirmez ou annulez d’abord cette modification.',
  // Shown in either part of the card in place of its "Change" button while the change form of the other part is open
  // (the card opens one form at a time); the button comes back when that form closes
  'settings.site.otherFormOpen': 'Une autre modification est ouverte dans cette carte. Terminez-la ou annulez-la d’abord.',
  'settings.site.shown.change': 'Changer l’adresse indiquée sur le site',
  'settings.site.shown.formTitle': 'Une nouvelle adresse pour le site',
  'settings.site.shown.hint':
    'Uniquement une adresse Gmail, avec seulement des lettres latines sans accents, des chiffres et des points avant le « @ ». Un code y est envoyé, et le site ne l’affiche qu’une fois que vous avez saisi le code ici.',
  'settings.site.shown.formFollows': 'Les messages du formulaire « Nous contacter » arriveront aussi à la nouvelle adresse.',
  'settings.site.shown.formStays': 'Les messages du formulaire « Nous contacter » continuent d’arriver à l’adresse que vous avez choisie pour le formulaire : {address}',
  'settings.site.shown.notGmailName':
    'Avant le « @ », une adresse Gmail ne contient que des lettres latines sans accents, des chiffres et des points, sans deux points de suite ni point au début ou à la fin.',
  'settings.site.shown.sameAsNow': 'Le site affiche déjà cette adresse.',
  'settings.site.shown.codeUntil': 'Saisissez-le ici avant {time}. Tant que ce n’est pas fait, le site continue d’afficher l’adresse ci-dessus.',
  'settings.site.shown.changeCancelled': 'La modification a été annulée. Le site continue d’afficher l’adresse ci-dessus.',
  // Results (each followed by the outcome of the e-mail about it, as in the part of the form)
  'settings.site.shown.changed': 'Terminé : le site affiche désormais cette adresse : {address}',
  'settings.site.shown.changedForm': 'Les messages du formulaire « Nous contacter » y arrivent aussi.',
  'settings.site.shown.changedFormStays': 'Les messages du formulaire « Nous contacter » arrivent toujours à l’adresse que vous avez choisie pour le formulaire : {address}',
  'settings.site.shown.checkIt': 'Pour le vérifier, ouvrez de nouveau une page du site, par exemple la politique de confidentialité : la nouvelle adresse y est indiquée.',
  'settings.site.shown.originalTyped': 'C’est l’adresse d’origine du site, donc aucun code n’a été nécessaire : le site l’affiche de nouveau.',
  // Back to the original address (a confirmation dialog with the account password; its button is settings.site.contact.backConfirm)
  'settings.site.shown.back': 'Revenir à l’adresse d’origine',
  'settings.site.shown.backTitle': 'Revenir à l’adresse d’origine ?',
  'settings.site.shown.backMessage': 'Le site affichera de nouveau son adresse d’origine : {original}',
  'settings.site.shown.backFormFollows': 'Les messages du formulaire « Nous contacter » y arriveront aussi de nouveau.',
  'settings.site.shown.backDone': 'Terminé : le site affiche de nouveau son adresse d’origine : {original}',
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
  'settings.domain.title': 'Domaine',
  'settings.domain.intro':
    'Une adresse à vous pour le site, par exemple yourpersonaldiary.app. Les applications et les e-mails continuent d’utiliser l’adresse du serveur : {host}',
  'settings.domain.olderServer': 'Pour connecter un domaine, il faut une version plus récente du serveur.',
  'settings.domain.notOnFly': 'Ce serveur ne fonctionne pas sur Fly.io, donc un domaine ne peut pas être connecté depuis l’application.',
  'settings.domain.key.missing': 'Le serveur n’a pas encore de clé de domaine. Créez-la avec la ligne ci-dessous ; cette carte affiche ensuite d’elle-même l’étape suivante.',
  'settings.domain.key.invalid': 'La clé de domaine enregistrée sur le serveur n’est pas une clé Fly.io valide. Créez-la de nouveau avec la ligne ci-dessous.',
  'settings.domain.key.refused': 'Fly.io a refusé la clé de domaine : elle a peut-être été révoquée ou a expiré. Créez-la de nouveau avec la ligne ci-dessous.',
  // The group label, the Copy button and the description of the set-up line (its own, not the disk part's)
  'settings.domain.key.setupCommand': 'Ligne de configuration de la clé de domaine',
  'settings.domain.key.copySetup': 'Copier la ligne de la clé de domaine',
  'settings.domain.key.hint':
    'Exécutez-la une fois dans PowerShell sur votre propre ordinateur. Le serveur redémarre ensuite pendant environ une minute, et cette carte affiche d’elle-même l’étape suivante.',
  // A paragraph after the set-up line
  'settings.domain.key.risk':
    'La ligne crée une clé Fly.io, la limite, la vérifie et l’enregistre sur le serveur. La clé peut lire l’application et ajouter, vérifier et supprimer ses certificats de sécurité ; d’après les tests effectués chez Fly.io, elle ne peut rien modifier d’autre. Quiconque s’en emparerait pourrait supprimer les certificats de votre domaine (le domaine cesse alors de fonctionner jusqu’à ce qu’il soit connecté de nouveau) ou ajouter des certificats pour d’autres noms : les dix premiers de votre compte Fly.io sont gratuits ; chacun des suivants coûte 0,10 dollar américain par mois, et un certificat générique (wildcard) 1 dollar américain par mois, sans limite de nombre.',
  // Announced (politely) when the key became ready while the card was open
  'settings.domain.key.readyNow': 'La clé de domaine est prête.',
  // The form that connects a domain
  'settings.domain.connectTitle': 'Connecter un domaine',
  'settings.domain.before':
    'Achetez d’abord le domaine chez Cloudflare (Domain Registration), et vérifiez là-bas que le renouvellement automatique est activé. Saisissez ensuite son nom ici.',
  'settings.domain.name': 'Nom de domaine',
  'settings.domain.nameHint': 'Sans https:// et sans www, par exemple yourpersonaldiary.app',
  'settings.domain.www': 'Aussi avec www devant',
  'settings.domain.connect': 'Connecter le domaine',
  'settings.domain.error.empty': 'Saisissez le nom de domaine.',
  'settings.domain.error.latinOnly': 'Un nom de domaine ne contient que des lettres latines sans accents, des chiffres, des points et des traits d’union. Vérifiez que le clavier est réglé sur l’anglais.',
  'settings.domain.error.bad': 'Ce n’est pas un nom de domaine valide. Comparez-le avec le nom que vous avez acheté.',
  'settings.domain.error.oneWord': 'Un nom de domaine comporte au moins deux parties séparées par un point, par exemple yourpersonaldiary.app',
  'settings.domain.error.ip': 'Saisissez le nom de domaine, pas une adresse numérique.',
  'settings.domain.error.ours': 'Ce nom appartient déjà au serveur ou ne peut pas être acheté. Saisissez le domaine que vous avez acheté.',
  'settings.domain.error.wildcard': 'Un nom contenant * ne peut pas être connecté ici. Saisissez le domaine lui-même.',
  // Announced (politely) when the name typed was cleaned (a scheme, a path, a trailing dot or "www." removed)
  'settings.domain.note.cleaned': 'Seul le nom de domaine est utilisé : {name}',
  // Step 1: the records. connectedNow is only announced (politely): after Connect, once the focus is on the step-1
  // heading, or when the records arrive later.
  'settings.domain.connectedNow': 'Fly.io connaît maintenant votre domaine. Ensuite, ajoutez les enregistrements ci-dessous chez Cloudflare.',
  'settings.domain.wwwFailed': 'Fly.io n’a pas encore accepté le nom avec www. Sélectionnez « Vérifier maintenant » dans quelques minutes pour réessayer.',
  'settings.domain.step1Title': 'Étape 1 : ajoutez ces enregistrements chez Cloudflare',
  'settings.domain.step1Intro':
    'Dans Cloudflare, ouvrez votre domaine, puis DNS, puis Records. Pour chaque enregistrement ci-dessous, sélectionnez « Add record », remplissez chaque champ comme indiqué ici - Proxy status doit indiquer DNS only - et sélectionnez Save. Chaque valeur a son propre bouton de copie.',
  // Shown in step 1 in place of the list while Fly.io has not given the records yet; after a Connect whose answer has
  // no records it is also announced (politely) in place of connectedNow
  'settings.domain.recordsPending': 'Fly.io n’a pas encore fourni les enregistrements. La carte les redemande d’elle-même et les affiche ici.',
  // The heading of each record group, and the names of its rows (the values of Proxy status and TTL are "DNS only" and
  // "Auto", in English)
  'settings.domain.record.label': 'Enregistrement {n} sur {count}',
  'settings.domain.record.type': 'Type',
  'settings.domain.record.name': 'Nom (Name)',
  'settings.domain.record.apex': '@ désigne le domaine lui-même : saisissez @ tel quel.',
  'settings.domain.record.ipv4': 'Adresse IPv4 (IPv4 address)',
  'settings.domain.record.ipv6': 'Adresse IPv6 (IPv6 address)',
  'settings.domain.record.target': 'Cible (Target)',
  'settings.domain.record.copyName': 'Copier le nom de l’enregistrement {n}',
  'settings.domain.record.copyValue': 'Copier la valeur de l’enregistrement {n}',
  'settings.domain.record.proxy': 'État du proxy (Proxy status)',
  'settings.domain.record.ttl': 'TTL',
  'settings.domain.dnsOnly': 'Vérifiez dans chaque enregistrement que Proxy status indique DNS only, et non Proxied.',
  // A button after the list: the records as the lines of a zone file, for Cloudflare's Import
  'settings.domain.copyZone': 'Copier les enregistrements sous forme de fichier de zone',
  // Step 2: the certificate and the state of each name
  'settings.domain.step2Title': 'Étape 2 : attendez le certificat de sécurité',
  'settings.domain.step2Intro':
    'Une fois les enregistrements sauvegardés, sélectionnez « Vérifier maintenant ». L’obtention des certificats prend généralement quelques minutes ; tant que cette carte est ouverte, elle les suit d’elle-même et annonce chaque changement.',
  // Announced only (a name, then its new state)
  'settings.domain.status.announce': '{name} : {state}',
  'settings.domain.state.waitingDns': 'En attente des enregistrements. Une fois qu’ils sont sauvegardés, sélectionnez « Vérifier maintenant ».',
  'settings.domain.state.proxied':
    'Le nom ne pointe pas encore vers le serveur. Dans Cloudflare, réglez Proxy status de chaque enregistrement de ce nom sur DNS only, et non sur Proxied, et comparez sa valeur avec celle affichée ici.',
  'settings.domain.state.wrongAddress': 'Le nom pointe vers une autre adresse. Comparez chaque enregistrement de ce nom avec les valeurs affichées ici.',
  'settings.domain.state.missingAaaa': 'L’enregistrement AAAA manque. Fly.io en a besoin pour vérifier que le domaine vous appartient.',
  'settings.domain.state.issuing': 'Les enregistrements sont corrects. Fly.io obtient le certificat de sécurité, généralement en quelques minutes.',
  'settings.domain.state.ready': 'Prêt : le nom fonctionne avec HTTPS.',
  'settings.domain.state.rateLimited': 'Let’s Encrypt, qui délivre le certificat, a demandé d’attendre. Fin de l’attente : {time}. Vous n’avez rien à faire : Fly.io réessaie de lui-même.',
  'settings.domain.state.stalled':
    'Cela prend plus de temps que d’habitude. Vérifiez les enregistrements chez Cloudflare, et que leur Proxy status est DNS only ; si ce n’est toujours pas prêt demain, consultez le manuel d’exploitation.',
  'settings.domain.state.caa': 'Un enregistrement CAA chez Cloudflare n’autorise pas Let’s Encrypt. Supprimez cet enregistrement, ou ajoutez-y letsencrypt.org.',
  // Fly.io's own English sentence follows (lang="en")
  'settings.domain.state.flyProblem': 'Fly.io signale un problème avec ce nom. Ses propres mots, en anglais, suivent.',
  'settings.domain.state.notApex':
    'Ce nom fait partie d’un domaine plus grand, donc ses enregistrements auraient besoin d’un autre nom que @. Cette carte ne connecte que des domaines entiers : retirez-le et saisissez le domaine que vous avez acheté.',
  'settings.domain.state.notAtFly': 'Fly.io ne connaît pas ce nom. Sélectionnez « Vérifier maintenant » pour l’ajouter de nouveau.',
  'settings.domain.checkedAt': 'Dernière vérification : {time}.',
  'settings.domain.checkNow': 'Vérifier maintenant',
  // Announced (politely)
  'settings.domain.checkWait': 'Prochaine interrogation possible de Fly.io sur ce domaine : {time}.',
  'settings.domain.noChange': 'Vérifié : rien n’a changé.',
  // Ready ({time} of reached: a hint only, with its date when it is not today)
  'settings.domain.works': 'Votre domaine fonctionne : {address}',
  'settings.domain.copyAddress': 'Copier l’adresse',
  'settings.domain.reached': 'Une visite passée par votre domaine est arrivée au serveur : {time}.',
  'settings.domain.rootNote': 'L’adresse ouvre le site. Les applications et les e-mails continuent d’utiliser l’adresse du serveur.',
  // Removal (a confirmation dialog with the account password)
  'settings.domain.remove': 'Retirer le domaine',
  'settings.domain.removeTitle': 'Retirer le domaine ?',
  'settings.domain.removeMessage': 'Le serveur cessera de répondre sur ce domaine, et ses certificats chez Fly.io seront supprimés : {domain}',
  'settings.domain.removeNote':
    'Le domaine reste à vous chez Cloudflare. Connecter le même nom plus de cinq fois en une semaine peut retarder son certificat de plusieurs jours.',
  'settings.domain.removeConfirm': 'Retirer',
  'settings.domain.removed':
    'Terminé : le domaine a été retiré. Supprimez maintenant ses enregistrements chez Cloudflare (DNS > Records), afin que le nom ne puisse pas mener plus tard à une adresse que le serveur n’a plus.',
  'settings.domain.removedFlyKept':
    'Terminé : le serveur ne répond plus sur le domaine. Fly.io n’a pas pu être joint pour supprimer ses certificats ; ils ne coûtent rien, et ils peuvent être supprimés plus tard dans le tableau de bord de Fly.io. Supprimez maintenant les enregistrements du domaine chez Cloudflare (DNS > Records), afin que le nom ne puisse pas mener plus tard à une adresse que le serveur n’a plus.',
  // Trouble (notAnswering is announced politely while the server restarts: the card keeps its last view)
  'settings.domain.notAnswering': 'Le serveur ne répond pas pour le moment ; la carte continue de l’interroger.',
  'settings.domain.flyUnavailable': 'Fly.io n’a pas répondu, donc l’état ci-dessous n’est peut-être plus à jour. La carte continue de l’interroger.',
  'settings.domain.flyChanged':
    'Fly.io a répondu d’une manière que ce serveur ne connaît pas, donc la carte ne peut ni ajouter ni supprimer de certificats pour le moment. Un domaine qui fonctionne continue de fonctionner (voir le manuel d’exploitation).',
};
export default messages;
