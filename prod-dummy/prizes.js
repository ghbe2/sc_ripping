/* ダミー本番用の景品データ（2026-11-30）
   内部の tier は演出の強さ（A＝最強、E〜G＝通常）。表示はコラボ相手の頭文字（tierLabel）
   exp … 図鑑の OPEN で開く体験ページ */
window.KUJI_DATA = {

tierLabel: { A:"O", D:"D", E:"P", F:"S", G:"C" },

collabs: {
  ogu:      { name:"おぐ", handle:"ogog777mo", kind:"music", avatar:"", bio:"モコクンのキャラソン『キャンディ・ガール』。", links:{ x:"https://x.com/ogog777mo" } },
  pinon:    { name:"ピノン", handle:"pinon_ai", kind:"art", avatar:"", bio:"七つの大罪のヴィランズ。しゅがけ大罪編と背中合わせの本棚。", links:{ x:"https://x.com/pinon_ai" } },
  shirogoma:{ name:"しろごましお", handle:"a_sihrogoma_i", kind:"art", avatar:"", bio:"ダンシングモンスターのアクリルスタンド。", links:{ x:"https://x.com/a_sihrogoma_i" } },
  daniel:   { name:"ダニエル", handle:"", kind:"figure", avatar:"", bio:"つつくと、ぷにっ。", links:{} },
  chata:    { name:"ちゃた", handle:"chata_AIart", kind:"art", avatar:"", bio:"部屋の壁に飾る、額入りの5枚。", links:{ x:"https://x.com/chata_AIart" } },
},

thief: { id:"TC", name_ja:"ピロートーク賞", name_en:"PILLOW TALK", icon:"🌙", title:"ピロートーク賞（未定）", collab:"", img:"../assets/logo.png", comment:"箱を空にした人だけがもらえる、専用の景品（未定）。" },

prizes: [
  { id:"O1", tier:"A", count:1, type:"music", title:"キャンディ・ガール", collab:"ogu", img:"p/O1.webp", comment:"", exp:"../music-preview/" },

  { id:"P1", tier:"E", count:3, type:"art", title:"I 傲慢　王座が私に届くまで",       collab:"pinon", img:"p/P1.webp", comment:"", exp:"exp/sin/" },
  { id:"P2", tier:"E", count:3, type:"art", title:"II 強欲　これはわたくしのもの", collab:"pinon", img:"p/P2.webp", comment:"", exp:"exp/sin/" },
  { id:"P3", tier:"E", count:3, type:"art", title:"III 嫉妬　光の鋒",             collab:"pinon", img:"p/P3.webp", comment:"", exp:"exp/sin/" },
  { id:"P4", tier:"E", count:3, type:"art", title:"IV 憤怒　赦しは死んだ",        collab:"pinon", img:"p/P4.webp", comment:"", exp:"exp/sin/" },
  { id:"P5", tier:"E", count:3, type:"art", title:"V 色欲　カーテンの奥に薫る毒",  collab:"pinon", img:"p/P5.webp", comment:"", exp:"exp/sin/" },
  { id:"P6", tier:"E", count:3, type:"art", title:"VI 暴食　世界を喰らい尽くす前に",      collab:"pinon", img:"p/P6.webp", comment:"", exp:"exp/sin/" },
  { id:"P7", tier:"E", count:3, type:"art", title:"VII 怠惰　わたしになにもしないで", collab:"pinon", img:"p/P7.webp", comment:"", exp:"exp/sin/" },

  { id:"S1", tier:"F", count:3, type:"art", title:"ユキヒョウ × ユゥナリナ",   collab:"shirogoma", img:"p/S1.webp", comment:"", exp:"exp/stage/" },
  { id:"S2", tier:"F", count:3, type:"art", title:"フェネック × バーニ",       collab:"shirogoma", img:"p/S2.webp", comment:"", exp:"exp/stage/" },
  { id:"S3", tier:"F", count:3, type:"art", title:"イワトビペンギン × mAAn",  collab:"shirogoma", img:"p/S3.webp", comment:"", exp:"exp/stage/" },

  { id:"C1", tier:"G", count:3, type:"art", title:"ちゃた 01（仮）", collab:"chata", img:"p/C1.webp", comment:"", exp:"exp/chata/" },
  { id:"C2", tier:"G", count:3, type:"art", title:"ちゃた 02（仮）", collab:"chata", img:"p/C2.webp", comment:"", exp:"exp/chata/" },
  { id:"C3", tier:"G", count:3, type:"art", title:"ちゃた 03（仮）", collab:"chata", img:"p/C3.webp", comment:"", exp:"exp/chata/" },
  { id:"C4", tier:"G", count:3, type:"art", title:"ちゃた 04（仮）", collab:"chata", img:"p/C4.webp", comment:"", exp:"exp/chata/" },
  { id:"C5", tier:"G", count:3, type:"art", title:"ちゃた 05（仮）", collab:"chata", img:"p/C5.webp", comment:"", exp:"exp/chata/" },
  { id:"D1", tier:"D", count:3, type:"figure", title:"ミラン", collab:"daniel", img:"p/D1.webp", comment:"", exp:"exp/puni/" },
  { id:"D2", tier:"D", count:3, type:"figure", title:"ベル", collab:"daniel", img:"p/D2.webp", comment:"", exp:"exp/puni/" },
],

mine: [
  { label:"X",        desc:"毎日の新作イラスト",   url:"https://x.com/" },
  { label:"Patreon",  desc:"高画質・限定イラスト", url:"https://www.patreon.com/sugarcage" },
  { label:"Etsy",     desc:"壁紙セット",           url:"https://www.etsy.com/shop/SugarCage" },
],
};
