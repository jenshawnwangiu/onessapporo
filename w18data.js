/* 北狐之宿 ONE’s SAPPORO — shared data for the website and the admin console.
   Message templates copied from each room's YCS automation settings (Dec 2026). */
(function(){
const PHONE='080-6061-6347';
const ROOMS=[
 {id:'201',pid:87098143,b:'Daiko BL',f:2,g:2},{id:'202',pid:87243656,b:'Daiko BL',f:2,g:2},{id:'203',pid:87243650,b:'Daiko BL',f:2,g:2},
 {id:'502',pid:90309456,b:"ONE’s SAPPORO",f:5,g:2},{id:'503',pid:91226122,b:"ONE’s SAPPORO",f:5,g:2},{id:'601',pid:90309542,b:"ONE’s SAPPORO",f:6,g:2},
 {id:'702',pid:87243661,b:'Daiko BL',f:7,g:5}];
const nm=r=>`${r.b} ${r.id}`;
// Fox theme: each room has its own Ezo red fox (キタキツネ); 702 has a pair.
const FOX={
'201':{img:['fox_201'],n:{zh:'琥珀',ja:'コハク',en:'Kohaku',ko:'코하쿠'},r:'Kohaku',l:{zh:'琥珀色的眼睛，第一眼就讓人記住。',ja:'琥珀色の瞳、一度見たら忘れられない。',en:'Amber eyes you won\'t forget.',ko:'한번 보면 잊을 수 없는 호박색 눈동자.'}},
'202':{img:['fox_202'],n:{zh:'紅葉',ja:'モミジ',en:'Momiji',ko:'모미지'},r:'Momiji',l:{zh:'喜歡坐在紅葉前看風景。',ja:'紅葉の前で景色を眺めるのが好き。',en:'Likes to sit and watch the autumn leaves.',ko:'단풍 앞에 앉아 풍경 보는 걸 좋아해요.'}},
'203':{img:['fox_203b'],n:{zh:'芒草',ja:'ススキ',en:'Susuki',ko:'스스키'},r:'Susuki',l:{zh:'安靜地穿過芒草叢，在草地裡等你回家。',ja:'ススキの原をそっと歩き、帰りを待つ。',en:'Slips quietly through the tall grass, waiting for you.',ko:'억새 사이를 조용히 지나 풀밭에서 당신을 기다려요.'}},
'502':{img:['fox_502'],n:{zh:'哈欠',ja:'アクビ',en:'Akubi',ko:'아쿠비'},r:'Akubi',l:{zh:'最愛睡覺，看著牠就想打哈欠。',ja:'寝るのが大好き、見ているとあくびがうつる。',en:'Loves naps — its yawns are contagious.',ko:'낮잠을 제일 좋아해요. 보고 있으면 하품이 옮아요.'}},
'503':{img:['fox_503'],n:{zh:'黃豆粉',ja:'キナコ',en:'Kinako',ko:'키나코'},r:'Kinako',l:{zh:'用溫柔的眼神迎接你，是 ONE’s SAPPORO 的招牌。',ja:'まっすぐな瞳でお出迎え、ONE’s SAPPOROの看板狐。',en:'Greets you eye to eye — the face of ONE’s SAPPORO.',ko:'똑바른 눈빛으로 맞아 주는 ONE’s SAPPORO의 간판 여우.'}},
'601':{img:['fox_601'],n:{zh:'疾風',ja:'ハヤテ',en:'Hayate',ko:'하야테'},r:'Hayate',l:{zh:'眼神專注，動作最快。',ja:'まなざし鋭く、いちばん素早い。',en:'Sharp-eyed and the quickest of all.',ko:'눈빛이 날카롭고 가장 재빨라요.'}},
'702':{img:['fox_702a','fox_702b'],n:{zh:'若葉與青葉',ja:'ワカバとアオバ',en:'Wakaba & Aoba',ko:'와카바와 아오바'},r:'Wakaba & Aoba',l:{zh:'一對夏天的好朋友，住在最寬敞的 702。',ja:'夏の仲良しペア、いちばん広い702に住んでいます。',en:'A pair of summer friends in our largest suite.',ko:'가장 넓은 702에 사는 여름의 단짝 한 쌍.'}}};

// type: 'sched' = scheduled message, 'auto' = automatic reply to a guest request; kw = words that trigger it on the website
const BASE=[
{k:'BOOKING',type:'sched',when:'訂房當天',title:'1 予約確認・名簿登録のお願い / Booking confirmed',
 ja:r=>`この度はご予約いただきありがとうございます。当施設はセルフチェックイン方式です。ご宿泊者全員の情報を確認した後、チェックイン前に鍵の受け取り方法（ドアの開け方）をご案内いたします。\n\n【宿泊者情報のご登録（必須）】\n法令により、ご宿泊者全員の「氏名・住所・職業」が必要です。チェックインまでに本メッセージでお送りください。住所が日本国外の方はパスポート画像（顔写真と番号のページ全体）もお送りください。全員の情報を確認でき次第、入室のご案内をお送りします。\n【チェックイン】午後3時から（アーリーチェックイン不可）\n【チェックアウト】午前10時まで（レイトチェックアウト不可）。鍵は${r.id}番の郵便受けへご返却ください。\n【荷物】チェックイン前・チェックアウト後のお預かりはできません。\n【駐車場】専用駐車場はございません。近隣のコインパーキングをご利用ください。\n【お願い】建物入口・階段付近で留まらないでください。入口横のテナントは当館と無関係です。\n\n〒060-0001 北海道札幌市中央区北1条西19丁目1-17`,
 en:r=>`Thank you for your booking. This is a self check-in property. Once we have received all required guest information, we will tell you how to get the key and open the door before your check-in.\n\n[Guest registration - required]\nJapanese law requires the full name, address and occupation of EVERY guest. Please send them through this message before check-in. Guests living outside Japan must also send a passport photo (the full page with photo and number). We will send the entry instructions once everyone's details are confirmed.\n[Check-in] from 3:00 PM (no early check-in)\n[Check-out] by 10:00 AM (no late check-out). Return the key to mailbox ${r.id}.\n[Luggage] We cannot store luggage before check-in or after check-out.\n[Parking] No on-site parking; please use nearby coin parking.\n[Please note] Do not wait at the building entrance or stairs. The shop next to the entrance is not related to us.\n\nKita 1-jo Nishi 19-chome 1-17, Chuo-ku, Sapporo 060-0001`,
 zh:r=>`感謝您的預訂。本住宿為自助入住，在獲取住宿者所有相關資訊之後，會在貴賓入住前告知門鎖開啟之取得方式。\n\n【住宿者資料登記（必填）】\n依日本法令規定，需提供所有住宿者的「姓名、地址、職業」。請於入住前透過本訊息傳送。居住於日本境外的住客，另請提供護照照片（含大頭照及護照號碼的整頁）。確認全員資料後，我們將傳送入住說明。\n【入住】下午3點起（恕無法提早入住）\n【退房】上午10點前（恕無法延遲退房）。請將鑰匙歸還至 ${r.id} 號信箱。\n【行李】入住前及退房後無法寄放行李。\n【停車】本館無專用停車場，請利用附近的投幣式停車場。\n【注意事項】請勿在建築物入口或樓梯附近逗留。入口旁的店家與本館無關。\n\n〒060-0001 北海道札幌市中央區北1條西19丁目1-17`},
{k:'PRE2',type:'sched',when:'入住 2 天前',title:'2 宿泊2日前・名簿の確認 / Pre-arrival reminder',
 ja:r=>`ご宿泊日が近づいてまいりました。札幌でお待ちしております。\nまだご宿泊者全員の情報（氏名・住所・職業、日本国外にお住まいの方はパスポート画像）をお送りいただいていない場合は、本メッセージにてお送りください。法令により、全員の情報を確認できるまで入室のご案内ができません。\nすでにお送りいただいた方は、入室のご案内をお待ちください。\nチェックインは午後3時からです。建物入口付近でお待ちにならないようお願いいたします。`,
 en:r=>`Your stay is coming up soon — we look forward to welcoming you to Sapporo!\nIf you have not yet sent the full name, address and occupation of every guest (plus a passport photo for guests living outside Japan), please send them through this message. By law we can only send the entry instructions after all guest details are confirmed.\nIf you have already sent them, please wait for our entry instructions.\nCheck-in is from 3:00 PM. Please do not wait at the building entrance.`,
 zh:r=>`您的入住日期即將到來，我們在札幌期待您的光臨！\n若您尚未提供所有住宿者的資料（姓名、地址、職業；居住於日本境外者另需護照照片），請透過本訊息傳送。依法令規定，須確認全員資料後才能傳送入住說明。\n若您已傳送，請靜候我們的入住說明。\n入住時間為下午3點起，請勿在建築物入口附近等候。`},
{k:'OUTDAY',type:'sched',when:'退房當天',title:'3 チェックアウト案内 / Check-out guide',
 ja:r=>`ご宿泊いただきありがとうございました。チェックアウトのご案内です。\n・午前10時までにチェックアウトをお願いいたします。\n・鍵は${r.id}番の郵便受けへご返却ください。\n・お忘れ物がないか、窓・玄関の戸締りをご確認ください。ゴミはお部屋に置いたままで構いません。\n・お忘れ物は約1ヶ月保管し、着払い（日本国内のみ）でご返送いたします。\nまたのお越しを心よりお待ちしております。`,
 en:r=>`Thank you for staying with us. Check-out guide:\n- Please check out by 10:00 AM.\n- Return the key to mailbox ${r.id}.\n- Please check for belongings and lock the windows and door. You may leave the trash in the room.\n- Lost items are kept for about one month and can be sent cash-on-delivery within Japan only.\nWe hope to welcome you again!`,
 zh:r=>`感謝您的入住，以下為退房說明：\n・請於上午10點前退房。\n・請將鑰匙歸還至 ${r.id} 號信箱。\n・請確認是否有遺留物品，並鎖好窗戶與大門。垃圾可直接留在房內。\n・遺失物品將保管約1個月，可以貨到付款方式寄回（僅限日本國內）。\n期待您再次光臨！`},
{k:'REVIEW',type:'sched',when:'退房隔天',title:'4 退房翌日・お礼とレビュー依頼 / Thank you & review',
 ja:r=>`このたびは当館をご利用いただき誠にありがとうございました。札幌でのご滞在はいかがでしたでしょうか。\nよろしければ、ご感想をお寄せいただけますと大変励みになります。いただいたご意見は今後の改善に役立ててまいります。\nまたのお越しを心よりお待ちしております。`,
 en:r=>`Thank you very much for staying with us. We hope you enjoyed your time in Sapporo!\nIf you have a moment, we would be grateful for a review — your feedback helps us improve.\nWe look forward to welcoming you again.`,
 zh:r=>`感謝您這次的入住！若方便的話，歡迎留下您的評價，您的意見是我們進步的動力，期待再次為您服務。`},
{k:'ARRIVAL',type:'auto',title:'到着時間の確認',kw:'도착|抵達|到着|arriv|幾點到|何時',
 ja:r=>`ご連絡ありがとうございます。ご到着予定時刻を承りました。\nチェックインは午後3時からです（セルフチェックインのため、遅いお時間のご到着でも問題ございません）。\nご宿泊者全員の情報（氏名・住所・職業、日本国外にお住まいの方はパスポート画像）を確認でき次第、入室のご案内をお送りします。まだの方は本メッセージにてお送りください。`,
 en:r=>`Thank you — we have noted your expected arrival time.\nCheck-in is from 3:00 PM (self check-in, so a late arrival is no problem).\nWe will send the entry instructions once we have confirmed the full name, address and occupation of every guest (plus a passport photo for guests living outside Japan). If you haven't sent them yet, please do so through this message.`,
 zh:r=>`感謝您的訊息，已收到您的預計抵達時間。\n入住時間為下午3點起（自助入住，較晚抵達也沒問題）。\n確認所有住宿者的資料（姓名、地址、職業；居住於日本境外者另需護照照片）後，我們將傳送入住說明。若尚未提供，請透過本訊息傳送。`},
{k:'EARLY',type:'auto',title:'アーリーチェックイン希望',kw:'일찍|얼리|早|early|アーリー',
 ja:r=>`お問い合わせありがとうございます。チェックインは午後3時からとなっております。\n清掃状況により少し早めにご案内できる場合もございますが、確約はできかねます。前日までに改めてご連絡いたします。なお、チェックイン前のお荷物のお預かりはできませんので、駅のコインロッカーをご利用ください。\n※ご宿泊者全員の情報確認が完了していることが条件です。`,
 en:r=>`Thank you for your request. Check-in is from 3:00 PM. Depending on cleaning we may be able to let you in a little earlier, but we cannot guarantee it — we will let you know by the day before. We cannot store luggage before check-in; please use station coin lockers. (All guest registration must be completed first.)`,
 zh:r=>`感謝詢問。入住時間為下午 3 點起，視清潔狀況有時可稍微提早，但無法保證，我們會在前一天再通知您。入住前無法寄放行李，請利用車站置物櫃。（需先完成全員資料登記）`},
{k:'CHECKOUT',type:'auto',title:'チェックアウト時間リクエスト',kw:'체크아웃|退房|チェックアウト|check.?out',
 ja:r=>`ご連絡ありがとうございます。チェックアウトは午前10時までに、鍵を${r.id}番の郵便受けへ入れていただくだけで完了です。お忘れ物のないようご確認ください。\nこのたびはご利用いただき誠にありがとうございました。お気をつけてご出発ください。またのお越しをお待ちしております。`,
 en:r=>`Thank you for your message. To check out, simply put the key back into mailbox ${r.id} by 10:00 AM. Please make sure you haven't left anything behind.\nThank you for staying with us — have a safe trip, and we hope to welcome you again!`,
 zh:r=>`感謝您的訊息。只要在上午10點前將鑰匙放回 ${r.id} 號信箱即完成退房，請確認是否有遺留物品。\n感謝您這次的入住，祝您旅途平安，期待再次為您服務！`},
{k:'LATE',type:'auto',title:'レイトチェックアウト希望',kw:'레이트|늦게 체크아웃|延遲|晚.{0,3}退|late|レイト',
 ja:r=>`お問い合わせありがとうございます。申し訳ございませんが、次のお客様のための清掃がございますため、レイトチェックアウトはお受けできかねます。午前10時までのご退出をお願いいたします。チェックアウト後のお荷物のお預かりもできませんので、駅のコインロッカーをご利用ください。`,
 en:r=>`Thank you for your request. We're sorry, but late check-out is not possible because cleaning is scheduled for the next guests. Please check out by 10:00 AM. We also cannot store luggage after check-out; please use station coin lockers.`,
 zh:r=>`感謝詢問。很抱歉，因需為下一組客人清潔，無法延遲退房，請於上午 10 點前退房；退房後也無法寄放行李，請利用車站置物櫃。`},
{k:'BED',type:'auto',title:'ベッドのご希望',kw:'침대|床|ベッド|bed',
 ja:r=>r.id==='702'?`お問い合わせありがとうございます。702号室にはダブルベッド1台、シングルベッド2台、折りたたみベッド1台がございます（折りたたみベッドは寝室のクローゼット内）。`:`お問い合わせありがとうございます。${nm(r)}のベッドはシングルベッド2台となっております（ダブルベッドはございません）。ご了承ください。`,
 en:r=>r.id==='702'?`Thank you for asking. Room 702 has one double bed, two single beds and one folding bed (stored in the bedroom closet).`:`Thank you for your request. ${nm(r)} has two single beds (no double bed). Thank you for your understanding.`,
 zh:r=>r.id==='702'?`感謝詢問。702 號房有 1 張雙人床、2 張單人床，以及 1 張折疊床（放在臥室衣櫃內）。`:`感謝詢問。${nm(r)} 的床型為 2 張單人床（沒有雙人床），敬請見諒。`},
{k:'BABY',type:'auto',title:'ベビーベッドなし',kw:'아기|유아|嬰兒|ベビー|baby|cot|crib',
 ja:r=>`お問い合わせありがとうございます。申し訳ございませんが、当館ではベビーベッドのご用意がございません。ご不便をおかけしますが、ご了承ください。`,
 en:r=>`Thank you for your request. We're sorry, but we do not have baby cots available. Thank you for your understanding.`,
 zh:r=>`感謝詢問。很抱歉，本住宿沒有提供嬰兒床，敬請見諒。`},
{k:'SMOKE',type:'auto',title:'喫煙ルーム希望（全館禁煙）',kw:'흡연|담배|菸|煙|smok|タバコ',
 ja:r=>`お問い合わせありがとうございます。申し訳ございませんが、当館は全室・建物内すべて禁煙です。室内やベランダでの喫煙が確認された場合は、清掃費用を請求させていただく場合がございます。ご理解とご協力をお願いいたします。`,
 en:r=>`Thank you for asking. We're sorry, but smoking is not permitted anywhere in the rooms or the building. If smoking is detected in the room or on the balcony, a cleaning fee may be charged. Thank you for your understanding.`,
 zh:r=>`很抱歉，本住宿全室及大樓內全面禁菸；若發現於室內或陽台吸菸，可能需另收清潔費，感謝您的配合。`},
{k:'FLOOR',type:'auto',title:'階数・部屋の指定',kw:'층|조용|樓層|高樓|換房|階|floor|quiet|安靜',
 ja:r=>`お問い合わせありがとうございます。当館はお部屋ごとのご予約となっており、ご予約いただいた${nm(r)}（${r.f}階）をご利用いただきます。お部屋の変更や階数・お部屋の指定は承っておりませんので、ご了承ください。`,
 en:r=>`Thank you for your request. Each booking is for a specific apartment — you will stay in ${nm(r)} (floor ${r.f}) as booked. We are unable to change rooms or assign a different floor. Thank you for your understanding.`,
 zh:r=>`感謝詢問。本住宿為每間房獨立預訂，您將入住所預訂的 ${nm(r)}（${r.f} 樓），無法更換房間或指定樓層，敬請見諒。`},
{k:'BATH',type:'auto',title:'浴槽付き希望（小型和式浴槽あり）',kw:'욕조|浴缸|浴槽|bath|泡澡',
 ja:r=>`ご要望ありがとうございます。${nm(r)}のバスルームには小さめの和式浴槽（深めのコンパクトなバスタブ）がございます。どうぞごゆっくりお過ごしください。`,
 en:r=>`Thank you for your request. The bathroom in ${nm(r)} has a small Japanese-style bathtub (compact and deep). We hope you enjoy your stay.`,
 zh:r=>`感謝您的需求。${nm(r)} 的浴室設有一個小型日式浴缸（較深的精巧型浴缸），祝您住得愉快。`},
{k:'AIRPORT',type:'auto',title:'空港送迎なし・アクセス',kw:'공항|機場|空港|airport|新千歲|chitose',
 ja:r=>`お問い合わせありがとうございます。申し訳ございませんが、空港送迎サービスはございません。\n新千歳空港からは、JRで「新札幌」駅へ行き、地下鉄東西線に乗り換えて「西18丁目」駅で下車、徒歩5〜10分です（約1時間）。`,
 en:r=>`Thank you for asking. We're sorry, we don't offer airport transfers. From New Chitose Airport, take the JR train to Shin-Sapporo, change to the Tozai subway line and get off at Nishi-18-chome; we're a 5–10 minute walk from there (about one hour in total).`,
 zh:r=>`很抱歉，本住宿沒有提供機場接送。從新千歲機場搭 JR 到「新札幌」站，轉乘地下鐵東西線到「西18丁目」站下車，步行 5–10 分鐘即可抵達（約 1 小時）。`},
{k:'HONEY',type:'auto',title:'ハネムーン・記念日',kw:'신혼|기념일|蜜月|紀念日|生日|honeymoon|anniversary|記念日',
 ja:r=>`このたびは特別なご旅行に当館をお選びいただき、誠にありがとうございます。心よりお祝い申し上げます。札幌で素敵な思い出をお過ごしください。`,
 en:r=>`Congratulations, and thank you for choosing us for your special trip! We hope you create wonderful memories in Sapporo.`,
 zh:r=>`恭喜！感謝選擇本住宿度過特別的旅程，祝您在札幌留下美好回憶。`},
{k:'GAS',type:'auto',title:'緊急：ガス安全装置（暖房が消える・お湯が出ない）',kw:'가스|난방|온수|瓦斯|暖氣|暖爐|熱水|ガス|暖房|ストーブ|お湯|gas|heater|heating|hot water|11',photo:'photos/gas_meter.jpg',
 ja:r=>`ガスの安全装置が作動しており、一時的にガスの供給が止まっている可能性がございます（給湯器に「11」と表示、ストーブがすぐ消える）。以下の手順で復旧いたします。\n1. ストーブの電源を止め、蛇口をすべて閉める。\n2. 廊下の${r.id}のドアの隣にある小さな扉を開ける（写真のガスメーター）。\n3. 黒いボタンが点滅していたら、点滅が止まるまで20〜30秒押し続ける。\n4. 2〜3分後、ストーブとお湯が使えるか確認する。\n復旧しない、またはガスの臭いがする場合はすぐに ${PHONE} へお電話ください。ガスの臭いがするときは窓を開け、火や電気のスイッチを使わないでください。\n予防：入浴中は暖房を弱めに、暖房・お湯・コンロを同時に最大で使わない、数時間おきに換気してください。`,
 en:r=>`The gas safety device has probably tripped and stopped the gas for a moment (the water heater shows “11”, or the heater keeps switching off). To reset it:\n1. Turn off the heater and close all taps.\n2. Open the small door next to door ${r.id} in the hallway (the gas meter in the photo).\n3. If the black button is blinking, hold it down for 20–30 seconds until it stops blinking.\n4. Wait 2–3 minutes, then check the heater and hot water.\nStill not working, or you smell gas? Call ${PHONE} right away. If you smell gas, open the windows and do not use flames or electrical switches.\nTo prevent it: turn the heater down while showering, don't run heater, hot water and stove on full together, and air the room every few hours.`,
 zh:r=>`應該是瓦斯安全裝置作動，暫時停止供氣（熱水器顯示「11」、暖氣開了又自動關掉）。請照以下步驟恢復：\n1. 關掉暖氣（暖爐）電源，關緊所有水龍頭。\n2. 打開走廊上 ${r.id} 號房門旁邊的小門（照片中的瓦斯表）。\n3. 黑色按鈕在閃爍的話，按住 20～30 秒，直到停止閃爍。\n4. 等 2～3 分鐘，再開暖氣和熱水確認。\n還是不行，或聞到瓦斯味，請立刻打 ${PHONE}。聞到瓦斯味時請打開窗戶，不要點火、不要開關電器。\n預防：洗澡時把暖氣調小，不要暖氣、熱水、爐火同時開到最大，每隔幾小時開窗換氣。`}];
// Demo bookings, one per room (sample data). Live: created on payment, password emailed.
const BK={};
const demo=[['201','Amy Chen','2027/01/12','2027/01/15',2,'482915'],['202','Kenji Sato','2027/01/16','2027/01/18',2,'731402'],['203','Lin Yu-ting','2027/01/20','2027/01/23',2,'205866'],['502','Park Min-jun','2027/01/09','2027/01/12',2,'918340'],['503','Emma Wilson','2027/01/24','2027/01/27',2,'640117'],['601','Chen Wei','2027/02/04','2027/02/08',2,'377029'],['702','Tanaka family','2027/02/05','2027/02/09',5,'552781']];
demo.forEach(([r,n,ci,co,g,pw])=>BK[`W18-2027-0${r}`]={room:r,name:n,ci,co,n:g,pw});
const OV='w18tpl';
function overrides(){try{return JSON.parse(localStorage.getItem(OV)||'{}')}catch(e){return{}}}
function setOverride(room,k,lang,text){const o=overrides();o[room]=o[room]||{};o[room][k]=o[room][k]||{};if(text==null)delete o[room][k][lang];else o[room][k][lang]=text;try{localStorage.setItem(OV,JSON.stringify(o))}catch(e){}}
const KO={"BOOKING": "예약해 주셔서 감사합니다. 저희 숙소는 셀프 체크인 방식입니다. 투숙객 전원의 정보를 확인한 후, 체크인 전에 열쇠 수령 및 출입문 여는 방법을 안내해 드립니다.\n\n[숙박자 정보 등록 (필수)]\n일본 법령에 따라 투숙객 전원의 성명·주소·직업이 필요합니다. 체크인 전까지 이 메시지로 보내 주세요. 일본 외 지역에 거주하시는 분은 여권 사진(얼굴 사진과 여권 번호가 있는 페이지 전체)도 보내 주세요. 전원의 정보가 확인되는 대로 입실 안내를 보내 드립니다.\n[체크인] 오후 3시부터 (얼리 체크인 불가)\n[체크아웃] 오전 10시까지 (레이트 체크아웃 불가). 열쇠는 {ID}번 우편함에 반납해 주세요.\n[짐 보관] 체크인 전·체크아웃 후에는 짐을 보관할 수 없습니다.\n[주차] 전용 주차장이 없습니다. 인근 유료 주차장을 이용해 주세요.\n[부탁 말씀] 건물 입구나 계단 근처에 머무르지 마세요. 입구 옆 점포는 저희 숙소와 관계가 없습니다.", "PRE2": "숙박일이 다가오고 있습니다. 삿포로에서 기다리고 있겠습니다!\n아직 투숙객 전원의 정보(성명·주소·직업, 일본 외 지역 거주자는 여권 사진)를 보내지 않으셨다면 이 메시지로 보내 주세요. 법령에 따라 전원의 정보가 확인된 후에만 입실 안내를 보내 드릴 수 있습니다.\n이미 보내 주신 분은 입실 안내를 기다려 주세요.\n체크인은 오후 3시부터입니다. 건물 입구 근처에서 기다리지 말아 주세요.", "OUTDAY": "이용해 주셔서 감사합니다. 체크아웃 안내입니다.\n・오전 10시까지 체크아웃해 주세요.\n・열쇠는 {ID}번 우편함에 반납해 주세요.\n・두고 가는 물건이 없는지 확인하시고 창문과 현관문을 잠가 주세요. 쓰레기는 객실에 두셔도 됩니다.\n・분실물은 약 1개월간 보관하며 일본 국내는 착불로 보내 드립니다.", "REVIEW": "이번에 저희 숙소를 이용해 주셔서 진심으로 감사드립니다. 삿포로에서의 시간은 즐거우셨나요?\n괜찮으시다면 후기를 남겨 주시면 큰 힘이 됩니다. 보내 주신 의견은 서비스 개선에 활용하겠습니다.\n다시 방문해 주시기를 진심으로 기다리겠습니다.", "ARRIVAL": "연락 주셔서 감사합니다. 도착 예정 시간을 확인했습니다.\n체크인은 오후 3시부터입니다(셀프 체크인이므로 늦게 도착하셔도 괜찮습니다).\n투숙객 전원의 정보(성명·주소·직업, 일본 외 지역 거주자는 여권 사진)가 확인되는 대로 입실 안내를 보내 드립니다. 아직 보내지 않으셨다면 이 메시지로 보내 주세요.", "EARLY": "문의해 주셔서 감사합니다. 체크인은 오후 3시부터입니다.\n청소 상황에 따라 조금 일찍 안내해 드릴 수 있는 경우도 있으나 보장해 드리기는 어렵습니다. 전날까지 다시 연락드리겠습니다. 체크인 전에는 짐을 보관해 드릴 수 없으니 역의 코인로커를 이용해 주세요.\n※투숙객 전원의 정보 확인이 완료되어 있어야 합니다.", "CHECKOUT": "연락 주셔서 감사합니다. 오전 10시까지 열쇠를 {ID}번 우편함에 넣어 주시기만 하면 체크아웃이 완료됩니다. 두고 가는 물건이 없는지 확인해 주세요.\n이용해 주셔서 진심으로 감사드립니다. 조심히 돌아가시고, 다시 뵙기를 기다리겠습니다!", "LATE": "문의해 주셔서 감사합니다. 죄송하지만 다음 손님을 위한 청소가 예정되어 있어 레이트 체크아웃은 어렵습니다. 오전 10시까지 퇴실해 주세요. 체크아웃 후 짐 보관도 불가하니 역의 코인로커를 이용해 주세요.", "BED": "요청해 주셔서 감사합니다. {B} {ID}의 침대는 {BEDKO}입니다. 편안한 시간 보내시기 바랍니다.", "BABY": "문의해 주셔서 감사합니다. 죄송하지만 저희 숙소에는 유아용 침대가 준비되어 있지 않습니다. 양해 부탁드립니다.", "SMOKE": "문의해 주셔서 감사합니다. 죄송하지만 저희 숙소는 객실 및 건물 내 전체가 금연입니다. 객실이나 베란다에서 흡연이 확인될 경우 청소 비용을 청구할 수 있습니다. 양해와 협조 부탁드립니다.", "FLOOR": "문의해 주셔서 감사합니다. 저희 숙소는 객실별로 예약되며, 예약하신 {B} {ID}({F}층)을 이용하시게 됩니다. 객실 변경이나 층·객실 지정은 불가하오니 양해 부탁드립니다.", "BATH": "요청해 주셔서 감사합니다. {B} {ID}의 욕실에는 작은 일본식 욕조(깊고 컴팩트한 욕조)가 있습니다. 편안한 시간 보내시기 바랍니다.", "AIRPORT": "문의해 주셔서 감사합니다. 죄송하지만 공항 송영 서비스는 제공하지 않습니다.\n신치토세 공항에서 JR을 타고 '신삿포로'역으로 가신 후, 지하철 도자이선으로 갈아타 '니시18초메'역에서 내리시면 도보 5~10분입니다(총 약 1시간).", "HONEY": "특별한 여행에 저희 숙소를 선택해 주셔서 진심으로 감사드리며, 축하드립니다! 삿포로에서 멋진 추억 만드시기 바랍니다.", "GAS": "연락 주셔서 감사합니다. 온수기에 「11」이 표시되거나 난방이 꺼진다면 가스 안전장치가 작동한 것입니다. 아래 순서로 복구해 주세요.\n1. 난방을 끄고 모든 수도꼭지를 잠급니다.\n2. 현관문 옆 작은 문을 열면 가스 계량기가 있습니다(사진 참고).\n3. 검은 버튼이 깜빡이면 멈출 때까지 20~30초 누릅니다.\n4. 2~3분 기다린 뒤 난방과 온수를 확인합니다.\n예방: 샤워 중에는 난방을 약하게 하고, 난방·온수·가스레인지를 동시에 최대로 쓰지 마세요.\n가스 냄새가 나면 버튼을 누르지 말고 창문을 연 뒤 080-6061-6347로 전화해 주세요."};
const koT=(k,r)=>KO[k]?KO[k].replace(/\{ID\}/g,r.id).replace(/\{B\}/g,r.b).replace(/\{F\}/g,r.f).replace(/\{BEDKO\}/g,r.id==='702'?'더블 베드 1개, 싱글 베드 2개, 접이식 침대 1개(최대 5명)':'싱글 베드 2개'):null;
function tpl(roomId){const r=ROOMS.find(x=>x.id===roomId);const o=overrides()[roomId]||{};
 return BASE.map(t=>({k:t.k,type:t.type,when:t.when,title:t.title,kw:t.kw,photo:t.photo,off:!!(o[t.k]&&o[t.k].off),
  ja:(o[t.k]&&o[t.k].ja)||t.ja(r),en:(o[t.k]&&o[t.k].en)||t.en(r),zh:(o[t.k]&&o[t.k].zh)||t.zh(r),ko:(o[t.k]&&o[t.k].ko)||koT(t.k,r)||t.en(r),edited:!!o[t.k]}))}
function match(roomId,text){return tpl(roomId).filter(t=>t.type==='auto'&&!t.off&&t.kw&&new RegExp(t.kw,'i').test(text))}
// conversations: localStorage 'w18g_<booking>' = [{w:'me'|'t'|'a', n, x, k, d}]
function thread(key){try{return JSON.parse(localStorage.getItem('w18g_'+key)||'[]')}catch(e){return[]}}
function saveThread(key,arr){try{localStorage.setItem('w18g_'+key,JSON.stringify(arr.slice(-200)))}catch(e){}}
// 後端（Google Apps Script）網址：部署 Code.gs 後把網址貼在這裡，官網留言與住客訊息就會即時寄 Email／推 LINE 給所有負責人。留空則只存在瀏覽器（示範）。
const API='';
// 空房（與房價）同步網址：部署 Code.gs 後填「網址?avail=1」。只同步資料，不會開放線上訂房。
const AVAIL='/avail.json';
// 線上付款做好之前保持 false：官網不會送出訂房。
const BOOK=false;
function send(p){if(!API)return Promise.resolve(false);return fetch(API,{method:'POST',body:new URLSearchParams(p)}).then(r=>r.json()).then(j=>!!j.ok).catch(()=>false)}
// ===== 交通圖解（官網與摺頁共用）=====
const ACC={
 zh:{ex:'1號出口・有電梯',t:'怎麼來',l:'下面是三條最常用的路線。地下鐵東西線「西18丁目」站下車，走 4 分鐘就到。',r:['從新千歲機場','從札幌站','從薄野'],tot:['約 1 小時','約 20–30 分','約 20 分'],
  s:{air:'新千歲機場',shin:'新札幌',n18:'西18丁目',sap:'札幌站',odo:'大通',sus:'薄野',home:'北狐之宿'},
  ln:{jr:'JR 快速機場線',tz:'地下鐵 東西線',nb:'地下鐵 南北線',wk:'步行'},
  d:{jr:'約 30 分',tz1:'往宮之澤・約 25 分',tz2:'往宮之澤・2 站',nb1:'往真駒內・1 站',nb2:'往麻生・1 站',wk:'4 分'},
  chg:'轉乘',wT:'從車站走到公寓',wL:'示意圖，非實際比例',st:'西18丁目站',bl:'北狐之宿（北1條西19丁目）',dist:'約 300 m・4 分',m:'在 Google 地圖開啟',
  tip:'帶行李請走 1 號出口，有電梯直達地面，出站後往北走就到。冬天路面結冰，請穿防滑鞋，行李箱在雪地上不好拖。JR 新札幌站與地下鐵新札幌站相連，跟著「地下鉄」指標走即可。'},
 ja:{ex:'1番出口・エレベーター',t:'アクセス',l:'よく使われる3つのルートです。地下鉄東西線「西18丁目」駅から徒歩4分。',r:['新千歳空港から','札幌駅から','すすきのから'],tot:['約1時間','約20〜30分','約20分'],
  s:{air:'新千歳空港',shin:'新札幌',n18:'西18丁目',sap:'札幌駅',odo:'大通',sus:'すすきの',home:'キタキツネの宿'},
  ln:{jr:'JR快速エアポート',tz:'地下鉄 東西線',nb:'地下鉄 南北線',wk:'徒歩'},
  d:{jr:'約30分',tz1:'宮の沢行き・約25分',tz2:'宮の沢行き・2駅',nb1:'真駒内行き・1駅',nb2:'麻生行き・1駅',wk:'4分'},
  chg:'乗り換え',wT:'駅からお部屋まで',wL:'イメージ図（縮尺は実際と異なります）',st:'西18丁目駅',bl:'ONE’s SAPPORO（北1条西19丁目）',dist:'約300m・徒歩4分',m:'Googleマップで開く',
  tip:'お荷物がある方は1番出口のエレベーターをご利用ください。地上に出て北へ進むとすぐです。冬は路面が凍結します。滑りにくい靴がおすすめで、雪道ではスーツケースが引きにくくなります。JR新札幌駅と地下鉄新さっぽろ駅はつながっているので「地下鉄」の案内に沿って進んでください。'},
 en:{ex:'Exit 1 · elevator',t:'Getting here',l:'The three most common routes. Get off at Nishi-18-chome on the Tozai subway line — it is a 4-minute walk.',r:['From New Chitose Airport','From Sapporo Station','From Susukino'],tot:['about 1 hour','20–30 min','about 20 min'],
  s:{air:'New Chitose Airport',shin:'Shin-Sapporo',n18:'Nishi-18-chome',sap:'Sapporo Sta.',odo:'Odori',sus:'Susukino',home:'ONE’s SAPPORO'},
  ln:{jr:'JR Rapid Airport',tz:'Tozai Line (subway)',nb:'Namboku Line (subway)',wk:'Walk'},
  d:{jr:'about 30 min',tz1:'for Miyanosawa · about 25 min',tz2:'for Miyanosawa · 2 stops',nb1:'for Makomanai · 1 stop',nb2:'for Asabu · 1 stop',wk:'4 min'},
  chg:'Change',wT:'From the station to the apartment',wL:'Simplified map, not to scale',st:'Nishi-18-chome Sta.',bl:'ONE’s SAPPORO (Kita 1 Nishi 19)',dist:'about 300 m · 4 min',m:'Open in Google Maps',
  tip:'With luggage, use the elevator at Exit 1; at street level, walk north and you are there.Streets are icy in winter, so non-slip shoes help and suitcases are hard to pull on snow. JR Shin-Sapporo connects to the Shin-Sapporo subway station — just follow the "Subway" signs.'},
 ko:{ex:'1번 출구 · 엘리베이터',t:'오시는 길',l:'가장 많이 이용하는 세 가지 경로입니다. 지하철 도자이선 「니시18초메」역에서 내려 도보 4분이면 도착합니다.',r:['신치토세 공항에서','삿포로역에서','스스키노에서'],tot:['약 1시간','약 20~30분','약 20분'],
  s:{air:'신치토세 공항',shin:'신삿포로',n18:'니시18초메',sap:'삿포로역',odo:'오도리',sus:'스스키노',home:'ONE’s SAPPORO'},
  ln:{jr:'JR 쾌속 에어포트',tz:'지하철 도자이선',nb:'지하철 난보쿠선',wk:'도보'},
  d:{jr:'약 30분',tz1:'미야노사와 방면 · 약 25분',tz2:'미야노사와 방면 · 2정거장',nb1:'마코마나이 방면 · 1정거장',nb2:'아사부 방면 · 1정거장',wk:'4분'},
  chg:'환승',wT:'역에서 숙소까지',wL:'약도 (실제 축척과 다름)',st:'니시18초메역',bl:'ONE’s SAPPORO (기타1조니시19초메)',dist:'약 300m · 도보 4분',m:'Google 지도에서 열기',
  tip:'짐이 있으시면 1번 출구 엘리베이터를 이용하세요. 지상으로 나와 북쪽으로 걸으면 바로입니다.겨울에는 길이 얼어 미끄럼 방지 신발을 추천하며, 눈길에서는 캐리어를 끌기 어렵습니다. JR 신삿포로역과 지하철 신삿포로역은 연결되어 있으니 「지하철」 안내를 따라가세요.'}};
const ACC_COL={jr:'#7dc243',tz:'#f39800',nb:'#00a040',wk:'#9aa0a6'};
const ACC_ICON={
 air:'<path d="M2 16l20-6-20-6v4l12 2-12 2z" fill="currentColor"/>',
 rail:'<rect x="5" y="3" width="14" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="9" cy="13" r="1.4" fill="currentColor"/><circle cx="15" cy="13" r="1.4" fill="currentColor"/><path d="M5 9h14M8 20l2-3M16 20l-2-3" stroke="currentColor" stroke-width="2"/>',
 home:'<path d="M3 11l9-7 9 7v9h-6v-6H9v6H3z" fill="currentColor"/>',
 walk:'<circle cx="13" cy="4" r="2" fill="currentColor"/><path d="M11 22l2-7 3 3v4M9 12l3-4 4 3 3 1M12 8l-2 6-3 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'};
function accessHTML(L){const a=ACC[L]||ACC.en,ic=(k,c)=>`<svg viewBox="0 0 24 24" width="18" height="18" style="color:${c||'currentColor'}">${ACC_ICON[k]}</svg>`;
 const stop=(n,k,cls)=>`<div class="acs ${cls||''}"><span class="acd">${ic(k)}</span><b>${n}</b></div>`;
 const leg=(ln,d)=>`<div class="acl" style="--c:${ACC_COL[ln]}"><span class="acbar"></span><span class="acn">${ln==='wk'?ic('walk'):ic('rail')}${a.ln[ln]}</span><small>${d}</small></div>`;
 const R=[[stop(a.s.air,'air'),leg('jr',a.d.jr),stop(a.s.shin,'rail','chg'),leg('tz',a.d.tz1),stop(a.s.n18,'rail'),leg('wk',a.d.wk),stop(a.s.home,'home','end')],
  [stop(a.s.sap,'rail'),leg('nb',a.d.nb1),stop(a.s.odo,'rail','chg'),leg('tz',a.d.tz2),stop(a.s.n18,'rail'),leg('wk',a.d.wk),stop(a.s.home,'home','end')],
  [stop(a.s.sus,'rail'),leg('nb',a.d.nb2),stop(a.s.odo,'rail','chg'),leg('tz',a.d.tz2),stop(a.s.n18,'rail'),leg('wk',a.d.wk),stop(a.s.home,'home','end')]];
 const routes=R.map((r,i)=>`<div class="acr"><div class="ach"><b>${a.r[i]}</b><span>${a.tot[i]}</span></div><div class="acp">${r.join('').replace(/class="acs chg"/g,`class="acs chg" data-chg="${a.chg}"`)}</div></div>`).join('');
 const walk=`<svg class="acmap" viewBox="0 0 360 230" role="img" aria-label="${a.wT}">
 <rect width="360" height="230" fill="none"/>
 <path d="M0 175H360" stroke="var(--line,#555)" stroke-width="26"/><text x="352" y="200" text-anchor="end" font-size="11" fill="var(--mut,#999)">${L==='en'?'Odori (Tozai Line below)':L==='ko'?'오도리 (지하에 도자이선)':'大通（地下：東西線）'}</text>
 <path d="M0 175H360" stroke="${ACC_COL.tz}" stroke-width="3" stroke-dasharray="8 6"/>
 <path d="M0 78H360" stroke="var(--line,#555)" stroke-width="14"/><text x="8" y="66" font-size="11" fill="var(--mut,#999)">${L==='en'?'Kita 1-jo':L==='ko'?'기타1조':'北1條'}</text>
 <path d="M150 0V230" stroke="var(--line,#555)" stroke-width="14"/><text x="156" y="14" font-size="11" fill="var(--mut,#999)">${L==='en'?'Nishi 18':L==='ko'?'니시18':'西18'}</text>
 <path d="M60 0V230" stroke="var(--line,#555)" stroke-width="10"/><text x="66" y="14" font-size="11" fill="var(--mut,#999)">${L==='en'?'Nishi 19':L==='ko'?'니시19':'西19'}</text>
 <circle cx="182" cy="175" r="11" fill="var(--bg,#222)" stroke="${ACC_COL.tz}" stroke-width="4"/><text x="200" y="160" font-size="12" fill="var(--ink,#eee)">${a.st}</text>
 <path d="M171 175H124" stroke="var(--mut,#999)" stroke-width="2" stroke-dasharray="3 4" opacity=".8"/>
 <path d="M112 160V136" fill="none" stroke="var(--em,#ddd)" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round"><animate attributeName="stroke-dashoffset" from="36" to="0" dur="1.6s" repeatCount="indefinite"/></path>
 <g transform="translate(100 162)"><rect width="24" height="24" rx="4" fill="#2f7de1"/><rect x="5" y="4" width="14" height="16" rx="1.5" fill="none" stroke="#fff" stroke-width="1.6"/><path d="M12 7l3 4H9zM12 17l-3-4h6z" fill="#fff"/></g>
 <rect x="30" y="196" width="${a.ex.length*12+14}" height="22" rx="11" fill="#2f7de1"/><text x="37" y="211" font-size="12" fill="#fff">${a.ex}</text><path d="M60 196L106 186" stroke="#2f7de1" stroke-width="1.5"/>
 <rect x="72" y="88" width="62" height="44" rx="4" fill="var(--em,#ddd)"/><path d="M84 120V104l19-10 19 10v16z" fill="var(--bg,#222)"/>
 <text x="103" y="150" text-anchor="middle" font-size="12" fill="var(--ink,#eee)" stroke="var(--bg,#222)" stroke-width="5" paint-order="stroke">${a.bl}</text>
 <text x="232" y="122" font-size="12" fill="var(--mut,#999)">${a.dist}</text>
 <text x="330" y="40" text-anchor="middle" font-size="12" fill="var(--mut,#999)">N</text><path d="M330 46v18M324 52l6-8 6 8" stroke="var(--mut,#999)" stroke-width="2" fill="none"/></svg>`;
 return `<div class="acc"><h2>${a.t}</h2><p class="acld">${a.l}</p>${routes}
 <div class="acw"><div><h3>${a.wT}</h3><p class="acld" style="font-size:13px">${a.wL}</p>${walk}</div></div>
 <a class="acgm" href="https://www.google.com/maps/search/?api=1&query=%E5%8C%97%E6%B5%B7%E9%81%93%E6%9C%AD%E5%B9%8C%E5%B8%82%E4%B8%AD%E5%A4%AE%E5%8C%BA%E5%8C%971%E6%9D%A1%E8%A5%BF19%E4%B8%81%E7%9B%AE1-17" target="_blank" rel="noopener">${a.m} ↗</a>
 <p class="actip">❄ ${a.tip}</p></div>`}
const ACC_CSS=`.acc h2{margin-bottom:8px}.acld{color:var(--mut);margin:0 0 18px;line-height:1.8}
.acr{border:1px solid var(--line);border-radius:6px;padding:16px 18px;margin:0 0 14px;background:var(--card,var(--paper))}
.ach{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin-bottom:12px}.ach b{font:500 17px var(--serif)}.ach span{color:var(--mut);font-size:14px}
.acp{display:flex;align-items:stretch;gap:0;overflow-x:auto;padding-bottom:4px}
.acs{flex:none;display:flex;flex-direction:column;align-items:center;gap:6px;min-width:84px;text-align:center;position:relative}
.acs b{font-size:13px;font-weight:500;line-height:1.3}.acd{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;border:2px solid var(--ink);background:var(--bg)}
.acs.end .acd{background:var(--em);color:var(--on,var(--bg));border-color:var(--em)}
.acs.chg::after{content:attr(data-chg);position:absolute;top:-6px;right:6px;font-size:10px;background:var(--em);color:var(--on,var(--bg));border-radius:999px;padding:0 6px}
.acl{flex:1 0 110px;display:flex;flex-direction:column;justify-content:center;gap:4px;padding:0 6px;min-width:110px}
.acbar{height:5px;border-radius:3px;background:var(--c);position:relative;overflow:hidden}
.acbar::after{content:"";position:absolute;inset:0;width:30%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.7),transparent);animation:acmove 2.4s linear infinite}
@keyframes acmove{from{transform:translateX(-100%)}to{transform:translateX(340%)}}
.acn{display:flex;align-items:center;gap:5px;font-size:12px;color:var(--c);font-weight:600}.acl small{font-size:12px;color:var(--mut)}
.acw{margin-top:22px}.acw h3{margin:0 0 4px}.acmap{width:100%;max-width:560px;height:auto;display:block;margin-top:8px}
.acgm{display:inline-block;margin-top:14px;padding:10px 18px;border:1px solid var(--ink);border-radius:999px;color:var(--ink);text-decoration:none;font-size:14px}
.acgm:hover{background:var(--ink);color:var(--bg)}
.actip{margin-top:16px;font-size:14px;color:var(--mut);line-height:1.8}
@media(prefers-reduced-motion:reduce){.acbar::after{animation:none}}`;
if(typeof document!=='undefined'&&!document.getElementById('acccss')){const st=document.createElement('style');st.id='acccss';st.textContent=ACC_CSS;document.head.appendChild(st)}

window.W18={accessHTML,API,AVAIL,BOOK,send,FOX,PHONE,ROOMS,nm,BK,tpl,match,overrides,setOverride,thread,saveThread};
})();
