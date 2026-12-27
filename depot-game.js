function startRound(t, round = 1, score = 0) {
  const {expected, decoys} = depoCatalog(t);
  const count = round === 3 ? expected.length : Math.min(round === 1 ? 3 : 5, expected.length);
  const targets = shuffledList(expected).slice(0, count);
  const extra = shuffledList(decoys).slice(0, [0, 3, 5, 9][round]);
  return {
    round, score, attempts: 0, selected: [], checked: false, success: false,
    items: shuffledList([...targets, ...extra]).map(p => p.id)
  };
}

function getDepoTrainer(t) {
  const s = state(t);
  const catalog = depoCatalog(t);
  const byId = new Map(catalog.all.map(p => [p.id,p]));
  let game = s.depoTrainer;
  if (game && !game.round && Array.isArray(game.items)) {
    // Keep an unfinished full-list exercise as the final round.
    Object.assign(game, {round:3, score:0, attempts:0});
  }
  if (!game || !Array.isArray(game.items) || !game.items.every(id => byId.has(id)) ||
      !Array.isArray(game.selected) || ![1,2,3].includes(game.round)) {
    game = s.depoTrainer = startRound(t);
    persist();
  }
  const pieces = game.items.map(id => byId.get(id));
  const targets = pieces.filter(p => p.correct);
  const errors = pieces.filter(p => p.correct !== game.selected.includes(p.id));
  return {game, pieces, targets, errors};
}

function checkRound(t) {
  const {game,errors} = getDepoTrainer(t);
  if (game.success || game.checked) return;
  game.checked = true;
  game.success = !errors.length;
  if (game.success) {
    game.score += Math.max(1,3-game.attempts);
    const s = state(t);
    s.depoBest = Math.max(s.depoBest || 0, game.score);
  } else {
    game.attempts++;
  }
}

function renderDepoTrainer(t) {
  const {game:g, pieces, targets, errors} = getDepoTrainer(t);
  const selected = pieces.filter(p => g.selected.includes(p.id));
  const final = g.round === 3;
  const nextLabel = final ? 'Noch einmal' : 'Weiter';
  const fixing = g.checked && !g.success && errors.length > 0;
  const tile = p => {
    const picked = selected.includes(p);
    const mistake = g.checked && errors.includes(p);
    const mark = mistake ? (picked ? '− Entfernen' : '+ Hinzufügen') : picked ? '✓' : '';
    return `<div class="rack-slot">
      <button class="rack-item ${mistake?'mistake':''}" data-piece="${p.id}"
        aria-pressed="${picked}" ${g.success?'disabled':''}>
        ${depotIllustration(p.topic,p.index)}
        <span>${esc(p.label)}</span>${ru(esc(p.ru))}
        ${mark ? `<b>${mark}</b>` : ''}${mistake?ru(picked?"Убрать":"Добавить"):""}
      </button>
      ${g.success || picked ? '' : `<span class="depo-grip" data-drag-handle="${p.id}" aria-hidden="true">⠿</span>`}
    </div>`;
  };
  const result = g.success
    ? `<h3>${final?'Depo vollständig!':'Runde geschafft!'}</h3>
       <strong>+${Math.max(1,3-g.attempts)} ★</strong> &nbsp; ${g.score} / 9 ★
       ${ru(final?'Депо собрано!':'Раунд пройден!')}`
    : `<h3>Auswahl korrigieren</h3>
       <p>Tippe auf die markierten Karten. Entferne die überzähligen Gegenstände und füge die fehlenden hinzu.</p>
       ${ru('Нажми на выделенные карточки, чтобы убрать лишние предметы и добавить недостающие.')}`;
  return `<section class="panel depot-game">
    <div class="game-head">
      <div><strong>Runde ${g.round} / 3</strong> ${translate()}</div>
      <h2>${['','Schnellstart','Materialmix','Komplettes Depo'][g.round]}</h2>
      <p>Wähle alle Gegenstände im Regal, die zur Kursliste gehören.</p>
      ${ru('Выбери на полке все предметы из списка этой темы. В финале собери полное депо. За раунд даётся 3 звезды, каждая неудачная проверка снимает одну, минимум 1.')}
      <div class="round-bars">${[1,2,3].map(i=>`<i class="${i<=g.round?'lit':''}"></i>`).join('')}</div>
      <div><span>★ ${g.score} / 9</span><span>Rekord ${state(t).depoBest||0} / 9</span></div>
    </div>
    <details class="game-rules"><summary>Spielregeln</summary>
      Tippen oder am Griff in den Korb ziehen. Erneut antippen zum Entfernen.
      In Runde 3 sammelst du das ganze Depo. Pro Runde gibt es drei Sterne.
      Jeder Fehlversuch kostet einen Stern, mindestens einer bleibt.
      ${ru('Нажми на предмет или перетащи за ручку в корзину. Повторное нажатие убирает его.')}
    </details>
    ${g.checked?`<div class="round-review" role="status" tabindex="-1">${result}</div>`:''}
    <div class="game-rack" data-drop-zone="shelf">${pieces.map(tile).join('')}</div>
    <div class="game-dock" data-drop-zone="basket">
      <div class="fix-guide" role="status">${fixing
        ? `Noch zu korrigieren: ${errors.length}${ru('Осталось исправить: '+errors.length)}`
        : !g.success && g.attempts ? `Jetzt erneut prüfen${ru('Теперь проверь ещё раз')}` : ''}</div>
      <div class="game-bar">
        <button id="show-kit" aria-expanded="false">Korb ${selected.length} / ${targets.length} ⌃</button>
        <button id="depo-confirm">${g.success?nextLabel:fixing?'Zum Fehler':g.attempts?'Erneut prüfen':'Prüfen'}</button>
      </div>
      <div class="kit-items" hidden>${selected.map(p=>`<button class="depo-basket-piece" data-remove="${p.id}" ${g.success?'disabled':''}>
        <span class="depo-grip" data-drag-handle="${p.id}">⠿</span>${esc(p.label)} ×</button>`).join('')||'Korb leer'}</div>
    </div>
    <button id="depo-reset">Spiel neu starten</button>
  </section>`;
}

function redrawRound(t, target) {
  const translated = $('.depot-game').classList.contains('show-ru');
  persist();
  content(t);
  if (translated) $('.depot-game .translate').click();
  if (target) $(target)?.scrollIntoView({block:'center'});
}

function setDepoTrainerSelection(t,id,selected) {
  const {game} = getDepoTrainer(t);
  if (game.success || !game.items.includes(id)) return;
  const ids = new Set(game.selected);
  if (selected) ids.add(id);
  else ids.delete(id);
  game.selected = [...ids];
  // Keep the shelf steady and preserve keyboard focus across renders.
  const card = document.querySelector('[data-piece="'+id+'"]');
  const top = card.getBoundingClientRect().top;
  const focus = document.activeElement===card;
  const expanded = !$('.kit-items').hidden;
  if (game.attempts) game.checked = getDepoTrainer(t).errors.length > 0;
  redrawRound(t);
  if (expanded) $('#show-kit').click();
  const replacement = document.querySelector('[data-piece="'+id+'"]');
  if (focus) replacement.focus({preventScroll:true});
  window.scrollBy(0,replacement.getBoundingClientRect().top-top);
}

function bindDepoTrainer(t) {
  setupDepoDragEvents();
  const {game} = getDepoTrainer(t);
  document.querySelectorAll('[data-piece]').forEach(b=>{
    b.onclick=()=>setDepoTrainerSelection(t,b.dataset.piece,!game.selected.includes(b.dataset.piece));
  });
  document.querySelectorAll('[data-remove]').forEach(b=>{
    b.onclick=()=>setDepoTrainerSelection(t,b.dataset.remove,false);
  });
  document.querySelectorAll('[data-drag-handle]').forEach(h=>h.onpointerdown=e=>beginDepoDrag(h,e,t));
  $('#show-kit').onclick=e=>{
    const kit=$('.kit-items');
    kit.hidden=!kit.hidden;
    e.currentTarget.setAttribute('aria-expanded',String(!kit.hidden));
  };
  let lastError = -1;
  $('#depo-confirm').onclick=()=>{
    if (game.checked && !game.success) {
      const cards = document.querySelectorAll('.rack-item.mistake');
      if (cards.length) {
        const card = cards[++lastError % cards.length];
        $('.kit-items').hidden = true;
        $('#show-kit').setAttribute('aria-expanded','false');
        card.focus({preventScroll:true});
        card.scrollIntoView({block:'center'});
        return;
      }
      game.checked = false;
    }
    if (game.success) {
      state(t).depoTrainer = game.round===3 ? startRound(t) : startRound(t,game.round+1,game.score);
      redrawRound(t,'.game-head');
    } else {
      checkRound(t);
      redrawRound(t,'.round-review');
    }
  };
  $('#depo-reset').onclick=()=>{
    state(t).depoTrainer=startRound(t);
    redrawRound(t,'.game-head');
  };
}
