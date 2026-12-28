const fs=require('node:fs');const vm=require('node:vm');const assert=require('node:assert/strict');
function contextFor(file,store=new Map()) {
 const source=fs.readFileSync(file,'utf8');const script=source.split('<script>')[1].split('</script>')[0];const lines=script.split('\n');
 const relevant=lines.filter(line=>/^(const EN=|let lang=|const t=|function (remember|recall|setupLocalization|setLanguage|syncThemeUI|setTheme)\()/.test(line)).join('\n');
 const elements=new Map();const $=id=>{if(!elements.has(id))elements.set(id,{textContent:'',firstChild:{nodeValue:''},attributes:{},classList:{toggle(){ }},setAttribute(key,val){this.attributes[key]=String(val)}});return elements.get(id)};
 const doc={documentElement:{dataset:{},lang:'sl'},querySelector:()=>null};const context=vm.createContext({document:doc,$,localStorage:{setItem:(k,v)=>store.set(k,String(v)),getItem:k=>store.get(k)??null},draw(){},refresh(){},updateFontStatus(){},svgLabel:'',animation:false});vm.runInContext(relevant,context);
 return {call:(code)=>vm.runInContext(code,context),state:()=>({lang:doc.documentElement.lang,theme:doc.documentElement.dataset.theme,label:$('themeLabel').textContent,icon:$('themeIcon').textContent||$('themeToggle').firstChild.nodeValue.trim(),pressed:$('themeToggle').attributes['aria-pressed'],title:$('themeToggle').attributes.title,savedTheme:store.get('zmajevi-theme'),savedLanguage:store.get('zmajevi-lang')})};
}
const storage=new Map();let app=contextFor(require('node:path').join(__dirname,'..','index.html'),storage);
function verify(lang,theme,label,icon){const s=app.state();assert.equal(s.lang,lang);assert.equal(s.theme,theme);assert.equal(s.label,label);assert.equal(s.icon,icon);assert.equal(s.pressed,String(theme==='dark'));assert.equal(s.savedTheme,theme);assert.equal(s.savedLanguage,lang);assert.equal(s.title,lang==='en'?(theme==='dark'?'Switch to light mode':'Switch to dark mode'):(theme==='dark'?'Preklopi na svetli način':'Preklopi na temni način'));console.log('PASS',s)}
app.call("setTheme(recall('theme','light'));setLanguage(recall('lang','sl'))");verify('sl','light','Svetli način','☀');
app.call("setLanguage('en')");verify('en','light','Light mode','☀');
app.call("setTheme('dark')");verify('en','dark','Dark mode','☾');
app.call("setLanguage('sl')");verify('sl','dark','Temni način','☾');
app.call("setLanguage('en')");verify('en','dark','Dark mode','☾');
app=contextFor(require('node:path').join(__dirname,'..','index.html'),storage);app.call("setTheme(recall('theme','light'));setLanguage(recall('lang','sl'))");verify('en','dark','Dark mode','☾');
app.call("setTheme('light')");verify('en','light','Light mode','☀');
app.call("setLanguage('sl')");verify('sl','light','Svetli način','☀');
console.log('All language/theme regression checks passed. DOM mock; no graphical browser.');
