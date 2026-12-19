/* ==========================================================
   サイトウフーズ 共通 日本語/English 切り替えスクリプト
   全ページ(index.html / product_list.html / mypage.html / user_guide.html)
   で読み込む共通ファイル。localStorageに言語設定を保存するので、
   ページを移動しても選んだ言語のままになる。
   ========================================================== */
(function () {
  var LANG_KEY = 'saitofoods_lang';

  var DICT = {
    // ---- header / nav ----
    'nav.home': { ja: 'トップ / Home', en: 'Home' },
    'nav.products': { ja: '商品一覧 / Products', en: 'Products' },
    'nav.mypage': { ja: 'マイページ / My Page', en: 'My Page' },
    'nav.logout': { ja: 'ログアウト', en: 'Log out' },

    // ---- sidebar quicklinks ----
    'sidebar.guideTitle': { ja: 'ご利用ガイド', en: 'User Guide' },
    'sidebar.guideSub': { ja: 'USER GUIDE', en: 'USER GUIDE' },
    'sidebar.productsTitle': { ja: '商品一覧', en: 'Products' },
    'sidebar.productsSub': { ja: 'PRODUCTS', en: 'PRODUCTS' },
    'sidebar.categoriesTitle': { ja: '商品カテゴリ / Categories', en: 'Categories' },
    'sidebar.favoritesTitle': { ja: 'お気に入り', en: 'Favorites' },
    'sidebar.favoritesSub': { ja: 'FAVORITES', en: 'FAVORITES' },
    'sidebar.all': { ja: 'すべて / All', en: 'All' },

    // ---- anniversary badge ----
    'anniversary.since': { ja: 'since 1997', en: 'since 1997' },

    // ---- index.html hero ----
    'hero.h1': { ja: 'サイトウフーズの願い、それはおいしい生活@タイランド！', en: "Saito Foods' wish: a delicious life in Thailand!" },
    'hero.p': { ja: '「おいしいね」ってみんなが笑顔になれる幸せは万国共通。<br>おいしいものを囲んでホッとできるひとときを、少しでもお手伝いできたら。<br>今日も皆様の食卓に、美味しさと笑顔をお届けします。', en: 'That happy feeling when everyone says \'delicious!\' is universal. We hope to help create cozy moments around good food, even just a little. Today too, we deliver taste and smiles to your table.' },
    'hero.shipBubble': { ja: '<span class="bubble-main">{FREE}バーツ未満での配送を<br>開始しました！</span><span class="bubble-sub">〈※ 配送料金{FEE}バーツ〉</span>', en: '<span class="bubble-main">Delivery for orders under<br>฿{FREE} has started!</span><span class="bubble-sub">(※ Delivery fee: ฿{FEE})</span>' },
    'hero.shipNote': { ja: '<span class="note-main">ご注文{FREE}バーツ以上で<br>バンコク広域 無料配送！</span><span class="note-sub">(<a href="#delivery-area">配送エリア</a>以外の方もご相談ください)</span>', en: '<span class="note-main">Free delivery across Greater Bangkok<br>for orders of ฿{FREE} or more!</span><span class="note-sub">(Outside the <a href="#delivery-area">delivery area</a>? Please contact us)</span>' },
    'hero.searchPlaceholder': { ja: '🔍 商品を検索 / Search product', en: '🔍 Search products' },
    'hero.searchBtn': { ja: '検索 / Search', en: 'Search' },
    'hero.cta': { ja: '商品一覧を見る / Shop Now →', en: 'View products / Shop Now →' },

    // ---- index.html business hours / calendar ----
    'hours.title': { ja: '営業時間案内 / Business Hours', en: 'Business Hours' },
    'hours.deliveryTitle': { ja: '配達時間', en: 'Delivery Hours' },
    'hours.deliveryLine1': { ja: '月～金　9:00-12:00　13:00-18:00', en: 'Mon–Fri  9:00-12:00  13:00-18:00' },
    'hours.deliveryLine2': { ja: '土曜日　9:00-12:00　月2回営業', en: 'Sat  9:00-12:00 (2x/month)' },
    'hours.closedNote': { ja: '日曜・一部の祝日は休業です(配送カレンダーをご確認ください)', en: 'Closed on Sundays and some public holidays (please check the calendar)' },
    'hours.calendarLink': { ja: 'カレンダーでご確認ください→', en: 'Please check the calendar →' },
    'hours.storeTitle': { ja: '直売店営業時間', en: 'Store Hours' },
    'hours.storeLine1': { ja: '月～金　8:20-17:00', en: 'Mon–Fri  8:20-17:00' },
    'hours.storeLine2': { ja: '土曜日　9:00-11:45　月2回営業', en: 'Sat  9:00-11:45 (2x/month)' },
    'hours.contactTitle': { ja: 'お問い合わせ', en: 'Contact' },
    'hours.contactLine1': { ja: '月～金　8:20-12:00　13:00-17:45', en: 'Mon–Fri  8:20-12:00  13:00-17:45' },
    'hours.contactLine2': { ja: '土曜日　9:00-12:00　月2回営業', en: 'Sat  9:00-12:00 (2x/month)' },
    'hours.contactPhoneNote': { ja: '（コン・イープンと呼び出してください。）', en: '(Please ask for "Khun Eepun")' },
    'calendar.title': { ja: '配送カレンダー / Delivery Calendar', en: 'Delivery Calendar' },
    'calendar.legendOpen': { ja: '営業日 / Open', en: 'Open' },
    'calendar.legendSat': { ja: '土曜午前のみ / Saturday morning only', en: 'Saturday morning only' },
    'calendar.legendClosed': { ja: '休業日 / Close', en: 'Close' },
    'calendar.legendSriracha': { ja: 'シラチャ配送日 / Sriracha delivery day', en: 'Sriracha delivery day' },
    'calendar.legendPattaya': { ja: 'パタヤ配送日 / Pattaya delivery day', en: 'Pattaya delivery day' },
    'calendar.legendNichada': { ja: 'ニチャダタニ配送日(13:00-15:00) / Nichada Thani delivery day (13:00-15:00)', en: 'Nichada Thani delivery day (13:00-15:00)' },

    // ---- section titles ----
    'section.announcements': { ja: 'お知らせ / Announcements', en: 'Announcements' },
    'section.promotion': { ja: '只今プロモーション中 / Currently on Promotion', en: 'Currently on Promotion' },
    'section.top3': { ja: 'TOP3 / 人気商品ランキング', en: 'TOP3 Best Sellers' },
    'section.bargain': { ja: 'お買い得商品 / On Sale', en: 'On Sale' },
    'section.newyear': { ja: 'お正月・おせち', en: 'New Year Menu' },
    'newyear.more': { ja: 'もっと見る →', en: 'See all →' },

    // ---- footer (common) ----
    'footer.companyTitle': { ja: '会社情報・直売店のご案内 / Company & Store', en: 'Company & Store Info' },
    'footer.companyTitleShort': { ja: '会社情報 / Company', en: 'Company Info' },
    'footer.addressNote': { ja: '※ 直売店も同住所で営業しております。店頭でも商品をお買い求めいただけます。', en: '※ Our retail store operates at the same address. You can also purchase items in person.' },
    'footer.mapLink': { ja: '📍 地図で見る / View on map', en: '📍 View on map' },
    'footer.deliveryAreaTitle': { ja: '配送エリアについて / Delivery Area', en: 'Delivery Area' },
    'footer.deliveryAreaText': { ja: 'バンコク・シラチャ・パタヤは自社配送でお届けします。それ以外の地域は、外部のクール便(冷蔵・冷凍配送サービス)を利用して全国どこへでもお届け可能です。詳しくはお問い合わせください。', en: 'We deliver to Bangkok, Sriracha, and Pattaya using our own delivery service. For other areas, we can ship nationwide using a cold-chain courier service. Please contact us for details.' },
    'footer.bangkokAreaListTitle': { ja: 'バンコクの主な配送エリア:', en: 'Main delivery areas in Bangkok:' },
    'footer.bangkokAreaList': { ja: 'スクムヴィット、サトーン、バンスー、バンナ、ラマ3、ラムカムヘン、シーナカリン、ラプラオ', en: 'Sukhumvit, Sathon, Bang Sue, Bang Na, Rama 3, Ramkhamhaeng, Srinakarin, Lat Phrao' },
    'footer.otherAreaListTitle': { ja: 'その他の自社配送エリア:', en: 'Other areas we deliver to:' },
    'footer.otherAreaList': { ja: 'シラチャ、パタヤ', en: 'Si Racha, Pattaya' },
    'footer.areaContactNote': { ja: 'これ以外のエリアもお気軽にご相談ください。', en: 'Other areas: please contact us.' },
    'footer.bangkokArea': { ja: 'バンコクエリア', en: 'Bangkok Area' },
    'footer.srirachaArea': { ja: 'シラチャエリア', en: 'Sriracha Area' },
    'footer.terms': { ja: '利用規約 / Terms of Service', en: 'Terms of Service' },

    // ---- product_list.html ----
    'plist.searchPlaceholder': { ja: '🔍 商品を検索 / Search product', en: '🔍 Search products' },
    'plist.cartView': { ja: 'カートを見る / View cart →', en: 'View cart →' },
    'plist.addToCart': { ja: 'カートに入れる / Add to cart', en: 'Add to cart' },
    'plist.outOfStock': { ja: '在庫切れ / Out of stock', en: 'Out of stock' },
    'plist.outOfStockShort': { ja: '在庫切れ', en: 'Out of stock' },
    'plist.maxPerOrder': { ja: '1回のご注文 {n}個まで', en: 'Limit {n} per order' },
    'plist.limitReached': { ja: 'ご注文の上限に達しました(1回のご注文 {n}個まで)', en: 'Order limit reached ({n} per order)' },
    'plist.addShort': { ja: '+ 追加', en: '+ Add' },
    'plist.addBtn': { ja: 'カートに追加', en: 'Add to cart' },
    'plist.localSpecial': { ja: '🏠 ローカル限定', en: '🏠 Local special' },
    'plist.localTagModal': { ja: '🏠 ローカル限定商品 / Local special item', en: '🏠 Local special item' },
    'plist.weightSale': { ja: '⚖️ 量り売り', en: '⚖️ Sold by weight' },
    'plist.categoryLinkSuffix': { ja: 'カテゴリへ→', en: '' },
    'plist.frequentlyBought': { ja: '一緒に購入されている商品 / Frequently bought together', en: 'Frequently bought together' },
    'plist.favLoginConfirm': { ja: 'お気に入り登録にはログインが必要です。マイページへ移動しますか？ / Please log in to save favorites. Go to My Page?', en: 'Please log in to save favorites. Go to My Page?' },
    'plist.addedToCart': { ja: 'カートに追加しました ✓', en: 'Added to cart ✓' },
    'plist.shareBtn': { ja: '🔗 この商品を共有 / Share', en: '🔗 Share this item' },
    'plist.shareCopied': { ja: 'リンクをコピーしました ✓', en: 'Link copied ✓' },
    'plist.shareIgCopied': { ja: 'リンクをコピーしました。Instagramのストーリーズ・DMに貼り付けてください', en: 'Link copied. Paste it into your Instagram Story or DM.' },
    'plist.shareCopyManual': { ja: 'このリンクをコピーしてください', en: 'Copy this link' },
    'plist.backBtn': { ja: '← 戻る / Back', en: '← Back' },
    'plist.favAddLabel': { ja: '← お気に入りに追加 / Add to favorite', en: '← Add to favorite' },

    // ---- user_guide.html ----
    'guide.h1': { ja: 'ユーザーガイド / User Guide', en: 'User Guide' },
    'guide.item1': { ja: 'トップページの配送エリアをご確認くださいませ。', en: 'Please check the delivery area on the top page.' },
    'guide.item2': { ja: '配送エリア内はご購入代金合計{FREE}baht以上で送料無料で配送サービスを承っております。', en: 'Within the delivery area, orders totaling {FREE} baht or more qualify for free delivery.' },
    'guide.item2sub': { ja: '※お買い物合計金額{FREE}baht未満の配送は別途配送料がかかります。', en: '※ A separate delivery fee applies for orders totaling less than {FREE} baht.' },
    'guide.item3': { ja: '会員登録を完了してからご注文をお願いいたします。お支払いは商品到着時にタイバーツ現金にてお支払いいただくか、QRコード、銀行振込みをご利用いただけます。', en: 'Please complete member registration before ordering. Payment can be made in Thai baht cash on delivery, or by QR code / bank transfer.' },
    'guide.item3sub': { ja: '※口座番号等々はご注文時にご案内しております。', en: '※ Bank account details are provided at the time of your order.' },
    'guide.item4': { ja: '配送エリア外への配送に関しましてはお問い合わせくださいませ。ご登録の際は必ずother Provincesを選択くださいませ。', en: 'Please contact us regarding delivery outside our regular delivery area. When registering, please be sure to select "Other Provinces."' },
    'guide.item5': { ja: '県外への配送も可能です。Nim Express様のクール便を利用配送料はNim Express様の実費を頂いております。海外へ持ち出される場合は別途発泡スチロール箱やドライアイスの手配も別料金にて可能です。', en: 'Delivery to other provinces is also possible using Nim Express cold-chain courier, charged at their actual cost. If you plan to take items abroad, styrofoam boxes and dry ice can be arranged for an additional fee.' },
    'guide.item6': { ja: '配送の混み具合により早期に当日の配送受付を締め切る場合が御座います。', en: 'Same-day delivery orders may close earlier than usual depending on how busy we are.' },
    'guide.item7': { ja: 'webサイトからご購入の場合はご購入金額の約1%のポイントが取得でき次回のお買い物の際に1ポイント＝1bahtとしてご利用いただけます。', en: 'Purchases made on the website earn approximately 1% in points, redeemable as 1 point = 1 baht on your next order.' },
    'guide.item7sub': { ja: 'ポイントの有効期限は、<b>最後にお買い物をされた日から<span class="js-point-days">60</span>日間</b>です。<span class="js-point-days">60</span>日間ご利用がない場合、保有しているポイントはすべて失効となります。期限内にお買い物をされると、その日からまた<span class="js-point-days">60</span>日間に延長されます。有効期限はマイページおよび伝票でご確認いただけます。また、ポイントの換金は致しかねます。', en: 'Points are valid for <b><span class="js-point-days">60</span> days from your last purchase</b>. If you do not shop for <span class="js-point-days">60</span> days, all of your points expire. Each purchase made before then extends the period by another <span class="js-point-days">60</span> days. You can check your expiry date on My Page and on your receipt. Points cannot be exchanged for cash.' },
    'guide.item8': { ja: 'タイの国民の祝日及び毎週日曜日、隔週土曜日を定休日とさせて頂いておりますが休日の並びにより変更になる場合がございますので、カレンダーにてご確認くださいませ。', en: 'We are closed on Thai national holidays, every Sunday, and every other Saturday, though this may shift depending on how holidays fall — please check the calendar for details.' },

    // ---- mypage.html ----
    'my.tabLogin': { ja: 'ログイン', en: 'Log in' },
    'my.tabSignup': { ja: '新規登録', en: 'Sign up' },
    'my.emailLabel': { ja: 'メールアドレス', en: 'Email address' },
    'my.passwordLabel': { ja: 'パスワード', en: 'Password' },
    'my.loginBtn': { ja: 'ログイン', en: 'Log in' },
    'my.forgotLink': { ja: 'パスワードをお忘れですか？', en: 'Forgot your password?' },
    'my.forgotHint': { ja: 'ご登録のメールアドレスを入力してください。パスワード再設定用のリンクをお送りします。', en: 'Please enter your registered email address. We will send you a password reset link.' },
    'my.loginFirstTimeTitle': { ja: 'リニューアル後の新サイトを初めてご利用の方へ', en: 'First time on our renewed site?' },
    'my.loginFirstTimeNote': { ja: '以前のサイトのパスワードはお使いいただけません(ブラウザの自動入力も対象外です)。<b>ご注文履歴・ポイントを引き継ぐ場合も、必ず下の「新規登録」から</b>、今までお使いのメールアドレスで新しいパスワードを設定してください。設定後に届くメール内のリンクを押すと、ログインが完了します。<br>引継ぎに不具合がある場合は <a href=\"mailto:orders@saitofoods.com\">orders@saitofoods.com</a> までお問い合わせくださいませ。', en: 'Your old password won\'t work here — even if your browser autofills it. <b>Even if you\'re migrating your order history and points, please use "Sign up" below</b> with the email address you used before to set a new password. Click the link in the confirmation email to finish logging in.<br>If you run into trouble migrating your account, please contact us at <a href=\"mailto:orders@saitofoods.com\">orders@saitofoods.com</a>.' },
    'my.loginFirstTimeLink': { ja: '「新規登録」はこちら →', en: 'Sign up here →' },
    'my.forgotFirstTimeTitle': { ja: 'リニューアル後の新サイトにまだログインしたことが無い方へ', en: 'Never logged in to our renewed site?' },
    'my.forgotFirstTimeNote': { ja: 'こちらのページからはログインできません。<b>ご注文履歴・ポイントを引き継ぐ場合も、必ず「新規登録」から</b>、今までお使いのメールアドレスで新しいパスワードを設定してください。<br>引継ぎに不具合がある場合は <a href=\"mailto:orders@saitofoods.com\">orders@saitofoods.com</a> までお問い合わせくださいませ。', en: 'This page won\'t work for you yet. <b>Even if you\'re migrating your order history and points, please use "Sign up"</b> to set a new password with the email address you used before.<br>If you run into trouble migrating your account, please contact us at <a href=\"mailto:orders@saitofoods.com\">orders@saitofoods.com</a>.' },
    'my.forgotBtn': { ja: '再設定メールを送る', en: 'Send reset email' },
    'my.backToLogin': { ja: 'ログインに戻る', en: 'Back to login' },
    'my.resetHint': { ja: '新しいパスワードを設定してください。', en: 'Please set a new password.' },
    'my.newPasswordLabel': { ja: '新しいパスワード', en: 'New password' },
    'my.passwordConfirmLabel': { ja: 'パスワード(確認)', en: 'Confirm password' },
    'my.resetBtn': { ja: 'パスワードを更新する', en: 'Update password' },
    'my.signupHint': { ja: '新規のお客様は、これからご利用になるメールアドレスを入力してください。以前の旧サイトをご利用だった方は、そのときのメールアドレスで登録すると、ご注文履歴・ポイント残高が引き継がれます。', en: 'New customers: enter the email address you want to use. If you used our previous site, register with the same email address to carry over your order history and points.' },
    'my.pwPlaceholder': { ja: '10文字以上・英数字を混ぜる', en: '10+ characters, mix letters and numbers' },
    'my.pwTooShort': { ja: 'パスワードは6文字以上にしてください(10文字以上で、英字と数字を混ぜるのがおすすめです)。', en: 'Password must be at least 6 characters (10+ characters mixing letters and numbers is recommended).' },
    'my.pwWeak': { ja: 'このパスワードは簡単すぎるため使えません。英字(大文字・小文字)と数字を混ぜた10文字以上にし、よくある並び・お名前・電話番号・誕生日は避けてください。', en: 'This password is too easy to guess. Please use 10+ characters mixing upper/lower-case letters and numbers, and avoid common patterns, names, phone numbers and birthdays.' },
    'my.alreadyRegistered': { ja: 'このメールアドレスはすでに登録されています。「ログイン」からログインしてください。パスワードをお忘れの場合は「パスワードをお忘れですか?」から再設定できます。', en: 'This email address is already registered. Please log in. If you forgot your password, use "Forgot your password?" to reset it.' },
    'my.tooManyRequests': { ja: '短時間に操作が続いたため、一時的に受け付けできません。少し時間をおいてもう一度お試しください。', en: 'Too many attempts. Please wait a little and try again.' },
    'my.icloudNotice': { ja: '⚠️ iCloud(@icloud.com / @me.com / @mac.com)のメールアドレスは、確認メールが届かない場合があります。登録後に表示される画面で、お名前と<b>電話番号</b>を使って、メールなしで手続きできます。', en: '⚠️ Confirmation emails may not reach iCloud addresses (@icloud.com / @me.com / @mac.com). After you sign up, you can finish the process without email by using your name and <b>phone number</b>.' },
    'my.nameRomajiHint': { ja: 'お名前は<b>英字(ローマ字)のみ</b>で入力してください(例: Sato / Taro)。漢字・ひらがな・カタカナ・タイ文字は使えません。', en: 'Please enter your name in <b>English letters only</b> (e.g. Sato / Taro). Japanese or Thai characters cannot be used.' },
    'my.nameRomajiError': { ja: 'お名前は英字(ローマ字)のみで入力してください(例: Sato / Taro)。漢字・ひらがな・カタカナ・タイ文字は使えません。', en: 'Please enter your name in English letters only (e.g. Sato / Taro). Japanese or Thai characters cannot be used.' },
    'my.recoverLink': { ja: 'iCloudメールで確認・再設定メールが届かない方はこちら', en: 'Not receiving emails at your iCloud address? Click here' },
    'my.recoverHint': { ja: 'iCloud(@icloud.com / @me.com / @mac.com)のメールアドレスは、確認メールやパスワード再設定メールが届かないことがあります。ご登録のメールアドレス・お名前・電話番号が当店の登録内容と一致すると、メールなしでお手続きできます。', en: 'Emails may not reach iCloud addresses (@icloud.com / @me.com / @mac.com). If your email address, name and phone number match what we have on file, you can complete the process without email.' },
    'my.recoverPasswordHint': { ja: 'パスワードを忘れた方は、下に新しいパスワードを入力してください(確認だけの方は空欄のままで構いません)。', en: 'If you forgot your password, enter a new one below. If you only need your account confirmed, leave it blank.' },
    'my.recoverBtn': { ja: 'この内容で手続きする', en: 'Submit' },
    'my.recoverNeedAll': { ja: 'メールアドレス・お名前(姓・名)・電話番号をすべて入力してください。', en: 'Please enter your email address, name (family and first) and phone number.' },
    'my.forgotIcloudRedirect': { ja: 'iCloud(@icloud.com / @me.com / @mac.com)のメールアドレスは、再設定メールが届かないため、メールなしのお手続きに切り替えました。下の内容をご入力ください。', en: 'Password reset emails do not reach iCloud addresses (@icloud.com / @me.com / @mac.com), so we switched you to the no-email process. Please fill in the form below.' },
    'my.recoverNotApple': { ja: 'この手続きはiCloud(@icloud.com / @me.com / @mac.com)のメールアドレス専用です。', en: 'This process is only for iCloud addresses (@icloud.com / @me.com / @mac.com).' },
    'my.recoverDone': { ja: '手続きが完了しました。「ログイン」から、登録時のパスワードでログインしてください。', en: 'Done. Please log in with the password you set when you signed up.' },
    'my.recoverDonePassword': { ja: '手続きとパスワードの更新が完了しました。「ログイン」から、新しいパスワードでログインしてください。', en: 'Done. Your password has been updated. Please log in with your new password.' },
    'my.recoverLocked': { ja: '入力の誤りが続いたため、しばらくお手続きできません。1時間ほど経ってからもう一度お試しください。', en: 'Too many unsuccessful attempts. Please try again in about an hour.' },
    'my.recoverManual': { ja: 'ご入力の内容を当店の登録内容と照合できませんでした。こちらで確認してご連絡しますので、orders@saitofoods.com までお知らせいただくか、しばらくお待ちください。', en: 'We could not match the details you entered with our records. We will check and get back to you; you can also contact us at orders@saitofoods.com.' },
    'my.recoverError': { ja: '手続きに失敗しました。時間をおいてもう一度お試しください。', en: 'Something went wrong. Please try again in a little while.' },
    'my.signupTelLabel': { ja: '電話番号(iCloudメールの方は必須)', en: 'Phone number (required for iCloud addresses)' },
    'my.signupTelRequired': { ja: 'iCloudのメールアドレスの方は、電話番号を入力してください(メールなしで手続きする際の本人確認に使います)。', en: 'Please enter your phone number for iCloud addresses (it is used to verify you when finishing without email).' },
    'my.signupIcloudNext': { ja: 'iCloudのメールアドレスは確認メールが届かないことがあります。入力内容を引き継ぎましたので、下の「この内容で手続きする」を押してください。', en: 'Confirmation emails may not reach iCloud addresses. We carried over what you entered; please press "Submit" below.' },
    'my.signupEmailLabel': { ja: 'メールアドレス', en: 'Email address' },
    'my.signupFamilyNameLabel': { ja: 'お名前(姓) / Family Name', en: 'Family Name' },
    'my.signupFirstNameLabel': { ja: 'お名前(名) / First Name', en: 'First Name' },
    'my.signupBtn': { ja: 'パスワードを設定する', en: 'Set password' },
    'my.pointExpiry': { ja: '⏳ ポイントの有効期限: <b>{date}</b><br>最後のお買い物から<span class="js-point-days">60</span>日間ご利用がないと、ポイントはすべて失効します。期限内にお買い物をすると、その日からまた<span class="js-point-days">60</span>日に延長されます。', en: '⏳ Points valid until: <b>{date}</b><br>If you do not shop for <span class="js-point-days">60</span> days after your last purchase, all points expire. Each purchase before then extends the period by another <span class="js-point-days">60</span> days.' },
    'my.pointsLabel': { ja: '保有ポイント / Points Balance', en: 'Points Balance' },
    'my.orderHistoryTitle': { ja: 'ご注文履歴 / Order History', en: 'Order History' },
    'my.loading': { ja: '読み込み中...', en: 'Loading...' },
    'my.accountInfoTitle': { ja: 'アカウント情報 / Account Info', en: 'Account Info' },
    'my.changeBtn': { ja: '変更する', en: 'Change' },
    'my.newEmailLabel': { ja: '新しいメールアドレス', en: 'New email address' },
    'my.emailChangeBtn': { ja: 'メールアドレスを変更する', en: 'Change email address' },
    'my.emailChangeHintPre': { ja: '変更には確認メールが', en: 'A confirmation email will be sent to' },
    'my.emailChangeHintBold': { ja: '新しいメールアドレスと現在のメールアドレスの両方', en: 'both your new and current email addresses' },
    'my.emailChangeHintMid': { ja: 'に届きます。', en: '.' },
    'my.emailChangeHintBold2': { ja: '両方', en: 'Both' },
    'my.emailChangeHintPost': { ja: 'のメール内のリンクをクリックしていただく必要があります(片方だけでは変更が完了しません)。', en: ' emails contain a link that must be clicked to complete the change (clicking only one is not enough).' },
    'my.passwordLabelPlain': { ja: 'パスワード / Password', en: 'Password' },
    'my.newPasswordLabelEn': { ja: '新しいパスワード / New Password', en: 'New Password' },
    'my.passwordConfirmLabelEn': { ja: '新しいパスワード(確認) / Confirm', en: 'Confirm New Password' },
    'my.passwordChangeBtn': { ja: 'パスワードを変更する', en: 'Change password' },
    'my.profileFamilyNameLabel': { ja: 'お名前(姓) / Family Name', en: 'Family Name' },
    'my.profileFirstNameLabel': { ja: 'お名前(名) / First Name', en: 'First Name' },
    'my.telLabel': { ja: '電話番号', en: 'Phone number' },
    'my.smsLabel': { ja: '📱 配達完了SMS', en: '📱 Delivery SMS' },
    'my.smsNone': { ja: 'SMSは受け取らない', en: 'No SMS' },
    'my.smsJa': { ja: '日本語でSMSを受け取る', en: 'Receive SMS in Japanese' },
    'my.smsEn': { ja: 'English でSMSを受け取る', en: 'Receive SMS in English' },
    'my.smsHintOk': { ja: '配達が完了したら、写真付きメールとあわせて、次の番号にSMSでもお知らせします: ', en: 'When your order is delivered, we will also send an SMS (along with the photo email) to: ' },
    'my.smsHintNoNumber': { ja: 'SMSはタイの携帯番号(06・08・09から始まる10桁)にお送りします。上の電話番号に入力して、下の「保存する」ボタンを押すと選べるようになります。', en: 'SMS is sent to Thai mobile numbers (10 digits starting with 06, 08 or 09). Enter your number above and press the save button below to enable it.' },
    'my.smsSaved': { ja: 'SMSの設定を保存しました。', en: 'SMS setting saved.' },
    'my.smsSaveFailed': { ja: 'SMSの設定を保存できませんでした: ', en: 'Could not save the SMS setting: ' },
    'cart.smsBoxTitle': { ja: '📱 配達完了のお知らせをSMSでも受け取りますか?', en: '📱 Get a delivery SMS too?' },
    'cart.smsNoThaiNumber': { ja: 'SMSはタイの携帯番号(06・08・09から始まる10桁)にお送りします。ご希望の方は、マイページで電話番号をご登録ください。', en: 'SMS is sent to Thai mobile numbers (10 digits starting with 06, 08 or 09). To receive it, please register your number in My Page.' },
    'my.address1Label': { ja: '住所1', en: 'Address line 1' },
    'my.address2Label': { ja: '住所2', en: 'Address line 2' },
    'my.areaLabel': { ja: 'エリア / Area', en: 'Area' },
    'my.condoLabel': { ja: 'お住まいのコンドミニアム / Your condominium', en: 'Your condominium' },
    'my.condoHint': { ja: '選んでおくと、ご注文時にコンドミニアムと配送日が自動で選ばれます。一覧にない場合は「選択しない」のままで、ご注文時に「その他」を選んで入力してください。', en: 'Once set, your condominium and delivery day are pre-selected when you order. If yours is not listed, leave this as "Not selected" and choose "Other" when ordering.' },
    'my.areaHint': { ja: '引っ越しされた場合は、こちらも変更してください。配送日・配送方法の判定に使われます。', en: 'If you have moved, please update this too. It is used to determine delivery days and methods.' },
    'my.otherProvinceWarning': { ja: '登録のエリアがOther Provincesのお客様は、他の配送業者の配送料金実費をご請求させて頂きます。予めご了承ください。', en: 'Customers registered under "Other Provinces" will be charged the actual delivery fee from our courier partner. Thank you for your understanding.' },
    'my.taxTitle': { ja: '領収書・TAXインボイス / Tax Invoice', en: 'Tax Invoice' },
    'my.taxNeeded': { ja: '会社情報を登録する(TAXインボイスが必要な場合)', en: 'Register my company information (if I need a tax invoice)' },
    'my.taxHint': { ja: '登録すると、ご注文ごとに当店の経理がTAXインボイスを作成します。不要なご注文のときだけ、注文画面で「TAXインボイス不要」にチェックしてください。', en: 'Once registered, our accounting team will prepare a tax invoice for every order. Tick "No tax invoice" on the order screen only when you do not need one.' },
    'my.taxCompanyLabel': { ja: '会社名 / Company Name', en: 'Company Name' },
    'my.taxAddressLabel': { ja: '会社の住所 / Company Address', en: 'Company Address' },
    'my.taxIdLabel': { ja: '納税者番号(13桁) / Tax ID (13 digits)', en: 'Tax ID (13 digits)' },
    'my.taxBranchLabel': { ja: '本店・支店 / Head Office or Branch', en: 'Head Office or Branch' },
    'my.taxHead': { ja: '本店 / Head Office', en: 'Head Office' },
    'my.taxBranch': { ja: '支店 / Branch', en: 'Branch' },
    'my.taxBranchNoLabel': { ja: '支店番号(5桁) / Branch No. (5 digits)', en: 'Branch No. (5 digits)' },
    'my.taxSaveBtn': { ja: '領収書の情報を保存する', en: 'Save tax invoice information' },
    'my.taxSaved': { ja: '保存しました。', en: 'Saved.' },
    'my.taxAllRequired': { ja: '※ すべての項目が必須です(未入力の場合は保存できません)', en: '* All fields are required (you cannot save with any field left blank).' },
    'my.taxTelNoticeTitle': { ja: '【お願い】会社の電話番号をご登録ください', en: '[Request] Please register your company phone number' },
    'my.taxTelNotice': { ja: 'TAXインボイスの登録情報に、会社の電話番号が必要になりました。下の「領収書・TAXインボイス」欄から電話番号を入力して保存してください。', en: 'A company phone number is now required for your tax invoice information. Please enter it in the "Tax Invoice" section below and save.' },
    'my.taxTelNoticeBtn': { ja: '電話番号を入力する', en: 'Enter phone number' },
    'my.taxTelLabel': { ja: '会社の電話番号 / Company Phone Number', en: 'Company Phone Number' },
    'my.taxErrIncomplete': { ja: '未入力の項目があります(赤枠の項目)。会社名・住所・電話番号・納税者番号・本店/支店をすべて入力してください。', en: 'Some fields are empty (highlighted in red). Please fill in the company name, address, phone number, Tax ID and head office/branch.' },
    'my.taxErrTel': { ja: '電話番号は8〜15桁の数字で入力してください(ハイフン可)。', en: 'Please enter a phone number with 8 to 15 digits (hyphens allowed).' },
    'my.taxErrTaxId': { ja: '納税者番号は13桁の数字で入力してください。', en: 'The Tax ID must be 13 digits.' },
    'my.taxErrBranchNo': { ja: '支店番号を5桁以内の数字で入力してください(例: 00001)。', en: 'Please enter the branch number as digits (e.g. 00001).' },
    'my.taxErrGeneric': { ja: '保存に失敗しました。', en: 'Could not save.' },
    'my.saveProfileBtn': { ja: 'お名前・住所・電話番号を保存する', en: 'Save name, address & phone number' },
    'my.favoritesTitle': { ja: 'お気に入り商品 / Favorite Products', en: 'Favorite Products' },
    'my.favShopBtn': { ja: '🛒 お気に入りをカートで見る / Shop your favorites', en: '🛒 Shop your favorites' },
    'my.favSearchPlaceholder': { ja: '商品名で検索して追加', en: 'Search by product name to add' },
    'my.orderAgainBtn': { ja: '🔁 もう一度注文する / Order again', en: '🔁 Order again' },
    'my.viewReceiptBtn': { ja: '🧾 伝票を見る / View receipt', en: '🧾 View receipt' },
    'my.statusCompleted': { ja: 'お届け完了', en: 'Delivered' },
    'my.statusCancelled': { ja: 'キャンセル済み', en: 'Cancelled' },
    'my.statusDeparted': { ja: '🚴 出発済み', en: '🚴 Out for delivery' },
    'my.statusPending': { ja: '準備中', en: 'Preparing' },
    'my.statusPastDate': { ja: 'ご対応中です', en: 'Processing' },
    'my.statusPaid': { ja: '💰 支払い済み', en: '💰 Paid' },
    'my.paidCancelNote': { ja: 'お支払いが確認できたため、この画面からのキャンセルはできません。キャンセルをご希望の場合はお電話でご連絡ください。 / Payment has been confirmed, so this order can no longer be cancelled here. Please call us if you need to cancel.', en: 'Payment has been confirmed, so this order can no longer be cancelled here. Please call us if you need to cancel.' },
    'my.paymentQr': { ja: 'QR振込み', en: 'QR transfer' },
    'my.paymentCash': { ja: '現金', en: 'Cash' },
    'my.loadMoreBtn': { ja: 'もっと見る / Load more', en: 'Load more' },
    'my.noProductInfo': { ja: '(商品情報なし)', en: '(No product info)' },
    'my.addMoreBtn': { ja: '🎉 まだ間に合います！追加注文する / Still time to add items', en: '🎉 Still time to add items' },
    'my.departedNote': { ja: '配送に出発したため、この画面からの変更はできません。お急ぎの場合はお電話でお問い合わせください。 / The delivery has already departed, so this order can no longer be changed here. Please call us if urgent.', en: 'The delivery has already departed, so this order can no longer be changed here. Please call us if urgent.' },
    'my.preparingNote': { ja: '準備が始まったためこの画面からの変更はできません。配送出発前であればお電話でも対応できる場合があります。 / Preparation has started — this order can no longer be changed here, but a phone call may still work if delivery hasn\'t left yet.', en: 'Preparation has started — this order can no longer be changed here, but a phone call may still work if delivery hasn\'t left yet.' },
    'my.cancelBtn': { ja: '❌ この注文をキャンセルする', en: '❌ Cancel this order' },
    'my.changeScheduleBtn': { ja: '📅 配送日時を変更する / Change date & time', en: '📅 Change date & time' },
    'my.scheduleModalTitle': { ja: '配送日時の変更 / Change delivery date & time', en: 'Change delivery date & time' },
    'my.scheduleModalCancel': { ja: 'キャンセル / Cancel', en: 'Cancel' },
    'my.scheduleModalConfirm': { ja: 'この日時に変更する / Confirm', en: 'Confirm' },
    'my.cancelConfirmMsg': { ja: 'この注文をキャンセルします。よろしいですか？\n使用したポイントがあれば残高に戻ります。', en: 'Cancel this order?\nAny points used will be refunded to your balance.' },
    'my.cancelSuccess': { ja: '注文をキャンセルしました。', en: 'Order cancelled.' },
    'my.cancelFailed': { ja: 'キャンセルに失敗しました', en: 'Cancellation failed' },
    'my.withdrawTitle': { ja: '退会 / Delete Account', en: 'Delete Account' },
    'my.withdrawIntro': { ja: '会員登録を削除(退会)できます。退会すると、同じメールアドレスではログインできなくなります。', en: 'You can delete your membership here. After deleting, you will no longer be able to log in with this email address.' },
    'my.withdrawPoints': { ja: 'お持ちのポイントはすべて失効します。', en: 'All of your points will be forfeited.' },
    'my.withdrawData': { ja: 'お名前・住所・電話番号・メールアドレスなどの個人情報は削除されます。お気に入りも削除されます。', en: 'Your personal information (name, address, phone number, email, etc.) and favorites will be deleted.' },
    'my.withdrawOrders': { ja: '過去のご注文の記録は、経理上の必要から個人が特定できない形で当店に残ります。', en: 'Records of past orders are kept in a form that does not identify you, as required for our accounting.' },
    'my.withdrawBlocked': { ja: '配送前のご注文や、お支払いが済んでいないご注文がある間は退会できません。', en: 'You cannot delete your account while you have an order that has not been delivered yet, or an unpaid order.' },
    'my.withdrawUndo': { ja: '退会は取り消せません。再度ご利用の際は、新規登録をお願いします。', en: 'This cannot be undone. To use our service again, please register as a new member.' },
    'my.withdrawCheck': { ja: '上記を理解したうえで退会します', en: 'I understand the above and want to delete my account' },
    'my.withdrawBtn': { ja: '退会する / Delete my account', en: 'Delete my account' },
    'my.withdrawConfirm': { ja: '本当に退会しますか？\nポイントは失効し、この操作は取り消せません。', en: 'Are you sure you want to delete your account?\nYour points will be forfeited and this cannot be undone.' },
    'my.withdrawDone': { ja: '退会が完了しました。ご利用ありがとうございました。', en: 'Your account has been deleted. Thank you for using Saito Foods.' },
    'my.withdrawDoneTitle': { ja: '退会処理が完了しました', en: 'Your account has been deleted' },
    'my.withdrawDoneBtn': { ja: 'トップページへ / Back to top', en: 'Back to top' },
    'my.withdrawFailed': { ja: '退会できませんでした。お手数ですが当店までご連絡ください。', en: 'Could not delete your account. Please contact us.' },
    'my.withdrawOpenOrder': { ja: '配送前のご注文があるため退会できません。配送完了後、またはキャンセル後にお試しください。', en: 'You have an undelivered order. Please try again after it is delivered or cancelled.' },
    'my.withdrawUnpaid': { ja: 'お支払いが済んでいないご注文があるため退会できません。お手数ですが当店までご連絡ください。', en: 'You have an unpaid order. Please contact us.' },
    'my.withdrawStaff': { ja: 'このアカウントはここから退会できません。', en: 'This account cannot be deleted here.' },
    'my.welcomeSuffix': { ja: '様、いつもありがとうございます。', en: ', thank you for your continued support.' },
    'my.staffLabel': { ja: '担当', en: 'Staff' },
    'my.staffFallback': { ja: '担当者', en: 'Staff member' },
    'my.departedAtLabel': { ja: '出発時刻', en: 'Departed at' },
    'my.statusDelivered': { ja: '✅ お届け完了', en: '✅ Delivered' },
    'my.deliveredAtLabel': { ja: 'お届け時刻', en: 'Delivered at' },
    'my.viewPhotoBtn': { ja: 'お届け写真を見る', en: 'View delivery photo' },
    'my.photoGone': { ja: '写真が見つかりません(保管期間の3か月を過ぎた可能性があります)', en: 'The photo is not available (photos are kept for 3 months).' },
    'my.photoClose': { ja: 'どこかをタップして閉じる', en: 'tap anywhere to close' },

    // ---- cart.html ----
    'cart.navCart': { ja: 'カート / Cart', en: 'Cart' },
    'cart.pageTitle': { ja: 'カート / Cart', en: 'Cart' },
    'cart.weightTag': { ja: '量り売り', en: 'By weight' },
    'cart.empty': { ja: 'カートに商品がありません / Your cart is empty', en: 'Your cart is empty' },
    'cart.loginTitle': { ja: '🔒 ログインしてください / Please log in', en: '🔒 Please log in' },
    'cart.loginHint': { ja: 'ご注文にはログインが必要です。カートの中身はこのまま保持されます。', en: 'You need to log in to place an order. Your cart contents will be kept as-is.' },
    'cart.emailPlaceholder': { ja: 'メールアドレス / Email', en: 'Email' },
    'cart.passwordPlaceholder': { ja: 'パスワード / Password', en: 'Password' },
    'cart.loginBtn': { ja: 'ログイン / Log in', en: 'Log in' },
    'cart.signupHintPre': { ja: 'アカウントをお持ちでない方は', en: 'If you don\'t have an account yet, you can register from' },
    'cart.signupHintLink': { ja: 'マイページ', en: 'My Page' },
    'cart.signupHintPost': { ja: 'から新規登録できます', en: '' },
    'cart.itemsTitle': { ja: '🛒 商品 / Items', en: '🛒 Items' },
    'cart.deliveryTitle': { ja: '🚚 配送日時 / Delivery date & schedule', en: '🚚 Delivery date & schedule' },
    'cart.deliveryDateLabel': { ja: '配送日 / Delivery date', en: 'Delivery date' },
    'cart.timeSlotLabel': { ja: '時間帯 / Time slot', en: 'Time slot' },
    'cart.closedNote': { ja: '※ 日曜定休 / Closed Sundays　・　土曜は午前のみ / Saturdays: morning only', en: '※ Closed Sundays　・　Saturdays: morning only' },
    'cart.srirachaDateLabel': { ja: '配送日 / Delivery date(火曜日または木曜日)', en: 'Delivery date (Tuesday or Thursday)' },
    'cart.condoLabel': { ja: 'コンドミニアム / Condominium', en: 'Condominium' },
    'cart.condoOtherPlaceholder': { ja: 'コンドミニアム名を入力してください', en: 'Please enter your condominium name' },
    'cart.srirachaNote': { ja: '※ シラチャエリアは時間指定不可・配送順に順次お届けします(注文確定後、車両位置情報のご案内をいたします)', en: '※ Sriracha area: no time selection — delivered in order (vehicle tracking info provided after order confirmation)' },
    'cart.pattayaNote': { ja: '※ パタヤは月1回設定された配送日のみご注文いただけます(注文確定後、車両位置情報のご案内をいたします)', en: '※ Pattaya: orders only accepted on the one scheduled delivery day per month (vehicle tracking info provided after order confirmation)' },
    'cart.shippingTitle': { ja: '💰 配送料について / Shipping fee', en: '💰 Shipping fee' },
    'cart.couponLabel': { ja: 'クーポンコード / Coupon code', en: 'Coupon code' },
    'cart.applyBtn': { ja: '適用 / Apply', en: 'Apply' },
    'cart.usePointsLabel': { ja: 'ポイントを使う / Use points', en: 'Use points' },
    'cart.usePointsCheckbox': { ja: '今回の注文でポイントを使う / Use points on this order', en: 'Use points on this order' },
    'cart.pointsAmountLabel': { ja: '使用ポイント数 / Amount to use', en: 'Amount to use' },
    'cart.pointsHint': { ja: 'チェックを入れると残高が自動で入力されます。数量を減らせば一部だけ使うことも可能です。', en: 'Checking the box fills in your full balance — lower the number if you\'d rather use only part of it. 1 pt = ฿1 discount.' },
    'cart.originalSubtotal': { ja: '元のご注文小計 / Original order subtotal', en: 'Original order subtotal' },
    'cart.subtotal': { ja: '小計 / Subtotal', en: 'Subtotal' },
    'cart.shippingRow': { ja: '配送料 / Shipping', en: 'Shipping' },
    'cart.discountRow': { ja: '割引 / Discount', en: 'Discount' },
    'cart.pointsUsedRow': { ja: 'ポイント利用 / Points used', en: 'Points used' },
    'cart.total': { ja: '合計 / Total', en: 'Total' },
    'cart.grandTotal': { ja: '総合計(元のご注文+今回追加分) / Grand total (original + additional)', en: 'Grand total (original + additional)' },
    'cart.weightNote': { ja: '※ 量り売り商品は単価×数量の目安金額で合計に含まれます。実際の金額は重量確定後に確定します(送料は注文時点で決まったものが適用され、後から追加請求されることはありません)', en: '※ Weight-based items are included at an estimated price (unit price × quantity). The final amount is confirmed once the actual weight is set (the shipping fee is fixed at order time and never billed again later).' },
    'cart.paymentTitle': { ja: '💳 支払い方法 / Payment method', en: '💳 Payment method' },
    'cart.payQrLabel': { ja: '📱 QRコード決済および銀行振込 / QR payment & Bank transfer', en: '📱 QR payment & Bank transfer' },
    'cart.payQrSub': { ja: 'ご注文確定後、QRコード(PromptPay)と送金用ページ(銀行口座も表示)をご案内します', en: 'After you confirm your order, you will see a PromptPay QR code and a payment page that also shows our bank account' },
    'cart.payTransferLabel': { ja: '🏦 銀行振込 / Bank transfer', en: '🏦 Bank transfer' },
    'cart.payTransferSub': { ja: 'SCB口座へお振込み', en: 'Transfer to our SCB account' },
    'cart.payCodLabel': { ja: '💵 代金引換 / Cash on delivery', en: '💵 Cash on delivery' },
    'cart.payCodSub': { ja: '配達員にお支払い', en: 'Pay the driver on delivery' },
    'cart.bankNote': { ja: '※ ご注文確定後、スリップアップロード用リンクが表示されます', en: '※ A slip upload link will be shown after you confirm your order' },
    'cart.codNote': { ja: '配達時に配達員へ直接お支払いください。おつりは必ず準備してお伺いします。', en: 'Please pay the driver directly at delivery. We will always bring correct change.' },
    'cart.deliveryOptsLabel': { ja: '配送に関するご希望 / Delivery preferences', en: 'Delivery preferences' },
    'cart.optLeaveAtTable': { ja: '置き配希望(デリバリー用テーブルに置いてください) / Leave at delivery table', en: 'Leave at delivery table' },
    'cart.optNoContact': { ja: '到着時のご連絡は不要です / No need to call on arrival', en: 'No need to call on arrival' },
    'cart.leaveTitle': { ja: 'お受け取り方法 / How would you like to receive your order?', en: 'How would you like to receive your order?' },
    'cart.pickupBadge': { ja: '🏪 店舗受け取り', en: '🏪 Store pickup' },
    'cart.pickupText': { ja: 'ご指定の日時に店舗へお越しください。送料・最低購入金額なし(ポイントの利用・付与はできません) / Pick up at our store at your chosen time. No shipping fee, no minimum order (points cannot be used or earned)', en: 'Pick up at our store at your chosen time. No shipping fee, no minimum order (points cannot be used or earned)' },
    'cart.pickupFree': { ja: '🎉 店舗受け取りは送料が無料になります(最低購入金額もありません)。 / Store pickup has NO shipping fee (and no minimum order).', en: '🎉 Store pickup has NO shipping fee (and no minimum order).' },
    'cart.pickupNoPoints': { ja: '⚠️ 店舗受け取りのご注文には、ポイントは付きません(ポイントのご利用もできません)。 / Points are NOT earned on store pickup orders (and points cannot be used).', en: '⚠️ Points are NOT earned on store pickup orders (and points cannot be used).' },
    'cart.pickupOtherText': { ja: '店舗での受け取りをご希望の方はこちら。ご指定の日時に店舗へお越しください。送料・最低購入金額なし。 / If you would like to pick up at our store, check here. No shipping fee, no minimum order.', en: 'If you would like to pick up at our store, check here. No shipping fee, no minimum order.' },
    'cart.pickupNote': { ja: '下の「受け取り日時」でお越しになる日時をお選びください。お支払いは店頭、または事前のQR・銀行振込のどちらでも可能です。 / Please choose the date and time you will come to the store below. You can pay at the store, or in advance by QR / bank transfer.', en: 'Please choose the date and time you will come to the store below. You can pay at the store, or in advance by QR / bank transfer.' },
    'cart.pickupMapLink': { ja: '📍 店舗の地図を開く / Open store map', en: '📍 Open store map' },
    'cart.pickupTitle': { ja: '🏪 受け取り日時 / Pickup date & time', en: '🏪 Pickup date & time' },
    'cart.pickupDateLabel': { ja: '受け取り日 / Pickup date', en: 'Pickup date' },
    'cart.pickupTimeLabel': { ja: '受け取り時間帯 / Pickup time', en: 'Pickup time' },
    'cart.payStoreLabel': { ja: '🏪 店頭でお支払い / Pay at the store', en: '🏪 Pay at the store' },
    'cart.payStoreSub': { ja: 'お受け取りの際に店頭で', en: 'Pay when you pick up' },
    'cart.storeNote': { ja: 'お受け取りの際に、店頭でお支払いください。 / Please pay at the store when you pick up your order.', en: 'Please pay at the store when you pick up your order.' },
    'cart.leaveNoneBadge': { ja: '🤝 お荷物を手渡し', en: '🤝 Hand delivery' },
    'cart.leaveNone': { ja: '置き配しない(直接お渡し) / No — hand it to me', en: 'No — hand it to me' },
    'cart.leaveCallBadge': { ja: '📞 置き配で電話連絡', en: '📞 Leave at table + we call you' },
    'cart.leaveCallText': { ja: '置き配OK。到着したらお電話にてご連絡します。配達完了後に写真付きのメールもお送りします(ご希望の方には、SMSでもお知らせします) / Leave at the table. We will call you when we arrive. After delivery, we will also email you a photo (and send an SMS too, if you choose to receive one)', en: 'Leave at the table. We will call you when we arrive. After delivery, we will also email you a photo (and send an SMS too, if you choose to receive one)' },
    'cart.leaveNoCallBadge': { ja: '🔕 置き配で電話連絡不要', en: '🔕 Leave at table, no call needed' },
    'cart.leaveNoCallText': { ja: '置き配OK。到着時のお電話でのご連絡はいたしません。そのため、必ずお届け前にお代金のお振込み(QR・銀行振込)をお済ませのうえ、スリップのアップロードをお願いいたします。スリップのアップロードが確認できない場合は、お荷物をお持ち帰りすることがあります。お届け後に、お荷物の写真つきメールでお知らせします(ご希望の方には、SMSでもお知らせします) / Leave at the table. We will NOT call you on arrival, so please be sure to pay in advance (QR / bank transfer) before delivery and upload your payment slip. If we cannot confirm your slip upload, we may take the items back. After delivery, we will notify you by email with a photo of your items (and by SMS too, if you choose to receive one)', en: 'Leave at the table. We will NOT call you on arrival, so please be sure to pay in advance (QR / bank transfer) before delivery and upload your payment slip. If we cannot confirm your slip upload, we may take the items back. After delivery, we will notify you by email with a photo of your items (and by SMS too, if you choose to receive one)' },
    'cart.optLeaveAtFront': { ja: 'フロント(管理人室)に預けてください / Leave with front desk', en: 'Leave with front desk' },
    'cart.optPaymentAtFront': { ja: '代金はフロントに預けてあります / Payment left with front desk', en: 'Payment left with front desk' },
    'cart.taxSkip': { ja: 'この注文はTAXインボイス不要 / No tax invoice for this order', en: 'No tax invoice for this order' },
    'cart.taxAutoNote': { ja: '🧾 ご登録の会社情報でTAXインボイスを作成します。不要な場合だけチェックしてください。 / We will prepare a tax invoice with your registered company information. Tick the box only if you do not need one.', en: '🧾 We will prepare a tax invoice with your registered company information. Tick the box only if you do not need one.' },
    'cart.taxSaveFailed': { ja: '⚠️ 「TAXインボイス不要」を保存できませんでした。お手数ですが、店舗までご連絡ください。', en: '⚠️ We could not save your "no tax invoice" choice. Please contact us.' },
    'cart.optSms': { ja: '配達完了をSMSでも受け取る(写真付きメールとあわせてお知らせします) / Also notify me by SMS when delivered', en: 'Also notify me by SMS when delivered (we will email you a photo too)' },
    'cart.optNoChange': { ja: 'ちょうどお支払いします(お釣りの準備は不要です) / I will pay the exact amount (no need to bring change)', en: 'I will pay the exact amount (no need to bring change)' },
    'cart.commentLabel': { ja: '備考 / Comment', en: 'Comment' },
    'cart.commentPlaceholder': { ja: '例: 玄関前に置いてください', en: 'e.g. Please leave it by the front door' },
    'cart.translateHint': { ja: '日本語のままでも大丈夫です。配送スタッフに直接伝わりやすくしたい場合は、お好みで「タイ語に翻訳」をお試しください(翻訳は必須ではありません)。', en: 'Japanese is fine as-is. If you\'d like it to come across more clearly to our delivery staff, feel free to try "Translate to Thai" — it\'s completely optional.' },
    'cart.translateBtn': { ja: '🇹🇭 タイ語に翻訳', en: '🇹🇭 Translate to Thai' },
    'cart.translateUndoBtn': { ja: '元の日本語に戻す', en: 'Revert to Japanese' },
    'cart.placeOrderBtn': { ja: '注文を確定する / Place order', en: 'Place order' },
    'cart.successTitle': { ja: 'ご注文ありがとうございます！ / Order placed!', en: 'Order placed!' },
    'cart.qrCaption': { ja: 'PromptPay QR —', en: 'PromptPay QR —' },
    'cart.copyBtn': { ja: 'コピー / Copy', en: 'Copy' },
    'cart.slipOpenBtn': { ja: '📤 スリップを送る / Send payment slip', en: '📤 Send payment slip' },
    'cart.slipOpenNote': { ja: 'お支払い後、このボタンからスリップ(スクリーンショット)をお送りください。ご注文確認メールにも同じリンクがあります。 / After paying, tap this button to send your slip screenshot. The same link is also in your order confirmation email.', en: 'After paying, tap this button to send your slip screenshot. The same link is also in your order confirmation email.' },
    'my.paymentModalSlipOpenBtn': { ja: '📤 スリップを送る / Send payment slip', en: '📤 Send payment slip' },
    'my.paymentModalSlipNote': { ja: 'お支払い後、下のボタンからスリップ(スクリーンショット)をお送りください / After paying, tap the button below to send your slip screenshot', en: 'After paying, tap the button below to send your slip screenshot' },
    'cart.gpsTitle': { ja: '🚚 配送車両の位置情報 / Vehicle tracking', en: '🚚 Vehicle tracking' },
    'cart.gpsNote1': { ja: '配送日の朝、下記リンクから配送車両の現在地をご確認いただけます。', en: 'On the morning of delivery, you can check the vehicle\'s current location via the link below.' },
    'cart.gpsUsernameLabel': { ja: 'ユーザー名 / Username', en: 'Username' },
    'cart.gpsPasswordLabel': { ja: 'パスワード / Password', en: 'Password' },
    'cart.gpsAppNote': { ja: '※ スマホアプリ「sinotrack pro」でも同じ情報でログインできます', en: '※ You can also log in with the same info in the "sinotrack pro" mobile app' },
    'cart.viewReceiptBtn': { ja: '🧾 伝票を表示・印刷する / View & print receipt', en: '🧾 View & print receipt' },
    'cart.backToProductsBtn': { ja: '商品一覧に戻る / Back to products', en: 'Back to products' },
    'cart.addtoTitle': { ja: '➕ 追加注文 / Additional order', en: '➕ Additional order' },
    'cart.addtoBrowseBtn': { ja: '🛒 追加する商品を選ぶ / Browse products to add', en: '🛒 Browse products to add' },
    'cart.addtoExitLink': { ja: '追加注文モードをやめて通常のご注文に戻る / Exit add-on mode', en: 'Exit add-on mode' },
    'cart.addtoOriginalTitle': { ja: '📦 元のご注文内容(確定済み・変更不可) / Original order (already confirmed)', en: '📦 Original order (already confirmed)' },
    'plist.addtoModeText': { ja: '追加注文モード中です。選んだ商品はカートで元のご注文に追加されます。', en: 'You are in add-on mode. Items you select will be added to your original order in the cart.' },
    'plist.addtoModeCartLink': { ja: 'カートを見る → / View cart →', en: 'View cart →' },
  };

  function getLang() {
    return localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'ja';
  }

  function setLang(lang) {
    localStorage.setItem(LANG_KEY, lang === 'en' ? 'en' : 'ja');
  }

  function textFor(key) {
    var entry = DICT[key];
    if (!entry) return null;
    var lang = getLang();
    var txt = entry[lang] || entry.ja || '';
    return txt.replace(/\{FREE\}/g, shipVal('free', 500)).replace(/\{FEE\}/g, shipVal('fee', 100));
  }

  // Settingsの無料配送金額/配送料(index.htmlがSupabaseから読み込んで window.saitoShip に入れる)。
  // 読み込み前・失敗時は前回の値(localStorage)、なければ既定値を使う。
  function shipVal(name, def) {
    var v = window.saitoShip && window.saitoShip[name];
    if (v == null) {
      try { v = localStorage.getItem('saitofoods_ship_' + name); } catch (e) {}
    }
    v = parseFloat(v);
    return isFinite(v) && v >= 0 ? String(v) : String(def);
  }

  function apply() {
    var lang = getLang();
    document.documentElement.lang = lang === 'en' ? 'en' : 'ja';

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var val = textFor(key);
      if (val !== null) el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      var val = textFor(key);
      if (val !== null) el.innerHTML = val;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      var val = textFor(key);
      if (val !== null) el.placeholder = val;
    });

    var btn = document.getElementById('lang-toggle-btn');
    if (btn) btn.textContent = lang === 'ja' ? 'EN' : '日本語';

    document.dispatchEvent(new CustomEvent('saitofoods-langchange', { detail: { lang: lang } }));
  }

  function toggle() {
    setLang(getLang() === 'ja' ? 'en' : 'ja');
    apply();
  }

  window.i18nApply = apply;
  window.i18nToggle = toggle;
  window.i18nGetLang = getLang;
  window.i18nText = textFor;

  // {FREE}/{FEE} を使う表記があるページだけ、Settingsの値をSupabaseから読み込んで反映する
  function loadShipSettings() {
    var used = false;
    document.querySelectorAll('[data-i18n],[data-i18n-html]').forEach(function (el) {
      var e = DICT[el.getAttribute('data-i18n') || el.getAttribute('data-i18n-html')];
      if (e && /\{(FREE|FEE)\}/.test((e.ja || '') + (e.en || ''))) used = true;
    });
    if (!used) return;
    var url = 'https://sdjgmgyghnlpqydrnllj.supabase.co';
    var key = 'sb_publishable_GzbK9P2cp7FPFxrnyBjVug_IMCbjOpk';
    fetch(url + '/rest/v1/settings?select=key,value&key=in.(min_order_free_shipping,shipping_fee_amount)', {
      headers: { apikey: key, Authorization: 'Bearer ' + key }
    }).then(function (r) { return r.ok ? r.json() : []; }).then(function (rows) {
      window.saitoShip = window.saitoShip || {};
      rows.forEach(function (r) {
        var v = parseFloat(r.value);
        if (!isFinite(v) || v < 0) return;
        var name = r.key === 'min_order_free_shipping' ? 'free' : r.key === 'shipping_fee_amount' ? 'fee' : null;
        if (!name) return;
        window.saitoShip[name] = v;
        try { localStorage.setItem('saitofoods_ship_' + name, v); } catch (e) {}
      });
      apply();
    }).catch(function (e) { console.warn('shipping settings load failed', e); });
  }

  document.addEventListener('DOMContentLoaded', function () { apply(); loadShipSettings(); });
})();
