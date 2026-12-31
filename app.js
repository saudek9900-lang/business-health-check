// Screen code: one question at a time, then the result.
{
  const $ = id => document.getElementById(id);
  const KEY = 'business-health-check';
  const TOTAL = QUESTIONS.length;
  let answers = Array(TOTAL).fill(null), at = 0, view = 'ask', example = false;

  function save() {
    if (example) return;
    try { localStorage.setItem(KEY, JSON.stringify({ answers, at, view })); } catch { /* private mode: the check still works */ }
  }
  function load() {
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      if (!Array.isArray(s?.answers) || s.answers.length !== TOTAL) return;
      answers = s.answers.map(a => (Number.isInteger(a) && a >= 0 && a <= 3 ? a : null));
      at = Number.isInteger(s.at) && s.at >= 0 && s.at < TOTAL ? s.at : 0;
      view = s.view === 'result' && !answers.includes(null) ? 'result' : 'ask';
    } catch { /* nothing saved, or saved badly: start fresh */ }
  }

  function draw(move) {
    const done = answers.filter(a => a !== null).length;
    $('where').textContent = view === 'result' ? 'All 10 answered' : `Question ${at + 1} of ${TOTAL}`;
    $('tally').innerHTML = QUESTIONS.map((q, i) => `<li><button data-go="${i}" class="${answers[i] !== null ? 'done' : ''}"${view === 'ask' && i === at ? ' aria-current="step"' : ''} aria-label="Question ${i + 1}, ${q.short}${answers[i] !== null ? ', answered' : ''}"><b>${i + 1}</b><span>${q.short}</span><i></i></button></li>`).join('');
    if (view === 'result') drawResult(); else drawQuestion(done);
    if (move) {
      const h = $('bill').querySelector('h2');
      h.focus({ preventScroll: true });
      const top = document.querySelector('.book').getBoundingClientRect().top;
      if (top < 0 || view === 'result') document.querySelector(view === 'result' ? '#bill' : '.book').scrollIntoView({ block: 'start' });
    }
    save();
  }

  function drawQuestion(done) {
    const q = QUESTIONS[at];
    const moves = [];
    if (at > 0) moves.push('<button class="link" id="back">Back</button>');
    if (answers[at] !== null && at < TOTAL - 1) moves.push('<button class="link" id="next">Next question</button>');
    if (done === TOTAL) moves.push('<button class="link" id="result">See my result</button>');
    if (done === 0) moves.push('<button class="link" id="example">See an example result first</button>');
    $('bill').innerHTML = `<div class="ask"><h2 tabindex="-1">${q.ask}</h2>
      <div class="answers" role="group" aria-label="Answers">${q.answers.map((a, i) => `<button data-a="${i}" aria-pressed="${answers[at] === i}">${a}</button>`).join('')}</div>
      <div class="moves">${moves.join('')}</div></div>`;
  }

  function drawResult() {
    const r = Health.check(answers, QUESTIONS, AREAS, POINTS), top = r.fixes.slice(0, 3);
    const best = r.areaScores.reduce((m, a) => (a.points > m.points ? a : m)), low = r.areaScores.reduce((m, a) => (a.points < m.points ? a : m));
    const title = top.length ? `${top[0].q.fix.title} first` : 'Nothing to fix right now';
    const text = !top.length ? 'You gave the best answer to all ten questions. Do the check again in three months to stay there.'
      : best.points === low.points ? 'Your five areas score the same, so start with the lowest answer.'
      : `Your strongest area is ${best.name.toLowerCase()}. Your weakest is ${low.name.toLowerCase()}.`;
    $('bill').innerHTML = `<div class="result">${example ? '<div class="example"><span>Example: a made-up spice shop</span><button class="link" id="own">Start my own check</button></div>' : ''}
      <div class="finding"><div><h2 tabindex="-1">${title}</h2><p style="margin-top:10px">${text}</p></div><div><div class="stamp hit"><b>${r.score}</b>out of 100<br>${r.band}</div></div></div>
      ${top.length ? `<div class="part"><h2>${top.length === 1 ? 'One thing to fix' : top.length === 2 ? 'Two things to fix, in order' : 'Three things to fix, in order'}</h2><ol class="fixes">${top.map(f => `<li><div><h3>${f.q.fix.title}</h3><p>${f.q.fix.why}</p><p><b>Do this now.</b> ${f.q.fix.now}</p><p><b>You'll know it works when</b> ${f.q.fix.sign[0].toLowerCase() + f.q.fix.sign.slice(1)}</p></div></li>`).join('')}</ol></div>` : ''}
      <div class="part"><h2>Your five areas</h2><div class="areas">${r.areaScores.map(a => `<div><span>${a.name}</span><span class="bar"><i style="--w:${a.points / a.of * 100}%"></i></span><span class="n">${a.points} of ${a.of}</span></div>`).join('')}</div>
      <details><summary>See every answer and its points</summary><table class="marks"><thead><tr><th>Question and your answer</th><th class="n">Points</th></tr></thead><tbody>${r.rows.map(x => `<tr><td>${x.q.ask}<small>${x.answer}</small></td><td class="n">${x.points}</td></tr>`).join('')}</tbody></table></details></div>
      <div class="end">${example ? '' : '<button class="btn main" id="copy">Copy my result</button><button class="btn" id="again">Start again</button>'}</div><p class="note" id="copied" role="status" style="margin-top:10px">${example ? '' : 'To change an answer, tap its number in the list.'}</p></div>`;
  }

  function resultText() {
    const r = Health.check(answers, QUESTIONS, AREAS, POINTS);
    return [`Business health check: ${r.score} out of 100 (${r.band})`, ...r.areaScores.map(a => `${a.name}: ${a.points} of ${a.of}`), '',
      ...(r.fixes.length ? ['Fix first:', ...r.fixes.slice(0, 3).map((f, i) => `${i + 1}. ${f.q.fix.title}. ${f.q.fix.now}`)] : ['Nothing to fix right now.'])].join('\n');
  }

  function fresh() { answers = Array(TOTAL).fill(null); at = 0; view = 'ask'; example = false; draw(true); }

  $('bill').addEventListener('click', async e => {
    const a = e.target.closest('[data-a]');
    if (a) {
      answers[at] = Number(a.dataset.a);
      const open = answers.findIndex((x, i) => x === null && i > at), any = answers.indexOf(null);
      if (any < 0) view = 'result'; else at = open >= 0 ? open : any;
      return draw(true);
    }
    const id = e.target.id;
    if (id === 'back') { at--; draw(true); }
    else if (id === 'next') { at++; draw(true); }
    else if (id === 'result') { view = 'result'; draw(true); }
    else if (id === 'example') { example = true; answers = EXAMPLE.slice(); view = 'result'; draw(true); }
    else if (id === 'own' || id === 'again') fresh();
    else if (id === 'copy') {
      try { await navigator.clipboard.writeText(resultText()); $('copied').textContent = 'Copied. Paste it into a message or a note.'; }
      catch { $('copied').textContent = 'Your browser blocked copying. Take a screenshot instead.'; }
    }
  });
  $('tally').addEventListener('click', e => {
    const b = e.target.closest('[data-go]');
    if (!b) return;
    if (example) { answers = Array(TOTAL).fill(null); example = false; }
    at = Number(b.dataset.go); view = 'ask'; draw(true);
  });

  load();
  draw(false);
}
