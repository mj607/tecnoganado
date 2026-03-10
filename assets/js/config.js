const AppConfig={BACKEND_URL:"http://localhost:3000",APP_NAME:"TecnoGanado",FRONT_THEME:"light",ENVIRONMENT:"development"};
window.AppConfig=AppConfig;
window.__configReady=(async()=>{if(location.protocol.startsWith("http")){try{const res=await fetch("./.env",{cache:"no-store"});if(!res.ok)return;const txt=await res.text();txt.split(/\r?\n/).forEach(line=>{const m=line.match(/^([A-Z0-9_]+)=(.*)$/);if(m){AppConfig[m[1]]=m[2]}})}catch(e){}}})();
