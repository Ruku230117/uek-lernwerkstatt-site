const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let saved={};let storageOK=true;
try{saved=JSON.parse(localStorage.getItem('uek-lernwerkstatt-v1')||'{}');if(!saved||typeof saved!=='object'||Array.isArray(saved))saved={}}catch{saved={};storageOK=false}
let shownCourse=2;
const courseOf=t=>t.course??3;
function initCourseNav() {
  const nav = $('#course-nav');
  const menu = $('#menu-toggle');
  nav.innerHTML = '<a class="nav overview-link" href="#"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M2 11 12 2l10 9M5 9v12h5v-7h4v7h5V9"/></svg>Übersicht</a><div class="course-caption">Kurse</div>';

  for (const [number, label] of [[2, 'Reinigung'], [3, 'Hausdienst'], [4, 'Aussenanlagen und Sicherheit'], [5,'Grünflächen und Unterhalt'], [6,'Hubstaplerkurs']]) {
    const group = document.createElement('div');
    group.className = 'course-nav-group';
    group.dataset.course = number;
    const listId = 'nav-topics-' + number;
    group.innerHTML = `<div class="course-nav-row">
      <a class="nav course-nav-link" href="#kurs-${number}"><span class="course-nav-number">ÜK${number}</span> ${esc(label)}</a>
      <button type="button" class="course-nav-toggle" aria-label="Themen zu ÜK${number}" aria-expanded="false" aria-controls="${listId}"><span aria-hidden="true"></span></button>
    </div>
    <ul class="course-nav-topics" id="${listId}" hidden>
      ${topics.filter(t => courseOf(t) === number).map((t,i) => `<li><a href="#thema/${esc(t.id)}"><span class="topic-index">${number===6?t.n:String(i+1).padStart(2,"0")}</span><span>${esc(t.title)}</span></a></li>`).join('')}
    </ul>`;
    group.querySelector('button').onclick = () => setCourseExpanded(group, group.querySelector('ul').hidden);
    nav.append(group);
  }

  const drawer = $('#course-drawer');
  const closeButton = $('#close-course-drawer');
  const desktopNavParent = nav.parentNode;
  const desktopNavEnd = nav.nextSibling;
  const mobile = window.matchMedia('(max-width: 760px)');

  function closeMenu() {
    if (!drawer.open) return;
    drawer.close();
    desktopNavParent.insertBefore(nav, desktopNavEnd);
    menu.setAttribute('aria-expanded', 'false');
    if (mobile.matches) menu.focus();
  }

  menu.onclick = () => {
    if (drawer.open) return;
    if (!mobile.matches) return;
    drawer.append(nav);
    drawer.showModal();
    menu.setAttribute('aria-expanded', 'true');
    closeButton.focus();
  };
  closeButton.onclick = closeMenu;
  drawer.addEventListener('cancel', event => {
    event.preventDefault();
    closeMenu();
  });
  drawer.addEventListener('click', event => {
    if (event.target !== drawer) return;
    const bounds = drawer.getBoundingClientRect();
    if (event.clientX > bounds.right || event.clientX < bounds.left ||
        event.clientY > bounds.bottom || event.clientY < bounds.top) closeMenu();
  });
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  mobile.addEventListener('change', event => {
    if (!event.matches) closeMenu();
  });
  window.addEventListener('hashchange', closeMenu);
}

function setCourseExpanded(group, expanded) {
  group.querySelector('button').setAttribute('aria-expanded', expanded);
  group.querySelector('ul').hidden = !expanded;
}

function setCourseNav(course, topicId) {
  const back = $('#back-link');
  if (course) {
    back.setAttribute('href', topicId ? '#kurs-' + course : '#');
    back.removeAttribute('aria-disabled');
  } else {
    back.removeAttribute('href');
    back.setAttribute('aria-disabled', 'true');
  }
  const href = topicId ? '#thema/' + topicId : course ? '#kurs-' + course : '#';
  document.querySelectorAll('#course-nav a').forEach(link => {
    if (link.getAttribute('href') === href) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document.querySelectorAll('.course-nav-group').forEach(group => {
    group.classList.toggle('current-course', Number(group.dataset.course) === course);
  });
  const group = course && $(`.course-nav-group[data-course="${course}"]`);
  if (group && href !== lastCourseRoute) setCourseExpanded(group, true);
  lastCourseRoute = href;
}
let lastCourseRoute;
let tab='lernen',current=null,query='',filter='all',quizChoice=null,sequenceRounds=[];
function state(t){return saved[t.id]||(saved[t.id]={status:'offen',steps:{},depot:{},notes:'',repeat:''})}
function persist(){try{localStorage.setItem('uek-lernwerkstatt-v1',JSON.stringify(saved));storageOK=true}catch{storageOK=false;$('#live').textContent='Speichern nicht möglich. Bitte deine Notizen als Datei sichern.'}}
function source(t,page=t.pages[0]){if(t.course===6)return `<span class="source-link">Übungsdossier ÜK6, Seite ${page}</span>`;if(t.course>=4)return `<span class="source-link">Kursunterlage ÜK${t.course}, PDF-Seite ${page}, Praxis ${t.n}</span>`;if(t.course===2)return `<span class="source-link">Kursunterlage ÜK2, Seite ${page}, Praxis ${t.n}</span>`;return `<a class="source-link" href="assets/uek3-original.pdf#page=${page}" target="_blank" rel="noopener">Original öffnen ↗, PDF-Seite ${page}, Praxis ${t.n}</a>`}
function translate(){return '<button type="button" class="translate" aria-expanded="false">RU Перевести</button>'}
function ru(s){return `<div class="ru" lang="ru">${s}</div>`}
function list(a){return `<ul>${a.map(x=>`<li>${esc(x[0])}</li>`).join('')}</ul>${ru(`<ul>${a.map(x=>`<li>${esc(x[1])}</li>`).join('')}</ul>`)}`}
function panel(title,content,foot='',extra=''){return `<section class="panel${extra ? ' '+extra : ''}"><div class="panel-top"><h2>${title}</h2>${translate()}</div>${content}${foot}</section>`}
function statusLabel(s){return {offen:'Noch offen',lernen:'In Vorbereitung',wiederholen:'Wiederholen',sicher:'Sicher'}[s]||'Noch offen'}
const topicImages = {
  entsorgen: ['assets/topics/uek3-01.jpg', 'Getrennt gesammelter Karton, Glasflaschen, Aludosen und Bioabfälle.'],
  lagern: ['assets/topics/uek3-02.jpg', 'Lagerregal mit Kanistern und Kartons neben einer Kontrollliste.'],
  verbundsteine: ['assets/topics/uek3-03.jpg', 'Freigelegtes Splittbett mit Verbundsteinen, Wasserwaage und Gummihammer.'],
  parkdienst: ['assets/topics/uek3-04.jpg', 'Freischneider mit Luftfilter, Zündkerze und Schraubenschlüssel auf der Werkbank.']
};
function courseCard(number, title, description) {
  const lessons = topics.filter(topic => courseOf(topic) === number);
  const done = lessons.filter(topic => state(topic).status === 'sicher').length;
  const percent = Math.round(100 * done / lessons.length);
  return `<a class="course-tile course-${number}" href="#kurs-${number}">
    <div class="course-summary">
      <strong>ÜK${number}</strong>
      <h2>${title}</h2>
      <p>${description}</p>
    </div>
    <div class="course-count">
      <span>${lessons.length} ${number===6?'Kapitel':'Praxisthemen'}</span>
      <span>${done} von ${lessons.length}</span>
      <span aria-hidden="true">→</span>
    </div>
    <div class="course-meter">
      <div aria-hidden="true"><div style="width:${percent}%"></div></div>
      ${percent}%
    </div>
  </a>`;
}

function home(course) {
  current = null;
  setCourseNav(course);
  if (!course) {
    $('#app').innerHTML = `
      <section class="course-picker">
        <h1>Kurse</h1>
        ${courseCard(2, 'Reinigung', 'Böden, Fenster und Sanitäranlagen reinigen')}
        ${courseCard(3, 'Hausdienst', 'Abfälle trennen, Material lagern und Beläge reparieren')}
        ${courseCard(4, 'Aussenanlagen und Sicherheit', 'Flächen reinigen, Fahrzeuge warten und Arbeiten in der Höhe sichern')}
        ${courseCard(5,'Grünflächen und Unterhalt','Hecken pflegen, Spielplätze prüfen, kompostieren und Aussenanlagen reparieren')}
        ${courseCard(6,'Hubstaplerkurs','145 Aufgaben zu Flurförderzeugen, Lasten und Sicherheit')}
      </section>`;
    return;
  }
  shownCourse = course;
  $('#app').innerHTML = `<section id="kurs-${course}">
    <h1 class="course-page-title">ÜK${course} ${course===6?'Hubstaplerkurs':course===5?'Grünflächen und Unterhalt':course === 4 ? 'Aussenanlagen und Sicherheit' : course === 2 ? 'Reinigung' : 'Hausdienst'}</h1>
    <div class="tools"><input class="search" id="search" type="search" placeholder="Thema, Werkzeug oder Fachwort suchen …" aria-label="Themen und Materialien durchsuchen" value="${esc(query)}"><select id="filter" aria-label="Nach Lernstand filtern"><option value="all">Alle Lernstände</option><option value="offen">Noch offen</option><option value="lernen">In Vorbereitung</option><option value="wiederholen">Wiederholen</option><option value="sicher">Sicher</option></select></div><div class="cards" id="cards"></div></section>`;$('#filter').value=filter;cards();$('#search').oninput=e=>{query=e.target.value;cards()};$('#filter').onchange=e=>{filter=e.target.value;cards()};}
function topicCardArt(t){
  if(t.course===5)return `<img class="course-photo" src="assets/kurs/t${t.cover}.jpg" alt="" loading="lazy">`;
  if(t.id==="uek4-03") return '<img src="assets/topics/uek4-wartung.png" alt="Aufsitzkehrsaugmaschine mit geöffnetem Wartungsfach, Wartungsplan und Werkzeug" loading="lazy">';
  if(t.course===4)return `<img src="assets/topics/uek4-${t.n}.jpg" alt="" loading="lazy">`;
  if(t.course===2)return uk2TopicArt(t);
  const [src,alt]=topicImages[t.id];
  return `<img src="${src}" alt="${esc(alt)}" width="941" height="413" loading="lazy">`;
}
function cards(){let matches=topics.filter(t=>courseOf(t)===shownCourse&&(filter==='all'||state(t).status===filter)&&JSON.stringify(t).toLocaleLowerCase().includes(query.toLocaleLowerCase()));$('#cards').innerHTML=matches.length?matches.map(t=>t.course===6?chapterCard(t):`<article class="topic-card"><div class="card-top"><span class="num">${t.n}</span><span class="badge">PRAXIS ${t.n}</span></div><div class="topic-art">${topicCardArt(t)}</div><h3>${esc(t.title)}</h3><p>${esc(t.desc)}</p><div class="card-meta">${t.depot.length?t.depot.length+' Depo-Positionen, ':''}${t.groups.reduce((n,g)=>n+g.steps.length,0)} Arbeitsschritte, Kompetenz ${t.competence}</div><div class="card-bottom"><span class="status">${statusLabel(state(t).status)}</span><a class="card-link" href="#thema/${t.id}">Thema öffnen <span>↗</span></a></div></article>`).join(''):'<p class="empty">Keine Themen gefunden. Versuche einen anderen Suchbegriff oder Lernstand.</p>'}
function topic(t){current=t;const course=courseOf(t),s=state(t);setCourseNav(course,t.id);$('#app').innerHTML=`<div class="topic-head"><div class="eyebrow">ÜK${course} ${course===6?"Kapitel":"Praxis"} ${t.n}</div><h1>${esc(t.title)}</h1></div><div class="topic-actions"><label for="topic-status">Mein Lernstand</label><select id="topic-status"><option value="offen">Noch offen</option><option value="lernen">In Vorbereitung</option><option value="wiederholen">Wiederholen</option><option value="sicher">Sicher</option></select></div><nav class="tabs" aria-label="Themenbereiche">${lessonTabs(t).map(([id,label])=>`<button class="tab ${tab===id?'active':''}" data-tab="${id}" data-label="${esc(label)}" ${tab===id?'aria-current="page"':''}>${label}</button>`).join('')}</nav><div id="topic-content"></div>`;$('#topic-status').value=s.status;$('#topic-status').onchange=e=>{s.status=e.target.value;persist();$('#live').textContent='Lernstand gespeichert.'};
const tabs = document.querySelectorAll('[data-tab]');
tabs.forEach(button => button.onclick = () => {
  if (button.dataset.tab === tab) return;
  tab = button.dataset.tab;
  quizChoice = null;

  tabs.forEach(item => {
    item.classList.toggle('active', item === button);
    if (item === button) item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  });
  content(t);
});
content(t);}
function content(t){let html='';const s=state(t);
if(tab==='lernen'){
html=t.course===6?chapterOverview(t):overview(t);
if(t.table)html+=panel('Lagerplätze, Originaltabelle',`<p>Die Tabelle ist als Abbildung in der Unterlage enthalten. Für die konkrete Lagerung zusätzlich das aktuelle Sicherheitsdatenblatt und die betrieblichen Vorgaben beachten.</p>${ru('Таблица из материалов курса (2023):<ul><li>Reinigungsmaterial und Flächendesinfektionsmittel — уборочные материалы и средства дезинфекции поверхностей: внутри помещения; кислые и щелочные средства хранить в отдельных помещениях или разных поддонах; без вентиляции; зона хранения запирается.</li><li>Pflanzenschutzmittel — средства защиты растений: внутри помещения; в поддонах или помещении без стока; без вентиляции; зона запирается.</li><li>Treibstoff (Benzin, Diesel) — топливо: внутри или снаружи по правилам предприятия; внутри — с вентиляцией; зона запирается.</li><li>Brennbare Gase (Propan, Butan) — горючие газы: внутри или снаружи по правилам предприятия; внутри — с вентиляцией; зона запирается.</li><li>Desinfektionsmittel für Wasseraufbereitung — средства дезинфекции для водоподготовки: в предусмотренных помещениях (в таблице указана SIA 385/9); зона запирается.</li><li>Schmiermittel und Öl — смазочные материалы и масло: внутри помещения; для небольших количеств в таблице указано отсутствие вентиляции; зона запирается; масло может храниться с топливом.</li><li>Farben — краски: внутри помещения; для небольших количеств в таблице указано отсутствие вентиляции; зона запирается.</li></ul>Это перевод исходной таблицы, а не актуальная инструкция по хранению. Для конкретного продукта учитывать актуальный Sicherheitsdatenblatt и требования предприятия.')}<a href="assets/quelle-9.png" target="_blank" rel="noopener"><img class="reference-img" src="assets/quelle-9.png" alt="Originalseite 9: Lagerplätze für verschiedene Stoffe"><small>Originaltabelle in voller Grösse öffnen ↗</small></a>`,source(t,9));
}
if(tab==='abfallarten'&&t.wasteTypes)html=wastePanels(t);
if(tab==='depo'){
const reference=t.materialdepo;
const referencePhoto=reference ? `<div class="materialdepo-photo">${photo('assets/materialdepo/'+(reference.file??reference.page)+'.jpg','Materialdepo aus der Kursunterlage, PDF-Seite '+reference.page,'Инвентарь из материалов курса, страница PDF '+reference.page)}</div>` : '';
html=panel('Material bereitstellen',`${referencePhoto}<div class="depot">${t.depot.map((d,i)=>`<div class="item">${depotIllustration(t,i)}<div class="material-name">${reference?.numbers[i] && reference.numbers[i] !== "-" ? `<strong class="materialdepo-number">Nr. ${esc(reference.numbers[i])}</strong> ` : ""}${esc(d[0])}</div>${ru(esc(d[1]))}</div>`).join('')}</div>`,source(t,t.depoPage??(t.id==='entsorgen'?3:t.id==='lagern'?8:t.id==='verbundsteine'?13:17)));
if(t.id==='lagern'||t.id==='entsorgen')html+=panel('Bildmaterial, Augendusche',`<div class="photo-row">${photo('assets/foto-7-0.jpeg','Fest installierte Augendusche','Стационарное устройство для промывания глаз')}${photo('assets/foto-7-1.jpeg','Mobile Augendusche','Переносное устройство для промывания глаз')}</div>${ru('Фотографии из раздела Lagern von Materialien, страница 7 PDF. Augendusche также включена в список для сортировки отходов.')}`,source(t,7));
if(t.id==='verbundsteine')html+=panel('Bildmaterial, Verbundsteinbelag',`<div class="photo-row">${photo('assets/foto-11-0.jpeg?v=2','Verbundsteinbelag','Покрытие из брусчатки')}</div>${ru('Пример покрытия из Verbundsteine из материалов курса.')}`,source(t,11));
}
if(tab==='depo-test'){
html=renderDepoTrainer(t);
}
if(tab==='ablauf'){
const intro=t.id==='uek4-04'?' Rettung nur unter fachkundiger Anleitung üben.':t.id==='parkdienst'?' Gerätespezifische Sicherung und Wartung nach Bedienungsanleitung und Herstellerangaben.':'';
html=(intro ? `<div class="notice">${intro.trim()}</div>` : "")+t.groups.map((g,i)=>workflowPanel(t,g,i)).join('');
}
if(tab==='ablauf-test') html=t.groups.map(sequencePanel).join('');
if(tab==='pruefen'){
const q=t.quiz;html=panel('Wissen prüfen',`<p>${q.q}</p>${ru(esc(q.ru))}<div class="quiz-options">${shuffledAnswers(t).map(([a,i])=>`<button class="quiz-answer ${quizChoice!==null?(i===0?'correct':i===quizChoice?'wrong':''):''}" data-answer="${i}" ${quizChoice!==null?'disabled':''}>${esc(a[0])}${ru(esc(a[1]))}</button>`).join('')}</div>${quizChoice!==null?`<div class="feedback" role="status"><strong>${quizChoice===0?'Richtig.':'Noch einmal nachlesen.'}</strong><p>${esc(q.why[0])}</p>${ru(esc(q.why[1]))}</div><button class="button secondary small" id="retry" style="margin-top:15px">Erneut üben</button>`:''}`,source(t));

}
if(tab==='fragen'||tab==='karten'||tab==='praxis')html=trainingView(t,tab);
if(tab==='notizen')html=panel('Meine Reflexion',`<p>Was sitzt schon gut? Was möchtest du nochmals praktisch üben?</p>${ru('Что уже получается хорошо? Что нужно ещё раз отработать на практике?')}<label class="note-label" for="notes">Das ist mir gut gelungen</label><textarea id="notes" placeholder="Meine Erfahrungen und Merkhilfen …">${esc(s.notes||'')}</textarea><label class="note-label" for="repeat">Das muss ich nochmals wiederholen</label><textarea id="repeat" placeholder="Hier möchte ich noch sicherer werden …">${esc(s.repeat||'')}</textarea><p class="save-state" id="note-state">${storageOK?'Automatisch in diesem Browser gespeichert.':'Speichern nicht verfügbar. Bitte als Datei sichern.'}</p><button class="button secondary small" id="export">Lernstand & Notizen sichern ↓</button>`,source(t,t.pages[1]));
$('#topic-content').innerHTML=html;bind(t);
}
function workflowPanel(t,group,index){
  const steps=group.steps.map(([de,translation,sourceNumber],i)=>{
    const number=sourceNumber??i+1;
    return `<li class="step" value="${number}"><span class="step-no" aria-hidden="true">${number}</span><div class="step-text">${esc(de)}${ru(esc(translation))}</div></li>`;
  }).join('');
  const after=group.after ? `<p>${esc(group.after[0])}</p>${ru(esc(group.after[1]))}` : '';
  const note=group.note ? `<div class="notice"><strong>Hinweis zur Kursunterlage</strong><p>${esc(group.note[0])}</p>${ru(esc(group.note[1]))}</div>` : '';
  const page=t.workflowPage??(t.id==='entsorgen'?3:t.id==='lagern'?8:t.id==='verbundsteine'?12:17);
  return `<details class="panel workflow"${index===0?' open':''}>
    <summary><span>${esc(group.de)}</span></summary>
    ${translate()}
    ${ru(esc(group.ru))}<ol class="step-list" role="list">${steps}</ol>
    ${after}${note}${source(t,page)}
  </details>`;
}
function photo(src,de,rus){return `<button class="photo-card" data-photo="${src}" data-caption="${esc(de)}"><img src="${src}" alt="${esc(de)}" loading="lazy"><span>${esc(de)}</span><small>Foto aus der Kursunterlage, Vergrössern ↗</small>${ru(esc(rus))}</button>`}
let answerOrder=[1,0,2];
function shuffledAnswers(t){return answerOrder.map(i=>[t.quiz.answers[i],i])}
function shuffled(n){let a=Array.from({length:n},(_,i)=>i);for(let i=n-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}if(n>1&&a.every((x,i)=>x===i))a.push(a.shift());return a}
function shuffledList(items){const a=items.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function depoCategory(label){if(/^Eimer( [12])?$/.test(label))return 'eimer';if(/^(Mitlaufendes Sicherungsgerät|Verbindungsmittel)/.test(label))return 'sicherung';if(/Kompressor/.test(label))return 'kompressor';const v=label.normalize('NFKC').trim().toLocaleLowerCase('de');if(/schutzbrille/.test(v))return'schutzbrille';if(/handschuh/.test(v))return'handschuhe';if(/sicherheitsschuh/.test(v))return'sicherheitsschuhe';if(/signal|warntafel|warnschild/.test(v))return'signalisation';if(/reinig/.test(v))return'reinigung';return v}
// Related equipment should never appear as a wrong choice in the same round.
const cleaningFamilies = new Map();
for (const family of [
  'dose pour', 'boots rubber', 'wet mop flat dust textile', 'single spraydisc',
  'driver driverpad spraydriver pads spraypads pad', 'edge handpad',
  'dryvac brushvac', 'bucket yellowbucket windowbucket double press',
  'cloth blue blueskirting yellow red whitecloth windowcloth',
  'colorsponge whitesponge', 'ladder stepladder', 'glass surface sprayer',
  'basic alkali sanitary sanbasic foamprod wetproduct floorproduct',
  'carpetproduct shampoo', 'scraper glassscraper', 'watersqueegee squeegee'
]) {
  for (const id of family.split(' ')) cleaningFamilies.set(uk2Materials[id].de, family);
}
function depoCatalog(t){const all=topics.filter(topic=>courseOf(topic)===courseOf(t)).flatMap(topic=>topic.depot.map((d,index)=>({id:`${topic.id}-${index}`,topic,index,label:topic.id==='uek4-01' && d[0]==='Eimer' ? 'Eimer '+(index===8?'1':'2') : d[0],ru:d[1],correct:topic.id===t.id}))),expected=all.filter(p=>p.correct),category=p=>t.course===5?gardenFamily(p.label):t.course===2 ? cleaningFamilies.get(p.label) ?? p.label : depoCategory(p.label),used=new Set(expected.map(category)),decoys=all.filter(p=>!p.correct).filter(p=>{const key=category(p);if(used.has(key))return false;used.add(key);return true});return{all,expected,decoys}}
let depoDrag=null,depoDragEventsReady=false;
function setupDepoDragEvents(){if(depoDragEventsReady)return;depoDragEventsReady=true;document.addEventListener('pointermove',e=>{if(!depoDrag||e.pointerId!==depoDrag.pointerId)return;depoDrag.ghost.style.left=`${e.clientX}px`;depoDrag.ghost.style.top=`${e.clientY}px`;const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-drop-zone]');if(depoDrag.target!==target){depoDrag.target?.classList.remove('is-drop-hover');depoDrag.target=target;target?.classList.add('is-drop-hover')}});document.addEventListener('pointerup',e=>{if(!depoDrag||e.pointerId!==depoDrag.pointerId)return;const drag=depoDrag,target=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-drop-zone]');drag.target?.classList.remove('is-drop-hover');drag.ghost.remove();depoDrag=null;if(target?.dataset.dropZone==='basket'&&drag.origin==='shelf')setDepoTrainerSelection(drag.topic,drag.id,true);else if(target?.dataset.dropZone==='shelf'&&drag.origin==='basket')setDepoTrainerSelection(drag.topic,drag.id,false)});document.addEventListener('pointercancel',e=>{if(!depoDrag||e.pointerId!==depoDrag.pointerId)return;depoDrag.target?.classList.remove('is-drop-hover');depoDrag.ghost.remove();depoDrag=null})}
function beginDepoDrag(handle,e,t){if(state(t).depoTrainer?.success||e.button!==undefined&&e.button!==0)return;e.preventDefault();const id=handle.dataset.dragHandle,piece=depoCatalog(t).all.find(p=>p.id===id);if(!piece)return;const ghost=document.createElement('div');ghost.className='depo-drag-ghost';ghost.innerHTML=`${depotIllustration(piece.topic,piece.index)}<span>${esc(piece.label)}</span>`;ghost.style.left=`${e.clientX}px`;ghost.style.top=`${e.clientY}px`;document.body.append(ghost);depoDrag={id,topic:t,origin:handle.closest('.depo-basket-piece')?'basket':'shelf',pointerId:e.pointerId,ghost,target:null};try{handle.setPointerCapture(e.pointerId)}catch{}}

function newSequence(size, previous = []) {
  const ids = Array.from({length:size}, (_,i)=>i);
  const order = shuffledList(ids);
  if(size>1 && order.every((id,i)=>id===i)) order.push(order.shift());
  if(size>2 && order.every((id,i)=>id===previous[i])) {
    [order[0],order[1]]=[order[1],order[0]];
    if(order.every((id,i)=>id===i)) order.unshift(order.pop());
  }
  return {order, checked:false};
}

function sequencePanel(group,index) {
  sequenceRounds[index] ??= newSequence(group.steps.length);
  return panel(esc(group.de),`
    ${ru(esc(group.ru))}
    <p>Ordne die Schritte mit den Pfeilen oder tippe auf eine Nummer und wähle die neue Position.</p>
    ${ru('Расположи действия в правильном порядке. Используй стрелки или нажми на номер шага и выбери новое место.')}
    <div data-sequence="${index}">
      <ol class="sequence-list"></ol>
      <div class="sequence-bar">
        <div role="status"></div>
        <button type="button" data-shuffle>Neu mischen</button>
        <button type="button" data-verify>Prüfen</button>
      </div>
    </div>`, '', 'sequence-panel');
}

function moveStep(order,from,to) {
  if(to<0 || to>=order.length || from===to)return;
  order.splice(to,0,order.splice(from,1)[0]);
}

function bindSequences(t) {
  document.querySelectorAll('[data-sequence]').forEach(root=>{
    const index=Number(root.dataset.sequence);
    const steps=t.groups[index].steps;
    const list=root.querySelector('ol'), status=root.querySelector('[role=status]');
    const verify=root.querySelector('[data-verify]');
    function draw(){
      const {order,checked}=sequenceRounds[index];
      const right=order.filter((id,pos)=>id===pos).length;
      const done=checked && right===order.length;
      list.innerHTML=order.map((id,pos)=>{
        const [de,translation]=steps[id];
        const verdict=checked ? (pos===id?'right':'wrong') : '';
        const options=order.map((_,i)=>`<option${i===pos?' selected':''}>${i+1}</option>`).join('');
        return `<li class="sequence-row ${verdict}">
          <select aria-label="Schritt ${pos+1} verschieben auf Position" ${done?'disabled':''}>${options}</select>
          <div>${esc(de)}${ru(esc(translation))}</div>
          <div class="sequence-arrows">
            <button data-dir="-1" aria-label="Schritt ${pos+1} nach oben" ${!pos||done?'disabled':''}>↑</button>
            <button data-dir="1" aria-label="Schritt ${pos+1} nach unten" ${pos===order.length-1||done?'disabled':''}>↓</button>
          </div>
        </li>`;
      }).join('');
      status.innerHTML=!checked?'':done?'Reihenfolge richtig!'+ru('Всё верно!'):
        `${right} von ${order.length} richtig. Verschiebe die orange markierten Schritte.${ru('Верно: '+right+' из '+order.length+'. Переставь шаги, выделенные оранжевым.')}`;
      verify.hidden=done;
      verify.textContent=checked?'Erneut prüfen':'Prüfen';
    }
    function move(control,to){
      const row=control.closest('li');
      const from=Array.from(list.children).indexOf(row);
      const round=sequenceRounds[index];
      moveStep(round.order,from,to);
      round.checked=false;
      draw();
      const target=list.children[to];
      const arrow=target.querySelector('[data-dir="'+control.dataset.dir+'"]');
      (arrow&&!arrow.disabled?arrow:target.querySelector('select')).focus({preventScroll:true});
      target.scrollIntoView({block:'nearest',inline:'nearest'});
    }
    list.onchange=e=>move(e.target,e.target.selectedIndex);
    list.onclick=e=>{
      const button=e.target.closest('button[data-dir]');
      if(button&&!button.disabled)move(button,Array.from(list.children).indexOf(button.closest('li'))+Number(button.dataset.dir));
    };
    verify.onclick=()=>{
      sequenceRounds[index].checked=true;
      draw();
      list.querySelector('.wrong')?.scrollIntoView({block:'center'});
    };
    root.querySelector('[data-shuffle]').onclick=()=>{
      sequenceRounds[index]=newSequence(steps.length,sequenceRounds[index].order);
      draw();
      root.closest('.panel').scrollIntoView({block:'start'});
    };
    draw();
  });
}
function bind(t){const s=state(t);
if(t.course>=5)bindTraining(t);
if(t.wasteTypes)bindWaste(t);
document.querySelectorAll('.translate').forEach(b=>b.onclick=()=>{const el=b.closest('.panel'),active=el.classList.toggle('show-ru');
if(active && el.closest('.practice-overview') && !el.querySelector(':scope > .ru')) {
  const details=el.querySelector('details');
  if(details) details.open=true;
}
b.setAttribute('aria-expanded',active);b.textContent=active?(el.matches('.workflow')?'DE Скрыть':'DE Скрыть перевод'):'RU Перевести'});

if($('#depo-confirm')) bindDepoTrainer(t);
document.querySelectorAll('[data-photo]').forEach(b=>b.onclick=()=>openCoursePhoto(b,t));
document.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{quizChoice=+b.dataset.answer;const show=b.closest('.panel').classList.contains('show-ru');content(t);if(show){let p=document.querySelector('.panel');p.classList.add('show-ru');p.querySelector('.translate').setAttribute('aria-expanded','true');p.querySelector('.translate').textContent='DE Скрыть перевод'}});
if($('#retry'))$('#retry').onclick=()=>{quizChoice=null;answerOrder=shuffled(3);content(t)};
if(tab==='ablauf-test') bindSequences(t);
for(const key of ['notes','repeat'])if($('#'+key))$('#'+key).oninput=e=>{s[key]=e.target.value;persist();$('#note-state').textContent=storageOK?'Gespeichert, nur in diesem Browser.':'Speichern nicht möglich. Bitte als Datei sichern.'};if($('#export'))$('#export').onclick=exportState;
}
function exportState(){let file=new Blob([JSON.stringify({app:'ÜK Lernwerkstatt',version:1,exported:new Date().toISOString(),topics:Object.fromEntries(topics.map(t=>[t.id,{title:t.title,...state(t)}]))},null,2)],{type:'application/json'}),url=URL.createObjectURL(file),a=document.createElement('a');a.href=url;a.download='uek-lernstand-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);$('#live').textContent='Lernstand als Datei exportiert.'}
function route(){let id=location.hash.split('/')[1],t=topics.find(t=>t.id===id);if(t){tab='lernen';sequenceRounds=[];quizChoice=null;topic(t);window.scrollTo(0,0)}else{const course=location.hash==='#kurs-2'?2:location.hash==='#kurs-3'?3:location.hash==='#kurs-4'?4:location.hash==='#kurs-5'?5:location.hash==='#kurs-6'?6:null;query='';filter='all';home(course);window.scrollTo(0,0)}}
$('#close-photo').onclick=()=>$('#photo-dialog').close();initCourseNav();window.addEventListener('hashchange',route);route();

function overview(t) {
  const isCleaning = courseOf(t) === 2;
  const page = t.importantPage ?? {entsorgen:4, lagern:7, verbundsteine:13, parkdienst:18}[t.id];
  const assignment = t.wasteTypes
    ? ['Sortiere die Abfälle, beschrifte die Behälter und bereite sie für die Sammelstelle vor.',
       'Рассортируй отходы, подпиши ёмкости и подготовь их к сдаче в пункт сбора.']
    : t.goal;

  const question = isCleaning || t.course>=4
    ? panel('Praxisfrage', `<p>${esc(t.checks[0][0])}</p>${ru(esc(t.checks[0][1]))}
        <details><summary>Antwort anzeigen</summary>
          <p>${esc(t.quiz.why[0])}</p>${ru(esc(t.quiz.why[1]))}
        </details>`)
    : panel('Abschlusskontrolle', list(t.checks));
  const terms = isCleaning ? '' : panel('Fachwissen',
    `<details><summary>${t.wasteTypes ? 'Abfallarten und Entsorgung' : 'Fachbegriffe und Grundlagen'}</summary>
      ${t.id==='uek4-01'?photo('assets/kehrsysteme.jpg','Kehrschaufelsystem und Überwurfsystem','Прямое заметание и переброс через валик'):''}${list(t.knowledge)}</details>${t.course===5?courseFigures(t):''}`);
  return `<div class="practice-overview">
    <div class="overview-cover">${topicCardArt(t)}</div>
    ${panel('Auftrag', `<p>${esc(assignment[0])}</p>${ru(esc(assignment[1]))}
      ${t.wasteTypes ? '<button class="waste-shortcut" data-open-waste>20 Abfallarten mit Beispielen →</button>' : ''}`)}
    ${panel('Darauf kommt es an', list(t.important))}
    ${question}
    ${terms}
    <div class="overview-source">${source(t,page)}</div>
  </div>`;
}
