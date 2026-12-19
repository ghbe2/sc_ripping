/* ダミー本番用の景品データ（2026-11-30）
   内部の tier は演出の強さ（A＝最強、E〜G＝通常）。表示はコラボ相手の頭文字（tierLabel）
   exp … 図鑑の OPEN で開く体験ページ */
window.KUJI_DATA = {

tierLabel: { A:"O", B:"A", C:"Y", D:"D", E:"P", F:"S", G:"C", H:"B", I:"H" },

collabs: {
  ogu:      { name:"おぐ", handle:"ogog777mo", kind:"art", kinds:["art","music"], avatar:"", bio:"モコクンのキャラソン『キャンディ・ガール』。", links:{ x:"https://x.com/ogog777mo" } },
  pinon:    { name:"ピノン", handle:"pinon_ai", kind:"art", avatar:"", bio:"七つの大罪のヴィランズ。しゅがけ大罪編と背中合わせの本棚。", links:{ x:"https://x.com/pinon_ai" } },
  shirogoma:{ name:"しろごましお", handle:"a_sihrogoma_i", kind:"art", avatar:"", bio:"ダンシングモンスターのアクリルスタンド。", links:{ x:"https://x.com/a_sihrogoma_i" } },
  daniel:   { name:"ダニエル", handle:"danierunobobu", kind:"art", kinds:["art"], avatar:"", bio:"つつくと、ぷにっ。", links:{ x:"https://x.com/danierunobobu" } },
  beni:     { name:"Sugar Cage", hidden:true, handle:"ai_be2", kind:"art", avatar:"", bio:"べにから、1万人のみんなへ。しゅがけオリジナル。", links:{ x:"https://x.com/ai_be2" } },
  uta:      { name:"朝比奈詩", handle:"UtaAsahinaART", kind:"art", kinds:["art","music"], avatar:"", bio:"画面の中の子を、あなたの部屋の壁に。", links:{ x:"https://x.com/UtaAsahinaART" } },
  yuuki:    { name:"ユウキちゃん", handle:"nykycm", kind:"art", avatar:"", bio:"裏返すと、あなた宛てのひとこと。", links:{ x:"https://x.com/nykycm" } },
  haizai:   { name:"廃材", handle:"haiz_ai", kind:"art", kinds:["art","game"], avatar:"", bio:"いまこの空にいる、旧支配者たちの惑星。", links:{ x:"https://x.com/haiz_ai" } },
  chata:    { name:"ちゃた", handle:"chata_AIart", kind:"art", avatar:"", bio:"部屋の壁に飾る、額入りの5枚。", links:{ x:"https://x.com/chata_AIart" } },
},

thief: { id:"TC", name_ja:"ピロートーク賞", name_en:"PILLOW TALK", icon:"🌙", title:"大怪獣マウスパッド 2枚セット（ミラン＆ベルペット）", collab:"daniel", img:"p/TC.webp", comment:"箱を空にした人だけがもらえる、専用の景品。", exp:"exp/puni/" },

prizes: [
  { id:"O1", tier:"A", count:2, type:"music", title:"キャンディ・ガール（モコクン テーマソングCD）", collab:"ogu", img:"p/O1.webp", comment:"", exp:"../music-preview/" },

  { id:"P1", tier:"E", count:2, type:"art", title:"開かない本 傲慢の書/傲慢の章",       collab:"pinon", img:"p/P1.webp", comment:"", exp:"exp/sin/" },
  { id:"P2", tier:"E", count:2, type:"art", title:"開かない本 強欲の書/強欲の章", collab:"pinon", img:"p/P2.webp", comment:"", exp:"exp/sin/" },
  { id:"P3", tier:"E", count:2, type:"art", title:"開かない本 嫉妬の書/嫉妬の章",             collab:"pinon", img:"p/P3.webp", comment:"", exp:"exp/sin/" },
  { id:"P4", tier:"E", count:2, type:"art", title:"開かない本 憤怒の書/憤怒の章",        collab:"pinon", img:"p/P4.webp", comment:"", exp:"exp/sin/" },
  { id:"P5", tier:"E", count:2, type:"art", title:"開かない本 色欲の書/色欲の章",  collab:"pinon", img:"p/P5.webp", comment:"", exp:"exp/sin/" },
  { id:"P6", tier:"E", count:2, type:"art", title:"開かない本 暴食の書/暴食の章",      collab:"pinon", img:"p/P6.webp", comment:"", exp:"exp/sin/" },
  { id:"P7", tier:"E", count:2, type:"art", title:"開かない本 怠惰の書/怠惰の章", collab:"pinon", img:"p/P7.webp", comment:"", exp:"exp/sin/" },

  { id:"S1", tier:"F", count:2, type:"art", title:"ダンシングモンスターアクリルスタンド（ユキヒョウ）", collab:"shirogoma", img:"p/S1.webp", comment:"", exp:"exp/stage/" },
  { id:"S2", tier:"F", count:2, type:"art", title:"ダンシングモンスターアクリルスタンド（ユゥナリナ）", collab:"shirogoma", img:"p/S2.webp", comment:"", exp:"exp/stage/" },
  { id:"S3", tier:"F", count:2, type:"art", title:"ダンシングモンスターアクリルスタンド（フェネック）", collab:"shirogoma", img:"p/S3.webp", comment:"", exp:"exp/stage/" },
  { id:"S4", tier:"F", count:2, type:"art", title:"ダンシングモンスターアクリルスタンド（バーニ）", collab:"shirogoma", img:"p/S4.webp", comment:"", exp:"exp/stage/" },
  { id:"S5", tier:"F", count:2, type:"art", title:"ダンシングモンスターアクリルスタンド（イワトビペンギン）", collab:"shirogoma", img:"p/S5.webp", comment:"", exp:"exp/stage/" },
  { id:"S6", tier:"F", count:2, type:"art", title:"ダンシングモンスターアクリルスタンド（mAAn）", collab:"shirogoma", img:"p/S6.webp", comment:"", exp:"exp/stage/" },

  { id:"C1", tier:"G", count:2, type:"art", title:"しゅがけキャンバスアート（トウカ）", collab:"chata", img:"p/C1.webp", comment:"", exp:"exp/chata/" },
  { id:"C2", tier:"G", count:2, type:"art", title:"しゅがけキャンバスアート（マルガリティフェラ）", collab:"chata", img:"p/C2.webp", comment:"", exp:"exp/chata/" },
  { id:"C3", tier:"G", count:2, type:"art", title:"しゅがけキャンバスアート（デロルス）", collab:"chata", img:"p/C3.webp", comment:"", exp:"exp/chata/" },
  { id:"C4", tier:"G", count:2, type:"art", title:"しゅがけキャンバスアート（バーニ）", collab:"chata", img:"p/C4.webp", comment:"", exp:"exp/chata/" },
  { id:"C5", tier:"G", count:2, type:"art", title:"しゅがけキャンバスアート（ぱふ）", collab:"chata", img:"p/C5.webp", comment:"", exp:"exp/chata/" },
  { id:"A1", tier:"B", count:2, type:"art", title:"高貴なる翼（依鳥オウ）", collab:"uta", img:"p/A1.webp", comment:"", exp:"exp/ou/" },
  { id:"U1", tier:"C", count:2, type:"art", title:"ブロマイドオプション（アウネ）", collab:"yuuki", img:"p/Us1.webp", comment:"", exp:"exp/yuuki/" },
  { id:"U2", tier:"C", count:2, type:"art", title:"ブロマイドオプション（アウネ）", collab:"yuuki", img:"p/Us2.webp", comment:"", exp:"exp/yuuki/" },
  { id:"U3", tier:"C", count:2, type:"art", title:"ブロマイドオプション（アウネ）", collab:"yuuki", img:"p/Us3.webp", comment:"", exp:"exp/yuuki/" },
  { id:"U4", tier:"C", count:2, type:"art", title:"ブロマイドオプション（瑞珠）", collab:"yuuki", img:"p/Us4.webp", comment:"", exp:"exp/yuuki/" },
  { id:"U5", tier:"C", count:2, type:"art", title:"ブロマイドオプション（瑞珠）", collab:"yuuki", img:"p/Us5.webp", comment:"", exp:"exp/yuuki/" },
  { id:"U6", tier:"C", count:2, type:"art", title:"ブロマイドオプション（瑞珠）", collab:"yuuki", img:"p/Us6.webp", comment:"", exp:"exp/yuuki/" },
  { id:"D1", tier:"D", count:3, type:"figure", title:"大怪獣マウスパッド（ミラン）", collab:"daniel", img:"p/D1.webp", comment:"", exp:"exp/puni/" },
  { id:"D2", tier:"D", count:3, type:"figure", title:"大怪獣マウスパッド（ベルペット）", collab:"daniel", img:"p/D2.webp", comment:"", exp:"exp/puni/" },
  { id:"H1", tier:"I", count:2, type:"art", title:"第『旧』惑星アストロラーベ（トウカ／火星）", collab:"haizai", img:"p/H1.webp", comment:"", exp:"exp/sky/" },
  { id:"H2", tier:"I", count:2, type:"art", title:"第『旧』惑星アストロラーベ（ナオリ／金星）", collab:"haizai", img:"p/H2.webp", comment:"", exp:"exp/sky/" },
  { id:"H3", tier:"I", count:2, type:"art", title:"第『旧』惑星アストロラーベ（リヅ／水星）", collab:"haizai", img:"p/H3.webp", comment:"", exp:"exp/sky/" },
  { id:"H4", tier:"I", count:2, type:"art", title:"第『旧』惑星アストロラーベ（アキコ／土星）", collab:"haizai", img:"p/H4.webp", comment:"", exp:"exp/sky/" },
  { id:"B1", tier:"H", count:3, type:"art", title:"しゅがけステッカー（バーニ）", collab:"beni", img:"p/Bw1.webp", comment:"", exp:"exp/sticker/" },
  { id:"B2", tier:"H", count:3, type:"art", title:"しゅがけステッカー（マルガリティフェラ）", collab:"beni", img:"p/Bw2.webp", comment:"", exp:"exp/sticker/" },
  { id:"B3", tier:"H", count:3, type:"art", title:"しゅがけステッカー（モコクン）", collab:"beni", img:"p/Bw3.webp", comment:"", exp:"exp/sticker/" },
  { id:"B4", tier:"H", count:3, type:"art", title:"しゅがけステッカー（mAAn）", collab:"beni", img:"p/Bw4.webp", comment:"", exp:"exp/sticker/" },
  { id:"B5", tier:"H", count:3, type:"art", title:"しゅがけステッカー（アルバ）", collab:"beni", img:"p/Bw5.webp", comment:"", exp:"exp/sticker/" },
],

mine: [
  { label:"X",        desc:"毎日の新作イラスト",   url:"https://x.com/ai_be2" },
  { label:"pixiv",    desc:"イラストまとめ",       url:"https://www.pixiv.net/users/122385675" },
  { label:"Patreon",  desc:"高画質・限定イラスト", url:"https://www.patreon.com/sugarcage" },
  { label:"SUZURI",   desc:"Tシャツ・グッズ",      url:"https://suzuri.jp/be2" },
  { label:"LINE",     desc:"LINEスタンプ",         url:"https://line.me/S/shop/sticker/author/5768540/top?lang=ja" },
  { label:"Etsy",     desc:"壁紙セット",           url:"https://www.etsy.com/shop/SugarCage" },
],
};
