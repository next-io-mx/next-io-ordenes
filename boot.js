// This small independent script keeps a failed module from looking like an endless load.
const fail=(message)=>{if(document.body.dataset.bootState==='ready')return;document.body.dataset.bootState='error';document.getElementById('connection').textContent='No se pudo iniciar';document.getElementById('startup-message').textContent=message;document.getElementById('startup-error').hidden=false;};
document.getElementById('retry-start').addEventListener('click',()=>location.reload());
window.addEventListener('error',event=>{if(event.target?.tagName==='SCRIPT'&&event.target.src.includes('/app.js'))fail('No se pudo cargar la app. Recarga la página; tus órdenes guardadas se conservarán.');},true);
setTimeout(()=>fail('El inicio está tardando demasiado. Recarga la página.'),22000);
