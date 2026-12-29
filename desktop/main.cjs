'use strict';
const { app, BrowserWindow, Menu, session } = require('electron');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const appPath = path.join(__dirname, '..', 'index.html');
const entryURL = pathToFileURL(appPath).href;
const smokeTest = process.argv.includes('--smoke-test');
let window;
let exitTimer;

function finishSmoke(code, message) {
  clearTimeout(exitTimer);
  console.log(message);
  app.exit(code);
}

// These tests run inside the actual packaged Electron renderer, not a Node-only mock.
async function browserSmoke() {
  const check=(condition,message)=>{if(!condition)throw Error(message);};
  const el=id=>document.getElementById(id);
  const input=(id,value)=>{el(id).value=value;el(id).dispatchEvent(new Event('input'));};
  for(let n=0;restoring&&n<60;n++)await new Promise(r=>setTimeout(r,25));
  check(!restoring&&document.title==='Zmajevi'&&typeof window.require==='undefined','editor startup');
  el('langEN').click();el('themeToggle').click();
  check(el('themeLabel').textContent===(document.documentElement.dataset.theme==='dark'?'Dark mode':'Light mode'),'English theme');
  el('langSL').click();
  check(el('themeLabel').textContent===(document.documentElement.dataset.theme==='dark'?'Temni način':'Svetli način'),'Slovenian theme');
  document.querySelector('[data-mode="text"]').click();input('style','stroke-round');input('text','ZMAJEVI');
  check(geometry.length&&paths.length,'text geometry');
  input('text','TEST');
  el('undo').click();check(el('text').value==='ZMAJEVI','undo text');
  el('redo').click();check(el('text').value==='TEST','redo text');
  input('text','TEST Ω');check(el('exportSvg').disabled&&unsupported,'missing stroke glyph');
  input('text','TEST 😀');check(el('exportSvg').disabled&&unsupported,'emoji validation');
  input('text','TEST');input('preset','bambu-p1p');
  check(Number(el('bedW').value)===256&&Number(el('bedH').value)===256,'nominal profile');
  el('clearanceReview').click();check(el('exportG').disabled,'no machine export');
  check(el('progress').getAttribute('aria-label')==='Potek predogleda','progress label');
  el('langEN').click();check(el('svgInput').getAttribute('aria-label')==='SVG input','file label');
  const xml='<svg xmlns="http://www.w3.org/2000/svg" width="50mm" height="30mm" viewBox="0 0 100 60"><defs><path id="p" d="M0 5 L20 5"/></defs><line x1="0" y1="0" x2="100" y2="0"/><use href="#p" x="30" y="10"/><path d="M20 20 A5 5 0 0130 20"/><g display="none"><path d="M0 0 L200 200"/></g><path visibility="hidden" d="M0 0 L500 500"/><path style="display:none" d="M0 0 L800 800"/><text>Skipped</text><path d="M0 0 Lbad"/></svg>';
  const svg=svgPaths(xml);check(svg.paths.length===3,'SVG path, use, arc and hidden filters');
  const bb=bounds(svg.paths);check(Math.abs(bb[2]-bb[0]-50)<.15,'SVG physical scale');
  check(svg.warnings.some(w=>w.detail.includes('text'))&&svg.warnings.some(w=>w.key.includes('neveljavne poti')),'partial SVG warnings');
  const font={kind:'stroke',name:'Smoke',data:{name:'Smoke',glyphs:{X:{advance:1,paths:[[[0,0],[1,1]]]}}}};
  const size=customFonts.size,id=await importFontRecord(font),id2=await importFontRecord(font);
  check(id===id2&&customFonts.size===size+1,'font deduplication');
  input('text','AUTOSAVE');
  await new Promise(r=>setTimeout(r,650));
  const saved=JSON.parse(localStorage.getItem('zmajevi-editor-autosave'));
  check(saved.settings.text==='AUTOSAVE'&&saved.version===6,'autosave');
  await applyProject(saved);check(el('text').value==='AUTOSAVE','restore project');
  check(el('exportG').disabled&&artworkReport().type==='artwork-report-not-machine-commands','command-free output');
  check(el('hardwareWarning').getAttribute('role')==='alert'&&document.querySelectorAll('#hardwareWarning').length===1&&artworkReport().machine_risk_review.length===12,'persistent risk warning');
  check(artworkReport().machine_risk_review.every(r=>!r.machine_commands_emitted)&&artworkReport().machine_runtime===null,'unverified machine audit');
  check(previewEase(.5)===.5&&previewEase(.1)<.1,'screen animation easing');
  return true;
}

function createWindow() {
  window = new BrowserWindow({
    title: 'Zmajevi',
    width: 1440, height: 900, minWidth: 800, minHeight: 600,
    show: false,
    autoHideMenuBar: true,
    backgroundColor: '#edf0f1',
    icon: path.join(__dirname, '..', 'build', 'icon.ico'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      webSecurity: true,
      spellcheck: false
    }
  });
  window.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  window.webContents.on('will-navigate', (event, url) => {
    if (url !== entryURL) event.preventDefault();
  });
  window.webContents.on('will-redirect', event => event.preventDefault());
  window.webContents.on('will-attach-webview', event => event.preventDefault());
  window.once('ready-to-show', () => { if (!smokeTest) window.show(); });
  window.on('closed', () => { window = null; });
  if (smokeTest) {
    exitTimer = setTimeout(() => finishSmoke(1, 'Desktop smoke test timed out'), 45000);
    window.webContents.once('did-fail-load', (_event, code, message) => {
      finishSmoke(1, `Load failed: ${code} ${message}`);
    });
    window.webContents.once('did-finish-load', async () => {
      try {
        const ok = await window.webContents.executeJavaScript('('+browserSmoke.toString()+')()');
        finishSmoke(ok ? 0 : 1, ok ? 'Desktop smoke test passed' : 'Missing editor or unexpected Node access');
      } catch (error) {
        finishSmoke(1, String(error));
      }
    });
  }
  window.loadFile(appPath).catch(error => {
    console.error(error);
    app.exit(1);
  });
}

app.whenReady().then(() => {
  app.setAppUserModelId('io.github.br457.zmajevi');
  Menu.setApplicationMenu(null);
  // The editor is offline. Do not grant camera, microphone, location or other web permissions.
  const ses = session.defaultSession;
  ses.setPermissionRequestHandler((_contents, _permission, callback) => callback(false));
  ses.setPermissionCheckHandler(() => false);
  ses.webRequest.onBeforeRequest({ urls: ['http://*/*', 'https://*/*'] }, (_details, callback) => callback({ cancel: true }));
  ses.on('will-download', (_event, item) => {
    item.setSaveDialogOptions({ title: 'Save Zmajevi export', defaultPath: path.join(app.getPath('downloads'), path.basename(item.getFilename())) });
  });
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
