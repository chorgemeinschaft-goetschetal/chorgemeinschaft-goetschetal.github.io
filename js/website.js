const posts=[...(window.CHOR_BEITRAEGE||[])].sort((a,b)=>b.date.localeCompare(a.date));
const $=s=>document.querySelector(s); const create=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e};
const fmt=d=>d?new Date(d+'T12:00:00').toLocaleDateString('de-DE',{day:'numeric',month:'long',year:'numeric'}):'';
const picture=(id,alt)=>{const i=create('img');i.src=id;i.alt=alt||'';i.loading='lazy';return i};
function card(p){const a=create('button','news-card');a.type='button'; if(p.cover)a.append(picture(p.cover,p.title));else a.append(create('div','noimg','♫'));const b=create('div','cardbody');b.append(create('span','date',fmt(p.date)),create('h3','',p.title));if(p.desc)b.append(create('p','',p.desc));b.append(create('span','more','Weiterlesen ↗'));a.append(b);a.addEventListener('click',()=>showPost(p));return a}
function showPost(p){const d=$('#dialogbody');d.replaceChildren(); d.append(create('div','date',fmt(p.date)));const h=create('h2','',p.title);h.id='dialogtitle';d.append(h);const g=create('div','dialogmedia');const imgs=[...new Set([p.cover,...(p.images||[])].filter(Boolean))];if(imgs.length)g.append(picture(imgs[0],p.title));d.append(g);for(const para of (p.paras||[]))if(para.trim())d.append(create('p','',para));if(!(p.paras||[]).length&&p.desc)d.append(create('p','',p.desc));if(imgs.length>1){let rest=create('div','dialogmedia');for(const src of imgs.slice(1))rest.append(picture(src,p.title));d.append(rest)}const link=create('a','linkout','Direktlink zu diesem Beitrag');link.href='index.html?beitrag='+encodeURIComponent(p.id)+'#aktuelles';d.append(link);$('#dialog').showModal();$('#dialog').scrollTop=0}
posts.slice(0,3).forEach(p=>$('#latest').append(card(p)));const years=[...new Set(posts.map(p=>p.date.slice(0,4)))];years.forEach(y=>{if(y){const o=create('option','',y);o.value=y;$('#year').append(o)}});
function renderArchive(){const q=$('#search').value.toLocaleLowerCase('de');const y=$('#year').value;const filtered=posts.filter(p=>(!y||p.date.startsWith(y))&&(!q||[p.title,p.desc,...(p.paras||[])].join(' ').toLocaleLowerCase('de').includes(q)));$('#archivegrid').replaceChildren(...filtered.map(card));$('#count').textContent=filtered.length+' Beiträge';$('#noresult').classList.toggle('hidden',filtered.length>0)}
$('#archivebtn').addEventListener('click',()=>{let open=$('#archive').classList.toggle('hidden')===false;$('#archivebtn').setAttribute('aria-expanded',open);$('#archivebtn').textContent=open?'Archiv schließen ↑':'Alle '+posts.length+' Beiträge ansehen ↓';if(open)renderArchive()});$('#archivebtn').textContent='Alle '+posts.length+' Beiträge ansehen ↓';$('#search').addEventListener('input',renderArchive);$('#year').addEventListener('change',renderArchive);
$('#menubtn').addEventListener('click',()=>{let open=$('#navlinks').classList.toggle('open');$('#menubtn').setAttribute('aria-expanded',open);$('#menubtn').textContent=open?'×':'☰'});document.querySelectorAll('#navlinks a').forEach(a=>a.addEventListener('click',()=>{$('#navlinks').classList.remove('open');$('#menubtn').setAttribute('aria-expanded','false');$('#menubtn').textContent='☰'}));
$('#close').addEventListener('click',()=>$('#dialog').close());$('#dialog').addEventListener('click',e=>{if(e.target===$('#dialog'))$('#dialog').close()});document.querySelectorAll('[data-photo]').forEach(btn=>btn.addEventListener('click',()=>{const d=$('#dialogbody');const h=create('h2','','Chorgemeinschaft Götschetal');h.id='dialogtitle';d.replaceChildren(h,picture(btn.querySelector('img').getAttribute('src'),btn.querySelector('img').alt));$('#dialog').showModal()}));
$('#contactform').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.target);const subject=encodeURIComponent(f.get('subject'));const body=encodeURIComponent(f.get('message')+'\n\n'+f.get('name')+'\n'+f.get('email'));location.href='mailto:info@chorgemeinschaft-goetschetal.de?subject='+subject+'&body='+body});
$('#impressumlink').addEventListener('click',()=>{$('#impressum').open=true});

// Termine: ISO-Datum YYYY-MM-DD; nur heutige und künftige anzeigen.
const today = new Date();
const localDay = [today.getFullYear(),String(today.getMonth()+1).padStart(2,'0'),String(today.getDate()).padStart(2,'0')].join('-');
const events=(window.CHOR_TERMINE||[]).filter(e=>e.datum>=localDay).sort((a,b)=>(a.datum+' '+(a.uhrzeit||'')).localeCompare(b.datum+' '+(b.uhrzeit||'')));
if(!events.length) $('#eventlist').append(create('p','','Neue Konzerttermine veröffentlichen wir hier, sobald sie feststehen.'));
for(const e of events){
 const row=create('article','eventitem');
 const dt=create('div','eventdate',fmt(e.datum)+(e.uhrzeit?' · '+e.uhrzeit+' Uhr':''));
 row.append(dt);
 if(e.bild) row.append(picture(e.bild,e.titel));
 const info=create('div'); info.append(create('h4','',e.titel));
 if(e.ort) info.append(create('p','',e.ort));
 if(e.text) info.append(create('p','',e.text));
 row.append(info);$('#eventlist').append(row);
}
// Stimmen aus separat pflegbarer Datei
for(const m of (window.CHOR_MITGLIEDER||[])){
 const group=create('div');group.append(create('h3','',m.stimme),create('p','',m.namen.join(', ')));$('#voices').append(group);
}
// Direkte Beitragslinks auch beim lokalen Öffnen.
const requested=new URLSearchParams(location.search).get('beitrag');
if(requested){const p=posts.find(p=>p.id===requested);if(p)showPost(p);}
