/** zh - settings messages. Keys are prefixed 'settings.'; see shared/i18n/index.ts for the syntax. */
const messages: Record<string, string> = {
  // Language card (src/pages/settings/LanguageSection.tsx, src/context/LanguageContext.tsx)
  'settings.language.title': '语言',
  'settings.language.label': '界面语言',
  'settings.language.hint':
    '整本日记会立即切换为所选语言。登录前，该选择保存在此设备上；登录后，会保存到您的账户中。',
  'settings.language.changed': '语言已更新：{language}',
  'settings.language.saveFailed': '已在此设备上切换语言，但未能保存到账户。',

  // Page titles (src/pages/SettingsPage.tsx, BackupPage.tsx)
  'settings.title': '设置',
  'settings.backup.pageTitle': '备份、恢复与导出',
  'settings.actionCancelled': '操作已取消。',

  // Account card (src/pages/settings/AccountSection.tsx, ProfileEditor.tsx, ChangePasswordDialog.tsx)
  'settings.account.title': '账户',
  'settings.account.anonymousText':
    '登录后即可使用账户、安全、提醒和数据相关设置。即使没有账户，显示偏好也会保存在此设备上。',
  'settings.account.setEmail': '设置',
  'settings.account.setEmailTitle': '设置电子邮箱地址',
  'settings.account.emailSaved': '电子邮箱地址已保存。',
  'settings.account.editDetails': '编辑个人信息',
  'settings.account.editDetailsHint': '名字也会用于日记顶部的问候语。',
  'settings.account.emailPassword': '您的账户密码',
  'settings.account.emailPasswordHint': '更改电子邮件地址时需要，因为重置密码的邮件会发送到该地址。',
  'settings.account.profileSaved': '您的个人信息已保存。',
  'settings.account.noChanges': '没有任何更改。',
  'settings.account.changePassword': '更改密码',
  'settings.account.logout': '退出登录',
  'settings.account.logoutQuestion': '要退出日记吗？再次进入时需要输入用户名和密码。',
  'settings.account.oldPassword': '旧密码',
  'settings.account.newPassword': '新密码',
  'settings.account.confirmNewPassword': '确认新密码',
  'settings.account.newPasswordHint': '至少 {min} 个字符，需同时包含字母和数字',
  'settings.account.passwordChanged': '密码已成功更改',
  'settings.account.wrongOldPassword': '旧密码不正确，请重试。',
  'settings.account.passwordChangeHint': '更改密码会重新加密日记，并让其他所有设备退出登录。',
  // Account ID row (hosted server only): the server owner copies it to turn the owner cards on.
  'settings.account.accountId': '账户 ID',
  'settings.account.copyAccountId': '复制账户 ID',
  'settings.account.accountIdCopied': '账户 ID 已复制',
  'settings.account.accountIdCopyFailed': '复制失败。请选中账户 ID 后手动复制。',
  'settings.account.accountIdHint': '只有服务器所有者需要它，用于开启所有者卡片。',

  // Connected devices (src/pages/settings/SessionsList.tsx)
  'settings.devices.title': '已连接的设备',
  'settings.devices.hint': '当前登录此账户的所有设备。断开某个设备会立即结束其会话。',
  'settings.devices.current': '当前设备',
  'settings.devices.remembered': '记住我',
  'settings.devices.unknown': '未命名设备',
  'settings.devices.connectedAt': '登录时间',
  'settings.devices.lastSeen': '最近活动',
  'settings.devices.revoke': '断开连接',
  'settings.devices.revokeName': '断开 {device}',
  'settings.devices.none': '没有已连接的设备。',
  'settings.devices.revoked': '设备“{device}”已断开连接。',

  // Display card (src/pages/settings/DisplaySection.tsx)
  'settings.display.title': '显示',
  'settings.display.theme': '主题',
  'settings.display.themeOption.system': '跟随系统',
  'settings.display.themeOption.light': '浅色',
  'settings.display.themeOption.dark': '深色',
  'settings.display.themeOption.highContrast': '高对比度',
  'settings.display.themeChanged': '主题已更新：{label}',
  'settings.display.fontScale': '文字大小',
  'settings.display.fontScaleOption.small': '小（{percent}%）',
  'settings.display.fontScaleOption.normal': '标准（{percent}%）',
  'settings.display.fontScaleOption.large': '大（{percent}%）',
  'settings.display.fontScaleOption.veryLarge': '很大（{percent}%）',
  'settings.display.fontScaleOption.huge': '特大（{percent}%）',
  'settings.display.fontScaleOption.custom': '自定义（{percent}%）',
  'settings.display.fontScaleChanged': '文字大小已更新：{label}',
  'settings.display.reduceMotion': '减少动态效果',
  'settings.display.reduceMotionHint': '关闭界面中的动画和过渡效果。',
  'settings.display.reduceMotionOn': '已开启“减少动态效果”。',
  'settings.display.reduceMotionOff': '已关闭“减少动态效果”。',
  'settings.display.firstDayOfWeek': '每周的第一天',
  'settings.display.sunday': '星期日',
  'settings.display.monday': '星期一',
  'settings.display.firstDayChanged': '每周将从{label}开始。',
  'settings.display.anonymousHint': '偏好设置保存在此浏览器中。登录后会保存到您的账户。',

  // Security card (src/pages/settings/SecuritySection.tsx)
  'settings.security.title': '安全',
  'settings.security.autoLock': '闲置后自动锁定',
  'settings.security.autoLockHint': '达到所选时间后，日记会显示锁定画面并要求输入密码。您仍保持登录状态。',
  'settings.security.autoLockOff': '关闭',
  'settings.security.autoLockChanged': '自动锁定：{label}',
  'settings.security.lockNow': '立即锁定',
  'settings.security.lockNowHint': '您也可以随时按 Ctrl+L 锁定。',

  // Reminders card (src/pages/settings/RemindersSection.tsx)
  'settings.reminders.title': '提醒',
  'settings.reminders.enabled': '显示提醒',
  'settings.reminders.hint': '提醒仅为本地通知——只出现在打开日记的电脑或浏览器上，不会向外发送任何内容。',
  'settings.reminders.hintPhone': '在这部手机上，即使应用已关闭，提醒也会以通知的形式送达。提醒在手机本地创建，不会向外发送任何内容。',
  'settings.reminders.explanation': '习惯的提醒时间在习惯页面中设置，日程的提醒在日历中的该日程里设置。此选项关闭时，不会显示任何提醒。',
  'settings.reminders.on': '提醒已开启。',
  'settings.reminders.off': '提醒已关闭。',
  'settings.reminders.habitsLink': '前往习惯页面',

  // Privacy card (src/pages/settings/PrivacySection.tsx)
  // Link to the privacy policy page of the diary server (src/components/legal/PrivacyPolicyLink.tsx)
  'settings.privacy.policyLink': '隐私政策',
  'settings.privacy.termsLink': '使用条款',
  'settings.privacy.title': '隐私',
  'settings.privacy.offlineLabel': '离线隐私模式',
  'settings.privacy.offlineHint': '开启后，应用本身除了连接自己的本地服务器外，不会建立任何网络连接。仅在使用远程访问时才需要关闭。',
  'settings.privacy.offlineOn': '离线隐私模式已开启。',
  'settings.privacy.offlineOff': '离线隐私模式已关闭。',
  // Data card (src/pages/settings/DataSection.tsx)
  'settings.data.title': '数据',
  'settings.data.reassurance': '您的日记数据保存在您的个人账户中，并采用端到端加密。',
  'settings.data.seedDemo': '加载示例数据',
  'settings.data.seedDemoTitle': '加载示例数据',
  'settings.data.seedDemoMessage':
    '日记目前是空的。将创建大约 {days} 天的虚构记录和习惯，方便您体验洞察、统计和搜索功能。您可以像其他记录一样编辑和删除它们。',
  'settings.data.seedDemoConfirm': '加载',
  'settings.data.seedDemoDone':
    '已加载 {entries, plural, other {# 条记录}}、{habits, plural, other {# 个习惯}}和 {logs, plural, other {# 条习惯记录}}。',

  // Delete account card - the last card of the page (src/pages/settings/DeleteAccountSection.tsx)
  'settings.deleteAccount.title': '删除账户',
  'settings.deleteAccount.warning': '删除账户后，该账户及其日记、习惯、日历日程和设置将被永久删除，所有设备上的登录也会退出。账户无法恢复。您保存在其他位置的备份文件不受影响。',
  'settings.deleteAccount.button': '删除账户',
  'settings.deleteAccount.dialogTitle': '要删除账户“{username}”吗？',
  'settings.deleteAccount.passwordHint': '请输入账户密码以确认。',
  'settings.deleteAccount.understand': '我了解此操作无法撤销',
  'settings.deleteAccount.confirm': '永久删除账户',
  'settings.deleteAccount.done': '所有数据和账户均已删除。',
  'settings.deleteAccount.wrongPassword': '密码不正确，请重试。',
  'settings.deleteAccount.ownerRemote': '您的账户是这台电脑上远程访问的所有者。删除后，远程访问将被关闭，其设置（DuckDNS 地址和令牌、证书）将被清除；剩余账户中创建最早的账户将成为所有者，并可重新设置。',
  'settings.deleteAccount.ownerMail': '您的账户是这台电脑上用于重置密码的电子邮件的所有者。删除后，邮件发送将被关闭，其设置（发信账户和应用专用密码）将被清除；剩余账户中创建最早的账户将成为所有者，并可重新设置。',
  'settings.deleteAccount.ownerBoth':
    '您的账户是这台电脑上远程访问和用于重置密码的电子邮件的所有者。删除后，两者都将被关闭，其设置（DuckDNS 地址和令牌、证书、发信账户和应用专用密码）将被清除；剩余账户中创建最早的账户将成为它们的所有者，并可重新设置。',
  // The owner line on the Your Personal Diary server (hosted mode): its owner is DIARY_OWNER_ID only, and deleting
  // the owner erases the mail settings and the addresses chosen for the website (the address written on it and the
  // address of its "Contact us" form), and promotes nobody (server/src/hosted/owner.ts, server/src/hosted/site-contact.ts,
  // docs/API.md "בעלות"). It names the page exactly as its title: "Owner settings" (shell.route.ownerSettings). A
  // connected domain is not bound to the owner account, so it keeps working (docs/server-tasks/OWNER-PAGE.md, decision
  // I.17); if the Domain card waits for a later version, the sentence "A connected domain keeps working." is left out.
  'settings.deleteAccount.ownerHosted':
    '您的账户是日记服务器的所有者。删除后，所有账户的重置密码邮件和网站“联系我们”表单的留言都将停止发送，邮件设置（发信账户和应用专用密码）以及您为网站选择的地址将被清除，网站随后会重新显示其原始地址。已连接的域名会继续正常使用。不会有其他账户成为所有者，因此任何人都无法打开“所有者设置”页面或准备服务器归档。如果您重新注册，新账户会有新的账户 ID，必须在服务器上重新将 DIARY_OWNER_ID 设置为该 ID。',

  // Diagnostics card (src/pages/settings/DiagnosticsSection.tsx, desktop only)
  'settings.diagnostics.title': '诊断',
  'settings.diagnostics.hint': '关于在后台运行的本地服务器的技术信息。出现问题时会很有帮助。',
  'settings.diagnostics.uiVersion': '界面版本',
  'settings.diagnostics.serverVersion': '服务器版本',
  'settings.diagnostics.port': '端口',
  'settings.diagnostics.lanStatus': '网络访问',
  'settings.diagnostics.lanOn': '开启',
  'settings.diagnostics.lanOff': '关闭',
  'settings.diagnostics.startedAt': '启动时间',
  'settings.diagnostics.showServerLog': '显示服务器日志',
  'settings.diagnostics.hideServerLog': '隐藏服务器日志',
  'settings.diagnostics.serverLog': '服务器日志',
  'settings.diagnostics.serverLogEmpty': '服务器日志为空。',
  'settings.diagnostics.serverLogLoaded': '已加载服务器日志：{count, plural, other {# 行}}。',
  'settings.diagnostics.serverLogFailed': '无法读取服务器日志。',
  'settings.diagnostics.restartServer': '重启服务器',
  'settings.diagnostics.restartTitle': '重启服务器',
  'settings.diagnostics.restartMessage':
    '本地服务器将关闭并重新启动，界面会重新加载以重新连接。如果没有勾选“记住我”，您可能需要重新登录。',
  'settings.diagnostics.restartConfirm': '重启',
  'settings.diagnostics.restarting': '服务器正在重启，界面稍后将重新加载。',
  'settings.diagnostics.restartFailed': '重启服务器失败。',

  // Data card: phone (LAN) access, desktop only (src/pages/settings/LanAccessSection.tsx)
  'settings.lan.title': '通过家庭网络用手机访问',
  'settings.lan.label': '通过家庭网络用手机访问',
  'settings.lan.hint': '本地服务器也会在家庭 Wi-Fi 网络上监听，这样就能在手机上打开同一本日记。数据始终不会离开家中。',
  'settings.lan.onlyFromComputer': '只能在安装日记的电脑上开启或关闭手机访问。',
  'settings.lan.enabled': '手机访问已开启。',
  'settings.lan.disabled': '手机访问已关闭。',
  'settings.lan.ownerOnly': '只有这台电脑的所有者账户（在其上创建的第一个账户）才能开启或关闭手机访问。',
  'settings.lan.statusOn': '手机访问已开启。',
  'settings.lan.statusOff': '手机访问已关闭。',
  'settings.lan.confirmTitle': '开启手机访问',
  'settings.lan.confirmMessage': '家庭网络中的手机和电脑将可以打开日记的登录页面。请输入账户密码以确认。',
  'settings.lan.urlsTitle': '在手机上打开的地址',
  'settings.lan.noUrls': '未找到网络地址。请确认电脑已连接到 Wi-Fi，然后重试。',
  'settings.lan.copy': '复制',
  'settings.lan.copyName': '复制 {url}',
  'settings.lan.copied': '已复制地址 {url}。',
  'settings.lan.copyFailed': '复制失败。您可以选中地址后手动复制。',
  'settings.lan.instructionsTitle': '如何从手机连接',
  'settings.lan.instructions.sameNetwork': '确认手机与电脑连接的是同一个 Wi-Fi 网络。',
  'settings.lan.instructions.openUrl': '在手机浏览器中打开上面任意一个地址，然后使用相同的用户名和密码登录。',
  'settings.lan.instructions.firewall': '首次连接时，Windows 防火墙可能会请求许可——请仅允许在专用网络上访问。',
  'settings.lan.instructions.sameServer': '手机上看到的内容与电脑上完全一致，因为两者使用的是同一台本地服务器。',

  // Backup page: backup card (src/pages/settings/BackupCreateSection.tsx)
  'settings.backup.title': '备份',
  'settings.backup.explanation':
    '备份文件是整本日记（记录、习惯、日历日程和设置）的加密副本，格式为 .mpd。请把它保存在安全的地方，例如外部硬盘。没有密码就无法打开。',
  'settings.backup.ownPassword': '为备份使用单独的密码',
  'settings.backup.ownPasswordHint': '默认情况下，备份使用账户密码加密。您也可以只为这个文件另设一个密码。',
  'settings.backup.password': '备份密码',
  'settings.backup.passwordConfirm': '确认备份密码',
  'settings.backup.create': '创建备份文件',
  'settings.backup.fileFilter': '加密备份文件',
  'settings.backup.created': '备份已创建：{fileName}（{size}）。',

  // Backup page: restore card (src/pages/settings/RestoreSection.tsx)
  'settings.restore.title': '从备份恢复',
  'settings.restore.explanation': '恢复会用备份文件的内容替换当前日记。账户密码不会改变。',
  'settings.restore.pickFile': '选择备份文件',
  'settings.restore.fileField': '备份文件',
  'settings.restore.fileHint': '在此页面创建的 .mpd 文件。',
  'settings.restore.chosenFile': '文件',
  'settings.restore.fileSize': '大小',
  'settings.restore.fileStatus': '状态',
  'settings.restore.inspecting': '正在检查文件…',
  'settings.restore.action': '从备份恢复',
  'settings.restore.confirmTitle': '要从备份恢复吗？',
  'settings.restore.warning':
    '当前日记（所有记录、习惯、日历日程和设置）将被备份文件的内容替换，此操作无法撤销。建议先为当前日记创建一个备份。',
  'settings.restore.confirm': '恢复',
  'settings.restore.done': '恢复完成：{entries, plural, other {# 条记录}}和 {habits, plural, other {# 个习惯}}。',
  'settings.restore.needFile': '请选择备份文件',
  'settings.restore.invalidFile': '所选文件不是有效的备份文件',

  // Backup page: export card (src/pages/settings/ExportSection.tsx)
  'settings.export.title': '导出',
  'settings.export.explanation':
    '导出会生成一个可直接阅读（未加密）的记录文件，可用于阅读、打印或在其他程序中使用。请妥善保管。TXT、JSON 和 PDF 文件还会包含日历日程。',
  'settings.export.format': '格式',
  'settings.export.formatOption.txt': 'TXT - 文本',
  'settings.export.formatOption.csv': 'CSV - 表格',
  'settings.export.formatOption.json': 'JSON - 完整数据',
  'settings.export.formatOption.pdf': 'PDF - 文档',
  'settings.export.formatHint.txt': '纯文本文件，可在任何电脑和手机上打开',
  'settings.export.formatHint.csv': '可用 Excel 或其他电子表格打开',
  'settings.export.formatHint.json': '包含所有字段，适合迁移到其他程序',
  'settings.export.formatHint.pdf': '排版好的文档，便于阅读和打印',
  'settings.export.filter.txt': '文本文件',
  'settings.export.filter.csv': 'CSV 文件',
  'settings.export.filter.json': 'JSON 文件',
  'settings.export.filter.pdf': 'PDF 文档',
  'settings.export.from': '开始日期',
  'settings.export.to': '结束日期',
  'settings.export.rangeHint': '留空则导出整本日记。',
  'settings.export.rangeError': '结束日期必须与开始日期相同或在其之后',
  'settings.export.includeHabits': '包含习惯及其记录',
  'settings.export.includeHabitsCsv': 'CSV 文件只包含记录。习惯会包含在 TXT、JSON 和 PDF 中。',
  'settings.export.action': '导出',
  'settings.export.done': '导出完成：{count, plural, other {# 条记录}}。',
  'settings.export.doneWithFile': '导出完成：{count, plural, other {# 条记录}}。{fileName}',
  'settings.export.downloaded': '导出完成。已下载文件 {fileName}。',

  // Remote access card (src/pages/settings/RemoteAccessSection.tsx; the Privacy card's confirmation in PrivacySection.tsx)
  'settings.remote.title': '远程访问',
  'settings.remote.intro':
    '通过您自己的 DuckDNS 地址，随时随地用手机或其他电脑打开日记。日记始终保存在这台电脑上，不会上传到任何云端：由这台电脑通过加密的 HTTPS 连接进行响应。',
  'settings.remote.switchLabel': '允许从互联网访问',
  'settings.remote.switchHint':
    "默认关闭。开启期间，这台电脑会连接 DuckDNS（让您的地址始终指向这里）和 Let's Encrypt（获取安全证书），因此离线隐私模式会被关闭。",
  'settings.remote.enabled': '远程访问已开启。设置过程大约需要两分钟，下方状态会自动更新。',
  'settings.remote.disabled': '远程访问已关闭。现在无法再从互联网打开日记。',
  'settings.remote.offlineTurnedOff': "离线隐私模式已关闭，因为远程访问需要连接 DuckDNS 和 Let's Encrypt。",
  'settings.remote.detailsTitle': '连接信息',
  'settings.remote.hostname': 'DuckDNS 地址',
  'settings.remote.hostnameHint': '您在 duckdns.org 上创建的名称，例如 yourpersonaldiary.duckdns.org。',
  'settings.remote.hostnameInvalid': '请输入 DuckDNS 名称，例如 yourpersonaldiary.duckdns.org（英文字母、数字和连字符）。',
  'settings.remote.token': 'DuckDNS 令牌',
  'settings.remote.tokenHint':
    '登录 duckdns.org 后显示在您页面的顶部。它会加密保存在这台电脑上，并且不会再次显示。',
  'settings.remote.tokenSaved': '已保存令牌。留空即可保留，或输入新令牌进行替换。',
  'settings.remote.tokenMissing': '请输入您的 DuckDNS 令牌。',
  'settings.remote.tokenInvalid': 'DuckDNS 令牌的格式类似 xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx（由数字和字母 a 到 f 组成）。',
  'settings.remote.showToken': '显示令牌',
  'settings.remote.publicPort': '路由器端口',
  'settings.remote.publicPortHint':
    '互联网访问这台电脑时使用的端口。443 是标准的 HTTPS 端口；只有在网络服务商屏蔽该端口时才需要更改。',
  'settings.remote.portInvalid': '请输入 1 到 65535 之间的整数。',
  'settings.remote.upnp': '自动打开路由器端口（UPnP）',
  'settings.remote.upnpHint': '适用于大多数家用路由器。如果不起作用，可按照下方说明手动打开端口。',
  'settings.remote.save': '保存信息',
  'settings.remote.saved': '远程访问信息已保存。',
  'settings.remote.test': '测试连接',
  'settings.remote.testTitle': '连接测试结果',
  'settings.remote.testDone': '连接测试完成：{total} 项检查中通过了 {passed} 项。',
  'settings.remote.statusTitle': '状态',
  'settings.remote.busy': '正在设置远程访问，大约需要两分钟，列表会自动更新。',
  'settings.remote.ready': '远程访问已就绪。您的日记地址：{url}',
  'settings.remote.failed': '无法设置远程访问：{message}',
  'settings.remote.lastError': '最近的问题：{message}',
  'settings.remote.nextRetry': '下次自动尝试时间：{time}。',
  'settings.remote.stepAt': '更新于 {time}',
  'settings.remote.state.idle': '未开始',
  'settings.remote.state.running': '进行中',
  'settings.remote.state.ok': '完成',
  'settings.remote.state.error': '失败',
  'settings.remote.state.warning': '警告',
  'settings.remote.state.skipped': '已跳过',
  'settings.remote.step.duckdns': 'DuckDNS 地址',
  'settings.remote.step.certificate': "安全证书（Let's Encrypt）",
  'settings.remote.step.listener': '安全连接（HTTPS）',
  'settings.remote.step.upnp': '路由器端口',
  'settings.remote.check.duckdns': 'DuckDNS 更新',
  'settings.remote.check.upnp': '路由器（UPnP）',
  'settings.remote.check.dns': '地址解析（DNS）',
  'settings.remote.check.https': 'HTTPS 连接',
  'settings.remote.publicIp': '公网 IP 地址',
  'settings.remote.unknown': '未知',
  'settings.remote.certificate': '证书',
  'settings.remote.certificateValid':
    '有效期至 {date}（{days, plural, other {还剩 # 天}}），颁发者：{issuer}。证书会自动续期。',
  'settings.remote.certificateStaging': "这是测试证书（Let's Encrypt 测试环境），浏览器会对其发出警告。",
  'settings.remote.noCertificate': '暂无证书。',
  'settings.remote.renew': '续期证书',
  'settings.remote.renewStarted': '已开始续期证书，大约需要两分钟。',
  'settings.remote.urlTitle': '您的日记地址',
  'settings.remote.urlHint': '在手机或任何电脑上打开此地址，然后使用您的用户名和密码登录。',
  'settings.remote.noUrl': '安全连接就绪后，地址会显示在这里。',
  'settings.remote.qrLabel': '地址 {url} 的二维码',
  'settings.remote.qrHint': '用手机相机扫描二维码即可打开该地址。',
  'settings.remote.instructionsTitle': '工作原理及准备事项',
  'settings.remote.instructions.account':
    '在 duckdns.org 上免费注册账户，添加一个名称（例如 yourpersonaldiary），并复制页面上显示的令牌。',
  'settings.remote.instructions.enter':
    '在上方输入名称和令牌，开启“允许从互联网访问”，然后输入您的账户密码并选择“保存信息”。',
  'settings.remote.instructions.firstCertificate': '首次获取证书大约需要两分钟。状态列表会自动更新。',
  'settings.remote.instructions.keepOn': '请保持这台电脑开机并打开日记应用：只有两者都在运行时，才能访问日记。',
  'settings.remote.instructions.manualForward':
    '如果无法自动打开路由器端口，请打开路由器设置，将外部端口 {publicPort}（TCP）转发到这台电脑的地址 {ip} 的 {port} 端口。',
  'settings.remote.instructions.manualForwardNoIp':
    '如果无法自动打开路由器端口，请打开路由器设置，将外部端口 {publicPort}（TCP）转发到这台电脑（其在家庭网络中的地址）的 {port} 端口。',
  'settings.remote.instructions.signIn': '在手机上打开该地址，并使用您的用户名和密码登录——您写下的一切都在那里。',
  'settings.remote.instructions.firewall':
    '如果 Windows 防火墙询问是否允许 diary-server.exe（Your Personal Diary 的组成部分），请选择允许（可能需要管理员批准）。否则来自互联网的连接将被阻止。',
  'settings.remote.instructions.atHome':
    '在家中连接同一网络时，互联网地址可能无法打开（许多路由器不支持这种访问方式）。这时请改用“通过家庭网络用手机访问”。',
  'settings.remote.privacyNote':
    "隐私说明：您的记录保存在这台电脑上，只会以加密形式传送到您登录的设备。DuckDNS 会知道这台电脑的公网 IP 地址，Let's Encrypt 会知道您的地址名称。任何知道地址的人都能打开登录页面，因此请使用强密码；多次输错密码后，其他设备的登录将被锁定 15 分钟（这台电脑始终可以登录）。无法通过互联网创建新账户。",
  'settings.remote.offlineConflictTitle': '要开启离线隐私模式吗？',
  'settings.remote.offlineConflictMessage':
    "离线隐私模式不允许远程访问所需的连接（DuckDNS 和 Let's Encrypt）。开启它也会同时关闭远程访问，之后将无法再从互联网打开日记。",
  'settings.remote.offlineConflictConfirm': '关闭远程访问',
  'settings.remote.disabledByOffline': '远程访问已关闭。',
  // Ownership and the locked card (only the account that set remote access up can view or change it).
  'settings.remote.offlineConflictPassword': '请输入您的账户密码以关闭远程访问。',
  'settings.remote.ownerNote': '只有您的账户可以查看或更改这些设置。这台电脑上的其他账户看不到此卡片。',
  'settings.remote.setupOwnerNote': '保存这些设置的账户将成为这台电脑上唯一可以查看或更改它们的账户。',
  'settings.remote.currentTitle': '当前设置',
  'settings.remote.summary.state': '远程访问',
  'settings.remote.summary.on': '已开启',
  'settings.remote.summary.off': '已关闭',
  'settings.remote.summary.tokenSaved': '已保存（已加密，不会显示）',
  'settings.remote.summary.upnp': '打开路由器端口',
  'settings.remote.summary.upnpAuto': '自动（UPnP）',
  'settings.remote.summary.upnpManual': '在路由器设置中手动打开',
  'settings.remote.lockedHint': '设置已锁定。如需更改，请选择“更改设置”并输入您的账户密码。',
  'settings.remote.change': '更改设置',
  'settings.remote.unlockTitle': '更改远程访问设置',
  'settings.remote.unlockMessage': '为保护您的日记，在更改从互联网访问日记的地址和方式之前，请先输入您的账户密码。',
  'settings.remote.unlocked': '设置现在可以编辑。修改信息后，请选择“保存信息”。',
  'settings.remote.editCancelled': '未做任何更改，设置已重新锁定。',
  'settings.remote.savedLocked': '远程访问设置已保存并重新锁定。',
  'settings.remote.password': '您的账户密码',
  'settings.remote.passwordHint': '保存时需要。此后只有此账户可以查看或更改远程访问。',
  'settings.remote.passwordMissing': '请输入您的账户密码。',
  'settings.remote.wrongPassword': '密码不正确。',
  // E-mail for password reset (src/pages/settings/MailSection.tsx; owner-only, locked after setup, like remote access).
  'settings.mail.title': '用于重置密码的电子邮件',
  'settings.mail.intro': '当有人忘记密码时，日记会通过电子邮件向其发送一个链接和一个验证码，用于设置新密码。为此，日记需要一个用于发信的电子邮箱账户，例如您专门为日记创建的 Gmail 地址。',
  'settings.mail.ownerNote': '只有您的账户可以查看或更改这些设置。这台电脑上的其他账户看不到此卡片。',
  // The Mail card on a hosted server (MailSettingsView.hostedRule; docs/server-tasks/OWNER-PAGE.md B.13): one of these
  // two paragraphs, right after the owner note. Translator note: {address} is the website's original address (an
  // e-mail address, shown left to right): keep it at the end, after the colon.
  'settings.mail.hostedRule':
    '此处的每次更改都会通过电子邮件通知您的账户地址和网站的原始地址。在此服务器上，邮件只能通过 Gmail 发送，并且只能从网站的原始地址发送：{address}',
  // The same, when the release has no original address (only the Gmail rule applies)
  'settings.mail.hostedRuleGmail':
    '在此服务器上，邮件只能通过 Gmail 发送。此处的每次更改都会通过电子邮件通知您的账户地址。',
  'settings.mail.setupOwnerNote': '保存这些设置的账户将成为这台电脑上唯一可以查看或更改它们的账户。',
  'settings.mail.switchLabel': '发送重置密码邮件',
  'settings.mail.switchHint': '开启期间，日记仅在发送重置密码邮件和测试邮件时连接邮件服务器。',
  'settings.mail.detailsTitle': '发信账户',
  'settings.mail.address': 'Gmail 地址',
  'settings.mail.addressHint': '邮件将从此地址发出，发件人名称为“Your Personal Diary”。',
  'settings.mail.addressInvalid': '请输入有效的电子邮箱地址。',
  'settings.mail.appPassword': '应用专用密码',
  'settings.mail.appPasswordHint': 'Google 为日记生成的 16 个字母的应用专用密码，而不是您平常的 Gmail 密码。空格不影响。',
  'settings.mail.appPasswordSaved': '已保存应用专用密码（已加密，不会显示）。如需保留，请将此字段留空。',
  'settings.mail.appPasswordMissing': '请输入应用专用密码。',
  'settings.mail.appPasswordGmail': 'Gmail 应用专用密码由 16 个字母组成。您平常的 Gmail 密码在这里无法使用。',
  'settings.mail.advanced': '高级：邮件服务器',
  'settings.mail.host': '发件服务器（SMTP）',
  'settings.mail.hostHint': 'Gmail：smtp.gmail.com',
  'settings.mail.hostInvalid': '请输入邮件服务器名称，例如 smtp.gmail.com。',
  'settings.mail.port': '端口',
  'settings.mail.portHint': 'SSL/TLS 使用 465，STARTTLS 使用 587',
  'settings.mail.portInvalid': '请输入 1 到 65535 之间的端口号。',
  'settings.mail.security': '加密方式',
  'settings.mail.security.tls': 'SSL/TLS（通常为端口 465）',
  'settings.mail.security.starttls': 'STARTTLS（通常为端口 587）',
  'settings.mail.password': '您的账户密码',
  'settings.mail.passwordHint': '您的日记账户密码。保存时需要；此后只有此账户可以查看或更改这些设置。',
  'settings.mail.passwordMissing': '请输入您的账户密码。',
  'settings.mail.wrongPassword': '密码不正确。',
  'settings.mail.saved': '电子邮件设置已保存。',
  'settings.mail.savedLocked': '电子邮件设置已保存并锁定。',
  'settings.mail.enabled': '重置密码邮件已开启。请选择“发送测试邮件”进行检查。',
  'settings.mail.disabled': '重置密码邮件已关闭。',
  'settings.mail.notReady': '暂时无法发送邮件：信息不完整。请选择“更改设置”补全信息。',
  'settings.mail.currentTitle': '当前设置',
  'settings.mail.summary.state': '重置密码邮件',
  'settings.mail.summary.on': '已开启',
  'settings.mail.summary.off': '已关闭',
  'settings.mail.summary.address': '发件地址',
  'settings.mail.summary.appPassword': '应用专用密码',
  'settings.mail.summary.appPasswordSaved': '已保存（已加密，不会显示）',
  'settings.mail.summary.server': '邮件服务器',
  'settings.mail.summary.serverValue': '{host}，端口 {port}，{security}',
  'settings.mail.lockedHint': '设置已锁定。如需更改，请选择“更改设置”并输入您的账户密码。',
  'settings.mail.change': '更改设置',
  'settings.mail.unlockTitle': '更改电子邮件设置',
  'settings.mail.unlockMessage': '为保护您的日记，在更改日记用于发信的账户之前，请先输入您的账户密码。',
  'settings.mail.unlocked': '设置现在可以编辑。修改信息后，请选择“保存信息”。',
  'settings.mail.editCancelled': '未做任何更改，设置已重新锁定。',
  'settings.mail.test': '发送测试邮件',
  'settings.mail.testHint': '向您自己的地址发送一封简短的邮件：{email}。',
  'settings.mail.testNoEmail': '您的账户尚未设置电子邮箱地址。请在“设置 > 账户”中添加，以便接收测试邮件。',
  'settings.mail.testSent': '测试邮件已发送至 {email}。请查看收件箱（以及垃圾邮件文件夹）。',
  'settings.mail.testFailed': '测试邮件发送失败。{message}',
  'settings.mail.instructionsTitle': '如何获取 Gmail 应用专用密码',
  'settings.mail.instructions.signIn': '在 myaccount.google.com 登录日记将用来发信的 Gmail 账户。',
  'settings.mail.instructions.twoStep': '打开“安全性”，开启两步验证。Google 只为已开启两步验证的账户提供应用专用密码。',
  'settings.mail.instructions.create':
    '打开 myaccount.google.com/apppasswords（或在 Google 账号中搜索“应用专用密码”），输入一个名称，例如“Your Personal Diary”，然后选择“创建”。',
  'settings.mail.instructions.copy': 'Google 只会显示一次 16 个字母的密码。请将其输入此处的“应用专用密码”字段（空格不影响），再输入您的账户密码，然后选择“保存”。',
  'settings.mail.instructions.test': '选择“发送测试邮件”，确认邮件已送达您的收件箱。',
  'settings.mail.whyAppPassword':
    '为什么需要应用专用密码？Google 不允许邮件程序使用平常的 Gmail 密码，因此它在这里无法使用。应用专用密码只能用于收发邮件，您可以随时在 Google 账号中将其撤销。',
  'settings.mail.privacyNote': '应用专用密码以加密形式保存在这台电脑上，之后不会再显示。邮件中只包含重置链接和验证码，绝不会包含您日记中的任何内容。',

  // Your Personal Diary server (src/pages/settings/PrivacySection.tsx; the published apps, the web UI it serves)
  'settings.hosted.reassurance': '您的日记保存在 Your Personal Diary 服务器上，并使用您的密码加密。',
  'settings.hosted.serverAddress': '日记服务器：{host}',
  'settings.hosted.offlineHint': '开启后，应用本身除了连接日记服务器外，不会建立任何网络连接。',
  // Server card (src/pages/settings/ServerSection.tsx): hosted server, its owner only (docs/android-tasks/SERVER-CARD.md)
  'settings.server.title': '服务器',
  'settings.server.intro': 'Your Personal Diary 服务器的状态。只有您（服务器所有者）能看到此卡片。',
  'settings.server.refresh': '刷新',
  'settings.server.refreshed': '服务器状态已更新。',
  'settings.server.version': '版本',
  'settings.server.uptime': '运行时间',
  'settings.server.accounts': '账户',
  'settings.server.accountsValue': '{count}（上限 {max}）',
  'settings.server.registrations': '最近 24 小时内的新账户',
  'settings.server.disk': '磁盘',
  'settings.server.diskValue': '已用 {used}，可用 {free}（{percent}）',
  'settings.server.diskLow': '磁盘可用空间仅剩 {percent}。请尽快扩容磁盘（见下方“磁盘大小”）：磁盘满了以后将无法再保存更改。',
  // "Enough for" row (ServerStatus.capacity, 2026-11-13): {count} picks the plural form; {users}, {atQuota} and {max} arrive formatted with the grouping of the language
  'settings.server.capacity': '可容纳',
  'settings.server.capacityValue': '约 {count, plural, other {{users} 位用户}}（每天写日记，坚持两到三年）；即使每本日记都用满 {quota} 的配额，也至少可容纳 {atQuota} 位用户',
  'settings.server.capacityValueNoQuota': '约 {count, plural, other {{users} 位用户}}（每天写日记，坚持两到三年）',
  'settings.server.capacityHint':
    '估算方法：每个账户在磁盘上约占其日记大小的 {copies} 倍（日记本身和它的安全副本，服务器保留的两份归档中又各有这两者），磁盘保留 {percent} 的空闲空间，每本日记按 {size} 计算。目前日记的平均大小为 {average}。',
  'settings.server.capacityHintNoDiaries':
    '估算方法：每个账户在磁盘上约占其日记大小的 {copies} 倍（日记本身和它的安全副本，服务器保留的两份归档中又各有这两者），磁盘保留 {percent} 的空闲空间，每本日记按 {size} 计算。目前还没有日记。',
  'settings.server.capacityNote': '账户上限（{max}）高于这一估算。在账户数量接近估算值之前，请扩容磁盘（见下方“磁盘大小”）或调低 DIARY_MAX_ACCOUNTS（见运维手册）。',
  'settings.server.storage': '保存到磁盘',
  'settings.server.storageOk': '正常',
  'settings.server.storageFailed': '不正常 - 保存失败',
  'settings.server.storageAlert': '服务器目前无法将更改保存到磁盘。请检查可用空间和日志（见运维手册）。',
  'settings.server.lastSave': '最近一次成功保存',
  'settings.server.noSaveYet': '服务器启动以来没有',
  'settings.server.memory': '内存占用',
  'settings.server.gigabytes': '{value} GB',
  'settings.server.lastArchive': '最近一次服务器归档',
  'settings.server.noArchive': '暂无',
  'settings.server.archiveDueNone': '还没有服务器归档。请在下方准备一个，并下载到您的电脑。',
  'settings.server.archiveDueOld': '最近一次服务器归档已超过 {days} 天。请在下方准备新的归档，并下载到您的电脑。',
  'settings.server.archive.title': '服务器归档',
  'settings.server.archive.intro': '服务器上全部数据的加密副本，用于灾难后恢复。它会写入服务器的磁盘（保留最新的 2 个），然后您在自己的 PowerShell 窗口中用一条命令把它下载到电脑。它永远无法通过网站或应用下载。',
  'settings.server.archive.listTitle': '服务器上的归档',
  'settings.server.archive.created': '准备时间',
  'settings.server.archive.size': '大小',
  'settings.server.archive.download': '下载命令',
  'settings.server.archive.check': '校验命令',
  'settings.server.archive.copyDownload': '复制下载命令',
  'settings.server.archive.copyCheck': '复制校验命令',
  'settings.server.archive.copied': '命令已复制。',
  'settings.server.archive.copyFailed': '复制失败。您可以选中命令后手动复制。',
  'settings.server.archive.stepsTitle': '如何下载归档',
  'settings.server.archive.step.open': '在您的电脑上，在要保存文件的文件夹中打开 PowerShell。',
  'settings.server.archive.step.download': '粘贴下载命令并按 Enter。',
  'settings.server.archive.step.check': '粘贴校验命令并按 Enter。它必须输出 True；否则请重新下载文件。',
  'settings.server.archive.step.keep': '将文件离线保存（例如放在外接硬盘上），并把口令另外保存在安全的地方。',
  'settings.server.archive.prepare': '准备服务器归档',
  'settings.server.archive.formTitle': '准备新的归档',
  'settings.server.archive.password': '您的账户密码',
  'settings.server.archive.passphrase': '归档口令',
  'settings.server.archive.passphraseHint': '至少 {min} 个字符。不要使用账户密码 - 请另选一个口令并记下来。',
  'settings.server.archive.passphraseRepeat': '再次输入归档口令',
  'settings.server.archive.passphraseWarning': '恢复归档需要此口令，而且口令一旦丢失就无法找回。',
  'settings.server.archive.passwordMissing': '请输入您的账户密码。',
  'settings.server.archive.passphraseShort': '归档口令至少需要 {min} 个字符。',
  'settings.server.archive.passphraseLong': '归档口令最多只能有 {max} 个字符。',
  'settings.server.archive.passphraseMismatch': '两次输入的归档口令不一致。',
  'settings.server.archive.submit': '准备归档',
  'settings.server.archive.preparing': '正在准备归档。这可能需要一分钟 - 请不要关闭此页面。',
  'settings.server.archive.ready': '归档 {name}（{size}）已准备好。请现在用下面的命令下载它。',
  'settings.server.archive.busy': '正在准备一个归档。',
  'settings.server.archive.nextAt': '从 {time} 起可以准备下一个归档。',
  // Deletion request by e-mail (src/pages/settings/DeletionRequest.tsx, docs/android-tasks/ADMIN-TOOL.md item 3): the card builds two commands and sends nothing
  'settings.server.deletion.title': '通过电子邮件提出的删除请求',
  'settings.server.deletion.intro': '适用于无法登录、通过电子邮件要求删除其账户的人。应用本身无法查找或删除账户：在这里输入地址，卡片会为您电脑上的 PowerShell 生成两条命令，只有使用您的 Fly 登录才能运行。您在这里输入的内容不会发送到任何地方。',
  'settings.server.deletion.check': '请确认请求来自账户中注册的地址。',
  'settings.server.deletion.email': '请求人的电子邮箱地址',
  'settings.server.deletion.waiting': '输入完整的电子邮箱地址后，命令会显示在这里。',
  'settings.server.deletion.encoded': '此地址含有 PowerShell 会改变的字符，因此命令以编码形式携带它（b64:...）；工具会将其解码。',
  'settings.server.deletion.find': '第 1 步：查找账户',
  'settings.server.deletion.findHint': '将其粘贴到 PowerShell 中并按 Enter。它不会做任何更改：只显示账户的用户名、电子邮箱地址、注册日期和日记大小。',
  'settings.server.deletion.copyFind': '复制查找命令',
  'settings.server.deletion.username': '查找命令显示的用户名',
  'settings.server.deletion.usernameHint': '请完全按显示内容输入；删除命令随后会出现在下方。',
  'settings.server.deletion.usernameInvalid': '这不是用户名：用户名由 3 到 32 个字母、数字、点、连字符或下划线组成。',
  'settings.server.deletion.delete': '第 2 步：删除账户',
  'settings.server.deletion.deleteHint': '请先核对地址再运行。它会永久删除该账户及其日记，且无法撤销。请把它显示的日期记入您的记录。',
  'settings.server.deletion.copyDelete': '复制删除命令',
  // Files on the Downloads page, the e-mail lines and Disk size in the Server card (ServerDownloads.tsx, ServerDisk.tsx)
  'settings.server.downloads.title': '“下载”页面上的文件',
  'settings.server.downloads.intro':
    '网站“下载”页面为每个系统提供的安装文件，最新版本在前 - 包括随服务器更新附带的文件和您在这里上传的文件。',
  'settings.server.downloads.platform': '系统',
  'settings.server.downloads.platform.windows': 'Windows',
  'settings.server.downloads.platform.android': 'Android',
  'settings.server.downloads.platform.mac': 'Mac',
  'settings.server.downloads.version': '版本',
  'settings.server.downloads.size': '大小',
  'settings.server.downloads.date': '日期',
  'settings.server.downloads.source': '来源',
  'settings.server.downloads.source.image': '随服务器更新附带',
  'settings.server.downloads.source.uploaded': '已上传',
  'settings.server.downloads.empty': '此系统暂无文件。',
  'settings.server.downloads.remove': '移除',
  'settings.server.downloads.removeName': '移除 {platform} 的 {version} 版本',
  'settings.server.downloads.removeTitle': '要移除 {platform} 的 {version} 版本吗？',
  'settings.server.downloads.removeUploaded': '文件 {file} 将从服务器上删除，“下载”页面将不再提供它。',
  'settings.server.downloads.removeImage':
    '文件 {file} 是随服务器更新附带的。“下载”页面将不再提供它，以后的服务器更新之后也不会再提供。',
  'settings.server.downloads.removeAgain': '以后可以通过“发布新版本”再次发布此版本。',
  'settings.server.downloads.removed': '{platform} 的 {version} 版本已从“下载”页面移除。',
  'settings.server.downloads.removeLast': '这是 {platform} 的唯一文件。移除后，在发布新文件之前，“下载”页面将不提供 {platform} 的任何安装文件。之前移除的版本不会恢复。',
  'settings.server.downloads.removedLast': '在发布新文件之前，“下载”页面现在不提供 {platform} 的任何安装文件。',
  'settings.server.downloads.emailNotConfigured':
    '发布或移除文件时不会发送电子邮件：尚未设置发送电子邮件（“用于重置密码的电子邮件”卡片）。',
  'settings.server.downloads.emailNoAddress':
    '发布或移除文件时不会发送电子邮件：您的账户没有电子邮件地址（“设置 > 账户”）。',
  'settings.server.downloads.publishTitle': '发布新版本',
  'settings.server.downloads.publishIntro':
    '服务器会为文件指定公开名称，并在“下载”页面提供它之前检查它确实是所选系统的安装文件。',
  'settings.server.downloads.limits': '每个文件至少 {minMb} MB，最多 {maxMb} MB。最近 24 小时内的上传：{usedToday} / {perDay}。',
  'settings.server.downloads.versionHint': '用点分隔的三个数字。已填入此应用的版本（{version}）。',
  'settings.server.downloads.file': '安装文件',
  'settings.server.downloads.fileHint': '{extension} 文件。',
  'settings.server.downloads.fileMissing': '请选择安装文件。',
  'settings.server.downloads.fileWrongType': '请为 {platform} 选择 {extension} 文件。',
  'settings.server.downloads.removeOlder': '移除此系统的旧版本',
  'settings.server.downloads.removeOlderHint': '新文件发布后，“下载”页面将不再提供此系统的旧版本。',
  'settings.server.downloads.upload': '上传',
  'settings.server.downloads.progress': '上传进度',
  'settings.server.downloads.uploading': '正在上传… {percent}',
  'settings.server.downloads.checking': '正在检查文件…',
  'settings.server.downloads.cancel': '取消上传',
  'settings.server.downloads.cancelled': '上传已取消。没有发布任何内容。',
  'settings.server.downloads.interrupted': '上传已中断。请检查网络连接后重试。',
  'settings.server.downloads.passwordAgain': '如需重试，请再次输入密码：每次上传都需要密码。',
  'settings.server.downloads.busy': '另一个文件正在上传。',
  'settings.server.downloads.published': '{platform} 的 {version} 版本现已出现在“下载”页面上。',
  'settings.server.downloads.removedOlder': '同时已从页面移除：{versions}。',
  'settings.server.email.sent': '相关电子邮件已发送到您的账户地址。',
  'settings.server.email.notConfigured': '未就此发送电子邮件：尚未设置发送电子邮件（“用于重置密码的电子邮件”卡片）。',
  'settings.server.email.noAddress': '未就此发送电子邮件：您的账户没有电子邮件地址（“设置 > 账户”）。',
  'settings.server.email.failed': '无法发送相关电子邮件。',
  'settings.server.diskSize.title': '磁盘大小',
  'settings.server.diskSize.intro':
    '服务器的磁盘保存所有日记和服务器归档。您可以在这里扩容：先为磁盘创建备份副本（快照），然后扩容磁盘。如果已设置发送电子邮件，每次更改您都会收到一封电子邮件。',
  'settings.server.diskSize.sizeNow': '当前大小',
  'settings.server.diskSize.used': '已用',
  'settings.server.diskSize.usedValue': '{total} 中已用 {used}（{percent}）',
  'settings.server.diskSize.costNow': '当前每月费用',
  'settings.server.diskSize.changesLeft': '今天剩余的更改次数',
  'settings.server.diskSize.changesLeftValue': '{left}（共 {max} 次）',
  'settings.server.diskSize.noChangesLeft': '磁盘在 24 小时内最多只能更改 {max, plural, other {# 次}}，现在已没有剩余的更改次数。',
  'settings.server.diskSize.nextChangeAt': '从 {time} 起可以开始下一次更改。',
  'settings.server.diskSize.atMax': '磁盘已达到此服务器允许的最大大小（{max} GB）。',
  'settings.server.diskSize.formTitle': '扩容磁盘',
  'settings.server.diskSize.newSize': '新大小（GB）',
  'settings.server.diskSize.newSizeHint': '{min} 到 {max} 之间的整数。',
  'settings.server.diskSize.newSizeInvalid': '请输入 {min} 到 {max} 之间的整数 GB。',
  'settings.server.diskSize.cost': '{size} GB 的每月费用：约 {cost}。',
  'settings.server.diskSize.onlyGrow': '磁盘只能扩大，无法再缩小。',
  'settings.server.diskSize.enlarge': '扩容',
  'settings.server.diskSize.changeTitle': '从 {fromGb} GB 扩容到 {toGb} GB',
  'settings.server.diskSize.changeStarted': '开始于 {time}。',
  'settings.server.diskSize.step.snapshot': '磁盘的备份副本（快照）',
  'settings.server.diskSize.step.extend': '扩容磁盘',
  'settings.server.diskSize.step.use': '服务器使用新大小',
  'settings.server.diskSize.stepState.done': '已完成',
  'settings.server.diskSize.stepState.current': '进行中',
  'settings.server.diskSize.stepState.pending': '尚未开始',
  'settings.server.diskSize.stepState.restart': '重启后',
  'settings.server.diskSize.stepLine': '{step}：{state}',
  'settings.server.diskSize.state.snapshot':
    '正在为磁盘创建备份副本（快照）。这可能需要长达 1 小时；目前还没有做任何更改。',
  'settings.server.diskSize.state.extending': '备份副本已就绪。正在扩容磁盘。',
  'settings.server.diskSize.state.waiting': '磁盘已扩容。正在等待服务器识别新大小（最多 2 分钟）。',
  'settings.server.diskSize.state.needsRestart': '磁盘已扩容到 {toGb} GB。服务器要在重启后才会使用新大小。',
  'settings.server.diskSize.state.restarting':
    '服务器正在重启。应用会短暂断开连接；此卡片会一直询问，直到服务器再次响应。',
  'settings.server.diskSize.state.done': '完成：磁盘已从 {fromGb} GB 扩容到 {toGb} GB，服务器正在使用新大小。',
  'settings.server.diskSize.state.failed': '将磁盘从 {fromGb} GB 扩容到 {toGb} GB 未成功。',
  'settings.server.diskSize.restartHint':
    '服务器会停止约一分钟：在此期间，所有正在使用日记的人都会断开连接。如果您登录时没有勾选“记住我”，之后需要重新登录。',
  'settings.server.diskSize.restart': '立即重启服务器',
  'settings.server.diskSize.notAnswering': '服务器目前没有响应。卡片会继续询问。',
  'settings.server.diskSize.setupCommand': 'PowerShell 设置命令',
  'settings.server.diskSize.setupHint':
    '请在您自己的电脑上的 PowerShell 中运行一次。它会创建扩容磁盘所需的 Fly.io 密钥，对其加以限制、进行检查并存储到服务器上 - 立即存储（服务器会重启约一分钟），或随服务器的下一次更新存储。该密钥可以读取应用、备份和扩容此磁盘并更改其设置，以及启动、停止或重启服务器；它不能删除任何内容。任何拿到它的人都可以把磁盘扩容到超出此卡片的上限，从而提高每月账单。',
  'settings.server.diskSize.copySetup': '复制设置命令',
  'settings.server.diskSize.historyTitle': '迄今的更改',
  'settings.server.diskSize.historyItem': '{fromGb} GB 到 {toGb} GB：{state}（{time}）',
  'settings.server.diskSize.status.snapshot': '正在创建备份副本',
  'settings.server.diskSize.status.extending': '正在扩容',
  'settings.server.diskSize.status.waiting': '正在等待新大小',
  'settings.server.diskSize.status.needsRestart': '正在等待重启',
  'settings.server.diskSize.status.restarting': '正在重启',
  'settings.server.diskSize.status.done': '已完成',
  'settings.server.diskSize.status.failed': '未成功',
  // Required update (src/pages/settings/ServerAppUpdate.tsx, app version 1.1.0): the owner sets per platform the oldest version that may still be used. {version} = a version a.b.c, {platform} = Android, iPhone, Windows or Mac (never translated)
  'settings.server.update.title': '强制更新',
  'settings.server.update.intro': '您可以在这里决定应用从哪个版本起必须更新。使用更旧版本的人会看到一个要求更新的界面，更新之前无法继续使用。',
  'settings.server.update.warning': '请在商店已向所有人提供新版本之后再开启此项。如果提前开启，使用旧版本的人会被拒之门外，而且没有可安装的版本。',
  'settings.server.update.offline': '没有网络连接时应用仍可继续使用；当应用连接到服务器时，才会出现更新请求。',
  'settings.server.update.platform.android': 'Android',
  'settings.server.update.platform.ios': 'iPhone',
  'settings.server.update.platform.windows': 'Windows',
  'settings.server.update.platform.mac': 'Mac',
  'settings.server.update.versionLabel': '仍可使用的最旧版本',
  'settings.server.update.versionHint': '例如 1.1.0。留空：不要求更新。',
  'settings.server.update.newestHint': '“下载”页面上的最新文件：{version}',
  'settings.server.update.stateOff': '不要求更新',
  'settings.server.update.stateOn': '低于 {version} 的版本必须更新',
  'settings.server.update.save': '保存',
  'settings.server.update.saveFor': '保存 {platform} 的规则',
  'settings.server.update.turnOff': '关闭',
  'settings.server.update.turnOffFor': '关闭 {platform} 的规则',
  'settings.server.update.saved': '已保存。',
  'settings.server.update.turnedOff': '已关闭。',
  'settings.server.update.invalidVersion': '请输入类似 1.1.0 的版本。',
  'settings.server.update.tooNew': '此版本比服务器自身的版本（{version}）更新。目前还没有人拥有它。',
  'settings.server.update.tooOld': '此处可设置的最旧版本是 {version}。',
  'settings.server.update.emailNotConfigured': '更改规则时不会发送电子邮件：尚未设置发送电子邮件（“用于重置密码的电子邮件”卡片）。',
  'settings.server.update.emailNoAddress': '更改规则时不会发送电子邮件：您的账户没有电子邮件地址（“设置 > 账户”）。',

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
  'settings.server.siteMoved': '“下载”页面的文件现在位于“网站”卡片中。',
  'settings.site.title': '网站',
  'settings.site.intro':
    'Your Personal Diary 的网站：网站上公布的电子邮件地址、“联系我们”表单留言的接收地址，以及“下载”页面上的文件。只有您（网站所有者）能看到此卡片。',
  'settings.site.refreshed': '网站信息已更新。',
  // The "Contact us" form: where its messages arrive now
  'settings.site.contact.title': '“联系我们”表单',
  'settings.site.contact.arrivesAt': '此表单的留言发送至：{address}',
  'settings.site.contact.isPublished': '这是网站上公布的地址。',
  'settings.site.contact.isOwn': '您于 {date} 选择了此地址。',
  'settings.site.contact.none':
    '尚未设置地址，因此表单无法转交留言：每个发送留言的人都会看到一个页面，提示留言未能发送。',
  'settings.site.contact.savedUnreadable':
    '服务器无法读取您选择的地址，因此此表单的留言会发送到网站上公布的地址。如需再次使用您的地址，请在这里更改。',
  'settings.site.contact.onlyFormNow':
    '只有此表单的留言会发送到那里。网站、隐私政策和使用条款仍然显示网站上公布的地址：{published}',
  'settings.site.contact.keepReading':
    '直接写信到该地址的人（例如要求删除账户，或询问隐私问题）的邮件仍会到达那里，因此也请继续查看该邮箱。',
  'settings.site.contact.sendingOff':
    '表单现在无法发送留言：尚未设置发送电子邮件（“用于重置密码的电子邮件”卡片）。在设置之前，每个发送留言的人都会看到一个页面，提示留言未能发送，而且无法更改地址。',
  'settings.site.contact.formOff':
    '此服务器上的表单已关闭：每个发送留言的人都会看到一个页面，提示留言未能发送，并且不会发送任何内容。只能在服务器上重新开启（DIARY_CONTACT_FORM；见运维手册）。',
  'settings.site.contact.olderServer': '更改此表单的地址需要更新版本的服务器。',
  'settings.site.contact.noAddress':
    '您的账户没有电子邮件地址（“设置 > 账户”），因此有关更改的邮件只会发送到网站的原始地址。',
  // A new address: the form that sends a code to it
  'settings.site.contact.change': '更改表单的地址',
  'settings.site.contact.formTitle': '表单的新地址',
  'settings.site.contact.onlyFormNew':
    '只有此表单的留言会发送到新地址。网站、隐私政策和使用条款会继续显示网站上公布的地址：{published}',
  'settings.site.contact.newAddress': '新地址',
  'settings.site.contact.newAddressHint':
    '只能使用 Gmail 地址（以 @gmail.com 结尾）。系统会向该地址发送验证码，只有在您在这里输入验证码之后，留言才会开始发送到那里。',
  'settings.site.contact.duty':
    '请选择一个只有您本人阅读的 Gmail 邮箱，并且不要把其中的邮件转发到其他服务商：隐私政策向来信的人承诺了这一点。已经收到的留言会留在原处；请从那里回复。',
  'settings.site.contact.repeat': '再次输入新地址',
  'settings.site.contact.mismatch': '两次输入的地址不一致。',
  'settings.site.contact.invalid': '请输入有效的电子邮件地址，例如 name@gmail.com。',
  'settings.site.contact.latinOnly':
    '电子邮件地址只能包含英文字母、数字和少数符号。请检查输入法是否为英文。',
  'settings.site.contact.notGmail':
    '这里只能使用 Gmail 地址：隐私政策写明网站的邮箱是 Gmail 邮箱。要使用其他服务商，必须先在新版网站中修改隐私政策。',
  'settings.site.contact.sameAsNow': '此表单的留言已经发送到这个地址。',
  'settings.site.contact.noticeHint':
    '每次更改后，都会向您的账户地址和网站的原始地址发送一封有关此更改的邮件。',
  'settings.site.contact.sendCode': '向新地址发送验证码',
  'settings.site.contact.cancelled': '未做任何更改。',
  'settings.site.contact.codeFailed': '无法发送验证码，因此没有任何更改。{message}',
  // The change that waits for its code (on every device of the owner)
  'settings.site.contact.pendingTitle': '确认新地址',
  'settings.site.contact.codeSent': '验证码已发送到新地址：{address}',
  'settings.site.contact.codeUntil': '请于 {time} 前在这里输入验证码。在您输入之前，留言仍会发送到上面的地址。',
  'settings.site.contact.noMail':
    '几分钟后仍未收到邮件？也请查看垃圾邮件文件夹。如果地址有误，请选择“取消更改”并重新开始。',
  'settings.site.contact.pendingNotYou':
    '您没有要求进行此更改？请选择“取消更改”，并更改您的密码（“设置 > 账户”）。',
  'settings.site.contact.resend': '重新发送验证码',
  'settings.site.contact.resent': '已再次发送同一个验证码。该验证码在 {time} 前有效。',
  'settings.site.contact.cancelChange': '取消更改',
  'settings.site.contact.changeCancelled': '更改已取消。留言仍会发送到上面的地址。',
  // Results (each followed by the outcome of the e-mail about it: settings.server.email.*, or
  // settings.site.contact.noAddress when the account has no e-mail address and the copy went to the original address
  // of the website)
  'settings.site.contact.changed': '已完成：此表单的留言现在发送至 {address}。',
  'settings.site.contact.checkIt': '要确认它正常工作，请用网站上的“联系我们”表单给自己发送一条留言。',
  'settings.site.contact.publishedTyped':
    '这是网站上公布的地址，因此无需验证码：此表单的留言会再次发送到那里。',
  // Set the form back to the address written on the website (a confirmation dialog with the account password). The
  // two names differ from the buttons of the address written on the website (settings.site.shown.change and .back):
  // both parts are in one card, and a list of buttons reads them side by side.
  'settings.site.contact.back': '将表单改回网站上公布的地址',
  'settings.site.contact.backTitle': '要将表单改回网站上公布的地址吗？',
  'settings.site.contact.backMessage': '此表单的留言将再次发送到网站上公布的地址：{published}',
  'settings.site.contact.backConfirm': '改回',
  'settings.site.contact.backDone': '已完成：此表单的留言再次发送到网站上公布的地址：{published}',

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
  'settings.owner.intro': '日记服务器及其网站的设置。只有您（所有者）能看到此页面。',
  'settings.owner.loadFailed': '无法读取日记服务器的详细信息。',
  'settings.owner.notOwnerNow':
    '日记服务器目前不将此账户视为其所有者，因此这里没有可显示的内容。所有者在服务器上设置（DIARY_OWNER_ID）。',
  'settings.ownerPointer.text':
    '“用于重置密码的电子邮件”“网站”“域名”和“服务器”卡片位于只有您能看到的“所有者设置”页面上。在菜单中，它紧跟在“设置”之后。',
  'settings.ownerPointer.open': '打开所有者设置',
  // The Website card: the address written on the website (src/pages/settings/SiteShown.tsx), the first part of the
  // card. "The address written on the website" is the phrase of the card's other part (settings.site.contact.*); "the
  // original address" is the one the release wrote into the pages. Keep {published}, {original} and {address} (e-mail
  // addresses, shown left to right) at the end, after a colon. {time} = a clock time on the device.
  // settings.site.contact.otherWaiting is shown in the part of the "Contact us" form. Reused in this part:
  // settings.site.contact.isOwn, .newAddress, .repeat, .mismatch, .invalid, .latinOnly, .duty, .sendCode,
  // .pendingTitle, .codeSent, .noMail, .resend, .resent, .cancelChange, .backConfirm, and settings.server.email.*.
  'settings.site.shown.title': '网站上公布的地址',
  'settings.site.shown.now': '网站显示此地址：{published}',
  'settings.site.shown.isOriginal': '这是网站的原始地址。',
  'settings.site.shown.where':
    '它以全部 20 种语言出现在网站的各个页面、提示留言未能发送的页面，以及隐私政策、使用条款、支持页面和账户删除页面中。',
  'settings.site.shown.storesKeep':
    '在您自己去 Google Play 和 Microsoft Store 的应用页面上更改之前，这些页面会继续显示原始地址：{original}',
  'settings.site.shown.keepReading':
    '也请继续查看原始邮箱：以前写信到那里的人可能还会再写，而且这些地址的每次更改都会有一封邮件发送到那里。',
  'settings.site.shown.unreadable':
    '服务器无法读取您为网站选择的地址，因此网站显示其原始地址。如需再次显示您的地址，请在这里更改。',
  'settings.site.shown.unavailable':
    '无法在此服务器上更改网站上公布的地址：它的页面中没有原始地址（见运维手册）。',
  'settings.site.shown.sendingOff':
    '新地址需要通过电子邮件接收验证码，但尚未设置发送电子邮件（“用于重置密码的电子邮件”卡片）。“改回原始地址”仍然可用。',
  'settings.site.shown.otherWaiting':
    '“联系我们”表单地址的一项更改正在等待验证码。要更改网站上公布的地址，请先确认或取消那项更改。',
  // Shown in the part of the "Contact us" form while a change of the address written on the website waits for its code
  'settings.site.contact.otherWaiting':
    '网站上公布的地址的一项更改正在等待验证码。要更改此表单的地址，请先确认或取消那项更改。',
  // Shown in either part of the card in place of its "Change" button while the change form of the other part is open
  // (the card opens one form at a time); the button comes back when that form closes
  'settings.site.otherFormOpen': '此卡片中已有另一项更改处于打开状态。请先完成或取消它。',
  'settings.site.shown.change': '更改网站上公布的地址',
  'settings.site.shown.formTitle': '网站的新地址',
  'settings.site.shown.hint':
    '只能使用 Gmail 地址，“@”之前只能包含英文字母、数字和点。系统会向该地址发送验证码，只有在您在这里输入验证码之后，网站才会显示该地址。',
  'settings.site.shown.formFollows': '“联系我们”表单的留言也将发送到新地址。',
  'settings.site.shown.formStays': '“联系我们”表单的留言会继续发送到您为表单选择的地址：{address}',
  'settings.site.shown.notGmailName':
    'Gmail 地址在“@”之前只能包含英文字母、数字和点，不能有两个连续的点，开头和结尾也不能是点。',
  'settings.site.shown.sameAsNow': '网站已经显示此地址。',
  'settings.site.shown.codeUntil': '请于 {time} 前在这里输入验证码。在您输入之前，网站会继续显示上面的地址。',
  'settings.site.shown.changeCancelled': '更改已取消。网站会继续显示上面的地址。',
  // Results (each followed by the outcome of the e-mail about it, as in the part of the form)
  'settings.site.shown.changed': '已完成：网站现在显示此地址：{address}',
  'settings.site.shown.changedForm': '“联系我们”表单的留言也会发送到那里。',
  'settings.site.shown.changedFormStays': '“联系我们”表单的留言仍会发送到您为表单选择的地址：{address}',
  'settings.site.shown.checkIt': '如需查看，请重新打开网站的某个页面，例如隐私政策：新地址就写在那里。',
  'settings.site.shown.originalTyped': '这是网站的原始地址，因此无需验证码：网站会重新显示它。',
  // Back to the original address (a confirmation dialog with the account password; its button is settings.site.contact.backConfirm)
  'settings.site.shown.back': '改回原始地址',
  'settings.site.shown.backTitle': '要改回原始地址吗？',
  'settings.site.shown.backMessage': '网站将重新显示其原始地址：{original}',
  'settings.site.shown.backFormFollows': '“联系我们”表单的留言也将重新发送到那里。',
  'settings.site.shown.backDone': '已完成：网站重新显示其原始地址：{original}',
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
  'settings.domain.title': '域名',
  'settings.domain.intro':
    '网站专属于您的地址，例如 yourpersonaldiary.app。应用和邮件会继续使用服务器的地址：{host}',
  'settings.domain.olderServer': '连接域名需要更新版本的服务器。',
  'settings.domain.notOnFly': '此服务器不在 Fly.io 上运行，因此无法从应用连接域名。',
  'settings.domain.key.missing': '服务器还没有域名密钥。请用下面的命令创建；之后此卡片会自动显示下一步。',
  'settings.domain.key.invalid': '服务器上的域名密钥不是有效的 Fly.io 密钥。请用下面的命令重新创建。',
  'settings.domain.key.refused': 'Fly.io 拒绝了域名密钥：它可能已被吊销或已过期。请用下面的命令重新创建。',
  // The group label, the Copy button and the description of the set-up line (its own, not the disk part's)
  'settings.domain.key.setupCommand': '域名密钥的设置命令',
  'settings.domain.key.copySetup': '复制域名密钥命令',
  'settings.domain.key.hint':
    '请在您自己的电脑上的 PowerShell 中运行一次。之后服务器会重启约一分钟，此卡片会自动显示下一步。',
  // A paragraph after the set-up line
  'settings.domain.key.risk':
    '该命令会创建一个 Fly.io 密钥，对其加以限制、进行检查并存储到服务器上。该密钥可以读取应用，并添加、检查和删除应用的安全证书；根据在 Fly.io 上的测试，它不能更改其他任何内容。任何拿到它的人都可以删除您的域名的证书（域名随后会停止工作，直到重新连接为止），或为其他名称添加证书：您的 Fly.io 账户中的前十个证书免费；之后每个证书每月 0.10 美元，通配符证书（wildcard）每月 1 美元，数量不受限制。',
  // Announced (politely) when the key became ready while the card was open
  'settings.domain.key.readyNow': '域名密钥已就绪。',
  // The form that connects a domain
  'settings.domain.connectTitle': '连接域名',
  'settings.domain.before':
    '请先在 Cloudflare 购买域名（Domain Registration），并在那里确认已开启自动续订。然后在这里输入域名。',
  'settings.domain.name': '您的域名',
  'settings.domain.nameHint': '不带 https:// 和 www，例如 yourpersonaldiary.app',
  'settings.domain.www': '同时连接带 www 前缀的名称',
  'settings.domain.connect': '连接此域名',
  'settings.domain.error.empty': '请输入域名。',
  'settings.domain.error.latinOnly': '域名只能包含英文字母、数字、点和连字符。请检查输入法是否为英文。',
  'settings.domain.error.bad': '这不是有效的域名。请与您购买的名称进行对比。',
  'settings.domain.error.oneWord': '域名至少由两部分组成，中间用点隔开，例如 yourpersonaldiary.app',
  'settings.domain.error.ip': '请输入域名，而不是数字地址。',
  'settings.domain.error.ours': '此名称已属于服务器，或者无法购买。请输入您购买的域名。',
  'settings.domain.error.wildcard': '这里无法连接带 * 的名称。请输入域名本身。',
  // Announced (politely) when the name typed was cleaned (a scheme, a path, a trailing dot or "www." removed)
  'settings.domain.note.cleaned': '只使用域名：{name}',
  // Step 1: the records. connectedNow is only announced (politely): after Connect, once the focus is on the step-1
  // heading, or when the records arrive later.
  'settings.domain.connectedNow': 'Fly.io 现在已识别您的域名。下一步，请在 Cloudflare 添加下面的记录。',
  'settings.domain.wwwFailed': 'Fly.io 尚未接受带 www 的名称。请过几分钟选择“立即检查”重试。',
  'settings.domain.step1Title': '第 1 步：在 Cloudflare 添加这些记录',
  'settings.domain.step1Intro':
    '在 Cloudflare 中打开您的域名，然后依次打开 DNS 和 Records。对下面的每条记录，选择“Add record”，按照这里显示的内容填写每个字段（Proxy status 必须为 DNS only），然后选择 Save。每个值都有自己的复制按钮。',
  // Shown in step 1 in place of the list while Fly.io has not given the records yet; after a Connect whose answer has
  // no records it is also announced (politely) in place of connectedNow
  'settings.domain.recordsPending': 'Fly.io 尚未提供记录。此卡片会自动再次询问，并在这里显示这些记录。',
  // The heading of each record group, and the names of its rows (the values of Proxy status and TTL are "DNS only" and
  // "Auto", in English)
  'settings.domain.record.label': '第 {n} 条记录（共 {count} 条）',
  'settings.domain.record.type': '类型（Type）',
  'settings.domain.record.name': '名称（Name）',
  'settings.domain.record.apex': '@ 表示域名本身：请照原样输入 @。',
  'settings.domain.record.ipv4': 'IPv4 地址（IPv4 address）',
  'settings.domain.record.ipv6': 'IPv6 地址（IPv6 address）',
  'settings.domain.record.target': '目标（Target）',
  'settings.domain.record.copyName': '复制第 {n} 条记录的名称',
  'settings.domain.record.copyValue': '复制第 {n} 条记录的值',
  'settings.domain.record.proxy': '代理状态（Proxy status）',
  'settings.domain.record.ttl': 'TTL',
  'settings.domain.dnsOnly': '请检查每条记录的 Proxy status 是否为 DNS only，而不是 Proxied。',
  // A button after the list: the records as the lines of a zone file, for Cloudflare's Import
  'settings.domain.copyZone': '将记录复制为区域文件（zone file）',
  // Step 2: the certificate and the state of each name
  'settings.domain.step2Title': '第 2 步：等待安全证书',
  'settings.domain.step2Intro':
    '保存记录后，请选择“立即检查”。获取证书通常需要几分钟；只要此卡片处于打开状态，它就会自动跟进并播报每次变化。',
  // Announced only (a name, then its new state)
  'settings.domain.status.announce': '{name}：{state}',
  'settings.domain.state.waitingDns': '正在等待记录。保存记录后，请选择“立即检查”。',
  'settings.domain.state.proxied':
    '此名称尚未指向服务器。请在 Cloudflare 中将此名称的每条记录的 Proxy status 设置为 DNS only（而不是 Proxied），并将其值与这里显示的值进行对比。',
  'settings.domain.state.wrongAddress': '此名称指向了另一个地址。请将此名称的每条记录与这里显示的值进行对比。',
  'settings.domain.state.missingAaaa': '缺少 AAAA 记录。Fly.io 需要它来确认该域名属于您。',
  'settings.domain.state.issuing': '记录正确。Fly.io 正在获取安全证书，通常需要几分钟。',
  'settings.domain.state.ready': '已就绪：此名称可通过 HTTPS 使用。',
  'settings.domain.state.rateLimited': "签发证书的 Let's Encrypt 要求等到 {time}。您无需执行任何操作：Fly.io 会自动重试。",
  'settings.domain.state.stalled':
    '这比平时花的时间更长。请在 Cloudflare 检查这些记录，并确认它们的 Proxy status 为 DNS only；如果明天仍未就绪，请参阅运维手册。',
  'settings.domain.state.caa': "Cloudflare 上的一条 CAA 记录不允许 Let's Encrypt。请删除该记录，或在其中添加 letsencrypt.org。",
  // Fly.io's own English sentence follows (lang="en")
  'settings.domain.state.flyProblem': 'Fly.io 报告此名称有问题。下面是它自己的英文原话。',
  'settings.domain.state.notApex':
    '此名称是一个更大域名的一部分，因此它的记录需要使用 @ 以外的名称。此卡片只能连接完整的域名：请移除它，然后输入您购买的域名。',
  'settings.domain.state.notAtFly': 'Fly.io 不认识此名称。请选择“立即检查”以重新添加。',
  'settings.domain.checkedAt': '上次检查时间：{time}。',
  'settings.domain.checkNow': '立即检查',
  // Announced (politely)
  'settings.domain.checkWait': '可以在 {time} 再次向 Fly.io 查询此域名。',
  'settings.domain.noChange': '已检查：没有任何变化。',
  // Ready ({time} of reached: a hint only, with its date when it is not today)
  'settings.domain.works': '您的域名可以使用了：{address}',
  'settings.domain.copyAddress': '复制地址',
  'settings.domain.reached': '通过您的域名进行的一次访问已于 {time} 到达服务器。',
  'settings.domain.rootNote': '该地址会打开网站。应用和邮件会继续使用服务器的地址。',
  // Removal (a confirmation dialog with the account password)
  'settings.domain.remove': '移除域名',
  'settings.domain.removeTitle': '要移除域名吗？',
  'settings.domain.removeMessage': '服务器将停止在此域名上响应，其在 Fly.io 上的证书将被删除：{domain}',
  'settings.domain.removeNote':
    '该域名在 Cloudflare 仍归您所有。一周内连接同一名称超过五次，可能会使其证书延迟数天。',
  'settings.domain.removeConfirm': '移除',
  'settings.domain.removed':
    '已完成：域名已移除。现在请在 Cloudflare 删除它的记录（DNS > Records），以免该名称日后指向服务器已不再拥有的地址。',
  'settings.domain.removedFlyKept':
    '已完成：服务器不再在该域名上响应。无法连接 Fly.io 来删除其证书；这些证书不收费，之后可以在 Fly.io 控制台中删除。现在请在 Cloudflare 删除该域名的记录（DNS > Records），以免该名称日后指向服务器已不再拥有的地址。',
  // Trouble (notAnswering is announced politely while the server restarts: the card keeps its last view)
  'settings.domain.notAnswering': '服务器目前没有响应；此卡片会继续询问。',
  'settings.domain.flyUnavailable': 'Fly.io 没有响应，因此下面的状态可能已过时。此卡片会继续询问。',
  'settings.domain.flyChanged':
    'Fly.io 以此服务器无法识别的方式作出了响应，因此此卡片目前无法添加或删除证书。正在使用的域名会继续正常使用（见运维手册）。',
};
export default messages;
