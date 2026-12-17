/* 景品ページの入口：持っていない景品のページは開けない。
   ?own ?all ?end ?test などの確認用の指定は /prod-dummy/ とローカルでだけ効く（本番では消す） */
(function(){
 var s=document.currentScript,ids=((s&&s.dataset.ids)||"").split(","),home=(s&&s.dataset.home)||"../../";
 var DEBUG=/\/prod-dummy\//.test(location.pathname)||!/(sugarcage\.pet|github\.io)$/.test(location.hostname);
 window.KUJI_DEBUG=DEBUG;
 var qs=new URLSearchParams(location.search);
 if(!DEBUG){var dirty=false;["own","all","end","test","debug","fresh"].forEach(function(k){if(qs.has(k)){qs.delete(k);dirty=true}});
  var h=/^#(tune|reveal)/.test(location.hash)?"":location.hash;if(h!==location.hash)dirty=true;
  if(dirty)history.replaceState(null,"",location.pathname+(qs.toString()?"?"+qs:"")+h)}
 var c={};try{var m=JSON.parse(localStorage.getItem("dummy_me_v1"))||{};c=m.coll||{};if((m.lastCandy||0)>0)c.TC=1}catch(e){}
 var ok=ids.some(function(i){return c[i]});
 if(DEBUG&&(qs.has("own")||qs.has("all")||qs.has("end")||qs.has("test")))ok=true;
 if(!ok){if(self!==top){document.documentElement.style.visibility="hidden"}else location.replace(new URL(home,location.href).href)}
})();
