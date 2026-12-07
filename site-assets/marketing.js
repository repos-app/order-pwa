// Preserve the existing page-view analytics contract; marketing is usable without JS.
try {
  fetch('https://izakanpai-api.izakanpai.workers.dev/analytics/pageview', {
    method:'POST',mode:'cors',credentials:'omit',keepalive:true,
    headers:{'content-type':'application/json'},
    body:JSON.stringify({host:location.hostname,path:location.pathname})
  }).catch(()=>{});
} catch {}
