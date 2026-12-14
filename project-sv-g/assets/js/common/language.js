(()=>{
 const nav=document.querySelector('.nav-inner');if(!nav)return;
 const englishTitle=document.title;
 const records=[];const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 while(walker.nextNode()){const node=walker.currentNode;if(node.parentElement.closest('script,style'))continue;const key=node.textContent.trim();if((window.siteZh&&window.siteZh[key])||(window.siteId&&window.siteId[key]))records.push({node,en:node.textContent,key});}
 const box=document.createElement('div');box.className='language-picker';box.innerHTML='<button type="button" class="language-trigger" aria-label="Language / 语言 / Bahasa" aria-expanded="false" aria-controls="language-options"><img src="assets/icons/ui/translate.svg" alt=""><span>EN</span><img src="assets/icons/ui/chevron-down.svg" alt=""></button><div id="language-options" hidden><button type="button" data-lang="en">English</button><button type="button" data-lang="zh-CN">简体</button><button type="button" data-lang="zh-HK">繁體(香港)</button><button type="button" data-lang="zh-TW">繁體(台灣)</button><button type="button" data-lang="id">Bahasa Indonesia</button></div>';nav.append(box);
 const trigger=box.querySelector('.language-trigger'),options=box.querySelector('#language-options');let language='en';
 function close(){options.hidden=true;trigger.setAttribute('aria-expanded','false');}
 function apply(lang){language=['zh-CN','zh-HK','zh-TW','id'].includes(lang)?lang:'en';document.documentElement.lang=language;const dict={'zh-CN':window.siteZh,'zh-HK':window.siteZhHK,'zh-TW':window.siteZhTW,'id':window.siteId}[language];records.forEach(r=>r.node.textContent=dict&&dict[r.key]?r.en.replace(r.key,dict[r.key]):r.en);document.title=dict&&dict[englishTitle]?dict[englishTitle]:englishTitle;trigger.querySelector('span').textContent=({'en':'EN','zh-CN':'简中','zh-HK':'繁港','zh-TW':'繁台','id':'ID'})[language];box.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===language)));// Keep the current URL and every internal page link in sync on each switch.
 const current=new URL(location.href);current.searchParams.set('lang',language);
 try{history.replaceState(history.state,'',current.href)}catch{}
 document.querySelectorAll('a[href]').forEach(a=>{
  const href=a.getAttribute('href');if(!href||/^(mailto:|tel:|javascript:|data:)/i.test(href))return;
  const u=new URL(href,location.href);if(u.origin!==location.origin||u.protocol!==location.protocol)return;
  const name=u.pathname.split('/').pop();
  if(!/^(?:index|home|about|platform|solutions|contact|privacy|terms)(?:\.html)?$/.test(name)&&u.pathname!=='/'&&u.pathname!==location.pathname)return;
  u.searchParams.set('lang',language);a.href=u.href;
 });close();}
 trigger.onclick=()=>{options.hidden=!options.hidden;trigger.setAttribute('aria-expanded',String(!options.hidden));};box.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>apply(b.dataset.lang));document.addEventListener('click',e=>{if(!box.contains(e.target))close()});box.addEventListener('keydown',e=>{if(e.key==='Escape'){close();trigger.focus()}});
 // Explicit URL selection wins; a fresh visit always defaults to English.
 const initial=new URLSearchParams(location.search).get('lang')||'en';apply(initial);
 window.addEventListener('pageshow',e=>{if(e.persisted)apply(new URLSearchParams(location.search).get('lang')||'en')});
})();
