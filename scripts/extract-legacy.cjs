// Trích dữ liệu khóa học từ trang HTML cũ (khung Linux/Go/Git/Docker) sang JSON
const {JSDOM}=require('jsdom');const fs=require('fs');
const [,,file,out,extra]=process.argv;
let html=fs.readFileSync(file,'utf8');
const i=html.lastIndexOf('<script>'),j=html.lastIndexOf('</script>');
let js=html.slice(i+8,j);const k=js.lastIndexOf('}');
const names=(extra||'').split(',').filter(Boolean);
js=js.slice(0,k)+`;window.__D={CH,L,CS,Q${names.map(n=>','+n).join('')}};`+js.slice(k);
html=html.slice(0,i+8)+js+html.slice(j);
const d=new JSDOM(html,{runScripts:'dangerously',beforeParse(w){w.ResizeObserver=class{observe(){}};w.scrollTo=()=>{}}});
d.window.addEventListener('error',e=>console.error('ERR',e.message));
const D=JSON.parse(JSON.stringify(d.window.__D));
const doc=new JSDOM(fs.readFileSync(file,'utf8')).window.document;
const t=s=>s?s.trim().replace(/\s+/g,' '):'';
const hero={title:t(doc.querySelector('.strip h1')?.textContent),lead:t(doc.querySelector('.strip p')?.textContent),facts:[...doc.querySelectorAll('.facts div')].map(x=>[t(x.querySelector('b').textContent),t(x.querySelector('span').textContent)])};
const sec=id=>doc.getElementById(id);
const why=sec('vi-sao');
const next=sec('hoc-tiep');
const res={hero,docTitle:t(doc.title),
 why: why?{title:t(why.querySelector('h2').textContent),html:why.querySelector('.wg').innerHTML.trim()}:null,
 next: next?{title:t(next.querySelector('h2').textContent),lead:t(next.querySelector('.wrap>p')?.textContent),items:[...next.querySelectorAll('.g>div')].map(x=>({h:t(x.querySelector('h3').textContent),html:x.querySelector('p').innerHTML.trim()}))}:null,
 ...D};
fs.writeFileSync(out,JSON.stringify(res,null,1));
console.log(out,Object.keys(res),'L',D.L.length,'Q',D.Q.length);
