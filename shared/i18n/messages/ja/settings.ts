/** ja - settings messages. Keys are prefixed 'settings.'; see shared/i18n/index.ts for the syntax. */
const messages: Record<string, string> = {
  // Language card (src/pages/settings/LanguageSection.tsx, src/context/LanguageContext.tsx)
  'settings.language.title': '言語',
  'settings.language.label': '表示言語',
  'settings.language.hint':
    '日記全体がすぐに選んだ言語に切り替わります。ログイン前はこのデバイスに保存され、ログイン後はアカウントに保存されます。',
  'settings.language.changed': '言語を変更しました：{language}',
  'settings.language.saveFailed': 'このデバイスでは言語を変更しましたが、アカウントへの保存に失敗しました。',

  // Page titles (src/pages/SettingsPage.tsx, BackupPage.tsx)
  'settings.title': '設定',
  'settings.backup.pageTitle': 'バックアップ・復元・エクスポート',
  'settings.actionCancelled': '操作はキャンセルされました。',

  // Account card (src/pages/settings/AccountSection.tsx, ProfileEditor.tsx, ChangePasswordDialog.tsx)
  'settings.account.title': 'アカウント',
  'settings.account.anonymousText':
    'アカウント、セキュリティ、リマインダー、データの設定はログイン後に利用できます。表示の設定はアカウントがなくてもこのデバイスに保存されます。',
  'settings.account.setEmail': '設定',
  'settings.account.setEmailTitle': 'メールアドレスを設定',
  'settings.account.emailSaved': 'メールアドレスを保存しました。',
  'settings.account.editDetails': 'プロフィールを編集',
  'settings.account.editDetailsHint': '名は日記の上部に表示されるあいさつにも使われます。',
  'settings.account.emailPassword': 'アカウントのパスワード',
  'settings.account.emailPasswordHint': 'パスワード再設定メールはこのアドレスに送られるため、メールアドレスを変更するには必要です。',
  'settings.account.profileSaved': 'プロフィールを保存しました。',
  'settings.account.noChanges': '変更はありません。',
  'settings.account.changePassword': 'パスワードを変更',
  'settings.account.logout': 'ログアウト',
  'settings.account.logoutQuestion': '日記からログアウトしますか？もう一度使うには、ユーザー名とパスワードの入力が必要です。',
  'settings.account.oldPassword': '現在のパスワード',
  'settings.account.newPassword': '新しいパスワード',
  'settings.account.confirmNewPassword': '新しいパスワード（確認）',
  'settings.account.newPasswordHint': '英字と数字を含む{min}文字以上',
  'settings.account.passwordChanged': 'パスワードを変更しました',
  'settings.account.wrongOldPassword': '現在のパスワードが正しくありません。もう一度お試しください。',
  'settings.account.passwordChangeHint': 'パスワードを変更すると日記が再暗号化され、ほかのすべてのデバイスからログアウトされます。',
  // Account ID row (hosted server only): the server owner copies it to turn the owner cards on.
  'settings.account.accountId': 'アカウント ID',
  'settings.account.copyAccountId': 'アカウント ID をコピー',
  'settings.account.accountIdCopied': 'アカウント ID をコピーしました',
  'settings.account.accountIdCopyFailed': 'コピーできませんでした。アカウント ID を選択して手動でコピーしてください。',
  'settings.account.accountIdHint': 'これはサーバーの所有者が所有者用のカードを有効にするときだけ必要です。',

  // Connected devices (src/pages/settings/SessionsList.tsx)
  'settings.devices.title': '接続中のデバイス',
  'settings.devices.hint': 'このアカウントに現在ログインしているすべてのデバイスです。接続を解除すると、そのデバイスのセッションはすぐに終了します。',
  'settings.devices.current': 'このデバイス',
  'settings.devices.remembered': 'ログイン状態を保持',
  'settings.devices.unknown': '名前のないデバイス',
  'settings.devices.connectedAt': 'ログイン日時',
  'settings.devices.lastSeen': '最終アクティビティ',
  'settings.devices.revoke': '接続を解除',
  'settings.devices.revokeName': '{device}の接続を解除',
  'settings.devices.none': '接続中のデバイスはありません。',
  'settings.devices.revoked': 'デバイス「{device}」の接続を解除しました。',

  // Display card (src/pages/settings/DisplaySection.tsx)
  'settings.display.title': '表示',
  'settings.display.theme': 'テーマ',
  'settings.display.themeOption.system': 'システムに合わせる',
  'settings.display.themeOption.light': 'ライト',
  'settings.display.themeOption.dark': 'ダーク',
  'settings.display.themeOption.highContrast': 'ハイコントラスト',
  'settings.display.themeChanged': 'テーマを変更しました：{label}',
  'settings.display.fontScale': '文字の大きさ',
  'settings.display.fontScaleOption.small': '小（{percent}%）',
  'settings.display.fontScaleOption.normal': '標準（{percent}%）',
  'settings.display.fontScaleOption.large': '大（{percent}%）',
  'settings.display.fontScaleOption.veryLarge': '特大（{percent}%）',
  'settings.display.fontScaleOption.huge': '最大（{percent}%）',
  'settings.display.fontScaleOption.custom': 'カスタム（{percent}%）',
  'settings.display.fontScaleChanged': '文字の大きさを変更しました：{label}',
  'settings.display.reduceMotion': '動きを減らす',
  'settings.display.reduceMotionHint': '画面のアニメーションや切り替え効果をオフにします。',
  'settings.display.reduceMotionOn': '「動きを減らす」をオンにしました。',
  'settings.display.reduceMotionOff': '「動きを減らす」をオフにしました。',
  'settings.display.firstDayOfWeek': '週の始まり',
  'settings.display.sunday': '日曜日',
  'settings.display.monday': '月曜日',
  'settings.display.firstDayChanged': '週の始まりを{label}にしました。',
  'settings.display.anonymousHint': '設定はこのブラウザーに保存されます。ログイン後はアカウントに保存されます。',

  // Security card (src/pages/settings/SecuritySection.tsx)
  'settings.security.title': 'セキュリティ',
  'settings.security.autoLock': '一定時間操作がないと自動ロック',
  'settings.security.autoLockHint': '選んだ時間が過ぎると、日記はロック画面を表示してパスワードを求めます。ログイン状態は保たれます。',
  'settings.security.autoLockOff': 'オフ',
  'settings.security.autoLockChanged': '自動ロック：{label}',
  'settings.security.lockNow': '今すぐロック',
  'settings.security.lockNowHint': 'Ctrl+Lでいつでもロックできます。',

  // Reminders card (src/pages/settings/RemindersSection.tsx)
  'settings.reminders.title': 'リマインダー',
  'settings.reminders.enabled': 'リマインダーを表示',
  'settings.reminders.hint': 'リマインダーはローカルの通知のみで、日記を開いているパソコンやブラウザーにだけ表示されます。外部には何も送信されません。',
  'settings.reminders.hintPhone': 'この端末では、アプリを閉じているときもリマインダーが通知として届きます。リマインダーは端末内で作成され、外部には何も送信されません。',
  'settings.reminders.explanation': '習慣のリマインダーの時刻は習慣ページで、予定のリマインダーはカレンダーの各予定で設定します。このオプションがオフの間は、リマインダーは表示されません。',
  'settings.reminders.on': 'リマインダーをオンにしました。',
  'settings.reminders.off': 'リマインダーをオフにしました。',
  'settings.reminders.habitsLink': '習慣ページへ移動',

  // Privacy card (src/pages/settings/PrivacySection.tsx)
  // Link to the privacy policy page of the diary server (src/components/legal/PrivacyPolicyLink.tsx)
  'settings.privacy.policyLink': 'プライバシーポリシー',
  'settings.privacy.termsLink': '利用規約',
  'settings.privacy.title': 'プライバシー',
  'settings.privacy.offlineLabel': 'オフライン・プライバシーモード',
  'settings.privacy.offlineHint': 'オンのときは、アプリ自身のローカルサーバー以外へのネットワーク接続を一切行いません。リモートアクセスを使う場合にだけオフにしてください。',
  'settings.privacy.offlineOn': 'オフライン・プライバシーモードをオンにしました。',
  'settings.privacy.offlineOff': 'オフライン・プライバシーモードをオフにしました。',
  // Data card (src/pages/settings/DataSection.tsx)
  'settings.data.title': 'データ',
  'settings.data.reassurance': '日記のデータはあなた個人のアカウントに保存され、エンドツーエンドで暗号化されています。',
  'settings.data.seedDemo': 'サンプルデータを読み込む',
  'settings.data.seedDemoTitle': 'サンプルデータの読み込み',
  'settings.data.seedDemoMessage':
    '日記は現在空です。約{days}日分の架空の記録と習慣を作成し、気づき、統計、検索を試せるようにします。ほかの記録と同じように編集・削除できます。',
  'settings.data.seedDemoConfirm': '読み込む',
  'settings.data.seedDemoDone':
    '{entries, plural, other {#件の記録}}、{habits, plural, other {#件の習慣}}、{logs, plural, other {#件の習慣の記録}}を読み込みました。',

  // Delete account card - the last card of the page (src/pages/settings/DeleteAccountSection.tsx)
  'settings.deleteAccount.title': 'アカウントの削除',
  'settings.deleteAccount.warning': 'アカウントを削除すると、そのアカウントと日記・習慣・カレンダーの予定・設定が完全に削除され、すべてのデバイスでログアウトされます。元に戻すことはできません。ほかの場所に保存したバックアップファイルには影響しません。',
  'settings.deleteAccount.button': 'アカウントを削除',
  'settings.deleteAccount.dialogTitle': 'アカウント「{username}」を削除しますか？',
  'settings.deleteAccount.passwordHint': '確認のため、アカウントのパスワードを入力してください。',
  'settings.deleteAccount.understand': 'この操作は元に戻せないことを理解しました',
  'settings.deleteAccount.confirm': 'アカウントを完全に削除',
  'settings.deleteAccount.done': 'すべてのデータとアカウントを削除しました。',
  'settings.deleteAccount.wrongPassword': 'パスワードが正しくありません。もう一度お試しください。',
  'settings.deleteAccount.ownerRemote':
    'あなたのアカウントは、このパソコンのリモートアクセスの所有者です。削除するとリモートアクセスはオフになり、その設定（DuckDNSアドレスとトークン、証明書）は消去されます。残っているアカウントのうち最も古いものが所有者になり、改めて設定できます。',
  'settings.deleteAccount.ownerMail':
    'あなたのアカウントは、このパソコンのパスワード再設定用メールの所有者です。削除するとメール送信はオフになり、その設定（送信に使うアカウントとアプリパスワード）は消去されます。残っているアカウントのうち最も古いものが所有者になり、改めて設定できます。',
  'settings.deleteAccount.ownerBoth':
    'あなたのアカウントは、このパソコンのリモートアクセスとパスワード再設定用メールの所有者です。削除すると両方ともオフになり、それらの設定（DuckDNSアドレスとトークン、証明書、送信に使うアカウントとアプリパスワード）は消去されます。残っているアカウントのうち最も古いものが所有者になり、改めて設定できます。',
  // The owner line on the Your Personal Diary server (hosted mode): its owner is DIARY_OWNER_ID only, and deleting
  // the owner erases the mail settings and the addresses chosen for the website (the address written on it and the
  // address of its "Contact us" form), and promotes nobody (server/src/hosted/owner.ts, server/src/hosted/site-contact.ts,
  // docs/API.md "בעלות"). It names the page exactly as its title: "Owner settings" (shell.route.ownerSettings). A
  // connected domain is not bound to the owner account, so it keeps working (docs/server-tasks/OWNER-PAGE.md, decision
  // I.17); if the Domain card waits for a later version, the sentence "A connected domain keeps working." is left out.
  'settings.deleteAccount.ownerHosted':
    'あなたのアカウントは日記サーバーの所有者です。削除すると、すべてのアカウントのパスワード再設定メールが送信されなくなり、ウェブサイトの「お問い合わせ」フォームのメッセージも届かなくなります。また、メールの設定（送信に使うアカウントとアプリパスワード）と、ウェブサイト用に選択したアドレスは消去され、ウェブサイトには再び元のアドレスが表示されます。接続したドメインは引き続き機能します。ほかのアカウントが所有者になることはないため、だれも「所有者の設定」ページを開いたり、サーバーアーカイブを作成したりできなくなります。再登録すると新しいアカウントには新しいアカウント ID が付くので、サーバーで DIARY_OWNER_ID をその ID に設定し直す必要があります。',

  // Diagnostics card (src/pages/settings/DiagnosticsSection.tsx, desktop only)
  'settings.diagnostics.title': '診断',
  'settings.diagnostics.hint': 'バックグラウンドで動いているローカルサーバーの技術情報です。うまく動かないときに役立ちます。',
  'settings.diagnostics.uiVersion': '画面のバージョン',
  'settings.diagnostics.serverVersion': 'サーバーのバージョン',
  'settings.diagnostics.port': 'ポート',
  'settings.diagnostics.lanStatus': 'ネットワークアクセス',
  'settings.diagnostics.lanOn': 'オン',
  'settings.diagnostics.lanOff': 'オフ',
  'settings.diagnostics.startedAt': '起動日時',
  'settings.diagnostics.showServerLog': 'サーバーログを表示',
  'settings.diagnostics.hideServerLog': 'サーバーログを隠す',
  'settings.diagnostics.serverLog': 'サーバーログ',
  'settings.diagnostics.serverLogEmpty': 'サーバーログは空です。',
  'settings.diagnostics.serverLogLoaded': 'サーバーログを読み込みました：{count, plural, other {#行}}。',
  'settings.diagnostics.serverLogFailed': 'サーバーログを読み込めませんでした。',
  'settings.diagnostics.restartServer': 'サーバーを再起動',
  'settings.diagnostics.restartTitle': 'サーバーの再起動',
  'settings.diagnostics.restartMessage':
    'ローカルサーバーを終了して再び起動し、再接続のために画面を再読み込みします。「ログイン状態を保持」にチェックしていなかった場合は、もう一度ログインが必要になることがあります。',
  'settings.diagnostics.restartConfirm': '再起動',
  'settings.diagnostics.restarting': 'サーバーを再起動しています。まもなく画面が再読み込みされます。',
  'settings.diagnostics.restartFailed': 'サーバーを再起動できませんでした。',

  // Data card: phone (LAN) access, desktop only (src/pages/settings/LanAccessSection.tsx)
  'settings.lan.title': '家庭内ネットワークでのスマートフォンからのアクセス',
  'settings.lan.label': '家庭内ネットワークでのスマートフォンからのアクセス',
  'settings.lan.hint': 'ローカルサーバーを家庭内のWi-Fiネットワークでも待ち受けにし、同じ日記をスマートフォンから開けるようにします。データが家の外に出ることはありません。',
  'settings.lan.onlyFromComputer': 'スマートフォンからのアクセスのオン・オフは、日記をインストールしたパソコンからのみ切り替えられます。',
  'settings.lan.enabled': 'スマートフォンからのアクセスをオンにしました。',
  'settings.lan.disabled': 'スマートフォンからのアクセスをオフにしました。',
  'settings.lan.ownerOnly': 'スマートフォンからのアクセスをオン・オフできるのは、このパソコンの所有者のアカウント（最初に作成されたアカウント）だけです。',
  'settings.lan.statusOn': 'スマートフォンからのアクセスはオンです。',
  'settings.lan.statusOff': 'スマートフォンからのアクセスはオフです。',
  'settings.lan.confirmTitle': 'スマートフォンからのアクセスをオンにする',
  'settings.lan.confirmMessage': '家庭内ネットワークのスマートフォンやパソコンから日記のログインページを開けるようになります。確認のため、アカウントのパスワードを入力してください。',
  'settings.lan.urlsTitle': 'スマートフォンで開くアドレス',
  'settings.lan.noUrls': 'ネットワークアドレスが見つかりません。パソコンがWi-Fiに接続されていることを確認して、もう一度お試しください。',
  'settings.lan.copy': 'コピー',
  'settings.lan.copyName': '{url}をコピー',
  'settings.lan.copied': 'アドレス{url}をコピーしました。',
  'settings.lan.copyFailed': 'コピーできませんでした。アドレスを選択して手動でコピーしてください。',
  'settings.lan.instructionsTitle': 'スマートフォンからの接続方法',
  'settings.lan.instructions.sameNetwork': 'スマートフォンがパソコンと同じWi-Fiネットワークに接続されていることを確認します。',
  'settings.lan.instructions.openUrl': 'スマートフォンのブラウザーで上のいずれかのアドレスを開き、同じユーザー名とパスワードでログインします。',
  'settings.lan.instructions.firewall': '初回はWindowsファイアウォールが許可を求めることがあります。プライベートネットワークでのアクセスのみを許可してください。',
  'settings.lan.instructions.sameServer': 'どちらも同じローカルサーバーを使っているため、パソコンで行った操作はそのままスマートフォンにも反映されます。',

  // Backup page: backup card (src/pages/settings/BackupCreateSection.tsx)
  'settings.backup.title': 'バックアップ',
  'settings.backup.explanation':
    'バックアップファイルは、日記全体（記録、習慣、カレンダーの予定、設定）を暗号化した.mpd形式のコピーです。外付けドライブなど安全な場所に保管してください。パスワードがなければ開けません。',
  'settings.backup.ownPassword': 'バックアップに別のパスワードを使う',
  'settings.backup.ownPasswordHint': '通常、バックアップはアカウントのパスワードで暗号化されます。このファイルだけに別のパスワードを設定することもできます。',
  'settings.backup.password': 'バックアップのパスワード',
  'settings.backup.passwordConfirm': 'バックアップのパスワード（確認）',
  'settings.backup.create': 'バックアップファイルを作成',
  'settings.backup.fileFilter': '暗号化されたバックアップファイル',
  'settings.backup.created': 'バックアップを作成しました：{fileName}（{size}）。',

  // Backup page: restore card (src/pages/settings/RestoreSection.tsx)
  'settings.restore.title': 'バックアップから復元',
  'settings.restore.explanation': '復元すると、現在の日記がバックアップファイルの内容に置き換わります。アカウントのパスワードは変わりません。',
  'settings.restore.pickFile': 'バックアップファイルを選択',
  'settings.restore.fileField': 'バックアップファイル',
  'settings.restore.fileHint': 'このページで作成した.mpdファイル。',
  'settings.restore.chosenFile': 'ファイル',
  'settings.restore.fileSize': 'サイズ',
  'settings.restore.fileStatus': '状態',
  'settings.restore.inspecting': 'ファイルを確認しています…',
  'settings.restore.action': 'バックアップから復元',
  'settings.restore.confirmTitle': 'バックアップから復元しますか？',
  'settings.restore.warning':
    '現在の日記（すべての記録、習慣、カレンダーの予定、設定）がバックアップファイルの内容に置き換わります。この操作は元に戻せません。先に現在の日記のバックアップを作成することをおすすめします。',
  'settings.restore.confirm': '復元',
  'settings.restore.done': '復元が完了しました：{entries, plural, other {#件の記録}}と{habits, plural, other {#件の習慣}}。',
  'settings.restore.needFile': 'バックアップファイルを選んでください',
  'settings.restore.invalidFile': '選択したファイルは有効なバックアップファイルではありません',

  // Backup page: export card (src/pages/settings/ExportSection.tsx)
  'settings.export.title': 'エクスポート',
  'settings.export.explanation':
    'エクスポートでは、記録を読める形式（暗号化なし）のファイルに書き出します。読む、印刷する、ほかのプログラムで使うといった用途向けです。取り扱いには注意してください。TXT・JSON・PDFには、カレンダーの予定も含まれます。',
  'settings.export.format': '形式',
  'settings.export.formatOption.txt': 'TXT - テキスト',
  'settings.export.formatOption.csv': 'CSV - 表',
  'settings.export.formatOption.json': 'JSON - 全データ',
  'settings.export.formatOption.pdf': 'PDF - 文書',
  'settings.export.formatHint.txt': 'どのパソコンやスマートフォンでも開けるテキストファイル',
  'settings.export.formatHint.csv': 'Excelや表計算ソフトで開く場合に',
  'settings.export.formatHint.json': 'すべての項目を含み、ほかのプログラムへの移行に適しています',
  'settings.export.formatHint.pdf': '読んだり印刷したりしやすいレイアウトの文書',
  'settings.export.filter.txt': 'テキストファイル',
  'settings.export.filter.csv': 'CSVファイル',
  'settings.export.filter.json': 'JSONファイル',
  'settings.export.filter.pdf': 'PDF文書',
  'settings.export.from': '開始日',
  'settings.export.to': '終了日',
  'settings.export.rangeHint': '空欄にすると日記全体をエクスポートします。',
  'settings.export.rangeError': '終了日は開始日と同じか、それより後にしてください',
  'settings.export.includeHabits': '習慣とその記録を含める',
  'settings.export.includeHabitsCsv': 'CSV ファイルには記録のみが含まれます。習慣は TXT・JSON・PDF に含まれます。',
  'settings.export.action': 'エクスポート',
  'settings.export.done': 'エクスポートが完了しました：{count, plural, other {#件の記録}}。',
  'settings.export.doneWithFile': 'エクスポートが完了しました：{count, plural, other {#件の記録}}。{fileName}',
  'settings.export.downloaded': 'エクスポートが完了しました。ファイル{fileName}をダウンロードしました。',

  // Remote access card (src/pages/settings/RemoteAccessSection.tsx; the Privacy card's confirmation in PrivacySection.tsx)
  'settings.remote.title': 'リモートアクセス',
  'settings.remote.intro':
    'あなた専用のDuckDNSアドレスを使って、スマートフォンやほかのパソコンから、どこからでも日記を開けます。日記はこのパソコンに置いたままで、クラウドには何もアップロードされません。このパソコンが暗号化されたHTTPS接続で応答します。',
  'settings.remote.switchLabel': 'インターネットからのアクセスを許可',
  'settings.remote.switchHint':
    "初期設定はオフです。オンの間、このパソコンはDuckDNS（アドレスがこのパソコンを指し続けるように）とLet's Encrypt（セキュリティ証明書のため）に接続するため、オフライン・プライバシーモードはオフになります。",
  'settings.remote.enabled': 'リモートアクセスをオンにしました。設定には2分ほどかかることがあります。下の状態は自動的に更新されます。',
  'settings.remote.disabled': 'リモートアクセスをオフにしました。インターネットから日記を開くことはできなくなりました。',
  'settings.remote.offlineTurnedOff': "リモートアクセスはDuckDNSとLet's Encryptに接続するため、オフライン・プライバシーモードをオフにしました。",
  'settings.remote.detailsTitle': '接続の詳細',
  'settings.remote.hostname': 'DuckDNSアドレス',
  'settings.remote.hostnameHint': 'duckdns.orgで作成した名前です。例：yourpersonaldiary.duckdns.org',
  'settings.remote.hostnameInvalid': 'yourpersonaldiary.duckdns.orgのようなDuckDNSの名前を入力してください（半角英字、数字、ハイフン）。',
  'settings.remote.token': 'DuckDNSトークン',
  'settings.remote.tokenHint':
    'duckdns.orgにログインすると、ページの上部に表示されます。このパソコンに暗号化して保存され、再び表示されることはありません。',
  'settings.remote.tokenSaved': 'トークンは保存済みです。そのまま使う場合は空欄のままにし、置き換える場合は新しいトークンを入力してください。',
  'settings.remote.tokenMissing': 'DuckDNSトークンを入力してください。',
  'settings.remote.tokenInvalid': 'DuckDNSトークンはxxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxxのような形式です（数字とaからfの英字）。',
  'settings.remote.showToken': 'トークンを表示',
  'settings.remote.publicPort': 'ルーターのポート',
  'settings.remote.publicPortHint':
    'インターネットからこのパソコンに接続するときのポートです。443はHTTPSの標準ポートです。プロバイダーがブロックしている場合にだけ変更してください。',
  'settings.remote.portInvalid': '1〜65535の整数を入力してください。',
  'settings.remote.upnp': 'ルーターのポートを自動で開放（UPnP）',
  'settings.remote.upnpHint': 'ほとんどの家庭用ルーターで使えます。うまくいかない場合は、下の説明に沿って手動でポートを開放してください。',
  'settings.remote.save': '詳細を保存',
  'settings.remote.saved': 'リモートアクセスの詳細を保存しました。',
  'settings.remote.test': '接続をテスト',
  'settings.remote.testTitle': '接続テストの結果',
  'settings.remote.testDone': '接続テストが完了しました：{total}項目中{passed}項目に合格。',
  'settings.remote.statusTitle': '状態',
  'settings.remote.busy': 'リモートアクセスを設定しています。2分ほどかかることがあります。一覧は自動的に更新されます。',
  'settings.remote.ready': 'リモートアクセスの準備ができました。日記のアドレス：{url}',
  'settings.remote.failed': 'リモートアクセスを設定できませんでした：{message}',
  'settings.remote.lastError': '直近の問題：{message}',
  'settings.remote.nextRetry': '次の自動再試行：{time}。',
  'settings.remote.stepAt': '{time}に更新',
  'settings.remote.state.idle': '未開始',
  'settings.remote.state.running': '処理中',
  'settings.remote.state.ok': '完了',
  'settings.remote.state.error': '失敗',
  'settings.remote.state.warning': '警告',
  'settings.remote.state.skipped': 'スキップ',
  'settings.remote.step.duckdns': 'DuckDNSアドレス',
  'settings.remote.step.certificate': "セキュリティ証明書（Let's Encrypt）",
  'settings.remote.step.listener': '安全な接続（HTTPS）',
  'settings.remote.step.upnp': 'ルーターのポート',
  'settings.remote.check.duckdns': 'DuckDNSの更新',
  'settings.remote.check.upnp': 'ルーター（UPnP）',
  'settings.remote.check.dns': 'アドレスの名前解決（DNS）',
  'settings.remote.check.https': 'HTTPS接続',
  'settings.remote.publicIp': 'グローバルIPアドレス',
  'settings.remote.unknown': '不明',
  'settings.remote.certificate': '証明書',
  'settings.remote.certificateValid':
    '{date}まで有効（{days, plural, other {残り#日}}）、発行元：{issuer}。自動的に更新されます。',
  'settings.remote.certificateStaging': "これはテスト用の証明書（Let's Encryptのステージング環境）のため、ブラウザーに警告が表示されます。",
  'settings.remote.noCertificate': '証明書はまだありません。',
  'settings.remote.renew': '証明書を更新',
  'settings.remote.renewStarted': '証明書の更新を開始しました。2分ほどかかることがあります。',
  'settings.remote.urlTitle': '日記のアドレス',
  'settings.remote.urlHint': 'このアドレスをスマートフォンやほかのパソコンで開き、ユーザー名とパスワードでログインしてください。',
  'settings.remote.noUrl': '安全な接続の準備ができると、ここにアドレスが表示されます。',
  'settings.remote.qrLabel': 'アドレス{url}のQRコード',
  'settings.remote.qrHint': 'スマートフォンのカメラでコードを読み取ると、アドレスが開きます。',
  'settings.remote.instructionsTitle': 'しくみと必要なもの',
  'settings.remote.instructions.account':
    'duckdns.orgで無料アカウントを作成し、名前（例：yourpersonaldiary）を追加して、ページに表示されるトークンをコピーします。',
  'settings.remote.instructions.enter':
    '上に名前とトークンを入力し、「インターネットからのアクセスを許可」をオンにしてから、アカウントのパスワードを入力して「詳細を保存」を選びます。',
  'settings.remote.instructions.firstCertificate': '最初の証明書の取得には2分ほどかかることがあります。状態の一覧は自動的に更新されます。',
  'settings.remote.instructions.keepOn': 'このパソコンの電源を入れたまま、日記アプリを開いておいてください。両方が動いている間だけ日記にアクセスできます。',
  'settings.remote.instructions.manualForward':
    'ルーターのポートを自動で開放できない場合は、ルーターの設定画面を開き、外部ポート{publicPort}（TCP）をこのパソコンのアドレス{ip}のポート{port}に転送してください。',
  'settings.remote.instructions.manualForwardNoIp':
    'ルーターのポートを自動で開放できない場合は、ルーターの設定画面を開き、外部ポート{publicPort}（TCP）をこのパソコン（家庭内ネットワークでのアドレス）のポート{port}に転送してください。',
  'settings.remote.instructions.signIn': 'スマートフォンでアドレスを開き、ユーザー名とパスワードでログインします。書いた内容はすべてそこにあります。',
  'settings.remote.instructions.firewall':
    'Windowsファイアウォールがdiary-server.exe（Your Personal Diaryの一部）を許可するかどうか尋ねてきたら、許可してください（管理者の承認が必要な場合があります）。許可しないと、インターネットからの接続はブロックされます。',
  'settings.remote.instructions.atHome':
    '自宅で同じネットワークにいるときは、インターネット用のアドレスが開けないことがあります（対応していないルーターが多いため）。その場合は「家庭内ネットワークでのスマートフォンからのアクセス」を使ってください。',
  'settings.remote.privacyNote':
    "プライバシー：記録はこのパソコンに保存され、ログインしたデバイスにだけ暗号化して送られます。DuckDNSにはこのパソコンのグローバルIPアドレスが、Let's Encryptにはアドレスの名前が伝わります。アドレスを知っている人は誰でもログインページにアクセスできるため、強力なパスワードを使ってください。パスワードを何度も間違えると、ほかのデバイスからのログインが15分間ロックされます（このパソコンからはいつでもログインできます）。インターネット経由で新しいアカウントを作成することはできません。",
  'settings.remote.offlineConflictTitle': 'オフライン・プライバシーモードをオンにしますか？',
  'settings.remote.offlineConflictMessage':
    "オフライン・プライバシーモードでは、リモートアクセスに必要な接続（DuckDNSとLet's Encrypt）が許可されません。オンにするとリモートアクセスもオフになり、インターネットから日記を開けなくなります。",
  'settings.remote.offlineConflictConfirm': 'リモートアクセスをオフにする',
  'settings.remote.disabledByOffline': 'リモートアクセスをオフにしました。',
  // Ownership and the locked card (only the account that set remote access up can view or change it).
  'settings.remote.offlineConflictPassword': 'リモートアクセスをオフにするには、アカウントのパスワードを入力してください。',
  'settings.remote.ownerNote': 'この設定を表示・変更できるのは、あなたのアカウントだけです。このパソコンのほかのアカウントには、このカードは表示されません。',
  'settings.remote.setupOwnerNote': 'この設定を保存したアカウントが、このパソコンで設定を表示・変更できる唯一のアカウントになります。',
  'settings.remote.currentTitle': '現在の設定',
  'settings.remote.summary.state': 'リモートアクセス',
  'settings.remote.summary.on': 'オン',
  'settings.remote.summary.off': 'オフ',
  'settings.remote.summary.tokenSaved': '保存済み（暗号化され、表示されません）',
  'settings.remote.summary.upnp': 'ルーターのポート開放',
  'settings.remote.summary.upnpAuto': '自動（UPnP）',
  'settings.remote.summary.upnpManual': 'ルーターの設定画面で手動',
  'settings.remote.lockedHint': '設定はロックされています。変更するには「設定を変更」を選び、アカウントのパスワードを入力してください。',
  'settings.remote.change': '設定を変更',
  'settings.remote.unlockTitle': 'リモートアクセスの設定を変更',
  'settings.remote.unlockMessage': '日記を守るため、インターネットからのアクセス先や方法を変更する前に、アカウントのパスワードを入力してください。',
  'settings.remote.unlocked': '設定を編集できるようになりました。内容を変更してから「詳細を保存」を選んでください。',
  'settings.remote.editCancelled': '変更は行われませんでした。設定は再びロックされています。',
  'settings.remote.savedLocked': 'リモートアクセスの設定を保存し、再びロックしました。',
  'settings.remote.password': 'アカウントのパスワード',
  'settings.remote.passwordHint': '保存に必要です。以降、リモートアクセスを表示・変更できるのはこのアカウントだけになります。',
  'settings.remote.passwordMissing': 'アカウントのパスワードを入力してください。',
  'settings.remote.wrongPassword': 'パスワードが正しくありません。',
  // E-mail for password reset (src/pages/settings/MailSection.tsx; owner-only, locked after setup, like remote access).
  'settings.mail.title': 'パスワード再設定用のメール',
  'settings.mail.intro':
    'パスワードを忘れた人には、日記から新しいパスワードを設定するためのリンクとコードがメールで届きます。そのために、日記が送信に使うメールアカウントが必要です。たとえば、日記のために作成したGmailアドレスなどです。',
  'settings.mail.ownerNote': 'この設定を表示・変更できるのは、あなたのアカウントだけです。このパソコンのほかのアカウントには、このカードは表示されません。',
  // The Mail card on a hosted server (MailSettingsView.hostedRule; docs/server-tasks/OWNER-PAGE.md B.13): one of these
  // two paragraphs, right after the owner note. Translator note: {address} is the website's original address (an
  // e-mail address, shown left to right): keep it at the end, after the colon.
  'settings.mail.hostedRule':
    'ここでの変更はすべて、アカウントのアドレスとウェブサイトの元のアドレスにメールで知らされます。このサーバーでは、メールはGmail経由で、ウェブサイトの元のアドレスからのみ送信されます：{address}',
  // The same, when the release has no original address (only the Gmail rule applies)
  'settings.mail.hostedRuleGmail':
    'このサーバーでは、メールはGmail経由でのみ送信されます。ここでの変更はすべて、アカウントのアドレスにメールで知らされます。',
  'settings.mail.setupOwnerNote': 'この設定を保存したアカウントが、このパソコンで設定を表示・変更できる唯一のアカウントになります。',
  'settings.mail.switchLabel': 'パスワード再設定メールを送信する',
  'settings.mail.switchHint': 'オンの間、日記がメールサーバーに接続するのは、パスワード再設定メールとテストメールを送信するときだけです。',
  'settings.mail.detailsTitle': '送信に使うアカウント',
  'settings.mail.address': 'Gmailアドレス',
  'settings.mail.addressHint': 'メールはこのアドレスから、差出人名「Your Personal Diary」で送信されます。',
  'settings.mail.addressInvalid': '有効なメールアドレスを入力してください。',
  'settings.mail.appPassword': 'アプリパスワード',
  'settings.mail.appPasswordHint': 'Googleが日記用に作成した16文字のアプリパスワードです。普段のGmailのパスワードではありません。スペースは入れても入れなくてもかまいません。',
  'settings.mail.appPasswordSaved': 'アプリパスワードは保存済みです（暗号化され、表示されません）。このまま使う場合は欄を空のままにしてください。',
  'settings.mail.appPasswordMissing': 'アプリパスワードを入力してください。',
  'settings.mail.appPasswordGmail': 'Gmailのアプリパスワードは16文字です。普段のGmailのパスワードはここでは使えません。',
  'settings.mail.advanced': '詳細設定：メールサーバー',
  'settings.mail.host': '送信メールサーバー（SMTP）',
  'settings.mail.hostHint': 'Gmailの場合：smtp.gmail.com',
  'settings.mail.hostInvalid': 'メールサーバー名を入力してください（例：smtp.gmail.com）。',
  'settings.mail.port': 'ポート',
  'settings.mail.portHint': 'SSL/TLSは465、STARTTLSは587',
  'settings.mail.portInvalid': '1～65535のポート番号を入力してください。',
  'settings.mail.security': '暗号化',
  'settings.mail.security.tls': 'SSL/TLS（通常はポート465）',
  'settings.mail.security.starttls': 'STARTTLS（通常はポート587）',
  'settings.mail.password': 'アカウントのパスワード',
  'settings.mail.passwordHint': '日記のアカウントのパスワードです。保存に必要です。以降、これらの設定を表示・変更できるのはこのアカウントだけになります。',
  'settings.mail.passwordMissing': 'アカウントのパスワードを入力してください。',
  'settings.mail.wrongPassword': 'パスワードが正しくありません。',
  'settings.mail.saved': 'メールの設定を保存しました。',
  'settings.mail.savedLocked': 'メールの設定を保存してロックしました。',
  'settings.mail.enabled': 'パスワード再設定メールの送信はオンです。確認するには「テストメールを送信」を選んでください。',
  'settings.mail.disabled': 'パスワード再設定メールの送信はオフです。',
  'settings.mail.notReady': 'まだメールを送信できません。入力が不足しています。「設定を変更」を選んで入力を完了してください。',
  'settings.mail.currentTitle': '現在の設定',
  'settings.mail.summary.state': 'パスワード再設定メール',
  'settings.mail.summary.on': 'オン',
  'settings.mail.summary.off': 'オフ',
  'settings.mail.summary.address': '送信元',
  'settings.mail.summary.appPassword': 'アプリパスワード',
  'settings.mail.summary.appPasswordSaved': '保存済み（暗号化され、表示されません）',
  'settings.mail.summary.server': 'メールサーバー',
  'settings.mail.summary.serverValue': '{host}、ポート{port}、{security}',
  'settings.mail.lockedHint': '設定はロックされています。変更するには「設定を変更」を選び、アカウントのパスワードを入力してください。',
  'settings.mail.change': '設定を変更',
  'settings.mail.unlockTitle': 'メールの設定を変更',
  'settings.mail.unlockMessage': '日記を守るため、日記がメールを送信するアカウントを変更する前に、アカウントのパスワードを入力してください。',
  'settings.mail.unlocked': '設定を編集できるようになりました。内容を変更してから「詳細を保存」を選んでください。',
  'settings.mail.editCancelled': '変更は行われませんでした。設定は再びロックされています。',
  'settings.mail.test': 'テストメールを送信',
  'settings.mail.testHint': 'ご自分のアドレスに短いメールを送信します：{email}',
  'settings.mail.testNoEmail': 'アカウントにまだメールアドレスがありません。テストメールを受け取るには、「設定 > アカウント」でアドレスを追加してください。',
  'settings.mail.testSent': 'テストメールを{email}に送信しました。受信トレイ（と迷惑メールフォルダ）を確認してください。',
  'settings.mail.testFailed': 'テストメールを送信できませんでした。{message}',
  'settings.mail.instructionsTitle': 'Gmailのアプリパスワードの取得方法',
  'settings.mail.instructions.signIn': '日記の送信に使うGmailアカウントで、myaccount.google.comにログインします。',
  'settings.mail.instructions.twoStep': '「セキュリティ」を開き、2段階認証プロセスをオンにします。Googleのアプリパスワードは、2段階認証プロセスを使っているアカウントでのみ作成できます。',
  'settings.mail.instructions.create':
    'myaccount.google.com/apppasswordsを開き（またはGoogleアカウントで「アプリパスワード」を検索し）、「Your Personal Diary」などの名前を入力して「作成」を選びます。',
  'settings.mail.instructions.copy':
    '16文字のパスワードが一度だけ表示されます。ここの「アプリパスワード」欄に入力し（スペースは不要でもかまいません）、アカウントのパスワードを入力して「保存」を選びます。',
  'settings.mail.instructions.test': '「テストメールを送信」を選び、受信トレイに届くことを確認します。',
  'settings.mail.whyAppPassword':
    'なぜアプリパスワードが必要なのですか？Googleはメールソフトからの通常のGmailパスワードを受け付けないため、ここでは使えません。アプリパスワードはメール専用で、Googleアカウントからいつでも取り消せます。',
  'settings.mail.privacyNote':
    'アプリパスワードはこのパソコンに暗号化して保存され、再び表示されることはありません。メールに含まれるのは再設定用のリンクとコードだけで、日記の内容が含まれることはありません。',

  // Your Personal Diary server (src/pages/settings/PrivacySection.tsx; the published apps, the web UI it serves)
  'settings.hosted.reassurance': '日記は Your Personal Diary サーバーに保存され、あなたのパスワードで暗号化されます。',
  'settings.hosted.serverAddress': '日記サーバー: {host}',
  'settings.hosted.offlineHint': 'オンのときは、アプリ自身は日記サーバー以外へのネットワーク接続を一切行いません。',
  // Server card (src/pages/settings/ServerSection.tsx): hosted server, its owner only (docs/android-tasks/SERVER-CARD.md)
  'settings.server.title': 'サーバー',
  'settings.server.intro': 'Your Personal Diary サーバーの状態です。このカードは、サーバーの所有者であるあなたにだけ表示されます。',
  'settings.server.refresh': '更新',
  'settings.server.refreshed': 'サーバーの状態を更新しました。',
  'settings.server.version': 'バージョン',
  'settings.server.uptime': '稼働時間',
  'settings.server.accounts': 'アカウント',
  'settings.server.accountsValue': '{count}（上限 {max}）',
  'settings.server.registrations': '過去24時間の新規アカウント',
  'settings.server.disk': 'ディスク',
  'settings.server.diskValue': '使用 {used}、空き {free}（{percent}）',
  'settings.server.diskLow': 'ディスクの空きは {percent} しかありません。早めにディスクを拡張してください（下の「ディスクのサイズ」）。ディスクがいっぱいになると、変更を保存できなくなります。',
  // "Enough for" row (ServerStatus.capacity, 2026-11-13): {count} picks the plural form; {users}, {atQuota} and {max} arrive formatted with the grouping of the language
  'settings.server.capacity': '収容人数の目安',
  'settings.server.capacityValue': '約 {count, plural, other {{users} 人}}（毎日書き続けて二、三年分の場合）。すべての日記が上限の {quota} に達しても、少なくとも {atQuota} 人',
  'settings.server.capacityValueNoQuota': '約 {count, plural, other {{users} 人}}（毎日書き続けて二、三年分の場合）',
  'settings.server.capacityHint':
    '見積もりの方法：各アカウントはディスク上で日記の約 {copies} 倍の容量を使います（日記本体とその安全用コピー、さらにサーバーの二つのアーカイブそれぞれにその両方）。ディスクの {percent} は空けておき、日記はそれぞれ {size} として数えます。現在の日記の平均は {average} です。',
  'settings.server.capacityHintNoDiaries':
    '見積もりの方法：各アカウントはディスク上で日記の約 {copies} 倍の容量を使います（日記本体とその安全用コピー、さらにサーバーの二つのアーカイブそれぞれにその両方）。ディスクの {percent} は空けておき、日記はそれぞれ {size} として数えます。まだ日記はありません。',
  'settings.server.capacityNote': 'アカウントの上限（{max}）はこの見積もりを上回っています。アカウント数が見積もりに近づく前に、ディスクを拡張する（下の「ディスクのサイズ」）か DIARY_MAX_ACCOUNTS を下げてください（運用手順書を参照）。',
  'settings.server.storage': 'ディスクへの保存',
  'settings.server.storageOk': '正常',
  'settings.server.storageFailed': '異常 - 保存に失敗しています',
  'settings.server.storageAlert': 'サーバーは現在、変更をディスクに保存できません。空き容量とログを確認してください（運用手順書を参照）。',
  'settings.server.lastSave': '最後に成功した保存',
  'settings.server.noSaveYet': 'サーバーの起動以降なし',
  'settings.server.memory': '使用中のメモリ',
  'settings.server.gigabytes': '{value} GB',
  'settings.server.lastArchive': '最新のサーバーアーカイブ',
  'settings.server.noArchive': 'まだありません',
  'settings.server.archiveDueNone': 'サーバーアーカイブがまだありません。下で作成して、パソコンにダウンロードしてください。',
  'settings.server.archiveDueOld': '最新のサーバーアーカイブは{days}日以上前のものです。下で新しいアーカイブを作成して、パソコンにダウンロードしてください。',
  'settings.server.archive.title': 'サーバーアーカイブ',
  'settings.server.archive.intro':
    'サーバー上のすべてのデータを暗号化したコピーで、障害のあとに復元するためのものです。サーバーのディスクに書き込まれ（最新の2つを保持）、そのあと、あなた自身の PowerShell ウィンドウでコマンドを実行してパソコンにダウンロードします。ウェブサイトやアプリからダウンロードすることはできません。',
  'settings.server.archive.listTitle': 'サーバー上のアーカイブ',
  'settings.server.archive.created': '作成日時',
  'settings.server.archive.size': 'サイズ',
  'settings.server.archive.download': 'ダウンロード用コマンド',
  'settings.server.archive.check': '確認用コマンド',
  'settings.server.archive.copyDownload': 'ダウンロード用コマンドをコピー',
  'settings.server.archive.copyCheck': '確認用コマンドをコピー',
  'settings.server.archive.copied': 'コマンドをコピーしました。',
  'settings.server.archive.copyFailed': 'コピーできませんでした。コマンドを選択して手動でコピーしてください。',
  'settings.server.archive.stepsTitle': 'アーカイブのダウンロード方法',
  'settings.server.archive.step.open': 'パソコンで、ファイルを保存したいフォルダーで PowerShell を開きます。',
  'settings.server.archive.step.download': 'ダウンロード用コマンドを貼り付けて Enter キーを押します。',
  'settings.server.archive.step.check': '確認用コマンドを貼り付けて Enter キーを押します。True と表示されなければ、ファイルをもう一度ダウンロードしてください。',
  'settings.server.archive.step.keep': 'ファイルはオフライン（外付けドライブなど）で保管し、パスフレーズは別の安全な場所に保管します。',
  'settings.server.archive.prepare': 'サーバーアーカイブを作成',
  'settings.server.archive.formTitle': '新しいアーカイブの作成',
  'settings.server.archive.password': 'アカウントのパスワード',
  'settings.server.archive.passphrase': 'アーカイブのパスフレーズ',
  'settings.server.archive.passphraseHint': '{min}文字以上。アカウントのパスワードとは別のものを決めて、書き留めておいてください。',
  'settings.server.archive.passphraseRepeat': 'アーカイブのパスフレーズ（確認）',
  'settings.server.archive.passphraseWarning': 'アーカイブの復元にはパスフレーズが必要で、なくした場合は取り戻せません。',
  'settings.server.archive.passwordMissing': 'アカウントのパスワードを入力してください。',
  'settings.server.archive.passphraseShort': 'アーカイブのパスフレーズは{min}文字以上にしてください。',
  'settings.server.archive.passphraseLong': 'アーカイブのパスフレーズは{max}文字以内にしてください。',
  'settings.server.archive.passphraseMismatch': '2つのパスフレーズが一致しません。',
  'settings.server.archive.submit': 'アーカイブを作成',
  'settings.server.archive.preparing': 'アーカイブを作成しています。1分ほどかかることがあります。このページは開いたままにしてください。',
  'settings.server.archive.ready': 'アーカイブ {name}（{size}）の準備ができました。下のコマンドで今すぐダウンロードしてください。',
  'settings.server.archive.busy': '現在アーカイブを作成中です。',
  'settings.server.archive.nextAt': '次のアーカイブは {time} から作成できます。',
  // Deletion request by e-mail (src/pages/settings/DeletionRequest.tsx, docs/android-tasks/ADMIN-TOOL.md item 3): the card builds two commands and sends nothing
  'settings.server.deletion.title': 'メールによる削除依頼',
  'settings.server.deletion.intro':
    'ログインできず、メールでアカウントの削除を依頼してきた人のためのものです。アプリ自体はアカウントを検索することも削除することもできません。ここにアドレスを入力すると、このカードがパソコンの PowerShell 用のコマンドを 2 つ作成します。これらはあなたの Fly のログインでのみ実行できます。ここに入力した内容はどこにも送信されません。',
  'settings.server.deletion.check': '依頼が、アカウントに登録されているアドレスから届いたことを確認してください。',
  'settings.server.deletion.email': '依頼者のメールアドレス',
  'settings.server.deletion.waiting': '完全なメールアドレスを入力すると、ここにコマンドが表示されます。',
  'settings.server.deletion.encoded': 'このアドレスには PowerShell が変えてしまう文字が含まれているため、コマンドではエンコードした形 (b64:...) で渡します。ツールがデコードします。',
  'settings.server.deletion.find': '手順 1: アカウントを探す',
  'settings.server.deletion.findHint': 'PowerShell に貼り付けて Enter キーを押します。何も変更せず、アカウントのユーザー名、メールアドレス、登録日、日記のサイズを表示します。',
  'settings.server.deletion.copyFind': '検索用コマンドをコピー',
  'settings.server.deletion.username': '検索用コマンドが表示したユーザー名',
  'settings.server.deletion.usernameHint': '表示されたとおりに正確に入力してください。すると下に削除用コマンドが表示されます。',
  'settings.server.deletion.usernameInvalid': 'これはユーザー名ではありません。ユーザー名は、文字・数字・ピリオド・ハイフン・アンダースコアからなる 3〜32 文字です。',
  'settings.server.deletion.delete': '手順 2: アカウントを削除する',
  'settings.server.deletion.deleteHint': 'アドレスを確認してから実行してください。アカウントとその日記が完全に削除され、元に戻すことはできません。表示された日付を記録しておいてください。',
  'settings.server.deletion.copyDelete': '削除用コマンドをコピー',
  // Files on the Downloads page, the e-mail lines and Disk size in the Server card (ServerDownloads.tsx, ServerDisk.tsx)
  'settings.server.downloads.title': '「ダウンロード」ページのファイル',
  'settings.server.downloads.intro':
    'ウェブサイトの「ダウンロード」ページがシステムごとに提供しているインストール用ファイルです。新しいバージョンから順に表示します。サーバーの更新に含まれていたものと、ここでアップロードしたものがあります。',
  'settings.server.downloads.platform': 'システム',
  'settings.server.downloads.platform.windows': 'Windows',
  'settings.server.downloads.platform.android': 'Android',
  'settings.server.downloads.platform.mac': 'Mac',
  'settings.server.downloads.version': 'バージョン',
  'settings.server.downloads.size': 'サイズ',
  'settings.server.downloads.date': '日付',
  'settings.server.downloads.source': '入手元',
  'settings.server.downloads.source.image': 'サーバーの更新に含まれていたもの',
  'settings.server.downloads.source.uploaded': 'アップロードしたもの',
  'settings.server.downloads.empty': 'このシステム向けのファイルはまだありません。',
  'settings.server.downloads.remove': '削除',
  'settings.server.downloads.removeName': '{platform} のバージョン {version} を削除',
  'settings.server.downloads.removeTitle': '{platform} のバージョン {version} を削除しますか？',
  'settings.server.downloads.removeUploaded': 'ファイル {file} はサーバーから削除され、「ダウンロード」ページでは提供されなくなります。',
  'settings.server.downloads.removeImage':
    'ファイル {file} はサーバーの更新に含まれていたものです。今後サーバーを更新したあとも含め、「ダウンロード」ページでは提供されなくなります。',
  'settings.server.downloads.removeAgain': 'このバージョンは、あとで「新しいバージョンを公開」からもう一度公開できます。',
  'settings.server.downloads.removed': '{platform} のバージョン {version} を「ダウンロード」ページから削除しました。',
  'settings.server.downloads.removeLast':
    'これは {platform} 向けの唯一のファイルです。削除すると、新しいファイルを公開するまで「ダウンロード」ページでは {platform} 向けのインストール用ファイルが提供されません。以前に削除したバージョンは戻りません。',
  'settings.server.downloads.removedLast': '新しいファイルを公開するまで、「ダウンロード」ページでは {platform} 向けのインストール用ファイルが提供されません。',
  'settings.server.downloads.emailNotConfigured':
    'ファイルを公開または削除しても、メールは送信されません。メールの送信が設定されていません（「パスワード再設定用のメール」カード）。',
  'settings.server.downloads.emailNoAddress':
    'ファイルを公開または削除しても、メールは送信されません。アカウントにメールアドレスが登録されていません（「設定 > アカウント」）。',
  'settings.server.downloads.publishTitle': '新しいバージョンを公開',
  'settings.server.downloads.publishIntro':
    'サーバーはファイルに公開用の名前を付け、「ダウンロード」ページで提供する前に、選んだシステム向けのインストール用ファイルであることを確認します。',
  'settings.server.downloads.limits': '1ファイルあたり {minMb} MB 以上 {maxMb} MB 以下。過去24時間のアップロード：{usedToday} / {perDay}。',
  'settings.server.downloads.versionHint': 'ドットで区切った3つの数字です。このアプリのバージョン（{version}）を入力してあります。',
  'settings.server.downloads.file': 'インストール用ファイル',
  'settings.server.downloads.fileHint': '{extension} ファイルです。',
  'settings.server.downloads.fileMissing': 'インストール用ファイルを選んでください。',
  'settings.server.downloads.fileWrongType': '{platform} 向けの {extension} ファイルを選んでください。',
  'settings.server.downloads.removeOlder': 'このシステムの古いバージョンを削除する',
  'settings.server.downloads.removeOlderHint': '新しいファイルが公開されると、「ダウンロード」ページではこのシステムの古いバージョンが提供されなくなります。',
  'settings.server.downloads.upload': 'アップロード',
  'settings.server.downloads.progress': 'アップロードの進行状況',
  'settings.server.downloads.uploading': 'アップロード中… {percent}',
  'settings.server.downloads.checking': 'ファイルを確認しています…',
  'settings.server.downloads.cancel': 'アップロードを中止',
  'settings.server.downloads.cancelled': 'アップロードを中止しました。何も公開されていません。',
  'settings.server.downloads.interrupted': 'アップロードが中断されました。接続を確認して、もう一度お試しください。',
  'settings.server.downloads.passwordAgain': 'もう一度試すには、パスワードを再入力してください。アップロードのたびに必要です。',
  'settings.server.downloads.busy': '現在、別のファイルをアップロード中です。',
  'settings.server.downloads.published': '{platform} のバージョン {version} が「ダウンロード」ページに掲載されました。',
  'settings.server.downloads.removedOlder': '同時にページから削除したもの：{versions}。',
  'settings.server.email.sent': 'このことを知らせるメールを、アカウントのアドレスに送信しました。',
  'settings.server.email.notConfigured': 'このことについてのメールは送信されていません。メールの送信が設定されていません（「パスワード再設定用のメール」カード）。',
  'settings.server.email.noAddress': 'このことについてのメールは送信されていません。アカウントにメールアドレスが登録されていません（「設定 > アカウント」）。',
  'settings.server.email.failed': 'このことについてのメールを送信できませんでした。',
  'settings.server.diskSize.title': 'ディスクのサイズ',
  'settings.server.diskSize.intro':
    'サーバーのディスクには、すべての日記とサーバーアーカイブが保存されています。ここでディスクを拡張できます。まずディスクのバックアップコピー（スナップショット）を作成し、そのあとディスクを拡張します。メールの送信が設定されていれば、変更のたびにメールが届きます。',
  'settings.server.diskSize.sizeNow': '現在のサイズ',
  'settings.server.diskSize.used': '使用中',
  'settings.server.diskSize.usedValue': '{total} 中 {used}（{percent}）',
  'settings.server.diskSize.costNow': '現在の月額料金',
  'settings.server.diskSize.changesLeft': '今日の残りの変更回数',
  'settings.server.diskSize.changesLeftValue': '{left}（上限 {max}）',
  'settings.server.diskSize.noChangesLeft': 'ディスクを変更できるのは24時間に最大{max, plural, other {#回}}までで、現在は残りの変更回数がありません。',
  'settings.server.diskSize.nextChangeAt': '次の変更は {time} から開始できます。',
  'settings.server.diskSize.atMax': 'ディスクはすでに、このサーバーで許可されている最大のサイズ（{max} GB）です。',
  'settings.server.diskSize.formTitle': 'ディスクを拡張',
  'settings.server.diskSize.newSize': '新しいサイズ（GB）',
  'settings.server.diskSize.newSizeHint': '{min}〜{max} の整数。',
  'settings.server.diskSize.newSizeInvalid': '{min}〜{max} の整数（GB）を入力してください。',
  'settings.server.diskSize.cost': '{size} GB の月額料金：約 {cost}。',
  'settings.server.diskSize.onlyGrow': 'ディスクは拡張のみ可能で、あとから小さくすることはできません。',
  'settings.server.diskSize.enlarge': '拡張',
  'settings.server.diskSize.changeTitle': '{fromGb} GB から {toGb} GB への拡張',
  'settings.server.diskSize.changeStarted': '開始：{time}。',
  'settings.server.diskSize.step.snapshot': 'ディスクのバックアップコピー（スナップショット）',
  'settings.server.diskSize.step.extend': 'ディスクの拡張',
  'settings.server.diskSize.step.use': 'サーバーが新しいサイズを使用',
  'settings.server.diskSize.stepState.done': '完了',
  'settings.server.diskSize.stepState.current': '実行中',
  'settings.server.diskSize.stepState.pending': '未実施',
  'settings.server.diskSize.stepState.restart': '再起動後',
  'settings.server.diskSize.stepLine': '{step}：{state}',
  'settings.server.diskSize.state.snapshot':
    'ディスクのバックアップコピー（スナップショット）を作成しています。最大1時間かかることがあります。まだ何も変更されていません。',
  'settings.server.diskSize.state.extending': 'バックアップコピーができました。ディスクを拡張しています。',
  'settings.server.diskSize.state.waiting': 'ディスクを拡張しました。サーバーが新しいサイズを認識するのを待っています（最大2分）。',
  'settings.server.diskSize.state.needsRestart': 'ディスクを {toGb} GB に拡張しました。サーバーが新しいサイズを使うのは再起動したあとです。',
  'settings.server.diskSize.state.restarting':
    'サーバーを再起動しています。アプリの接続が一時的に切れます。このカードはサーバーが再び応答するまで問い合わせを続けます。',
  'settings.server.diskSize.state.done': '完了：ディスクを {fromGb} GB から {toGb} GB に拡張し、サーバーは新しいサイズを使用しています。',
  'settings.server.diskSize.state.failed': 'ディスクを {fromGb} GB から {toGb} GB に拡張できませんでした。',
  'settings.server.diskSize.restartHint':
    'サーバーは1分ほど停止します。その間、日記を使っている全員の接続が切れます。「ログイン状態を保持する」を選ばずにログインした場合は、そのあともう一度ログインする必要があります。',
  'settings.server.diskSize.restart': '今すぐサーバーを再起動',
  'settings.server.diskSize.notAnswering': 'サーバーが現在応答していません。カードは問い合わせを続けます。',
  'settings.server.diskSize.setupCommand': 'PowerShell 用の設定コマンド',
  'settings.server.diskSize.setupHint':
    'ご自身のパソコンの PowerShell で一度だけ実行してください。ディスクの拡張に必要な Fly.io のキーを作成し、その権限を制限し、確認したうえでサーバーに保存します。保存はすぐに行うか（サーバーが1分ほど再起動します）、次回のサーバーの更新時に行います。このキーでできるのは、アプリの読み取り、このディスクのバックアップと拡張、その設定の変更、サーバーの起動・停止・再起動です。何かを削除することはできません。このキーを手に入れた人は、このカードの上限を超えてディスクを拡張でき、月々の請求額が上がります。',
  'settings.server.diskSize.copySetup': '設定コマンドをコピー',
  'settings.server.diskSize.historyTitle': 'これまでの変更',
  'settings.server.diskSize.historyItem': '{fromGb} GB から {toGb} GB へ：{state}（{time}）',
  'settings.server.diskSize.status.snapshot': 'バックアップコピーを作成中',
  'settings.server.diskSize.status.extending': '拡張中',
  'settings.server.diskSize.status.waiting': '新しいサイズを待機中',
  'settings.server.diskSize.status.needsRestart': '再起動待ち',
  'settings.server.diskSize.status.restarting': '再起動中',
  'settings.server.diskSize.status.done': '完了',
  'settings.server.diskSize.status.failed': '失敗',
  // Required update (src/pages/settings/ServerAppUpdate.tsx, app version 1.1.0): the owner sets per platform the oldest version that may still be used. {version} = a version a.b.c, {platform} = Android, iPhone, Windows or Mac (never translated)
  'settings.server.update.title': '必須の更新',
  'settings.server.update.intro': 'ここでは、どのバージョンからアプリの更新を必須にするかを決めます。それより古いバージョンを使っている人には、更新を求める画面だけが表示され、更新するまで先に進めません。',
  'settings.server.update.warning': 'ストアが新しいバージョンをすべての人に提供してから、これをオンにしてください。それより前にオンにすると、古いバージョンの人は締め出され、インストールできるものがありません。',
  'settings.server.update.offline': '接続がないときもアプリは動き続けます。更新を求める画面は、アプリがサーバーに接続したときに表示されます。',
  'settings.server.update.platform.android': 'Android',
  'settings.server.update.platform.ios': 'iPhone',
  'settings.server.update.platform.windows': 'Windows',
  'settings.server.update.platform.mac': 'Mac',
  'settings.server.update.versionLabel': 'まだ使用できる最も古いバージョン',
  'settings.server.update.versionHint': '例：1.1.0。空欄：更新は必須ではありません。',
  'settings.server.update.newestHint': '「ダウンロード」ページの最新ファイル：{version}',
  'settings.server.update.stateOff': '更新は必須ではありません',
  'settings.server.update.stateOn': '{version} より古いバージョンは更新が必要です',
  'settings.server.update.save': '保存',
  'settings.server.update.saveFor': '{platform} のルールを保存',
  'settings.server.update.turnOff': 'オフにする',
  'settings.server.update.turnOffFor': '{platform} のルールをオフにする',
  'settings.server.update.saved': '保存しました。',
  'settings.server.update.turnedOff': 'オフにしました。',
  'settings.server.update.invalidVersion': '1.1.0 のようにバージョンを入力してください。',
  'settings.server.update.tooNew': 'このバージョンはサーバーのバージョン（{version}）より新しいです。まだ誰も持っていません。',
  'settings.server.update.tooOld': 'ここで設定できる最も古いバージョンは {version} です。',
  'settings.server.update.emailNotConfigured': 'ルールを変更しても、メールは送信されません。メールの送信が設定されていません（「パスワード再設定用のメール」カード）。',
  'settings.server.update.emailNoAddress': 'ルールを変更しても、メールは送信されません。アカウントにメールアドレスが登録されていません（「設定 > アカウント」）。',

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
  'settings.server.siteMoved': '「ダウンロード」ページのファイルは、「ウェブサイト」カードに移動しました。',
  'settings.site.title': 'ウェブサイト',
  'settings.site.intro':
    'Your Personal Diaryのウェブサイトの設定です。ウェブサイトに記載するメールアドレス、「お問い合わせ」フォームのメッセージの届け先、「ダウンロード」ページのファイルを扱います。このカードは、ウェブサイトの所有者であるあなたにだけ表示されます。',
  'settings.site.refreshed': 'ウェブサイトの情報を更新しました。',
  // The "Contact us" form: where its messages arrive now
  'settings.site.contact.title': '「お問い合わせ」フォーム',
  'settings.site.contact.arrivesAt': 'このフォームのメッセージは次のアドレスに届きます：{address}',
  'settings.site.contact.isPublished': 'これはウェブサイトに記載されているアドレスです。',
  'settings.site.contact.isOwn': 'このアドレスは{date}にあなたが選択しました。',
  'settings.site.contact.none':
    'アドレスが設定されていないため、フォームはメッセージを届けられません。メッセージを送信した人には、送信されなかったことを知らせるページが表示されます。',
  'settings.site.contact.savedUnreadable':
    'あなたが選択したアドレスをサーバーで読み取れなかったため、このフォームのメッセージはウェブサイトに記載されているアドレスに届きます。あなたのアドレスをもう一度使うには、ここで変更してください。',
  'settings.site.contact.onlyFormNow':
    'そこに届くのはこのフォームのメッセージだけです。ウェブサイト、プライバシーポリシー、利用規約には、引き続きウェブサイトに記載されているアドレスが表示されます：{published}',
  'settings.site.contact.keepReading':
    'そのアドレスに直接送られたメッセージ（たとえばアカウントの削除の依頼や、プライバシーに関する質問）は、引き続きそこに届きます。そのメールボックスも引き続き確認してください。',
  'settings.site.contact.sendingOff':
    '現在、フォームはメッセージを送信できません。メールの送信が設定されていません（「パスワード再設定用のメール」カード）。設定されるまで、メッセージを送信した人には送信されなかったことを知らせるページが表示され、アドレスも変更できません。',
  'settings.site.contact.formOff':
    'このサーバーではフォームがオフになっています。メッセージを送信した人には送信されなかったことを知らせるページが表示され、何も送信されません。オンに戻すには、サーバー自体で設定します（DIARY_CONTACT_FORM、運用手順書を参照）。',
  'settings.site.contact.olderServer': 'このフォームのアドレスを変更するには、新しいバージョンのサーバーが必要です。',
  'settings.site.contact.noAddress':
    'アカウントにメールアドレスが登録されていないため（「設定 > アカウント」）、変更を知らせるメールはウェブサイトの元のアドレスにだけ送信されます。',
  // A new address: the form that sends a code to it
  'settings.site.contact.change': 'フォームのアドレスを変更',
  'settings.site.contact.formTitle': 'フォームの新しいアドレス',
  'settings.site.contact.onlyFormNew':
    '新しいアドレスに届くのはこのフォームのメッセージだけです。ウェブサイト、プライバシーポリシー、利用規約には、引き続きウェブサイトに記載されているアドレスが表示されます：{published}',
  'settings.site.contact.newAddress': '新しいアドレス',
  'settings.site.contact.newAddressHint':
    'Gmailのアドレス（末尾が@gmail.comのもの）だけが使えます。このアドレスにコードが送信され、ここでコードを入力した後で、メッセージがそこに届くようになります。',
  'settings.site.contact.duty':
    'あなただけが読むGmailのメールボックスを選び、そのメールをほかのメールサービスに転送しないでください。プライバシーポリシーで、メッセージを送る人にそう約束しているためです。すでに届いたメッセージは今の場所に残るので、そこから返信してください。',
  'settings.site.contact.repeat': '新しいアドレス（確認）',
  'settings.site.contact.mismatch': '2つのアドレスが一致しません。',
  'settings.site.contact.invalid': '有効なメールアドレスを入力してください（例：name@gmail.com）。',
  'settings.site.contact.latinOnly':
    'メールアドレスに使えるのは、半角英字、数字、いくつかの記号だけです。キーボードが英語入力になっているか確認してください。',
  'settings.site.contact.notGmail':
    'ここではGmailのアドレスしか使えません。プライバシーポリシーに、ウェブサイトのメールボックスはGmailのメールボックスだと書かれているためです。ほかのメールサービスを使うには、まずウェブサイトの新しいバージョンでプライバシーポリシーを変更する必要があります。',
  'settings.site.contact.sameAsNow': 'このフォームのメッセージは、すでにこのアドレスに届いています。',
  'settings.site.contact.noticeHint':
    '変更するたびに、そのことを知らせるメールがアカウントのアドレスと、ウェブサイトの元のアドレスに送信されます。',
  'settings.site.contact.sendCode': '新しいアドレスにコードを送信',
  'settings.site.contact.cancelled': '何も変更されませんでした。',
  'settings.site.contact.codeFailed': 'コードを送信できなかったため、何も変更されませんでした。{message}',
  // The change that waits for its code (on every device of the owner)
  'settings.site.contact.pendingTitle': '新しいアドレスの確認',
  'settings.site.contact.codeSent': '新しいアドレスにコードを送信しました：{address}',
  'settings.site.contact.codeUntil': '{time}までにここで入力してください。入力するまで、メッセージは引き続き上のアドレスに届きます。',
  'settings.site.contact.noMail':
    '数分たってもメールが届きませんか？迷惑メールフォルダも確認してください。アドレスが間違っている場合は、「変更を取り消す」を選んで最初からやり直してください。',
  'settings.site.contact.pendingNotYou':
    'この変更に心当たりがない場合は、「変更を取り消す」を選び、パスワードを変更してください（「設定 > アカウント」）。',
  'settings.site.contact.resend': 'コードを再送信',
  'settings.site.contact.resent': '同じコードをもう一度送信しました。{time}まで有効です。',
  'settings.site.contact.cancelChange': '変更を取り消す',
  'settings.site.contact.changeCancelled': '変更を取り消しました。メッセージは引き続き上のアドレスに届きます。',
  // Results (each followed by the outcome of the e-mail about it: settings.server.email.*, or
  // settings.site.contact.noAddress when the account has no e-mail address and the copy went to the original address
  // of the website)
  'settings.site.contact.changed': '完了しました。このフォームのメッセージは、今後次のアドレスに届きます：{address}',
  'settings.site.contact.checkIt': '動作を確認するには、ウェブサイトの「お問い合わせ」フォームから自分宛てにメッセージを送ってください。',
  'settings.site.contact.publishedTyped':
    'これはウェブサイトに記載されているアドレスなので、コードは必要ありませんでした。このフォームのメッセージは、再びそこに届きます。',
  // Set the form back to the address written on the website (a confirmation dialog with the account password). The
  // two names differ from the buttons of the address written on the website (settings.site.shown.change and .back):
  // both parts are in one card, and a list of buttons reads them side by side.
  'settings.site.contact.back': 'フォームをウェブサイトのアドレスに戻す',
  'settings.site.contact.backTitle': 'フォームをウェブサイトのアドレスに戻しますか？',
  'settings.site.contact.backMessage': 'このフォームのメッセージは、再びウェブサイトに記載されているアドレスに届くようになります：{published}',
  'settings.site.contact.backConfirm': '戻す',
  'settings.site.contact.backDone': '完了しました。このフォームのメッセージは、再びウェブサイトに記載されているアドレスに届きます：{published}',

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
  'settings.owner.intro': '日記サーバーとそのウェブサイトの設定です。このページは、所有者であるあなたにだけ表示されます。',
  'settings.owner.loadFailed': '日記サーバーの情報を読み取れませんでした。',
  'settings.owner.notOwnerNow':
    '日記サーバーは現在、このアカウントを所有者として扱っていないため、ここに表示するものはありません。所有者はサーバー自体で設定します（DIARY_OWNER_ID）。',
  'settings.ownerPointer.text':
    '「パスワード再設定用のメール」「ウェブサイト」「ドメイン」「サーバー」の各カードは、あなただけに表示される「所有者の設定」ページにあります。メニューでは「設定」のすぐ後にあります。',
  'settings.ownerPointer.open': '所有者の設定を開く',
  // The Website card: the address written on the website (src/pages/settings/SiteShown.tsx), the first part of the
  // card. "The address written on the website" is the phrase of the card's other part (settings.site.contact.*); "the
  // original address" is the one the release wrote into the pages. Keep {published}, {original} and {address} (e-mail
  // addresses, shown left to right) at the end, after a colon. {time} = a clock time on the device.
  // settings.site.contact.otherWaiting is shown in the part of the "Contact us" form. Reused in this part:
  // settings.site.contact.isOwn, .newAddress, .repeat, .mismatch, .invalid, .latinOnly, .duty, .sendCode,
  // .pendingTitle, .codeSent, .noMail, .resend, .resent, .cancelChange, .backConfirm, and settings.server.email.*.
  'settings.site.shown.title': 'ウェブサイトに記載されているアドレス',
  'settings.site.shown.now': 'ウェブサイトには次のアドレスが表示されています：{published}',
  'settings.site.shown.isOriginal': 'これはウェブサイトの元のアドレスです。',
  'settings.site.shown.where':
    'このアドレスは、ウェブサイトの各ページ、メッセージが送信されなかったことを知らせるページ、プライバシーポリシー、利用規約、サポートページ、アカウント削除ページに、20の言語すべてで記載されています。',
  'settings.site.shown.storesKeep':
    'Google PlayとMicrosoft Storeのアプリのページには、あなたがそこで変更するまで、元のアドレスが表示され続けます：{original}',
  'settings.site.shown.keepReading':
    '元のメールボックスも引き続き確認してください。以前そこに連絡した人がまた連絡してくることがあり、これらのアドレスが変更されるたびに、そのことを知らせるメールもそこに届きます。',
  'settings.site.shown.unreadable':
    'ウェブサイト用に選択したアドレスをサーバーで読み取れなかったため、ウェブサイトには元のアドレスが表示されています。あなたのアドレスをもう一度表示するには、ここで変更してください。',
  'settings.site.shown.unavailable':
    'このサーバーでは、ウェブサイトに記載されているアドレスを変更できません。ページに元のアドレスが含まれていないためです（運用手順書を参照）。',
  'settings.site.shown.sendingOff':
    '新しいアドレスにはメールで送るコードが必要ですが、メールの送信が設定されていません（「パスワード再設定用のメール」カード）。「元のアドレスに戻す」は引き続き使えます。',
  'settings.site.shown.otherWaiting':
    '「お問い合わせ」フォームのアドレスの変更がコードを待っています。ウェブサイトに記載されているアドレスを変更するには、先にその変更を確定するか取り消してください。',
  // Shown in the part of the "Contact us" form while a change of the address written on the website waits for its code
  'settings.site.contact.otherWaiting':
    'ウェブサイトに記載されているアドレスの変更がコードを待っています。このフォームのアドレスを変更するには、先にその変更を確定するか取り消してください。',
  // Shown in either part of the card in place of its "Change" button while the change form of the other part is open
  // (the card opens one form at a time); the button comes back when that form closes
  'settings.site.otherFormOpen': 'このカードでは別の変更が開いています。先にそれを完了するか取り消してください。',
  'settings.site.shown.change': 'ウェブサイトに記載されているアドレスを変更',
  'settings.site.shown.formTitle': 'ウェブサイトの新しいアドレス',
  'settings.site.shown.hint':
    'Gmailのアドレスで、「@」の前が半角英字、数字、ピリオドだけのものに限ります。このアドレスにコードが送信され、ここでコードを入力した後で、ウェブサイトに表示されるようになります。',
  'settings.site.shown.formFollows': '「お問い合わせ」フォームのメッセージも新しいアドレスに届くようになります。',
  'settings.site.shown.formStays': '「お問い合わせ」フォームのメッセージは、引き続きフォーム用に選択したアドレスに届きます：{address}',
  'settings.site.shown.notGmailName':
    'Gmailのアドレスの「@」の前に使えるのは、半角英字、数字、ピリオドだけです。ピリオドを2つ続けることや、先頭や末尾に置くことはできません。',
  'settings.site.shown.sameAsNow': 'ウェブサイトにはすでにこのアドレスが表示されています。',
  'settings.site.shown.codeUntil': '{time}までにここで入力してください。入力するまで、ウェブサイトには引き続き上のアドレスが表示されます。',
  'settings.site.shown.changeCancelled': '変更を取り消しました。ウェブサイトには引き続き上のアドレスが表示されます。',
  // Results (each followed by the outcome of the e-mail about it, as in the part of the form)
  'settings.site.shown.changed': '完了しました。ウェブサイトには今後次のアドレスが表示されます：{address}',
  'settings.site.shown.changedForm': '「お問い合わせ」フォームのメッセージもそこに届きます。',
  'settings.site.shown.changedFormStays': '「お問い合わせ」フォームのメッセージは、引き続きフォーム用に選択したアドレスに届きます：{address}',
  'settings.site.shown.checkIt': '確認するには、ウェブサイトのページ（たとえばプライバシーポリシー）をもう一度開いてください。新しいアドレスが記載されています。',
  'settings.site.shown.originalTyped': 'これはウェブサイトの元のアドレスなので、コードは必要ありませんでした。ウェブサイトには再びこのアドレスが表示されます。',
  // Back to the original address (a confirmation dialog with the account password; its button is settings.site.contact.backConfirm)
  'settings.site.shown.back': '元のアドレスに戻す',
  'settings.site.shown.backTitle': '元のアドレスに戻しますか？',
  'settings.site.shown.backMessage': 'ウェブサイトには再び元のアドレスが表示されるようになります：{original}',
  'settings.site.shown.backFormFollows': '「お問い合わせ」フォームのメッセージも再びそこに届くようになります。',
  'settings.site.shown.backDone': '完了しました。ウェブサイトには再び元のアドレスが表示されます：{original}',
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
  'settings.domain.title': 'ドメイン',
  'settings.domain.intro':
    'ウェブサイト用の独自のアドレスです（例：yourpersonaldiary.app）。アプリとメールでは引き続きサーバーのアドレスが使われます：{host}',
  'settings.domain.olderServer': 'ドメインを接続するには、新しいバージョンのサーバーが必要です。',
  'settings.domain.notOnFly': 'このサーバーは Fly.io で動作していないため、アプリからドメインを接続することはできません。',
  'settings.domain.key.missing': 'サーバーにはまだドメインキーがありません。下のコマンドで作成してください。その後、このカードに次の手順が自動的に表示されます。',
  'settings.domain.key.invalid': 'サーバーに保存されているドメインキーは、有効な Fly.io のキーではありません。下のコマンドでもう一度作成してください。',
  'settings.domain.key.refused': 'Fly.io がドメインキーを拒否しました。キーが取り消されたか、期限切れになった可能性があります。下のコマンドでもう一度作成してください。',
  // The group label, the Copy button and the description of the set-up line (its own, not the disk part's)
  'settings.domain.key.setupCommand': 'ドメインキーの設定コマンド',
  'settings.domain.key.copySetup': 'ドメインキーのコマンドをコピー',
  'settings.domain.key.hint':
    'ご自身のパソコンの PowerShell で一度だけ実行してください。その後サーバーが1分ほど再起動し、このカードに次の手順が自動的に表示されます。',
  // A paragraph after the set-up line
  'settings.domain.key.risk':
    'このコマンドは Fly.io のキーを作成し、その権限を制限し、確認したうえでサーバーに保存します。このキーでできるのは、アプリの読み取りと、そのセキュリティ証明書の追加・確認・削除です。Fly.io で行ったテストによると、それ以外は何も変更できません。このキーを手に入れた人は、あなたのドメインの証明書を削除したり（その場合、ドメインはもう一度接続するまで機能しなくなります）、ほかの名前の証明書を追加したりできます。証明書は Fly.io のアカウントで最初の10件までは無料で、それ以降は1件につき月額 0.10 米ドル、ワイルドカード証明書（wildcard）は月額 1 米ドルかかり、件数に上限はありません。',
  // Announced (politely) when the key became ready while the card was open
  'settings.domain.key.readyNow': 'ドメインキーの準備ができました。',
  // The form that connects a domain
  'settings.domain.connectTitle': 'ドメインの接続',
  'settings.domain.before':
    'まず Cloudflare でドメインを購入し（Domain Registration）、そこで自動更新がオンになっていることを確認してください。そのあと、ここにドメイン名を入力してください。',
  'settings.domain.name': 'ドメイン名',
  'settings.domain.nameHint': 'https:// と www を付けずに入力します（例：yourpersonaldiary.app）',
  'settings.domain.www': '先頭に www を付けた名前も',
  'settings.domain.connect': 'ドメインを接続',
  'settings.domain.error.empty': 'ドメイン名を入力してください。',
  'settings.domain.error.latinOnly': 'ドメイン名に使えるのは、半角英字、数字、ピリオド、ハイフンだけです。キーボードが英語入力になっているか確認してください。',
  'settings.domain.error.bad': '有効なドメイン名ではありません。購入した名前と比べてください。',
  'settings.domain.error.oneWord': 'ドメイン名は、ピリオドで区切られた2つ以上の部分からなります（例：yourpersonaldiary.app）',
  'settings.domain.error.ip': '数字のアドレスではなく、ドメイン名を入力してください。',
  'settings.domain.error.ours': 'この名前はすでにサーバーのものか、購入できない名前です。購入したドメインを入力してください。',
  'settings.domain.error.wildcard': '* を含む名前はここでは接続できません。ドメインそのものを入力してください。',
  // Announced (politely) when the name typed was cleaned (a scheme, a path, a trailing dot or "www." removed)
  'settings.domain.note.cleaned': 'ドメイン名の部分だけを使います：{name}',
  // Step 1: the records. connectedNow is only announced (politely): after Connect, once the focus is on the step-1
  // heading, or when the records arrive later.
  'settings.domain.connectedNow': 'Fly.io があなたのドメインを認識しました。次に、下のレコードを Cloudflare で追加してください。',
  'settings.domain.wwwFailed': 'Fly.io は www 付きの名前をまだ受け付けていません。数分後に「今すぐ確認」を選んで、もう一度お試しください。',
  'settings.domain.step1Title': '手順1：Cloudflare でこれらのレコードを追加',
  'settings.domain.step1Intro':
    'Cloudflare でドメインを開き、DNS、Records の順に開きます。下の各レコードについて「Add record」を選び、ここに表示されているとおりに各欄を入力して（Proxy status は DNS only にします）、Save を選んでください。各値にはそれぞれコピーボタンがあります。',
  // Shown in step 1 in place of the list while Fly.io has not given the records yet; after a Connect whose answer has
  // no records it is also announced (politely) in place of connectedNow
  'settings.domain.recordsPending': 'Fly.io からまだレコードが届いていません。カードが自動的に問い合わせ直し、届いたらここに表示します。',
  // The heading of each record group, and the names of its rows (the values of Proxy status and TTL are "DNS only" and
  // "Auto", in English)
  'settings.domain.record.label': 'レコード {n}（全{count}件）',
  'settings.domain.record.type': '種類（Type）',
  'settings.domain.record.name': '名前（Name）',
  'settings.domain.record.apex': '@ はドメインそのものを表します。@ をそのまま入力してください。',
  'settings.domain.record.ipv4': 'IPv4 アドレス（IPv4 address）',
  'settings.domain.record.ipv6': 'IPv6 アドレス（IPv6 address）',
  'settings.domain.record.target': 'ターゲット（Target）',
  'settings.domain.record.copyName': 'レコード {n} の名前をコピー',
  'settings.domain.record.copyValue': 'レコード {n} の値をコピー',
  'settings.domain.record.proxy': 'プロキシの状態（Proxy status）',
  'settings.domain.record.ttl': 'TTL',
  'settings.domain.dnsOnly': '各レコードの Proxy status が Proxied ではなく DNS only になっていることを確認してください。',
  // A button after the list: the records as the lines of a zone file, for Cloudflare's Import
  'settings.domain.copyZone': 'レコードをゾーンファイルとしてコピー',
  // Step 2: the certificate and the state of each name
  'settings.domain.step2Title': '手順2：セキュリティ証明書を待つ',
  'settings.domain.step2Intro':
    'レコードを保存したら、「今すぐ確認」を選んでください。証明書の取得には通常数分かかります。このカードを開いている間は、カードが自動的に状況を追い、変化があるたびに知らせます。',
  // Announced only (a name, then its new state)
  'settings.domain.status.announce': '{name}：{state}',
  'settings.domain.state.waitingDns': 'レコードを待っています。保存したら、「今すぐ確認」を選んでください。',
  'settings.domain.state.proxied':
    'この名前はまだサーバーを指していません。Cloudflare で、この名前の各レコードの Proxy status を Proxied ではなく DNS only に設定し、値をここに表示されている値と比べてください。',
  'settings.domain.state.wrongAddress': 'この名前は別のアドレスを指しています。この名前の各レコードを、ここに表示されている値と比べてください。',
  'settings.domain.state.missingAaaa': 'AAAA レコードがありません。ドメインがあなたのものであることを Fly.io が確認するために必要です。',
  'settings.domain.state.issuing': 'レコードは正しく設定されています。Fly.io がセキュリティ証明書を取得しています。通常は数分で完了します。',
  'settings.domain.state.ready': '準備完了：この名前は HTTPS で利用できます。',
  'settings.domain.state.rateLimited': "証明書を発行する Let's Encrypt から、{time}まで待つよう求められました。操作は不要です。Fly.io が自動的に再試行します。",
  'settings.domain.state.stalled':
    '通常より時間がかかっています。Cloudflare のレコードと、その Proxy status が DNS only になっていることを確認してください。明日になっても完了しない場合は、運用手順書を参照してください。',
  'settings.domain.state.caa': "Cloudflare の CAA レコードが Let's Encrypt を許可していません。そのレコードを削除するか、letsencrypt.org を追加してください。",
  // Fly.io's own English sentence follows (lang="en")
  'settings.domain.state.flyProblem': 'Fly.io がこの名前について問題を報告しています。以下は Fly.io 自身の英語のメッセージです。',
  'settings.domain.state.notApex':
    'この名前はより大きなドメインの一部なので、レコードには @ 以外の名前が必要になります。このカードで接続できるのはドメイン全体だけです。この名前を削除して、購入したドメインを入力してください。',
  'settings.domain.state.notAtFly': 'Fly.io はこの名前を認識していません。「今すぐ確認」を選ぶと、もう一度追加されます。',
  'settings.domain.checkedAt': '最終確認：{time}',
  'settings.domain.checkNow': '今すぐ確認',
  // Announced (politely)
  'settings.domain.checkWait': '{time}以降、このドメインについてもう一度 Fly.io に問い合わせできます。',
  'settings.domain.noChange': '確認しました。変化はありません。',
  // Ready ({time} of reached: a hint only, with its date when it is not today)
  'settings.domain.works': 'ドメインは機能しています：{address}',
  'settings.domain.copyAddress': 'アドレスをコピー',
  'settings.domain.reached': 'あなたのドメイン経由のアクセスが{time}にサーバーに届きました。',
  'settings.domain.rootNote': 'このアドレスでウェブサイトが開きます。アプリとメールでは引き続きサーバーのアドレスが使われます。',
  // Removal (a confirmation dialog with the account password)
  'settings.domain.remove': 'ドメインを削除',
  'settings.domain.removeTitle': 'ドメインを削除しますか？',
  'settings.domain.removeMessage': 'サーバーはこのドメインでの応答を停止し、Fly.io にあるその証明書は削除されます：{domain}',
  'settings.domain.removeNote':
    'ドメインは引き続き Cloudflare であなたのものです。同じ名前を1週間に5回を超えて接続すると、証明書の発行が数日遅れることがあります。',
  'settings.domain.removeConfirm': '削除',
  'settings.domain.removed':
    '完了しました。ドメインを削除しました。名前があとでサーバーにはもうないアドレスにつながらないよう、Cloudflare でそのレコードを削除してください（DNS > Records）。',
  'settings.domain.removedFlyKept':
    '完了しました。サーバーはこのドメインでは応答しなくなりました。証明書を削除するために Fly.io に接続できませんでした。証明書に費用はかからず、あとで Fly.io のダッシュボードで削除できます。名前があとでサーバーにはもうないアドレスにつながらないよう、Cloudflare でドメインのレコードを削除してください（DNS > Records）。',
  // Trouble (notAnswering is announced politely while the server restarts: the card keeps its last view)
  'settings.domain.notAnswering': 'サーバーが現在応答していません。カードは問い合わせを続けます。',
  'settings.domain.flyUnavailable': 'Fly.io から応答がなかったため、下の状態は古い可能性があります。カードは問い合わせを続けます。',
  'settings.domain.flyChanged':
    'Fly.io がこのサーバーの知らない形式で応答したため、カードは現在、証明書の追加も削除もできません。機能しているドメインは引き続き機能します（運用手順書を参照）。',
};
export default messages;
