/** es - settings messages. Keys are prefixed 'settings.'; see shared/i18n/index.ts for the syntax. */
const messages: Record<string, string> = {
  // Language card (src/pages/settings/LanguageSection.tsx, src/context/LanguageContext.tsx)
  'settings.language.title': 'Idioma',
  'settings.language.label': 'Idioma de la interfaz',
  'settings.language.hint':
    'Todo el diario cambia al idioma elegido de inmediato. Antes de iniciar sesión, la elección se guarda en este dispositivo; después, se guarda en tu cuenta.',
  'settings.language.changed': 'Idioma actualizado: {language}',
  'settings.language.saveFailed': 'El idioma se ha cambiado en este dispositivo, pero no se ha podido guardar en la cuenta.',

  // Page titles (src/pages/SettingsPage.tsx, BackupPage.tsx)
  'settings.title': 'Ajustes',
  'settings.backup.pageTitle': 'Copia de seguridad, restauración y exportación',
  'settings.actionCancelled': 'Se ha cancelado la operación.',

  // Account card (src/pages/settings/AccountSection.tsx, ProfileEditor.tsx, ChangePasswordDialog.tsx)
  'settings.account.title': 'Cuenta',
  'settings.account.anonymousText':
    'Los ajustes de cuenta, seguridad, recordatorios y datos están disponibles después de iniciar sesión. Las preferencias de visualización se guardan en este dispositivo incluso sin cuenta.',
  'settings.account.setEmail': 'Definir',
  'settings.account.setEmailTitle': 'Definir la dirección de correo electrónico',
  'settings.account.emailSaved': 'Se ha guardado la dirección de correo electrónico.',
  'settings.account.editDetails': 'Editar datos',
  'settings.account.editDetailsHint': 'El nombre también se usa en el saludo de la parte superior del diario.',
  'settings.account.emailPassword': 'La contraseña de tu cuenta',
  'settings.account.emailPasswordHint': 'Necesaria para cambiar la dirección de correo, porque a ella se envían los correos para restablecer la contraseña.',
  'settings.account.profileSaved': 'Se han guardado tus datos.',
  'settings.account.noChanges': 'No se ha cambiado nada.',
  'settings.account.changePassword': 'Cambiar la contraseña',
  'settings.account.logout': 'Cerrar sesión',
  'settings.account.logoutQuestion':
    '¿Quieres cerrar la sesión del diario? Para volver tendrás que introducir tu nombre de usuario y tu contraseña.',
  'settings.account.oldPassword': 'Contraseña actual',
  'settings.account.newPassword': 'Nueva contraseña',
  'settings.account.confirmNewPassword': 'Confirmar la nueva contraseña',
  'settings.account.newPasswordHint': 'Al menos {min} caracteres, con letras y números',
  'settings.account.passwordChanged': 'La contraseña se ha cambiado correctamente',
  'settings.account.wrongOldPassword': 'La contraseña actual no es correcta. Inténtalo de nuevo.',
  'settings.account.passwordChangeHint': 'Al cambiar la contraseña se vuelve a cifrar el diario y se cierra la sesión en todos los demás dispositivos.',
  // Account ID row (hosted server only): the server owner copies it to turn the owner cards on.
  'settings.account.accountId': 'ID de cuenta',
  'settings.account.copyAccountId': 'Copiar ID de cuenta',
  'settings.account.accountIdCopied': 'ID de cuenta copiado',
  'settings.account.accountIdCopyFailed': 'No se ha podido copiar. Selecciona el ID de cuenta y cópialo a mano.',
  'settings.account.accountIdHint': 'Solo lo necesita el propietario del servidor, para activar las tarjetas de propietario.',

  // Connected devices (src/pages/settings/SessionsList.tsx)
  'settings.devices.title': 'Dispositivos conectados',
  'settings.devices.hint':
    'Todos los dispositivos que tienen ahora una sesión abierta en esta cuenta. Al desconectar un dispositivo, su sesión termina de inmediato.',
  'settings.devices.current': 'Este dispositivo',
  'settings.devices.remembered': 'Recordarme',
  'settings.devices.unknown': 'Dispositivo sin nombre',
  'settings.devices.connectedAt': 'Inicio de sesión',
  'settings.devices.lastSeen': 'Última actividad',
  'settings.devices.revoke': 'Desconectar',
  'settings.devices.revokeName': 'Desconectar {device}',
  'settings.devices.none': 'No hay dispositivos conectados.',
  'settings.devices.revoked': 'Se ha desconectado el dispositivo «{device}».',

  // Display card (src/pages/settings/DisplaySection.tsx)
  'settings.display.title': 'Visualización',
  'settings.display.theme': 'Tema',
  'settings.display.themeOption.system': 'Igual que el sistema',
  'settings.display.themeOption.light': 'Claro',
  'settings.display.themeOption.dark': 'Oscuro',
  'settings.display.themeOption.highContrast': 'Alto contraste',
  'settings.display.themeChanged': 'Tema actualizado: {label}',
  'settings.display.fontScale': 'Tamaño del texto',
  'settings.display.fontScaleOption.small': 'Pequeño ({percent} %)',
  'settings.display.fontScaleOption.normal': 'Normal ({percent} %)',
  'settings.display.fontScaleOption.large': 'Grande ({percent} %)',
  'settings.display.fontScaleOption.veryLarge': 'Muy grande ({percent} %)',
  'settings.display.fontScaleOption.huge': 'Enorme ({percent} %)',
  'settings.display.fontScaleOption.custom': 'Personalizado ({percent} %)',
  'settings.display.fontScaleChanged': 'Tamaño del texto actualizado: {label}',
  'settings.display.reduceMotion': 'Reducir el movimiento',
  'settings.display.reduceMotionHint': 'Desactiva las animaciones y las transiciones de la interfaz.',
  'settings.display.reduceMotionOn': 'Se ha activado la reducción de movimiento.',
  'settings.display.reduceMotionOff': 'Se ha desactivado la reducción de movimiento.',
  'settings.display.firstDayOfWeek': 'Primer día de la semana',
  'settings.display.sunday': 'Domingo',
  'settings.display.monday': 'Lunes',
  'settings.display.firstDayChanged': 'Primer día de la semana actualizado: {label}.',
  'settings.display.anonymousHint': 'Las preferencias se guardan en este navegador. Después de iniciar sesión se guardan en tu cuenta.',

  // Security card (src/pages/settings/SecuritySection.tsx)
  'settings.security.title': 'Seguridad',
  'settings.security.autoLock': 'Bloqueo automático por inactividad',
  'settings.security.autoLockHint':
    'Pasado el tiempo elegido, el diario muestra una pantalla de bloqueo y pide la contraseña. La sesión sigue abierta.',
  'settings.security.autoLockOff': 'Desactivado',
  'settings.security.autoLockChanged': 'Bloqueo automático: {label}',
  'settings.security.lockNow': 'Bloquear ahora',
  'settings.security.lockNowHint': 'También puedes bloquearlo en cualquier momento con Ctrl+L.',

  // Reminders card (src/pages/settings/RemindersSection.tsx)
  'settings.reminders.title': 'Recordatorios',
  'settings.reminders.enabled': 'Mostrar recordatorios',
  'settings.reminders.hint':
    'Los recordatorios son solo notificaciones locales, en el ordenador o en el navegador donde está abierto el diario. No se envía nada al exterior.',
  'settings.reminders.hintPhone':
    'En este teléfono, el recordatorio llega como notificación, también con la aplicación cerrada. Los recordatorios se crean en el propio teléfono; no se envía nada al exterior.',
  'settings.reminders.explanation':
    'La hora del recordatorio de un hábito se define en la página de hábitos, y el recordatorio de un evento, en el propio evento del calendario. Mientras esta opción esté desactivada, no se muestra ningún recordatorio.',
  'settings.reminders.on': 'Se han activado los recordatorios.',
  'settings.reminders.off': 'Se han desactivado los recordatorios.',
  'settings.reminders.habitsLink': 'Ir a la página de hábitos',

  // Privacy card (src/pages/settings/PrivacySection.tsx)
  // Link to the privacy policy page of the diary server (src/components/legal/PrivacyPolicyLink.tsx)
  'settings.privacy.policyLink': 'Política de privacidad',
  'settings.privacy.termsLink': 'Condiciones de uso',
  'settings.privacy.title': 'Privacidad',
  'settings.privacy.offlineLabel': 'Modo de privacidad sin conexión',
  'settings.privacy.offlineHint':
    'Con esta opción activada, la aplicación no puede abrir ninguna conexión de red salvo con su propio servidor local. Desactívala solo si usas el acceso remoto.',
  'settings.privacy.offlineOn': 'Se ha activado el modo de privacidad sin conexión.',
  'settings.privacy.offlineOff': 'Se ha desactivado el modo de privacidad sin conexión.',
  // Data card (src/pages/settings/DataSection.tsx)
  'settings.data.title': 'Datos',
  'settings.data.reassurance': 'Los datos de tu diario se guardan en tu cuenta personal y están cifrados de extremo a extremo.',
  'settings.data.seedDemo': 'Cargar datos de ejemplo',
  'settings.data.seedDemoTitle': 'Carga de datos de ejemplo',
  'settings.data.seedDemoMessage':
    'Ahora mismo el diario está vacío. Se crearán unos {days} días de entradas y hábitos ficticios para que puedas hacerte una idea de las observaciones, las estadísticas y la búsqueda. Puedes editarlos y eliminarlos como cualquier otra entrada.',
  'settings.data.seedDemoConfirm': 'Cargar',
  'settings.data.seedDemoDone':
    'Se han cargado {entries, plural, one {# entrada} other {# entradas}}, {habits, plural, one {# hábito} other {# hábitos}} y {logs, plural, one {# registro de hábito} other {# registros de hábitos}}.',

  // Delete account card - the last card of the page (src/pages/settings/DeleteAccountSection.tsx)
  'settings.deleteAccount.title': 'Eliminar la cuenta',
  'settings.deleteAccount.warning':
    'Al eliminar tu cuenta, se borra para siempre junto con su diario, sus hábitos, sus eventos del calendario y sus ajustes, y se cierra la sesión en todos los dispositivos. No se puede restaurar. Los archivos de copia de seguridad que hayas guardado en otro lugar no se ven afectados.',
  'settings.deleteAccount.button': 'Eliminar la cuenta',
  'settings.deleteAccount.dialogTitle': '¿Eliminar la cuenta «{username}»?',
  'settings.deleteAccount.passwordHint': 'Para confirmarlo, introduce la contraseña de la cuenta.',
  'settings.deleteAccount.understand': 'Entiendo que esto no se puede deshacer',
  'settings.deleteAccount.confirm': 'Eliminar la cuenta para siempre',
  'settings.deleteAccount.done': 'Se han eliminado todos los datos y la cuenta.',
  'settings.deleteAccount.wrongPassword': 'La contraseña no es correcta. Inténtalo de nuevo.',
  'settings.deleteAccount.ownerRemote':
    'Tu cuenta es la propietaria del acceso remoto en este ordenador. Al eliminarla, el acceso remoto se desactiva y se borran sus ajustes (dirección y token de DuckDNS, certificado); la cuenta más antigua que quede pasa a ser la propietaria y puede volver a configurarlo.',
  'settings.deleteAccount.ownerMail':
    'Tu cuenta es la propietaria del correo para restablecer la contraseña en este ordenador. Al eliminarla, se desactiva el envío de correos y se borran sus ajustes (cuenta de envío y contraseña de aplicación); la cuenta más antigua que quede pasa a ser la propietaria y puede volver a configurarlo.',
  'settings.deleteAccount.ownerBoth':
    'Tu cuenta es la propietaria del acceso remoto y del correo para restablecer la contraseña en este ordenador. Al eliminarla, ambos se desactivan y se borran sus ajustes (dirección y token de DuckDNS, certificado, cuenta de envío y contraseña de aplicación); la cuenta más antigua que quede pasa a ser su propietaria y puede volver a configurarlos.',
  // The owner line on the Your Personal Diary server (hosted mode): its owner is DIARY_OWNER_ID only, and deleting
  // the owner erases the mail settings and the addresses chosen for the website (the address written on it and the
  // address of its "Contact us" form), and promotes nobody (server/src/hosted/owner.ts, server/src/hosted/site-contact.ts,
  // docs/API.md "בעלות"). It names the page exactly as its title: "Owner settings" (shell.route.ownerSettings). A
  // connected domain is not bound to the owner account, so it keeps working (docs/server-tasks/OWNER-PAGE.md, decision
  // I.17); if the Domain card waits for a later version, the sentence "A connected domain keeps working." is left out.
  'settings.deleteAccount.ownerHosted':
    'Tu cuenta es la propietaria del servidor del diario. Al eliminarla, se dejan de enviar los correos para restablecer la contraseña a todas las cuentas, dejan de llegar los mensajes del formulario «Contacto» del sitio web, y se borran los ajustes del correo (cuenta de envío y contraseña de aplicación) y las direcciones que elegiste para el sitio web, que vuelve a mostrar su dirección original. Un dominio conectado sigue funcionando. Ninguna otra cuenta pasa a ser la propietaria, así que nadie podrá abrir la página «Ajustes de propietario» ni preparar un archivo del servidor. Si te vuelves a registrar, tu nueva cuenta tendrá un nuevo ID de cuenta, y habrá que volver a configurar DIARY_OWNER_ID con él en el servidor.',

  // Diagnostics card (src/pages/settings/DiagnosticsSection.tsx, desktop only)
  'settings.diagnostics.title': 'Diagnóstico',
  'settings.diagnostics.hint':
    'Información técnica sobre el servidor local que se ejecuta en segundo plano. Resulta útil si algo no funciona.',
  'settings.diagnostics.uiVersion': 'Versión de la interfaz',
  'settings.diagnostics.serverVersion': 'Versión del servidor',
  'settings.diagnostics.port': 'Puerto',
  'settings.diagnostics.lanStatus': 'Acceso por la red',
  'settings.diagnostics.lanOn': 'Activado',
  'settings.diagnostics.lanOff': 'Desactivado',
  'settings.diagnostics.startedAt': 'Inicio',
  'settings.diagnostics.showServerLog': 'Mostrar el registro del servidor',
  'settings.diagnostics.hideServerLog': 'Ocultar el registro del servidor',
  'settings.diagnostics.serverLog': 'Registro del servidor',
  'settings.diagnostics.serverLogEmpty': 'El registro del servidor está vacío.',
  'settings.diagnostics.serverLogLoaded': 'Registro del servidor cargado: {count, plural, one {# línea} other {# líneas}}.',
  'settings.diagnostics.serverLogFailed': 'No se ha podido leer el registro del servidor.',
  'settings.diagnostics.restartServer': 'Reiniciar el servidor',
  'settings.diagnostics.restartTitle': 'Reinicio del servidor',
  'settings.diagnostics.restartMessage':
    'El servidor local se cerrará y se volverá a iniciar, y la interfaz se recargará para volver a conectarse. Si no marcaste «Recordarme», puede que tengas que iniciar sesión de nuevo.',
  'settings.diagnostics.restartConfirm': 'Reiniciar',
  'settings.diagnostics.restarting': 'El servidor se está reiniciando. La interfaz se recargará en un momento.',
  'settings.diagnostics.restartFailed': 'No se ha podido reiniciar el servidor.',

  // Data card: phone (LAN) access, desktop only (src/pages/settings/LanAccessSection.tsx)
  'settings.lan.title': 'Acceso desde el teléfono en la red de casa',
  'settings.lan.label': 'Acceso desde el teléfono en la red de casa',
  'settings.lan.hint':
    'El servidor local también escuchará en la red wifi de casa, para que puedas abrir el mismo diario desde el teléfono. Los datos nunca salen de casa.',
  'settings.lan.onlyFromComputer':
    'El acceso desde el teléfono solo se puede activar o desactivar desde el ordenador en el que está instalado el diario.',
  'settings.lan.enabled': 'Se ha activado el acceso desde el teléfono.',
  'settings.lan.disabled': 'Se ha desactivado el acceso desde el teléfono.',
  'settings.lan.ownerOnly': 'Solo la cuenta propietaria de este ordenador (la primera que se creó en él) puede activar o desactivar el acceso desde el móvil.',
  'settings.lan.statusOn': 'El acceso desde el móvil está activado.',
  'settings.lan.statusOff': 'El acceso desde el móvil está desactivado.',
  'settings.lan.confirmTitle': 'Activar el acceso desde el móvil',
  'settings.lan.confirmMessage': 'Los móviles y ordenadores de la red de casa podrán abrir la página de inicio de sesión del diario. Para confirmar, escribe la contraseña de tu cuenta.',
  'settings.lan.urlsTitle': 'Direcciones para abrir en el teléfono',
  'settings.lan.noUrls': 'No se ha encontrado ninguna dirección de red. Comprueba que el ordenador esté conectado a la wifi y vuelve a intentarlo.',
  'settings.lan.copy': 'Copiar',
  'settings.lan.copyName': 'Copiar {url}',
  'settings.lan.copied': 'Se ha copiado la dirección {url}.',
  'settings.lan.copyFailed': 'No se ha podido copiar. Puedes seleccionar la dirección y copiarla a mano.',
  'settings.lan.instructionsTitle': 'Cómo conectarse desde el teléfono',
  'settings.lan.instructions.sameNetwork': 'Comprueba que el teléfono esté conectado a la misma red wifi que el ordenador.',
  'settings.lan.instructions.openUrl':
    'Abre una de las direcciones anteriores en el navegador del teléfono e inicia sesión con el mismo nombre de usuario y la misma contraseña.',
  'settings.lan.instructions.firewall':
    'La primera vez, el Firewall de Windows puede pedir permiso: permite el acceso solo en redes privadas.',
  'settings.lan.instructions.sameServer':
    'El teléfono ve exactamente lo mismo que el ordenador, porque los dos trabajan con el mismo servidor local.',

  // Backup page: backup card (src/pages/settings/BackupCreateSection.tsx)
  'settings.backup.title': 'Copia de seguridad',
  'settings.backup.explanation':
    'El archivo de copia de seguridad es una copia cifrada de todo el diario (entradas, hábitos, eventos del calendario y ajustes) en formato .mpd. Guárdalo en un lugar seguro, por ejemplo en un disco externo. Sin la contraseña no se puede abrir.',
  'settings.backup.ownPassword': 'Otra contraseña para la copia de seguridad',
  'settings.backup.ownPasswordHint':
    'De forma predeterminada, la copia de seguridad se cifra con la contraseña de la cuenta. Puedes elegir otra contraseña solo para este archivo.',
  'settings.backup.password': 'Contraseña de la copia de seguridad',
  'settings.backup.passwordConfirm': 'Confirmar la contraseña de la copia de seguridad',
  'settings.backup.create': 'Crear archivo de copia de seguridad',
  'settings.backup.fileFilter': 'Archivo de copia de seguridad cifrado',
  'settings.backup.created': 'Copia de seguridad creada: {fileName} ({size}).',

  // Backup page: restore card (src/pages/settings/RestoreSection.tsx)
  'settings.restore.title': 'Restaurar desde una copia de seguridad',
  'settings.restore.explanation':
    'Al restaurar, el diario actual se sustituye por el contenido del archivo de copia de seguridad. La contraseña de la cuenta no cambia.',
  'settings.restore.pickFile': 'Elegir archivo de copia de seguridad',
  'settings.restore.fileField': 'Archivo de copia de seguridad',
  'settings.restore.fileHint': 'Un archivo .mpd creado en esta página.',
  'settings.restore.chosenFile': 'Archivo',
  'settings.restore.fileSize': 'Tamaño',
  'settings.restore.fileStatus': 'Estado',
  'settings.restore.inspecting': 'Comprobando el archivo…',
  'settings.restore.action': 'Restaurar desde la copia de seguridad',
  'settings.restore.confirmTitle': '¿Restaurar desde la copia de seguridad?',
  'settings.restore.warning':
    'El diario actual (todas las entradas, hábitos, eventos del calendario y ajustes) se sustituirá por el contenido del archivo de copia de seguridad. No se puede deshacer. Te recomendamos crear antes una copia de seguridad del diario actual.',
  'settings.restore.confirm': 'Restaurar',
  'settings.restore.done':
    'Restauración completada: {entries, plural, one {# entrada} other {# entradas}} y {habits, plural, one {# hábito} other {# hábitos}}.',
  'settings.restore.needFile': 'Elige un archivo de copia de seguridad',
  'settings.restore.invalidFile': 'El archivo elegido no es un archivo de copia de seguridad válido',

  // Backup page: export card (src/pages/settings/ExportSection.tsx)
  'settings.export.title': 'Exportar',
  'settings.export.explanation':
    'La exportación crea un archivo legible (sin cifrar) con las entradas, por ejemplo para leerlas, imprimirlas o usarlas en otro programa. Guárdalo con el cuidado correspondiente. En TXT, JSON y PDF el archivo también incluye los eventos del calendario.',
  'settings.export.format': 'Formato',
  'settings.export.formatOption.txt': 'TXT: texto',
  'settings.export.formatOption.csv': 'CSV: tabla',
  'settings.export.formatOption.json': 'JSON: datos completos',
  'settings.export.formatOption.pdf': 'PDF: documento',
  'settings.export.formatHint.txt': 'Un archivo de texto sin formato que se abre en cualquier ordenador o teléfono',
  'settings.export.formatHint.csv': 'Para abrirlo en Excel o en una hoja de cálculo',
  'settings.export.formatHint.json': 'Todos los campos, ideal para pasar los datos a otro programa',
  'settings.export.formatHint.pdf': 'Un documento con formato para leer e imprimir',
  'settings.export.filter.txt': 'Archivo de texto',
  'settings.export.filter.csv': 'Archivo CSV',
  'settings.export.filter.json': 'Archivo JSON',
  'settings.export.filter.pdf': 'Documento PDF',
  'settings.export.from': 'Desde la fecha',
  'settings.export.to': 'Hasta la fecha',
  'settings.export.rangeHint': 'Déjalo vacío para exportar todo el diario.',
  'settings.export.rangeError': 'La fecha final debe ser igual o posterior a la fecha inicial',
  'settings.export.includeHabits': 'Incluir hábitos y registros',
  'settings.export.includeHabitsCsv': 'Un archivo CSV contiene solo las entradas. Los hábitos se incluyen en TXT, JSON y PDF.',
  'settings.export.action': 'Exportar',
  'settings.export.done': 'Exportación completada: {count, plural, one {# entrada} other {# entradas}}.',
  'settings.export.doneWithFile': 'Exportación completada: {count, plural, one {# entrada} other {# entradas}}. {fileName}',
  'settings.export.downloaded': 'Exportación completada. Se ha descargado el archivo {fileName}.',

  // Remote access card (src/pages/settings/RemoteAccessSection.tsx; the Privacy card's confirmation in PrivacySection.tsx)
  'settings.remote.title': 'Acceso remoto',
  'settings.remote.intro':
    'Abre tu diario desde cualquier lugar (el teléfono u otro ordenador) en tu propia dirección de DuckDNS. El diario se queda en este ordenador y no se sube nada a la nube: este ordenador responde mediante una conexión HTTPS cifrada.',
  'settings.remote.switchLabel': 'Permitir el acceso desde internet',
  'settings.remote.switchHint':
    "Desactivado de forma predeterminada. Mientras está activado, este ordenador se comunica con DuckDNS (para que tu dirección siga apuntando aquí) y con Let's Encrypt (para el certificado de seguridad), por lo que se desactiva el modo de privacidad sin conexión.",
  'settings.remote.enabled':
    'Se ha activado el acceso remoto. La configuración puede tardar unos dos minutos; el estado de abajo se actualiza solo.',
  'settings.remote.disabled': 'Se ha desactivado el acceso remoto. El diario ya no se puede abrir desde internet.',
  'settings.remote.offlineTurnedOff':
    "Se ha desactivado el modo de privacidad sin conexión, porque el acceso remoto se conecta a DuckDNS y a Let's Encrypt.",
  'settings.remote.detailsTitle': 'Datos de conexión',
  'settings.remote.hostname': 'Dirección de DuckDNS',
  'settings.remote.hostnameHint': 'El nombre que creaste en duckdns.org, por ejemplo yourpersonaldiary.duckdns.org.',
  'settings.remote.hostnameInvalid':
    'Introduce un nombre de DuckDNS como yourpersonaldiary.duckdns.org (letras inglesas, números y guiones).',
  'settings.remote.token': 'Token de DuckDNS',
  'settings.remote.tokenHint':
    'Aparece en la parte superior de tu página de duckdns.org después de iniciar sesión. Se guarda cifrado en este ordenador y no se vuelve a mostrar nunca.',
  'settings.remote.tokenSaved': 'Hay un token guardado. Deja el campo vacío para conservarlo o introduce un token nuevo para sustituirlo.',
  'settings.remote.tokenMissing': 'Introduce tu token de DuckDNS.',
  'settings.remote.tokenInvalid':
    'Un token de DuckDNS tiene este aspecto: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx (números y las letras de la a a la f).',
  'settings.remote.showToken': 'Mostrar el token',
  'settings.remote.publicPort': 'Puerto en el router',
  'settings.remote.publicPortHint':
    'El puerto por el que internet llega a este ordenador. El 443 es el puerto HTTPS estándar; cámbialo solo si tu proveedor de internet lo bloquea.',
  'settings.remote.portInvalid': 'Introduce un número entero entre 1 y 65535.',
  'settings.remote.upnp': 'Abrir el puerto del router automáticamente (UPnP)',
  'settings.remote.upnpHint':
    'Funciona con la mayoría de los routers domésticos. Si no funciona, las instrucciones de abajo explican cómo abrir el puerto a mano.',
  'settings.remote.save': 'Guardar datos',
  'settings.remote.saved': 'Se han guardado los datos del acceso remoto.',
  'settings.remote.test': 'Probar la conexión',
  'settings.remote.testTitle': 'Resultados de la prueba de conexión',
  'settings.remote.testDone': 'Prueba de conexión terminada: se han superado {passed} de {total} comprobaciones.',
  'settings.remote.statusTitle': 'Estado',
  'settings.remote.busy': 'Configurando el acceso remoto. Puede tardar unos dos minutos; la lista se actualiza sola.',
  'settings.remote.ready': 'El acceso remoto está listo. La dirección de tu diario: {url}',
  'settings.remote.failed': 'No se ha podido configurar el acceso remoto: {message}',
  'settings.remote.lastError': 'Último problema: {message}',
  'settings.remote.nextRetry': 'Próximo intento automático: {time}.',
  'settings.remote.stepAt': 'Actualizado: {time}',
  'settings.remote.state.idle': 'Sin iniciar',
  'settings.remote.state.running': 'En curso',
  'settings.remote.state.ok': 'Hecho',
  'settings.remote.state.error': 'Error',
  'settings.remote.state.warning': 'Aviso',
  'settings.remote.state.skipped': 'Omitido',
  'settings.remote.step.duckdns': 'Dirección de DuckDNS',
  'settings.remote.step.certificate': "Certificado de seguridad (Let's Encrypt)",
  'settings.remote.step.listener': 'Conexión segura (HTTPS)',
  'settings.remote.step.upnp': 'Puerto del router',
  'settings.remote.check.duckdns': 'Actualización de DuckDNS',
  'settings.remote.check.upnp': 'Router (UPnP)',
  'settings.remote.check.dns': 'Resolución de la dirección (DNS)',
  'settings.remote.check.https': 'Conexión HTTPS',
  'settings.remote.publicIp': 'Dirección IP pública',
  'settings.remote.unknown': 'Desconocida',
  'settings.remote.certificate': 'Certificado',
  'settings.remote.certificateValid':
    'Válido hasta el {date} ({days, plural, one {queda # día} other {quedan # días}}), emitido por {issuer}. Se renueva automáticamente.',
  'settings.remote.certificateStaging':
    "Es un certificado de prueba (entorno de pruebas de Let's Encrypt); los navegadores mostrarán una advertencia.",
  'settings.remote.noCertificate': 'Todavía no hay ningún certificado.',
  'settings.remote.renew': 'Renovar el certificado',
  'settings.remote.renewStarted': 'Se ha iniciado la renovación del certificado. Puede tardar unos dos minutos.',
  'settings.remote.urlTitle': 'La dirección de tu diario',
  'settings.remote.urlHint': 'Abre esta dirección en el teléfono o en cualquier ordenador e inicia sesión con tu nombre de usuario y tu contraseña.',
  'settings.remote.noUrl': 'La dirección aparecerá aquí cuando la conexión segura esté lista.',
  'settings.remote.qrLabel': 'Código QR de la dirección {url}',
  'settings.remote.qrHint': 'Escanea el código con la cámara del teléfono para abrir la dirección.',
  'settings.remote.instructionsTitle': 'Cómo funciona y qué necesitas',
  'settings.remote.instructions.account':
    'Crea una cuenta gratuita en duckdns.org, añade un nombre (por ejemplo, yourpersonaldiary) y copia el token que aparece en la página.',
  'settings.remote.instructions.enter':
    'Introduce arriba el nombre y el token, marca «Permitir el acceso desde internet», escribe la contraseña de tu cuenta y selecciona Guardar.',
  'settings.remote.instructions.firstCertificate':
    'El primer certificado puede tardar unos dos minutos. La lista de estado se actualiza sola.',
  'settings.remote.instructions.keepOn':
    'Mantén este ordenador encendido y la aplicación del diario abierta: solo se puede acceder al diario mientras ambos estén en marcha.',
  'settings.remote.instructions.manualForward':
    'Si el puerto del router no se puede abrir automáticamente, abre la configuración del router y redirige el puerto externo {publicPort} (TCP) a la dirección de este ordenador, {ip}, puerto {port}.',
  'settings.remote.instructions.manualForwardNoIp':
    'Si el puerto del router no se puede abrir automáticamente, abre la configuración del router y redirige el puerto externo {publicPort} (TCP) a este ordenador (su dirección en la red de casa), puerto {port}.',
  'settings.remote.instructions.signIn':
    'En el teléfono, abre la dirección e inicia sesión con tu nombre de usuario y tu contraseña: ahí está todo lo que has escrito.',
  'settings.remote.instructions.firewall':
    'Si el Firewall de Windows pregunta si quieres permitir diary-server.exe (parte de Your Personal Diary), permítelo (puede que haga falta la aprobación de un administrador). De lo contrario, las conexiones desde internet quedarán bloqueadas.',
  'settings.remote.instructions.atHome':
    'En casa, en la misma red, puede que la dirección de internet no se abra (muchos routers no lo admiten). Allí, usa en su lugar el «Acceso desde el teléfono en la red de casa».',
  'settings.remote.privacyNote':
    "Privacidad: tus entradas se quedan en este ordenador y solo viajan, cifradas, a los dispositivos desde los que inicias sesión. DuckDNS conoce la dirección IP pública de este ordenador y Let's Encrypt conoce el nombre de tu dirección. Cualquiera que conozca la dirección puede llegar a la página de inicio de sesión, así que usa una contraseña segura; si se introduce una contraseña incorrecta varias veces, se bloquean los inicios de sesión desde otros dispositivos durante 15 minutos (desde este ordenador siempre se puede iniciar sesión). No se pueden crear cuentas nuevas a través de internet.",
  'settings.remote.offlineConflictTitle': '¿Activar el modo de privacidad sin conexión?',
  'settings.remote.offlineConflictMessage':
    "El modo de privacidad sin conexión no permite las conexiones que necesita el acceso remoto (DuckDNS y Let's Encrypt). Al activarlo también se desactiva el acceso remoto y el diario ya no se podrá abrir desde internet.",
  'settings.remote.offlineConflictConfirm': 'Desactivar el acceso remoto',
  'settings.remote.disabledByOffline': 'Se ha desactivado el acceso remoto.',
  'settings.remote.offlineConflictPassword': 'Introduce la contraseña de tu cuenta para desactivar el acceso remoto.',
  // Ownership and the locked card (only the account that set remote access up can view or change it).
  'settings.remote.ownerNote':
    'Solo tu cuenta puede ver o cambiar estos ajustes. Las demás cuentas de este ordenador no ven esta tarjeta.',
  'settings.remote.setupOwnerNote':
    'La cuenta que guarde estos ajustes será la única de este ordenador que pueda verlos o cambiarlos.',
  'settings.remote.currentTitle': 'Ajustes actuales',
  'settings.remote.summary.state': 'Acceso remoto',
  'settings.remote.summary.on': 'Activado',
  'settings.remote.summary.off': 'Desactivado',
  'settings.remote.summary.tokenSaved': 'Guardado (cifrado, nunca se muestra)',
  'settings.remote.summary.upnp': 'Apertura del puerto del router',
  'settings.remote.summary.upnpAuto': 'Automática (UPnP)',
  'settings.remote.summary.upnpManual': 'Manual, en la configuración del router',
  'settings.remote.lockedHint':
    'Los ajustes están bloqueados. Para cambiarlos, selecciona «Cambiar ajustes» e introduce la contraseña de tu cuenta.',
  'settings.remote.change': 'Cambiar ajustes',
  'settings.remote.unlockTitle': 'Cambiar los ajustes del acceso remoto',
  'settings.remote.unlockMessage':
    'Para proteger tu diario, introduce la contraseña de tu cuenta antes de cambiar desde dónde y cómo se puede acceder a él por internet.',
  'settings.remote.unlocked': 'Los ajustes se pueden editar. Cambia los datos y selecciona Guardar.',
  'settings.remote.editCancelled': 'No se ha hecho ningún cambio. Los ajustes vuelven a estar bloqueados.',
  'settings.remote.savedLocked': 'Se han guardado los ajustes del acceso remoto y se han vuelto a bloquear.',
  'settings.remote.password': 'La contraseña de tu cuenta',
  'settings.remote.passwordHint': 'Necesaria para guardar. A partir de entonces, solo esta cuenta podrá ver o cambiar el acceso remoto.',
  'settings.remote.passwordMissing': 'Introduce la contraseña de tu cuenta.',
  'settings.remote.wrongPassword': 'La contraseña no es correcta.',
  // E-mail for password reset (src/pages/settings/MailSection.tsx; owner-only, locked after setup, like remote access).
  'settings.mail.title': 'Correo para restablecer la contraseña',
  'settings.mail.intro':
    'Cuando alguien olvida su contraseña, el diario le envía por correo un enlace y un código para elegir una nueva. Para ello, el diario necesita una cuenta de correo desde la que enviar, por ejemplo la dirección de Gmail que creaste para el diario.',
  'settings.mail.ownerNote':
    'Solo tu cuenta puede ver o cambiar estos ajustes. Las demás cuentas de este ordenador no ven esta tarjeta.',
  // The Mail card on a hosted server (MailSettingsView.hostedRule; docs/server-tasks/OWNER-PAGE.md B.13): one of these
  // two paragraphs, right after the owner note. Translator note: {address} is the website's original address (an
  // e-mail address, shown left to right): keep it at the end, after the colon.
  'settings.mail.hostedRule':
    'Cada cambio aquí se notifica por correo a la dirección de tu cuenta y a la dirección original del sitio web. En este servidor, el correo se envía solo a través de Gmail, y solo desde la dirección original del sitio web: {address}',
  // The same, when the release has no original address (only the Gmail rule applies)
  'settings.mail.hostedRuleGmail':
    'En este servidor, el correo se envía solo a través de Gmail. Cada cambio aquí se notifica por correo a la dirección de tu cuenta.',
  'settings.mail.setupOwnerNote':
    'La cuenta que guarde estos ajustes será la única de este ordenador que pueda verlos o cambiarlos.',
  'settings.mail.switchLabel': 'Enviar correos para restablecer la contraseña',
  'settings.mail.switchHint':
    'Mientras esté activado, el diario se conecta al servidor de correo solo para enviar correos de restablecimiento de contraseña y correos de prueba.',
  'settings.mail.detailsTitle': 'Cuenta de envío',
  'settings.mail.address': 'Dirección de Gmail',
  'settings.mail.addressHint':
    'Los correos se envían desde esta dirección, con el nombre de remitente «Your Personal Diary».',
  'settings.mail.addressInvalid': 'Introduce una dirección de correo válida.',
  'settings.mail.appPassword': 'Contraseña de aplicación',
  'settings.mail.appPasswordHint':
    'La contraseña de aplicación de 16 letras que Google creó para el diario, no tu contraseña normal de Gmail. Los espacios no importan.',
  'settings.mail.appPasswordSaved':
    'Hay una contraseña de aplicación guardada (cifrada, nunca se muestra). Deja el campo vacío para conservarla.',
  'settings.mail.appPasswordMissing': 'Introduce la contraseña de aplicación.',
  'settings.mail.appPasswordGmail':
    'Una contraseña de aplicación de Gmail tiene 16 letras. Tu contraseña normal de Gmail no funciona aquí.',
  'settings.mail.advanced': 'Avanzado: servidor de correo',
  'settings.mail.host': 'Servidor de correo saliente (SMTP)',
  'settings.mail.hostHint': 'Para Gmail: smtp.gmail.com',
  'settings.mail.hostInvalid': 'Introduce el nombre del servidor de correo, por ejemplo smtp.gmail.com.',
  'settings.mail.port': 'Puerto',
  'settings.mail.portHint': '465 con SSL/TLS, 587 con STARTTLS',
  'settings.mail.portInvalid': 'Introduce un número de puerto del 1 al 65535.',
  'settings.mail.security': 'Cifrado',
  'settings.mail.security.tls': 'SSL/TLS (normalmente puerto 465)',
  'settings.mail.security.starttls': 'STARTTLS (normalmente puerto 587)',
  'settings.mail.password': 'La contraseña de tu cuenta',
  'settings.mail.passwordHint':
    'La contraseña de tu cuenta del diario. Necesaria para guardar; a partir de entonces, solo esta cuenta podrá ver o cambiar estos ajustes.',
  'settings.mail.passwordMissing': 'Introduce la contraseña de tu cuenta.',
  'settings.mail.wrongPassword': 'La contraseña no es correcta.',
  'settings.mail.saved': 'Se han guardado los ajustes de correo.',
  'settings.mail.savedLocked': 'Se han guardado y bloqueado los ajustes de correo.',
  'settings.mail.enabled':
    'El envío de correos para restablecer la contraseña está activado. Selecciona «Enviar correo de prueba» para comprobarlo.',
  'settings.mail.disabled': 'El envío de correos para restablecer la contraseña está desactivado.',
  'settings.mail.notReady':
    'Todavía no se pueden enviar correos: faltan datos. Selecciona «Cambiar ajustes» para completarlos.',
  'settings.mail.currentTitle': 'Ajustes actuales',
  'settings.mail.summary.state': 'Envío de correos de restablecimiento',
  'settings.mail.summary.on': 'Activado',
  'settings.mail.summary.off': 'Desactivado',
  'settings.mail.summary.address': 'Se envía desde',
  'settings.mail.summary.appPassword': 'Contraseña de aplicación',
  'settings.mail.summary.appPasswordSaved': 'Guardada (cifrada, nunca se muestra)',
  'settings.mail.summary.server': 'Servidor de correo',
  'settings.mail.summary.serverValue': '{host}, puerto {port}, {security}',
  'settings.mail.lockedHint':
    'Los ajustes están bloqueados. Para cambiarlos, selecciona «Cambiar ajustes» e introduce la contraseña de tu cuenta.',
  'settings.mail.change': 'Cambiar ajustes',
  'settings.mail.unlockTitle': 'Cambiar los ajustes de correo',
  'settings.mail.unlockMessage':
    'Para proteger tu diario, introduce la contraseña de tu cuenta antes de cambiar la cuenta desde la que el diario envía correos.',
  'settings.mail.unlocked': 'Los ajustes se pueden editar. Cambia los datos y selecciona Guardar.',
  'settings.mail.editCancelled': 'No se ha hecho ningún cambio. Los ajustes vuelven a estar bloqueados.',
  'settings.mail.test': 'Enviar correo de prueba',
  'settings.mail.testHint': 'Envía un correo breve a tu propia dirección: {email}.',
  'settings.mail.testNoEmail':
    'Tu cuenta todavía no tiene dirección de correo. Añade una en Ajustes > Cuenta para recibir el correo de prueba.',
  'settings.mail.testSent':
    'Se ha enviado un correo de prueba a {email}. Revisa la bandeja de entrada (y la carpeta de spam).',
  'settings.mail.testFailed': 'No se ha podido enviar el correo de prueba. {message}',
  'settings.mail.instructionsTitle': 'Cómo obtener una contraseña de aplicación de Gmail',
  'settings.mail.instructions.signIn':
    'Inicia sesión en myaccount.google.com con la cuenta de Gmail desde la que enviará el diario.',
  'settings.mail.instructions.twoStep':
    'Abre «Seguridad» y activa la verificación en dos pasos. Google solo ofrece contraseñas de aplicación a las cuentas con verificación en dos pasos.',
  'settings.mail.instructions.create':
    'Abre myaccount.google.com/apppasswords (o busca «Contraseñas de aplicaciones» en tu cuenta de Google), escribe un nombre como «Your Personal Diary» y selecciona «Crear».',
  'settings.mail.instructions.copy':
    'Google muestra una sola vez una contraseña de 16 letras. Escríbela aquí en el campo «Contraseña de aplicación» (los espacios no importan), introduce la contraseña de tu cuenta y selecciona «Guardar».',
  'settings.mail.instructions.test':
    'Selecciona «Enviar correo de prueba» y comprueba que llega a tu bandeja de entrada.',
  'settings.mail.whyAppPassword':
    '¿Por qué una contraseña de aplicación? Google rechaza la contraseña normal de Gmail en los programas de correo, así que aquí no funciona. Una contraseña de aplicación solo sirve para el correo y puedes revocarla en tu cuenta de Google en cualquier momento.',
  'settings.mail.privacyNote':
    'La contraseña de aplicación se guarda cifrada en este ordenador y no se vuelve a mostrar. Los correos solo contienen el enlace y el código de restablecimiento, nunca nada de tu diario.',

  // Your Personal Diary server (src/pages/settings/PrivacySection.tsx; the published apps, the web UI it serves)
  'settings.hosted.reassurance': 'Tu diario se guarda en el servidor de Your Personal Diary y está cifrado con tu contraseña.',
  'settings.hosted.serverAddress': 'Servidor del diario: {host}',
  'settings.hosted.offlineHint': 'Con esta opción activada, la aplicación no puede abrir ninguna conexión de red salvo con el servidor del diario.',
  // Server card (src/pages/settings/ServerSection.tsx): hosted server, its owner only (docs/android-tasks/SERVER-CARD.md)
  'settings.server.title': 'Servidor',
  'settings.server.intro': 'El estado del servidor de Your Personal Diary. Solo tú, como propietario, ves esta tarjeta.',
  'settings.server.refresh': 'Actualizar',
  'settings.server.refreshed': 'Se ha actualizado el estado del servidor.',
  'settings.server.version': 'Versión',
  'settings.server.uptime': 'Tiempo en funcionamiento',
  'settings.server.accounts': 'Cuentas',
  'settings.server.accountsValue': '{count} de un máximo de {max}',
  'settings.server.registrations': 'Cuentas nuevas en las últimas 24 horas',
  'settings.server.disk': 'Disco',
  'settings.server.diskValue': '{used} usados, {free} libres ({percent})',
  'settings.server.diskLow':
    'Solo queda libre el {percent} del disco. Amplía el disco pronto («Tamaño del disco», más abajo): cuando el disco se llena, los cambios ya no se pueden guardar.',
  // "Enough for" row (ServerStatus.capacity, 2026-11-13): {count} picks the plural form; {users}, {atQuota} and {max} arrive formatted with the grouping of the language
  'settings.server.capacity': 'Suficiente para',
  'settings.server.capacityValue':
    'Aproximadamente {count, plural, one {{users} usuario} many {{users} de usuarios} other {{users} usuarios}} (escribiendo cada día durante dos o tres años); al menos {atQuota} aunque cada diario llene su cuota de {quota}',
  'settings.server.capacityValueNoQuota':
    'Aproximadamente {count, plural, one {{users} usuario} many {{users} de usuarios} other {{users} usuarios}} (escribiendo cada día durante dos o tres años)',
  'settings.server.capacityHint':
    'Cómo se calcula: cada cuenta ocupa en el disco aproximadamente {copies, plural, one {# vez} other {# veces}} el tamaño de su diario (el diario y su copia de seguridad, y ambos otra vez en cada uno de los dos archivos del servidor), el {percent} del disco queda libre y cada diario cuenta como {size}. Hoy el diario medio ocupa {average}.',
  'settings.server.capacityHintNoDiaries':
    'Cómo se calcula: cada cuenta ocupa en el disco aproximadamente {copies, plural, one {# vez} other {# veces}} el tamaño de su diario (el diario y su copia de seguridad, y ambos otra vez en cada uno de los dos archivos del servidor), el {percent} del disco queda libre y cada diario cuenta como {size}. Todavía no hay diarios.',
  'settings.server.capacityNote':
    'El límite de cuentas ({max}) es mayor que esta estimación. Antes de que el número de cuentas se acerque a la estimación, amplía el disco («Tamaño del disco», más abajo) o baja DIARY_MAX_ACCOUNTS (consulta el manual de operaciones).',
  'settings.server.storage': 'Guardado en el disco',
  'settings.server.storageOk': 'Correcto',
  'settings.server.storageFailed': 'Con fallos: no se puede guardar',
  'settings.server.storageAlert':
    'Ahora mismo el servidor no puede guardar los cambios en su disco. Revisa el espacio libre y el registro (consulta el manual de operaciones).',
  'settings.server.lastSave': 'Último guardado correcto',
  'settings.server.noSaveYet': 'Ninguno desde que se inició el servidor',
  'settings.server.memory': 'Memoria en uso',
  'settings.server.gigabytes': '{value} GB',
  'settings.server.lastArchive': 'Último archivo del servidor',
  'settings.server.noArchive': 'Todavía ninguno',
  'settings.server.archiveDueNone': 'Todavía no hay ningún archivo del servidor. Prepara uno abajo y descárgalo en tu ordenador.',
  'settings.server.archiveDueOld':
    'El último archivo del servidor tiene más de {days} días. Prepara uno nuevo abajo y descárgalo en tu ordenador.',
  'settings.server.archive.title': 'Archivo del servidor',
  'settings.server.archive.intro':
    'Una copia cifrada de todos los datos del servidor, para restaurarlo después de un desastre. Se escribe en el disco del servidor, que guarda los 2 más recientes, y luego lo descargas en tu ordenador con un comando en tu propia ventana de PowerShell. Nunca se puede descargar a través del sitio web ni de la aplicación.',
  'settings.server.archive.listTitle': 'Archivos en el servidor',
  'settings.server.archive.created': 'Preparado',
  'settings.server.archive.size': 'Tamaño',
  'settings.server.archive.download': 'Comando de descarga',
  'settings.server.archive.check': 'Comando de comprobación',
  'settings.server.archive.copyDownload': 'Copiar el comando de descarga',
  'settings.server.archive.copyCheck': 'Copiar el comando de comprobación',
  'settings.server.archive.copied': 'Se ha copiado el comando.',
  'settings.server.archive.copyFailed': 'No se ha podido copiar. Selecciona el comando y cópialo a mano.',
  'settings.server.archive.stepsTitle': 'Cómo descargar el archivo',
  'settings.server.archive.step.open': 'En tu ordenador, abre PowerShell en la carpeta donde quieras guardar el archivo.',
  'settings.server.archive.step.download': 'Pega el comando de descarga y pulsa Intro.',
  'settings.server.archive.step.check':
    'Pega el comando de comprobación y pulsa Intro. Debe mostrar True; si no, vuelve a descargar el archivo.',
  'settings.server.archive.step.keep':
    'Guarda el archivo sin conexión (por ejemplo, en un disco externo) y la frase de contraseña en otro lugar seguro.',
  'settings.server.archive.prepare': 'Preparar archivo del servidor',
  'settings.server.archive.formTitle': 'Preparar un archivo nuevo',
  'settings.server.archive.password': 'La contraseña de tu cuenta',
  'settings.server.archive.passphrase': 'Frase de contraseña del archivo',
  'settings.server.archive.passphraseHint': 'Al menos {min} caracteres. No es la contraseña de tu cuenta: elige otra distinta y anótala.',
  'settings.server.archive.passphraseRepeat': 'Repite la frase de contraseña del archivo',
  'settings.server.archive.passphraseWarning': 'La frase de contraseña es necesaria para restaurar el archivo y no se puede recuperar.',
  'settings.server.archive.passwordMissing': 'Introduce la contraseña de tu cuenta.',
  'settings.server.archive.passphraseShort': 'La frase de contraseña del archivo debe tener al menos {min} caracteres.',
  'settings.server.archive.passphraseLong': 'La frase de contraseña del archivo puede tener como máximo {max} caracteres.',
  'settings.server.archive.passphraseMismatch': 'Las dos frases de contraseña no coinciden.',
  'settings.server.archive.submit': 'Preparar archivo',
  'settings.server.archive.preparing': 'Preparando el archivo. Puede tardar un minuto: no cierres esta página.',
  'settings.server.archive.ready': 'El archivo {name} ({size}) está listo. Descárgalo ahora con el comando de abajo.',
  'settings.server.archive.busy': 'Se está preparando un archivo en este momento.',
  'settings.server.archive.nextAt': 'El próximo archivo se podrá preparar a partir de las {time}.',
  // Deletion request by e-mail (src/pages/settings/DeletionRequest.tsx, docs/android-tasks/ADMIN-TOOL.md item 3): the card builds two commands and sends nothing
  'settings.server.deletion.title': 'Solicitud de eliminación por correo electrónico',
  'settings.server.deletion.intro':
    'Para alguien que no puede iniciar sesión y pide por correo electrónico que se elimine su cuenta. La aplicación no puede buscar ni eliminar cuentas: escribe aquí la dirección y la tarjeta prepara dos comandos para PowerShell en tu ordenador, que solo funcionan con tu inicio de sesión en Fly. Nada de lo que escribas aquí se envía a ningún sitio.',
  'settings.server.deletion.check': 'Comprueba que la solicitud llegó desde la dirección registrada en la cuenta.',
  'settings.server.deletion.email': 'Dirección de correo electrónico de quien lo solicita',
  'settings.server.deletion.waiting': 'Los comandos aparecen aquí en cuanto escribes una dirección de correo electrónico completa.',
  'settings.server.deletion.encoded':
    'Esta dirección tiene caracteres que PowerShell cambiaría, así que los comandos la llevan codificada (b64:...); la herramienta la decodifica.',
  'settings.server.deletion.find': 'Paso 1: buscar la cuenta',
  'settings.server.deletion.findHint':
    'Pégalo en PowerShell y pulsa Intro. No cambia nada: muestra el nombre de usuario de la cuenta, su dirección de correo electrónico, la fecha de registro y el tamaño del diario.',
  'settings.server.deletion.copyFind': 'Copiar el comando de búsqueda',
  'settings.server.deletion.username': 'Nombre de usuario que mostró el comando de búsqueda',
  'settings.server.deletion.usernameHint': 'Escríbelo exactamente como aparece; debajo aparecerá entonces el comando de eliminación.',
  'settings.server.deletion.usernameInvalid':
    'Esto no es un nombre de usuario: un nombre de usuario tiene de 3 a 32 letras, dígitos, puntos, guiones o guiones bajos.',
  'settings.server.deletion.delete': 'Paso 2: eliminar la cuenta',
  'settings.server.deletion.deleteHint':
    'Ejecútalo solo después de comprobar la dirección. Elimina la cuenta y su diario para siempre; no se puede deshacer. Anota en tu registro la fecha que muestra.',
  'settings.server.deletion.copyDelete': 'Copiar el comando de eliminación',
  // Files on the Downloads page, the e-mail lines and Disk size in the Server card (ServerDownloads.tsx, ServerDisk.tsx)
  'settings.server.downloads.title': 'Archivos de la página de Descargas',
  'settings.server.downloads.intro':
    'Los archivos de instalación que la página de Descargas del sitio web ofrece para cada sistema, la versión más reciente primero: los que llegaron con una actualización del servidor y los que subiste aquí.',
  'settings.server.downloads.platform': 'Sistema',
  'settings.server.downloads.platform.windows': 'Windows',
  'settings.server.downloads.platform.android': 'Android',
  'settings.server.downloads.platform.mac': 'Mac',
  'settings.server.downloads.version': 'Versión',
  'settings.server.downloads.size': 'Tamaño',
  'settings.server.downloads.date': 'Fecha',
  'settings.server.downloads.source': 'Origen',
  'settings.server.downloads.source.image': 'Llegó con una actualización del servidor',
  'settings.server.downloads.source.uploaded': 'Subido',
  'settings.server.downloads.empty': 'Todavía no hay ningún archivo para este sistema.',
  'settings.server.downloads.remove': 'Quitar',
  'settings.server.downloads.removeName': 'Quitar la versión {version} para {platform}',
  'settings.server.downloads.removeTitle': '¿Quitar la versión {version} para {platform}?',
  'settings.server.downloads.removeUploaded': 'El archivo {file} se elimina del servidor y la página de Descargas deja de ofrecerlo.',
  'settings.server.downloads.removeImage':
    'El archivo {file} llegó con una actualización del servidor. La página de Descargas deja de ofrecerlo, también después de las próximas actualizaciones del servidor.',
  'settings.server.downloads.removeAgain': 'Más adelante puedes volver a publicar esta versión con «Publicar una versión nueva».',
  'settings.server.downloads.removed': 'Se ha quitado de la página de Descargas la versión {version} para {platform}.',
  'settings.server.downloads.removeLast':
    'Este es el único archivo para {platform}. Después de quitarlo, la página de Descargas no ofrecerá ningún archivo de instalación para {platform} hasta que publiques uno nuevo. Las versiones quitadas antes no vuelven.',
  'settings.server.downloads.removedLast': 'La página de Descargas ya no ofrece ningún archivo de instalación para {platform} hasta que publiques uno nuevo.',
  'settings.server.downloads.emailNotConfigured':
    'No se envía ningún correo cuando se publica o se quita un archivo: el envío de correo no está configurado (la tarjeta «Correo para restablecer la contraseña»).',
  'settings.server.downloads.emailNoAddress':
    'No se envía ningún correo cuando se publica o se quita un archivo: tu cuenta no tiene dirección de correo (Ajustes > Cuenta).',
  'settings.server.downloads.publishTitle': 'Publicar una versión nueva',
  'settings.server.downloads.publishIntro':
    'El servidor da al archivo su nombre público y comprueba que de verdad es un archivo de instalación para el sistema elegido antes de que la página de Descargas lo ofrezca.',
  'settings.server.downloads.limits': 'Al menos {minMb} MB y como máximo {maxMb} MB por archivo. Subidas en las últimas 24 horas: {usedToday} de {perDay}.',
  'settings.server.downloads.versionHint': 'Tres números separados por puntos. Viene rellenado con la versión de esta aplicación ({version}).',
  'settings.server.downloads.file': 'Archivo de instalación',
  'settings.server.downloads.fileHint': 'Un archivo {extension}.',
  'settings.server.downloads.fileMissing': 'Elige el archivo de instalación.',
  'settings.server.downloads.fileWrongType': 'Elige un archivo {extension} para {platform}.',
  'settings.server.downloads.removeOlder': 'Quitar las versiones anteriores de este sistema',
  'settings.server.downloads.removeOlderHint': 'Cuando se publique el archivo nuevo, la página de Descargas dejará de ofrecer las versiones anteriores de este sistema.',
  'settings.server.downloads.upload': 'Subir',
  'settings.server.downloads.progress': 'Progreso de la subida',
  'settings.server.downloads.uploading': 'Subiendo… {percent}',
  'settings.server.downloads.checking': 'Comprobando el archivo…',
  'settings.server.downloads.cancel': 'Cancelar la subida',
  'settings.server.downloads.cancelled': 'Se ha cancelado la subida. No se ha publicado nada.',
  'settings.server.downloads.interrupted': 'Se ha interrumpido la subida. Comprueba la conexión e inténtalo de nuevo.',
  'settings.server.downloads.passwordAgain': 'Para intentarlo de nuevo, vuelve a introducir tu contraseña: cada subida la necesita.',
  'settings.server.downloads.busy': 'Ahora mismo se está subiendo otro archivo.',
  'settings.server.downloads.published': 'La versión {version} para {platform} ya está en la página de Descargas.',
  'settings.server.downloads.removedOlder': 'Quitadas de la página al mismo tiempo: {versions}.',
  'settings.server.email.sent': 'Se ha enviado un correo sobre ello a la dirección de tu cuenta.',
  'settings.server.email.notConfigured': 'No se ha enviado ningún correo sobre ello: el envío de correo no está configurado (la tarjeta «Correo para restablecer la contraseña»).',
  'settings.server.email.noAddress': 'No se ha enviado ningún correo sobre ello: tu cuenta no tiene dirección de correo (Ajustes > Cuenta).',
  'settings.server.email.failed': 'No se ha podido enviar el correo sobre ello.',
  'settings.server.diskSize.title': 'Tamaño del disco',
  'settings.server.diskSize.intro':
    'El disco del servidor guarda todos los diarios y los archivos del servidor. Aquí puedes ampliarlo: primero se hace una copia de seguridad (snapshot) del disco y después se amplía el disco. Si el envío de correo está configurado, recibes un correo por cada cambio.',
  'settings.server.diskSize.sizeNow': 'Tamaño actual',
  'settings.server.diskSize.used': 'En uso',
  'settings.server.diskSize.usedValue': '{used} de {total} ({percent})',
  'settings.server.diskSize.costNow': 'Coste mensual actual',
  'settings.server.diskSize.changesLeft': 'Cambios que quedan hoy',
  'settings.server.diskSize.changesLeftValue': '{left} de {max}',
  'settings.server.diskSize.noChangesLeft': 'El disco se puede cambiar como máximo {max, plural, one {# vez} other {# veces}} en 24 horas, y ahora no queda ningún cambio.',
  'settings.server.diskSize.nextChangeAt': 'El próximo cambio podrá empezar el {time}.',
  'settings.server.diskSize.atMax': 'El disco ya tiene el tamaño máximo que permite este servidor ({max} GB).',
  'settings.server.diskSize.formTitle': 'Ampliar el disco',
  'settings.server.diskSize.newSize': 'Tamaño nuevo (GB)',
  'settings.server.diskSize.newSizeHint': 'Un número entero de {min} a {max}.',
  'settings.server.diskSize.newSizeInvalid': 'Introduce un número entero de GB de {min} a {max}.',
  'settings.server.diskSize.cost': 'Coste mensual de {size} GB: unos {cost}.',
  'settings.server.diskSize.onlyGrow': 'El disco solo puede crecer; no se puede volver a reducir.',
  'settings.server.diskSize.enlarge': 'Ampliar',
  'settings.server.diskSize.changeTitle': 'Ampliación de {fromGb} GB a {toGb} GB',
  'settings.server.diskSize.changeStarted': 'Empezó el {time}.',
  'settings.server.diskSize.step.snapshot': 'Copia de seguridad (snapshot) del disco',
  'settings.server.diskSize.step.extend': 'Ampliación del disco',
  'settings.server.diskSize.step.use': 'El servidor usa el tamaño nuevo',
  'settings.server.diskSize.stepState.done': 'hecho',
  'settings.server.diskSize.stepState.current': 'en curso',
  'settings.server.diskSize.stepState.pending': 'todavía no',
  'settings.server.diskSize.stepState.restart': 'tras un reinicio',
  'settings.server.diskSize.stepLine': '{step}: {state}',
  'settings.server.diskSize.state.snapshot':
    'Se está haciendo una copia de seguridad (snapshot) del disco. Puede tardar hasta una hora; todavía no se ha cambiado nada.',
  'settings.server.diskSize.state.extending': 'La copia de seguridad está lista. Se está ampliando el disco.',
  'settings.server.diskSize.state.waiting': 'El disco se ha ampliado. Esperando a que el servidor vea el tamaño nuevo (como máximo 2 minutos).',
  'settings.server.diskSize.state.needsRestart': 'El disco se ha ampliado a {toGb} GB. El servidor solo usa el tamaño nuevo después de un reinicio.',
  'settings.server.diskSize.state.restarting':
    'El servidor se está reiniciando. La aplicación pierde la conexión un momento; esta tarjeta sigue preguntando hasta que el servidor vuelva a responder.',
  'settings.server.diskSize.state.done': 'Hecho: el disco se ha ampliado de {fromGb} GB a {toGb} GB y el servidor usa el tamaño nuevo.',
  'settings.server.diskSize.state.failed': 'No se ha podido ampliar el disco de {fromGb} GB a {toGb} GB.',
  'settings.server.diskSize.restartHint':
    'El servidor se detiene durante un minuto aproximadamente: mientras tanto, todos los que usan el diario pierden la conexión. Si iniciaste sesión sin «Recordarme», tendrás que volver a iniciar sesión después.',
  'settings.server.diskSize.restart': 'Reiniciar el servidor ahora',
  'settings.server.diskSize.notAnswering': 'El servidor no responde en este momento. La tarjeta sigue preguntando.',
  'settings.server.diskSize.setupCommand': 'Línea de configuración para PowerShell',
  'settings.server.diskSize.setupHint':
    'Ejecútala una vez en PowerShell en tu propio ordenador. Crea la clave de Fly.io que necesita la ampliación del disco, la limita, la comprueba y la guarda en el servidor: en ese momento (el servidor se reinicia durante un minuto aproximadamente) o con la próxima actualización del servidor. La clave puede leer la aplicación, hacer copias de seguridad de este disco, ampliarlo y cambiar su configuración, e iniciar, detener o reiniciar el servidor; no puede eliminar nada. Quien se hiciera con ella podría ampliar el disco por encima del límite de esta tarjeta, lo que aumenta la factura mensual.',
  'settings.server.diskSize.copySetup': 'Copiar la línea de configuración',
  'settings.server.diskSize.historyTitle': 'Cambios hasta ahora',
  'settings.server.diskSize.historyItem': '{fromGb} GB a {toGb} GB: {state} ({time})',
  'settings.server.diskSize.status.snapshot': 'haciendo la copia de seguridad',
  'settings.server.diskSize.status.extending': 'ampliándose',
  'settings.server.diskSize.status.waiting': 'esperando el tamaño nuevo',
  'settings.server.diskSize.status.needsRestart': 'esperando un reinicio',
  'settings.server.diskSize.status.restarting': 'reiniciándose',
  'settings.server.diskSize.status.done': 'hecho',
  'settings.server.diskSize.status.failed': 'sin éxito',
  // Required update (src/pages/settings/ServerAppUpdate.tsx, app version 1.1.0): the owner sets per platform the oldest version that may still be used. {version} = a version a.b.c, {platform} = Android, iPhone, Windows or Mac (never translated)
  'settings.server.update.title': 'Actualización obligatoria',
  'settings.server.update.intro': 'Aquí decides a partir de qué versión hay que actualizar una aplicación. Quien tenga una versión más antigua ve una sola pantalla que le pide actualizar, y no puede seguir hasta hacerlo.',
  'settings.server.update.warning': 'Actívalo solo cuando la tienda ya ofrezca la nueva versión a todo el mundo. Si lo activas antes, quienes tienen la versión antigua ya no pueden entrar y no tienen nada que instalar.',
  'settings.server.update.offline': 'Sin conexión la aplicación sigue funcionando; la petición de actualizar aparece cuando llega al servidor.',
  'settings.server.update.platform.android': 'Android',
  'settings.server.update.platform.ios': 'iPhone',
  'settings.server.update.platform.windows': 'Windows',
  'settings.server.update.platform.mac': 'Mac',
  'settings.server.update.versionLabel': 'Versión más antigua que aún se puede usar',
  'settings.server.update.versionHint': 'Por ejemplo 1.1.0. Vacío: no hay actualización obligatoria.',
  'settings.server.update.newestHint': 'Archivo más reciente en la página de Descargas: {version}',
  'settings.server.update.stateOff': 'No hay actualización obligatoria',
  'settings.server.update.stateOn': 'Las versiones anteriores a {version} deben actualizarse',
  'settings.server.update.save': 'Guardar',
  'settings.server.update.saveFor': 'Guardar la regla para {platform}',
  'settings.server.update.turnOff': 'Desactivar',
  'settings.server.update.turnOffFor': 'Desactivar la regla para {platform}',
  'settings.server.update.saved': 'Guardado.',
  'settings.server.update.turnedOff': 'Desactivado.',
  'settings.server.update.invalidVersion': 'Escribe una versión como 1.1.0.',
  'settings.server.update.tooNew': 'Esta versión es más reciente que la del servidor ({version}). Nadie la tiene todavía.',
  'settings.server.update.tooOld': 'La versión más antigua que se puede fijar aquí es la {version}.',
  'settings.server.update.emailNotConfigured': 'No se envía ningún correo cuando se cambia una regla: el envío de correo no está configurado (la tarjeta «Correo para restablecer la contraseña»).',
  'settings.server.update.emailNoAddress': 'No se envía ningún correo cuando se cambia una regla: tu cuenta no tiene dirección de correo (Ajustes > Cuenta).',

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
  'settings.server.siteMoved': 'Los archivos de la página de Descargas están ahora en la tarjeta «Sitio web».',
  'settings.site.title': 'Sitio web',
  'settings.site.intro':
    'El sitio web de Your Personal Diary: la dirección de correo que figura en él, adónde llegan los mensajes de su formulario «Contacto» y los archivos de su página de Descargas. Solo tú, como persona propietaria del sitio, ves esta tarjeta.',
  'settings.site.refreshed': 'Se han actualizado los datos del sitio web.',
  // The "Contact us" form: where its messages arrive now
  'settings.site.contact.title': 'El formulario «Contacto»',
  'settings.site.contact.arrivesAt': 'Los mensajes de este formulario llegan a: {address}',
  'settings.site.contact.isPublished': 'Esta es la dirección que figura en el sitio web.',
  'settings.site.contact.isOwn': 'Elegiste esta dirección el {date}.',
  'settings.site.contact.none':
    'No hay ninguna dirección configurada, así que el formulario no puede entregar mensajes: quien envía uno ve una página que dice que no se ha enviado.',
  'settings.site.contact.savedUnreadable':
    'No se pudo leer en el servidor la dirección que elegiste, así que los mensajes de este formulario van a la dirección que figura en el sitio web. Para volver a usar tu dirección, cámbiala aquí.',
  'settings.site.contact.onlyFormNow':
    'Allí solo van los mensajes de este formulario. El sitio web, la política de privacidad y las condiciones de uso siguen mostrando la dirección que figura en el sitio web: {published}',
  'settings.site.contact.keepReading':
    'Los mensajes de quien escribe directamente a esa dirección (por ejemplo, para eliminar una cuenta o con una pregunta sobre privacidad) siguen llegando allí, así que no dejes de leer también ese buzón.',
  'settings.site.contact.sendingOff':
    'El formulario no puede enviar mensajes ahora: el envío de correo no está configurado (la tarjeta «Correo para restablecer la contraseña»). Hasta que lo esté, quien envía un mensaje ve una página que dice que no se ha enviado, y la dirección no se puede cambiar.',
  'settings.site.contact.formOff':
    'El formulario está desactivado en este servidor: quien envía un mensaje ve una página que dice que no se ha enviado, y no se envía nada. Se vuelve a activar en el propio servidor (DIARY_CONTACT_FORM; consulta el manual de operaciones).',
  'settings.site.contact.olderServer': 'Para cambiar la dirección de este formulario se necesita una versión más reciente del servidor.',
  'settings.site.contact.noAddress':
    'Tu cuenta no tiene dirección de correo (Ajustes > Cuenta), así que el correo sobre un cambio solo va a la dirección original del sitio web.',
  // A new address: the form that sends a code to it
  'settings.site.contact.change': 'Cambiar la dirección del formulario',
  'settings.site.contact.formTitle': 'Una nueva dirección para el formulario',
  'settings.site.contact.onlyFormNew':
    'A la nueva dirección solo irán los mensajes de este formulario. El sitio web, la política de privacidad y las condiciones de uso seguirán mostrando la dirección que figura en el sitio web: {published}',
  'settings.site.contact.newAddress': 'Nueva dirección',
  'settings.site.contact.newAddressHint':
    'Solo una dirección de Gmail (que termine en @gmail.com). Se le envía un código, y los mensajes empiezan a llegar allí solo después de que escribas el código aquí.',
  'settings.site.contact.duty':
    'Elige un buzón de Gmail que solo leas tú, y no reenvíes su correo a otro proveedor: la política de privacidad se lo promete a quienes escriben. Los mensajes que ya llegaron se quedan donde están; respóndelos desde allí.',
  'settings.site.contact.repeat': 'Repetir la nueva dirección',
  'settings.site.contact.mismatch': 'Las dos direcciones no coinciden.',
  'settings.site.contact.invalid': 'Introduce una dirección de correo válida, por ejemplo name@gmail.com.',
  'settings.site.contact.latinOnly':
    'Una dirección de correo solo tiene letras inglesas, números y algunos signos. Comprueba que el teclado esté en inglés.',
  'settings.site.contact.notGmail':
    'Aquí solo se puede usar una dirección de Gmail: la política de privacidad dice que el buzón del sitio web es un buzón de Gmail. Para usar otro proveedor, primero hay que cambiar la política de privacidad, en una nueva versión del sitio web.',
  'settings.site.contact.sameAsNow': 'Los mensajes de este formulario ya llegan a esta dirección.',
  'settings.site.contact.noticeHint':
    'Después de cada cambio, se envía un correo sobre él a la dirección de tu cuenta y a la dirección original del sitio web.',
  'settings.site.contact.sendCode': 'Enviar un código a la nueva dirección',
  'settings.site.contact.cancelled': 'No se ha hecho ningún cambio.',
  'settings.site.contact.codeFailed': 'No se pudo enviar el código, así que no ha cambiado nada. {message}',
  // The change that waits for its code (on every device of the owner)
  'settings.site.contact.pendingTitle': 'Confirmar la nueva dirección',
  'settings.site.contact.codeSent': 'Se ha enviado un código a la nueva dirección: {address}',
  'settings.site.contact.codeUntil': 'Escríbelo aquí antes de las {time}. Hasta que lo escribas, los mensajes siguen llegando a la dirección de arriba.',
  'settings.site.contact.noMail':
    '¿No ha llegado ningún correo después de unos minutos? Mira también en la carpeta de spam. Si la dirección es incorrecta, selecciona «Cancelar el cambio» y empieza de nuevo.',
  'settings.site.contact.pendingNotYou':
    '¿No pediste este cambio? Selecciona «Cancelar el cambio» y cambia tu contraseña (Ajustes > Cuenta).',
  'settings.site.contact.resend': 'Volver a enviar el código',
  'settings.site.contact.resent': 'Se ha vuelto a enviar el mismo código. Vale hasta las {time}.',
  'settings.site.contact.cancelChange': 'Cancelar el cambio',
  'settings.site.contact.changeCancelled': 'Se ha cancelado el cambio. Los mensajes siguen llegando a la dirección de arriba.',
  // Results (each followed by the outcome of the e-mail about it: settings.server.email.*, or
  // settings.site.contact.noAddress when the account has no e-mail address and the copy went to the original address
  // of the website)
  'settings.site.contact.changed': 'Hecho: los mensajes de este formulario llegan ahora a {address}.',
  'settings.site.contact.checkIt': 'Para comprobar que funciona, envíate un mensaje con el formulario «Contacto» del sitio web.',
  'settings.site.contact.publishedTyped':
    'Esta es la dirección que figura en el sitio web, así que no hacía falta ningún código: los mensajes de este formulario vuelven a llegar allí.',
  // Set the form back to the address written on the website (a confirmation dialog with the account password). The
  // two names differ from the buttons of the address written on the website (settings.site.shown.change and .back):
  // both parts are in one card, and a list of buttons reads them side by side.
  'settings.site.contact.back': 'Devolver el formulario a la dirección del sitio web',
  'settings.site.contact.backTitle': '¿Devolver el formulario a la dirección del sitio web?',
  'settings.site.contact.backMessage': 'Los mensajes de este formulario volverán a llegar a la dirección que figura en el sitio web: {published}',
  'settings.site.contact.backConfirm': 'Volver',
  'settings.site.contact.backDone': 'Hecho: los mensajes de este formulario vuelven a llegar a la dirección que figura en el sitio web: {published}',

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
  'settings.owner.intro': 'Los ajustes del servidor del diario y de su sitio web. Solo tú, como persona propietaria, ves esta página.',
  'settings.owner.loadFailed': 'No se pudieron leer los datos del servidor del diario.',
  'settings.owner.notOwnerNow':
    'El servidor del diario no considera ahora esta cuenta como su propietaria, así que no hay nada que mostrar aquí. La cuenta propietaria se establece en el propio servidor (DIARY_OWNER_ID).',
  'settings.ownerPointer.text':
    'Las tarjetas «Correo para restablecer la contraseña», «Sitio web», «Dominio» y «Servidor» están en la página «Ajustes de propietario», que solo ves tú. Está justo después de «Ajustes» en el menú.',
  'settings.ownerPointer.open': 'Abrir Ajustes de propietario',
  // The Website card: the address written on the website (src/pages/settings/SiteShown.tsx), the first part of the
  // card. "The address written on the website" is the phrase of the card's other part (settings.site.contact.*); "the
  // original address" is the one the release wrote into the pages. Keep {published}, {original} and {address} (e-mail
  // addresses, shown left to right) at the end, after a colon. {time} = a clock time on the device.
  // settings.site.contact.otherWaiting is shown in the part of the "Contact us" form. Reused in this part:
  // settings.site.contact.isOwn, .newAddress, .repeat, .mismatch, .invalid, .latinOnly, .duty, .sendCode,
  // .pendingTitle, .codeSent, .noMail, .resend, .resent, .cancelChange, .backConfirm, and settings.server.email.*.
  'settings.site.shown.title': 'La dirección que figura en el sitio web',
  'settings.site.shown.now': 'El sitio web muestra esta dirección: {published}',
  'settings.site.shown.isOriginal': 'Esta es la dirección original del sitio web.',
  'settings.site.shown.where':
    'Figura en las páginas del sitio web, en la página que indica que un mensaje no se ha enviado, y en la política de privacidad, las condiciones de uso, la página de asistencia y la página de eliminación de cuentas, en los 20 idiomas.',
  'settings.site.shown.storesKeep':
    'Las páginas de la aplicación en Google Play y en Microsoft Store siguen mostrando la dirección original hasta que la cambies tú allí: {original}',
  'settings.site.shown.keepReading':
    'Sigue leyendo también el buzón original: quien escribió allí antes puede volver a escribir, y allí llega un correo sobre cada cambio de estas direcciones.',
  'settings.site.shown.unreadable':
    'No se pudo leer en el servidor la dirección que elegiste para el sitio web, así que el sitio web muestra su dirección original. Para volver a mostrar tu dirección, cámbiala aquí.',
  'settings.site.shown.unavailable':
    'La dirección que figura en el sitio web no se puede cambiar en este servidor: las páginas del sitio web no contienen la dirección original (consulta el manual de operaciones).',
  'settings.site.shown.sendingOff':
    'Una dirección nueva necesita un código por correo, y el envío de correo no está configurado (la tarjeta «Correo para restablecer la contraseña»). «Volver a la dirección original» sigue funcionando.',
  'settings.site.shown.otherWaiting':
    'Un cambio de la dirección del formulario «Contacto» está esperando su código. Para cambiar la dirección que figura en el sitio web, primero confirma o cancela ese cambio.',
  // Shown in the part of the "Contact us" form while a change of the address written on the website waits for its code
  'settings.site.contact.otherWaiting':
    'Un cambio de la dirección que figura en el sitio web está esperando su código. Para cambiar la dirección de este formulario, primero confirma o cancela ese cambio.',
  // Shown in either part of the card in place of its "Change" button while the change form of the other part is open
  // (the card opens one form at a time); the button comes back when that form closes
  'settings.site.otherFormOpen': 'Hay otro cambio abierto en esta tarjeta. Primero termínalo o cancélalo.',
  'settings.site.shown.change': 'Cambiar la dirección que figura en el sitio web',
  'settings.site.shown.formTitle': 'Una nueva dirección para el sitio web',
  'settings.site.shown.hint':
    'Solo una dirección de Gmail, con solo letras inglesas, números y puntos antes de la «@». Se le envía un código, y el sitio web la muestra solo después de que escribas el código aquí.',
  'settings.site.shown.formFollows': 'Los mensajes del formulario «Contacto» también llegarán a la nueva dirección.',
  'settings.site.shown.formStays': 'Los mensajes del formulario «Contacto» siguen llegando a la dirección que elegiste para el formulario: {address}',
  'settings.site.shown.notGmailName':
    'Antes de la «@», una dirección de Gmail solo tiene letras inglesas, números y puntos, sin un punto justo después de otro y sin un punto al principio o al final.',
  'settings.site.shown.sameAsNow': 'El sitio web ya muestra esta dirección.',
  'settings.site.shown.codeUntil': 'Escríbelo aquí antes de las {time}. Hasta que lo escribas, el sitio web sigue mostrando la dirección de arriba.',
  'settings.site.shown.changeCancelled': 'Se ha cancelado el cambio. El sitio web sigue mostrando la dirección de arriba.',
  // Results (each followed by the outcome of the e-mail about it, as in the part of the form)
  'settings.site.shown.changed': 'Hecho: el sitio web muestra ahora esta dirección: {address}',
  'settings.site.shown.changedForm': 'Los mensajes del formulario «Contacto» también llegan allí.',
  'settings.site.shown.changedFormStays': 'Los mensajes del formulario «Contacto» siguen llegando a la dirección que elegiste para el formulario: {address}',
  'settings.site.shown.checkIt': 'Para verlo, vuelve a abrir una página del sitio web, por ejemplo la política de privacidad: allí figura la nueva dirección.',
  'settings.site.shown.originalTyped': 'Esta es la dirección original del sitio web, así que no hacía falta ningún código: el sitio web vuelve a mostrarla.',
  // Back to the original address (a confirmation dialog with the account password; its button is settings.site.contact.backConfirm)
  'settings.site.shown.back': 'Volver a la dirección original',
  'settings.site.shown.backTitle': '¿Volver a la dirección original?',
  'settings.site.shown.backMessage': 'El sitio web volverá a mostrar su dirección original: {original}',
  'settings.site.shown.backFormFollows': 'Los mensajes del formulario «Contacto» también volverán a llegar allí.',
  'settings.site.shown.backDone': 'Hecho: el sitio web vuelve a mostrar su dirección original: {original}',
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
  'settings.domain.title': 'Dominio',
  'settings.domain.intro':
    'Una dirección propia para el sitio web, por ejemplo yourpersonaldiary.app. Las aplicaciones y los correos siguen usando la dirección del servidor: {host}',
  'settings.domain.olderServer': 'Para conectar un dominio hace falta una versión más reciente del servidor.',
  'settings.domain.notOnFly': 'Este servidor no funciona en Fly.io, así que no se puede conectar un dominio desde la aplicación.',
  'settings.domain.key.missing': 'El servidor todavía no tiene una clave de dominio. Créala con la línea de abajo; después, esta tarjeta muestra el siguiente paso por sí sola.',
  'settings.domain.key.invalid': 'La clave de dominio del servidor no es una clave válida de Fly.io. Vuelve a crearla con la línea de abajo.',
  'settings.domain.key.refused': 'Fly.io ha rechazado la clave de dominio: puede que se haya revocado o que haya caducado. Vuelve a crearla con la línea de abajo.',
  // The group label, the Copy button and the description of the set-up line (its own, not the disk part's)
  'settings.domain.key.setupCommand': 'Línea de configuración de la clave de dominio',
  'settings.domain.key.copySetup': 'Copiar la línea de la clave de dominio',
  'settings.domain.key.hint':
    'Ejecútala una vez en PowerShell en tu propio ordenador. Después, el servidor se reinicia durante un minuto aproximadamente, y esta tarjeta muestra el siguiente paso por sí sola.',
  // A paragraph after the set-up line
  'settings.domain.key.risk':
    'La línea crea una clave de Fly.io, la limita, la comprueba y la guarda en el servidor. La clave puede leer la aplicación y añadir, comprobar y eliminar sus certificados de seguridad; según las pruebas en Fly.io, no puede cambiar nada más. Quien se hiciera con ella podría eliminar los certificados de tu dominio (el dominio deja entonces de funcionar hasta que se vuelva a conectar) o añadir certificados para otros nombres: los diez primeros de tu cuenta de Fly.io son gratuitos; cada uno más cuesta 0,10 dólares estadounidenses al mes, y uno comodín (wildcard), 1 dólar estadounidense al mes, sin límite en su número.',
  // Announced (politely) when the key became ready while the card was open
  'settings.domain.key.readyNow': 'La clave de dominio está lista.',
  // The form that connects a domain
  'settings.domain.connectTitle': 'Conectar un dominio',
  'settings.domain.before':
    'Primero compra el dominio en Cloudflare (Domain Registration) y comprueba allí que la renovación automática está activada. Después escribe aquí su nombre.',
  'settings.domain.name': 'Nombre del dominio',
  'settings.domain.nameHint': 'Sin https:// y sin www, por ejemplo yourpersonaldiary.app',
  'settings.domain.www': 'También con www delante',
  'settings.domain.connect': 'Conectar el dominio',
  'settings.domain.error.empty': 'Escribe el nombre del dominio.',
  'settings.domain.error.latinOnly': 'Un nombre de dominio solo tiene letras inglesas, números, puntos y guiones. Comprueba que el teclado esté en inglés.',
  'settings.domain.error.bad': 'Este no es un nombre de dominio válido. Compáralo con el nombre que compraste.',
  'settings.domain.error.oneWord': 'Un nombre de dominio tiene al menos dos partes con un punto entre ellas, por ejemplo yourpersonaldiary.app',
  'settings.domain.error.ip': 'Escribe el nombre del dominio, no una dirección numérica.',
  'settings.domain.error.ours': 'Este nombre ya pertenece al servidor o no se puede comprar. Escribe el dominio que compraste.',
  'settings.domain.error.wildcard': 'Un nombre con * no se puede conectar aquí. Escribe el dominio en sí.',
  // Announced (politely) when the name typed was cleaned (a scheme, a path, a trailing dot or "www." removed)
  'settings.domain.note.cleaned': 'Solo se usa el nombre del dominio: {name}',
  // Step 1: the records. connectedNow is only announced (politely): after Connect, once the focus is on the step-1
  // heading, or when the records arrive later.
  'settings.domain.connectedNow': 'Fly.io ya conoce tu dominio. Siguiente paso: añade los registros de abajo en Cloudflare.',
  'settings.domain.wwwFailed': 'Fly.io todavía no ha aceptado el nombre con www. Selecciona «Comprobar ahora» dentro de unos minutos para intentarlo de nuevo.',
  'settings.domain.step1Title': 'Paso 1: añade estos registros en Cloudflare',
  'settings.domain.step1Intro':
    'En Cloudflare, abre tu dominio, luego DNS y luego Records. Para cada registro de abajo, selecciona «Add record», rellena cada campo como se muestra aquí (en Proxy status debe poner DNS only) y selecciona Save. Cada valor tiene su propio botón para copiar.',
  // Shown in step 1 in place of the list while Fly.io has not given the records yet; after a Connect whose answer has
  // no records it is also announced (politely) in place of connectedNow
  'settings.domain.recordsPending': 'Fly.io todavía no ha proporcionado los registros. La tarjeta vuelve a preguntar por sí sola y los muestra aquí.',
  // The heading of each record group, and the names of its rows (the values of Proxy status and TTL are "DNS only" and
  // "Auto", in English)
  'settings.domain.record.label': 'Registro {n} de {count}',
  'settings.domain.record.type': 'Tipo (Type)',
  'settings.domain.record.name': 'Nombre (Name)',
  'settings.domain.record.apex': '@ significa el propio dominio: escribe @ tal cual.',
  'settings.domain.record.ipv4': 'Dirección IPv4 (IPv4 address)',
  'settings.domain.record.ipv6': 'Dirección IPv6 (IPv6 address)',
  'settings.domain.record.target': 'Destino (Target)',
  'settings.domain.record.copyName': 'Copiar el nombre del registro {n}',
  'settings.domain.record.copyValue': 'Copiar el valor del registro {n}',
  'settings.domain.record.proxy': 'Estado del proxy (Proxy status)',
  'settings.domain.record.ttl': 'TTL',
  'settings.domain.dnsOnly': 'Comprueba en cada registro que en Proxy status pone DNS only, no Proxied.',
  // A button after the list: the records as the lines of a zone file, for Cloudflare's Import
  'settings.domain.copyZone': 'Copiar los registros como archivo de zona (zone file)',
  // Step 2: the certificate and the state of each name
  'settings.domain.step2Title': 'Paso 2: espera el certificado de seguridad',
  'settings.domain.step2Intro':
    'Cuando hayas guardado los registros, selecciona «Comprobar ahora». Obtener los certificados suele tardar unos minutos; mientras esta tarjeta esté abierta, los sigue por sí sola y anuncia cada cambio.',
  // Announced only (a name, then its new state)
  'settings.domain.status.announce': '{name}: {state}',
  'settings.domain.state.waitingDns': 'Esperando los registros. Cuando los hayas guardado, selecciona «Comprobar ahora».',
  'settings.domain.state.proxied':
    'El nombre todavía no apunta al servidor. En Cloudflare, pon Proxy status de cada registro de este nombre en DNS only, no Proxied, y compara su valor con el valor que se muestra aquí.',
  'settings.domain.state.wrongAddress': 'El nombre apunta a otra dirección. Compara cada registro de este nombre con los valores que se muestran aquí.',
  'settings.domain.state.missingAaaa': 'Falta el registro AAAA. Fly.io lo necesita para ver que el dominio es tuyo.',
  'settings.domain.state.issuing': 'Los registros son correctos. Fly.io está obteniendo el certificado de seguridad, normalmente en pocos minutos.',
  'settings.domain.state.ready': 'Listo: el nombre funciona con HTTPS.',
  'settings.domain.state.rateLimited': "Let's Encrypt, que emite el certificado, pidió esperar. Fin de la espera: {time}. No tienes que hacer nada: Fly.io lo volverá a intentar por sí solo.",
  'settings.domain.state.stalled':
    'Esto está tardando más de lo habitual. Comprueba los registros en Cloudflare y que su Proxy status sea DNS only; si mañana todavía no está listo, consulta el manual de operaciones.',
  'settings.domain.state.caa': "Un registro CAA en Cloudflare no permite Let's Encrypt. Elimina ese registro o añádele letsencrypt.org.",
  // Fly.io's own English sentence follows (lang="en")
  'settings.domain.state.flyProblem': 'Fly.io informa de un problema con este nombre. A continuación, sus propias palabras, en inglés.',
  'settings.domain.state.notApex':
    'Este nombre es parte de un dominio más grande, así que sus registros necesitarían un nombre distinto de @. Esta tarjeta solo conecta dominios completos: quítalo y escribe el dominio que compraste.',
  'settings.domain.state.notAtFly': 'Fly.io no conoce este nombre. Selecciona «Comprobar ahora» para volver a añadirlo.',
  'settings.domain.checkedAt': 'Última comprobación: {time}.',
  'settings.domain.checkNow': 'Comprobar ahora',
  // Announced (politely)
  'settings.domain.checkWait': 'Próxima consulta posible a Fly.io sobre este dominio: {time}.',
  'settings.domain.noChange': 'Comprobado: no ha cambiado nada.',
  // Ready ({time} of reached: a hint only, with its date when it is not today)
  'settings.domain.works': 'Tu dominio funciona: {address}',
  'settings.domain.copyAddress': 'Copiar la dirección',
  'settings.domain.reached': 'Una visita a través de tu dominio llegó al servidor: {time}.',
  'settings.domain.rootNote': 'La dirección abre el sitio web. Las aplicaciones y los correos siguen usando la dirección del servidor.',
  // Removal (a confirmation dialog with the account password)
  'settings.domain.remove': 'Quitar el dominio',
  'settings.domain.removeTitle': '¿Quitar el dominio?',
  'settings.domain.removeMessage': 'El servidor dejará de responder en este dominio, y sus certificados en Fly.io se eliminarán: {domain}',
  'settings.domain.removeNote':
    'El dominio sigue siendo tuyo en Cloudflare. Conectar el mismo nombre más de cinco veces en una semana puede retrasar su certificado varios días.',
  'settings.domain.removeConfirm': 'Quitar',
  'settings.domain.removed':
    'Hecho: se ha quitado el dominio. Ahora elimina sus registros en Cloudflare (DNS > Records), para que el nombre no pueda llevar más adelante a una dirección que el servidor ya no tiene.',
  'settings.domain.removedFlyKept':
    'Hecho: el servidor ya no responde en el dominio. No se pudo contactar con Fly.io para eliminar los certificados del dominio; no cuestan nada y se pueden eliminar más adelante en el panel de Fly.io. Ahora elimina los registros del dominio en Cloudflare (DNS > Records), para que el nombre no pueda llevar más adelante a una dirección que el servidor ya no tiene.',
  // Trouble (notAnswering is announced politely while the server restarts: the card keeps its last view)
  'settings.domain.notAnswering': 'El servidor no responde ahora mismo; la tarjeta sigue preguntando.',
  'settings.domain.flyUnavailable': 'Fly.io no ha respondido, así que el estado de abajo puede estar desactualizado. La tarjeta sigue preguntando.',
  'settings.domain.flyChanged':
    'Fly.io ha respondido de una forma que este servidor no conoce, así que la tarjeta no puede añadir ni eliminar certificados ahora. Un dominio que funciona sigue funcionando (consulta el manual de operaciones).',
};
export default messages;
