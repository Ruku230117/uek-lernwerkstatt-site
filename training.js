function lessonTabs(t){
  const entries=[['lernen','Überblick']];
  if(t.course===6) entries.push(['fragen','Aufgaben'],['karten','Selbsttest']);
  else {
    if(t.wasteTypes) entries.push(['abfallarten','Abfallarten (20)']);
    if(t.depot.length) entries.push(['depo','Depo'],['depo-test','Depo-Test']);
    else entries.push(['praxis',t.n==='02'?'Kontrollblatt':'Kompost-Test']);
    entries.push(['ablauf','Arbeitsablauf'],['ablauf-test','Arbeitsablauf-Test'],['pruefen','Selbsttest']);
  }
  return [...entries,['notizen','Meine Notizen']];
}
function gardenFamily(label){
  if(/Spaten|Schaufel/.test(label))return "spade";
  if(/Doppelmeter|^Meter$/.test(label))return 'meter';
  if(/Pflastereimer|Pflasterkessel/.test(label))return 'bucket';
  if(/Faltsignal|Signalisationsmaterial/.test(label))return 'signal';
  if(/Handschuhe|handschuhe/.test(label))return 'gloves';
  return depoCategory(label);
}
function courseFigures(t){
  return ({'01':[3],'03':[9,11],'05':[17],'06':[23]}[t.n]||[]).map(p=>
    photo('assets/kurs/info'+p+'.jpg','Kursunterlage, Seite '+p,'Пособие, страница '+p)).join('');
}
function chapterCard(t){
  const count=t.questions.length;
  return `<article class="topic-card chapter"><div class="card-top"><span class="badge">Kapitel ${t.n}</span></div>
    <div class="topic-art"><img src="assets/topics/${t.id}.jpg" alt="" loading="lazy"></div>
    <h3>${esc(t.title)}</h3><p>${count} Aufgaben</p>
    <div class="card-bottom"><span class="status">${statusLabel(state(t).status)}</span><a class="card-link" href="#thema/${t.id}">Kapitel öffnen ↗</a></div></article>`;
}
function chapterOverview(t){
  const s=state(t), qs=t.questions;
  return panel('Kapitel '+t.n,`<p>${esc(t.title)}</p>${ru(esc(t.ru))}
    <p>${qs.filter(([id])=>s.answers?.[id]?.trim()).length} von ${qs.length} beantwortet</p>
    ${qs.map(([id,text,,translation])=>`<button class="question-link" data-question="${id}"><strong>${id}</strong><span>${esc(text)}${ru(esc(translation))}</span></button>`).join('')}`);
}
function questionBody(q){
  const [id,text,page,translation,figures]=q;
  return `<p>${esc(text)}</p>${ru(esc(translation))}${figures.map(p=>photo('assets/kurs/q'+p+'.jpg','Abbildung, Seite '+p,'Схема, страница '+p)).join('')}`;
}
function answerField(s,id,label,translation){
  return `<label for="entry-${id}">${label}</label>${ru(translation)}
    <textarea rows="3" id="entry-${id}" data-entry="${id}">${esc(s.answers?.[id]||'')}</textarea><small role="status"></small>`;
}
const compost=[
 ['Gemüse- und Obstreste','Остатки овощей и фруктов',true],['Kot von fleischfressenden Tieren','Экскременты плотоядных животных',false],
 ['Kaffeesatz und Teekraut','Кофейная гуща и чайная заварка',true],['Eierschalen','Яичная скорлупа',true],
 ['Papier und behandeltes Holz','Бумага и обработанная древесина',false],['Blumensträusse','Букеты цветов',true],
 ['Gekochte Lebensmittel','Приготовленная еда',false],['Balkon- und Zimmerpflanzen','Балконные и комнатные растения',true],
 ['Mit Krautfäule befallene Tomatenpflanzen','Томаты с фитофторозом',false],['Kleintiermist','Навоз мелких домашних животных',true],
 ['Verrottbare Kompostbeutel','Компостируемые пакеты',true],['Baum-, Strauch- und Heckenschnitt','Обрезки деревьев, кустов и изгороди',true],
 ['Blumen- und Gemüsestauden','Цветочные и овощные многолетники',true],['Rasenschnitt','Скошенная трава',true],['Laub','Листва',true]
];
function trainingView(t,tab){
  const s=state(t);
  if(tab==='praxis' && t.n==='02')return panel('Kontrollblatt',`<p>Übung zum Wartungs- und Kontrollplan</p>${ru('Упражнение по плану контроля и обслуживания')}
    ${[['Spielplatz und Spielgerät','Площадка и оборудование'],['Zeitpunkt und Kontrollteam','Время и состав группы'],['Feststellungen und Gefahren','Результаты и опасности'],['Lösungsvorschläge und zuständige Fachperson','Предложения и ответственный специалист']].map(([de,r],i)=>answerField(s,i,de,r)).join('')}
    <a class="source-link" href="https://www.bfu.ch/de/ratgeber/spielplatz" target="_blank" rel="noopener">BFU Spielplatz ↗</a>`,source(t,6));
  if(tab==='praxis')return panel('Was gehört laut Kurs in den Kompost?',ru('Что по пособию можно отправить в компост?')+
    shuffledList(compost).map(([de,r,yes])=>`<div class="compost-choice"><strong>${de}</strong>${ru(r)}
    <div><button class="button small" data-choice="${yes}">Ja</button> <button class="button secondary small" data-choice="${!yes}">Nein</button>
    <span role="status"></span></div></div>`).join(''),source(t,11));
  if(tab==='fragen')return t.questions.map(q=>`<div class="entry" id="frage-${q[0]}">${panel('Aufgabe '+q[0],questionBody(q)+answerField(s,q[0],'Meine Antwort','Мой ответ'),source(t,q[2]))}</div>`).join('');
  const deck=shuffledList(t.questions);
  decks.set(t,deck);
  return '<div id="recall"></div>';
}
const decks=new WeakMap();
function bindTraining(t){
  const s=state(t);
  document.querySelectorAll('[data-entry]').forEach(field=>field.oninput=()=>{
    s.answers??={};s.answers[field.dataset.entry]=field.value;persist();
    field.nextElementSibling.textContent=storageOK?'Gespeichert':'Speichern nicht möglich';
  });
  document.querySelectorAll('[data-question]').forEach(b=>b.onclick=()=>{
    document.querySelector('[data-tab="fragen"]').click();
    document.getElementById('frage-'+b.dataset.question).scrollIntoView({block:'start'});
  });
  document.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{
    const ok=b.dataset.choice==='true';
    b.parentElement.querySelector('span').innerHTML=ok?'Richtig'+ru('Верно'):'Noch einmal'+ru('Попробуй ещё раз');
  });
  const root=$('#recall');
  if(!root)return;
  const deck=decks.get(t);
  let translated=false;
  function draw(){
    if(!deck.length){
      root.innerHTML='<button class="button" id="restart-recall">Noch einmal</button>';
      $('#restart-recall').onclick=()=>content(t);return;
    }
    const q=deck[0],answer=s.answers?.[q[0]]?.trim();
    root.innerHTML=panel('Aufgabe '+q[0],`<p>Noch ${deck.length} von ${t.questions.length}</p>${questionBody(q)}
      <details><summary>Meine Antwort anzeigen</summary><p class="saved-answer">${esc(answer||'Keine Antwort gespeichert.')}</p></details>
      <p>Selbsteinschätzung ohne Lösungsschlüssel</p>${ru('Оцени себя самостоятельно. В пособии нет ключа ответов.')}
      <div class="recall-actions"><button class="button secondary" id="again">Wiederholen</button><button class="button" id="known">Gewusst</button></div>`,source(t,q[2]));
    const wrapper=root.querySelector('.panel'),button=root.querySelector('.translate');
    function switchLanguage(){
      wrapper.classList.toggle('show-ru',translated);
      button.setAttribute('aria-expanded',translated);
      button.textContent=translated?'DE Скрыть':'RU Перевести';
    }
    switchLanguage();button.onclick=()=>{translated=!translated;switchLanguage()};
    root.querySelectorAll('[data-photo]').forEach(b=>b.onclick=()=>openCoursePhoto(b,t));
    $('#again').onclick=()=>{deck.push(deck.shift());draw();root.scrollIntoView({block:'start'})};
    $('#known').onclick=()=>{deck.shift();draw();root.scrollIntoView({block:'start'})};
  }
  draw();
}
function openCoursePhoto(b,t){
  $('#large-photo').src=b.dataset.photo;
  $('#large-photo').alt=b.dataset.caption;
  $('#photo-caption').textContent=b.dataset.caption+(t.course===6?', Übungsdossier ÜK6':', ÜK Praxis EFZ, Kurs '+courseOf(t)+' (2023)');
  $('#photo-dialog').showModal();
}
