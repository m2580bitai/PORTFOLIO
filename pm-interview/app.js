const CATS = {
  design: { name: 'Product design', mins: 20, labels: ['User and problem', 'What I would build', 'How I would measure it'],
    intro: 'The interviewer wants to see you choose a user and a problem before a feature.',
    steps: ['<b>Clarify</b> the goal, market and limits. Take one minute.', '<b>Choose one user group</b> and say why.', '<b>List pain points</b>, then rank by severity and frequency.', '<b>Offer three ideas</b> and pick one by impact and effort.', '<b>Describe the first version</b> as a short user journey.', '<b>Name one success metric, one guardrail and the main risk.</b>'],
    ex: ['Design a vending machine for blind people', '“I will assume an indoor office machine, and that independence is the goal. Blind users face three problems: knowing what is inside, choosing correctly and finding the item afterwards.”', '“Choosing correctly matters most, because a mistake costs money and trust. I considered a phone app, a voice assistant and a tactile keypad with audio. I would launch the keypad and headphone audio, since it needs no phone and keeps the purchase private.”', '“The user plugs in headphones, hears categories, enters a code, hears the item and price, confirms, taps to pay and collects from one fixed tray.”', '“My main metric is purchases completed without help. The guardrail is transaction time for everyone. I would test with blind users before choosing the final layout.”'] },
  metrics: { name: 'Data and metrics', mins: 15, labels: ['Goal', 'Metrics I would choose', 'Guardrails and checks'],
    intro: 'Start from the value the product creates. A list of metrics without a goal is a weak answer.',
    steps: ['<b>State what the product is for</b> and its stage.', '<b>Name the user action</b> that proves value.', '<b>Choose one primary metric</b> with a time period.', '<b>Add supporting metrics</b> along the journey: reach, activation, engagement, retention.', '<b>Add guardrails</b> for quality, trust and other products.', '<b>Say what decision</b> the number would change.'],
    ex: ['Measure the success of the Save feature at Facebook', '“Save exists so people can return to something useful later. So saving alone is not success; coming back is.”', '“My primary metric is weekly users who reopen at least one saved item. To diagnose it, I would track how many people discover Save, saves per user and the share of items opened within 30 days.”', '“My guardrails are overall session quality and time to find an item. If saves grow while reopens stay flat, people are hoarding.”', '“In that case I would work on reminders and search, rather than making the Save button bigger.”'] },
  problem: { name: 'Problem solving', mins: 15, labels: ['Clarify first', 'Hypotheses and cuts', 'Decision and next step'],
    intro: 'Stay calm and narrow the problem. Do not name a cause before you have located the drop.',
    steps: ['<b>Define the metric</b>: size, time period and comparison.', '<b>Check the data</b> and tracking.', '<b>Locate the change</b> by region, platform, version and user type.', '<b>Walk the funnel</b> to find the first broken step.', '<b>Rank internal and external causes</b> by fit with the evidence.', '<b>Fix, verify and prevent.</b> Say what you would tell stakeholders.'],
    ex: ['Instagram daily users dropped by 20%', '“Is this 20% against yesterday or the same day last week? And is it global? I would first confirm that logging and the definition have not changed.”', '“Next I would split by country, operating system, app version and new versus existing users. Suppose the fall is mostly Android, on the latest version.”', '“That makes a competitor or holiday unlikely. I would follow the funnel: app open, login, feed load. If login success fell after the release, that is my leading hypothesis.”', '“I would pause the rollout, roll back and check that recovery matches the affected group. Then I would add a login alert and share what we learned.”'] },
  estimation: { name: 'Estimation', mins: 10, labels: ['Formula', 'Assumptions and maths', 'Answer'],
    intro: 'The method matters more than the number. Speak your assumptions so the interviewer can correct them.',
    steps: ['<b>Clarify</b> the place, period and unit.', '<b>Write the formula</b> before any number.', '<b>Use round assumptions</b> and say where they come from.', '<b>Calculate aloud</b> and keep the units.', '<b>Check it another way.</b>', '<b>Give a range</b> and name the assumption that matters most.'],
    ex: ['Passengers arriving at San Francisco airport each day', '“I will count arriving passengers on an average day, including connections. The formula is arriving flights times passengers per flight.”', '“Assume 540 arrivals a day. Planes average 160 seats at about 81% full, so 130 passengers. 540 times 130 is about 70,000.”', '“As a check, assume the airport handles 52 million passengers a year. Half arrive, so 26 million divided by 365 is about 71,000. The two methods agree.”', '“My answer is about 70,000, with a range of 60,000 to 85,000 by season. Flight count is the assumption I would verify first.”'] },
  behavioural: { name: 'Behavioural', mins: 5, labels: ['What they are testing', 'How to structure your answer', 'Avoid'],
    intro: 'Prepare eight true stories and adapt them. Spend most of your time on what you did.',
    steps: ['<b>Situation:</b> one or two sentences of context.', '<b>Task:</b> the goal and why it was difficult.', '<b>Action:</b> your decisions, about 60% of the answer.', '<b>Result:</b> a number you can defend.', '<b>Learning:</b> what you do differently now.', '<b>Keep it near two minutes</b> and let them ask for more.'],
    ex: ['Tell me about a time you influenced engineering (template: fill in your own facts)', '“Our [product] was losing [number]% of users at [step]. Engineering wanted to work on [other priority], and they had a fair reason: [reason].”', '“I first asked them to walk me through their concern. Then I shared [three customer calls or data], and we looked for a smaller version together.”', '“We agreed to test [reduced scope] for [time]. I wrote the success rule before launch and moved [item] out of the sprint to make room.”', '“The result was [measured change]. I learned to bring engineers the problem early, instead of a finished solution.”'] }
};
const DATA = window.PM_DATA, KEY = 'pm-academy-v1', $ = id => document.getElementById(id);
let progress = {}; try { progress = JSON.parse(localStorage.getItem(KEY)) || {}; } catch {}
let cat = CATS[location.hash.slice(1)] ? location.hash.slice(1) : 'design', timer;
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const mark = (id, v) => { progress[id] = v; try { localStorage.setItem(KEY, JSON.stringify(progress)); } catch {} };
const status = id => progress[id] ? `<span class="st ${progress[id]}">${progress[id] === 'ready' ? 'Ready' : 'Revise'}</span>` : '<span></span>';
const answer = (c, i) => `<dl>${CATS[c].labels.map((l, n) => `<dt>${l}</dt><dd>${esc(DATA[c][i][n + 1])}</dd>`).join('')}</dl>`;
const rate = id => `<div class="row"><button class="btn" data-rate="ready" data-id="${id}" aria-pressed="${progress[id] === 'ready'}">I am ready</button><button class="btn" data-rate="revise" data-id="${id}" aria-pressed="${progress[id] === 'revise'}">Revise later</button></div>`;

function drawTabs() {
  $('tabs').innerHTML = Object.entries(CATS).map(([k, c]) => {
    const done = DATA[k].filter((_, i) => progress[`${k}-${i + 1}`] === 'ready').length;
    return `<button class="btn" data-cat="${k}" aria-pressed="${k === cat}">${c.name}${done ? ` · ${done} ready` : ''}</button>`;
  }).join('');
}
function drawGuide() {
  const c = CATS[cat], [t, ...p] = c.ex;
  $('guide').innerHTML = `<div><h2>How to answer: ${c.name.toLowerCase()}</h2><p>${c.intro}</p><ol>${c.steps.map(s => `<li>${s}</li>`).join('')}</ol></div><div class="spoken"><h3>Example, spoken aloud: ${t}</h3>${p.map(x => `<p>${x}</p>`).join('')}</div>`;
}
function drawList() {
  const term = $('search').value.trim().toLowerCase(), f = $('filter').value;
  const rows = (term ? Object.keys(CATS) : [cat]).flatMap(k => DATA[k].map((q, i) => ({ k, i, q, id: `${k}-${i + 1}` })))
    .filter(r => (!term || r.q[0].toLowerCase().includes(term)) && (!f || (f === 'none' ? !progress[r.id] : progress[r.id] === f)));
  $('count').textContent = rows.length ? `${rows.length} question${rows.length > 1 ? 's' : ''}${term ? ' across all categories' : ''}` : 'No questions match. Clear the search or change the filter.';
  $('list').innerHTML = rows.map(r => `<details class="q" id="${r.id}"><summary><span class="n">${r.i + 1}</span><span>${esc(r.q[0])}${term ? ` <span class="meta">(${CATS[r.k].name})</span>` : ''}</span>${status(r.id)}</summary><div class="ans">${answer(r.k, r.i)}${rate(r.id)}</div></details>`).join('');
}
function practise() {
  const i = Math.floor(Math.random() * 100), c = CATS[cat], id = `${cat}-${i + 1}`, box = $('practice');
  clearInterval(timer); let left = c.mins * 60;
  const show = () => `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
  box.hidden = false;
  box.innerHTML = `<div class="row" style="justify-content:space-between"><span class="meta">${c.name} · question ${i + 1} · ${c.mins} minutes</span><span id="clock" role="timer">${show()}</span></div><h2 id="pq" tabindex="-1">${esc(DATA[cat][i][0])}</h2><p>Answer aloud using the ${c.steps.length} steps below. Then compare.</p><div id="reveal" hidden>${answer(cat, i)}${rate(id)}</div><div class="row" style="margin-top:16px"><button class="btn primary" id="show">Show outline</button><button class="btn" id="next">Another question</button><button class="btn" id="close">Close</button></div>`;
  timer = setInterval(() => { left--; $('clock').textContent = left > 0 ? show() : 'Time is up'; if (left <= 0) clearInterval(timer); }, 1000);
  $('show').onclick = e => { $('reveal').hidden = false; e.target.hidden = true; clearInterval(timer); };
  $('next').onclick = practise;
  $('close').onclick = () => { clearInterval(timer); box.hidden = true; $('start').focus(); };
  $('pq').focus({ preventScroll: true }); box.scrollIntoView({ block: 'start' });
}
document.addEventListener('click', e => {
  const t = e.target.closest('[data-cat],[data-rate]'); if (!t) return;
  if (t.dataset.cat) {
    cat = t.dataset.cat; history.replaceState(null, '', `#${cat}`); $('search').value = '';
    drawTabs(); drawGuide(); drawList(); document.querySelector(`[data-cat="${cat}"]`).focus(); return;
  }
  mark(t.dataset.id, t.dataset.rate);
  document.querySelectorAll(`[data-id="${t.dataset.id}"]`).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.rate === t.dataset.rate)));
  const s = document.querySelector(`#${t.dataset.id} summary > :last-child`); if (s) s.outerHTML = status(t.dataset.id);
  drawTabs();
});
$('start').onclick = practise; $('search').oninput = drawList; $('filter').onchange = drawList;
drawTabs(); drawGuide(); drawList();
