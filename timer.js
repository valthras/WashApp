import {
  $,
  state,
  t,
  title,
  esc,
  link,
  btn,
  header,
  duration,
  save,
  localDate,
  select,
  money,
  download,
  toast,
} from './common.js';
import { minutes, timing, calendar, deadline, load, dateKey, createSoak } from './logic.js';
import { icon } from './art.js';
import { gymNames } from './prep.js';

const pad = (n) => String(n).padStart(2, '0');
const hm = (d) => pad(new Date(d).getHours()) + ':' + pad(new Date(d).getMinutes());
const when = (time) =>
  (dateKey(new Date(time)) === dateKey(new Date()) ? '' : localDate(time) + ' · ') + hm(time);
const clock = (s) => [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map(pad).join(':');
const soakTitle = () =>
  state.soak.plan.gymCondition
    ? t('Gym gear soak', 'Namáčení sportovního prádla')
    : t('Sock soak', 'Namáčení ponožek');
const soakTime = (seconds) => clock(seconds).slice(3);

function soakPanel(soak) {
  const L = load(soak.plan.id);
  return `<section class="clock tile stack" id="soakClock">
    <h2>${icon('drop')} ${soakTitle()}</h2>
    <div id="soakCount"></div>
    <progress id="soakProgress" max="1" aria-label="${soakTitle()}"></progress>
    <b id="soakMessage" role="status"></b>
    <p>${
      soak.plan.gymCondition
        ? `<b>${gymNames(soak.plan)}</b><br>` +
          t(
            'Rinse well, especially underarms and waistbands. Wash separately if any dye comes out.',
            'Dobře vymáchejte, hlavně podpaží a pas. Pokud prádlo pouští barvu, perte ho zvlášť.',
          )
        : t(
            'Gently rub the heels and soles, rinse thoroughly and put the socks in a mesh bag. Leave out any pair that released dye.',
            'Jemně promněte paty a chodidla, důkladně vymáchejte a dejte ponožky do síťky. Ponožky, které pustily barvu, vynechte.',
          )
    }</p>
    <div class="callout">${t('Next', 'Potom')} · ${title(L)} · ${L.t}°C · ${L.spin} ${t('rpm', 'ot/min')}</div>
    ${btn('finishSoak', t('Rinsed · open main wash', 'Vymácháno · otevřít praní'), 'arrow', 'primary')}
    <div class="actions">${btn('soakCalendar', t('Calendar reminder', 'Do kalendáře'), 'calendar')}
      ${btn('cancelSoak', t('Cancel soak timer', 'Zrušit časovač namáčení'), '', 'text')}</div>
  </section>`;
}

export function startSoak(plan) {
  if (state.soak) {
    toast(
      t(
        'A soak is already running. Check it before starting another.',
        'Namáčení už běží. Nejdříve ho zkontrolujte.',
      ),
    );
    return;
  }
  state.soak = createSoak(plan, Date.now());
  save();
}

export function stopSoak(done) {
  const soak = state.soak;
  if (!soak) return;
  if (
    done &&
    soak.end > Date.now() &&
    !confirm(t('Finish soaking early and open the main wash?', 'Ukončit namáčení dříve a otevřít praní?'))
  )
    return;
  if (
    !done &&
    !confirm(
      t(
        'Cancel the soak timer? Remember to rinse the items.',
        'Zrušit časovač namáčení? Nezapomeňte prádlo vymáchat.',
      ),
    )
  )
    return;
  state.soak = null;
  save();
  return soak.plan;
}

export function timer() {
  const run = state.run;
  const hasLeave = run?.leave && run.leave > Date.now();
  const day = hasLeave && dateKey(new Date(run.leave)) !== dateKey(new Date()) ? 'tomorrow' : 'today';
  const recent = state.history.filter(
    (r) => dateKey(new Date(r.end)).slice(0, 7) === dateKey(new Date()).slice(0, 7),
  );
  const priced = recent.filter((r) => r.cost != null);
  return `${header(t('Wash timer', 'Časovač praní'), t('Times are estimates. Check the machine’s display before you leave.', 'Časy jsou orientační. Před odchodem zkontrolujte displej.'))}
    ${state.soak ? soakPanel(state.soak) : ''}
    ${
      run
        ? `<section class="clock tile stack">
      <h2>${title(load(run.id))}</h2><div id="count"></div>
      <progress max="1" id="progress" aria-label="${t('Wash progress', 'Průběh praní')}"></progress>
      <div id="finish"></div>
      <div class="actions">${btn('calendar', t('Calendar reminder', 'Do kalendáře'), 'calendar', 'soft')}${btn('finish', t('Mark done', 'Hotovo'), 'check', 'primary')}${btn('cancelRun', t('Cancel timer', 'Zrušit časovač'), '', 'text')}</div>
    </section>`
        : ''
    }
    <form class="tile stack" id="timerForm">
      <h2>${run ? t('Update your estimate', 'Upřesnit odhad') : t('When will it finish?', 'Kdy bude hotovo?')}</h2>
      <label>${t('Time on the display', 'Čas na displeji')}<input id="left" name="left" type="text" inputmode="decimal" maxlength="5" autocomplete="off" placeholder="${run ? t('Keep current estimate', 'Ponechat odhad') : '1.49'}" ${run ? '' : 'required'}></label>
      <p>${t('Enter 1.49 for 1 h 49 min, or 26 for 26 min.', 'Zadejte 1.49 pro 1 h 49 min nebo 26 pro 26 min.')}</p>
      <div class="pair">${select(
        'day',
        t('Departure day', 'Den odchodu'),
        [
          ['today', t('Today', 'Dnes')],
          ['tomorrow', t('Tomorrow', 'Zítra')],
        ],
        day,
      )}
        <label>${t('Leave at (optional)', 'Odchod (volitelné)')}<input name="leave" type="time" value="${hasLeave ? hm(run.leave) : ''}"></label>
      </div>
      <div role="status" id="preview"></div>
      <button class="btn primary">${icon('running')}${run ? t('Update timer', 'Upravit časovač') : t('Start timer', 'Spustit časovač')}</button>
    </form>
    ${link('trouble', t('Display, stopping early & error codes', 'Displej, ukončení a chybové kódy'), 'guide')}
    ${
      state.history.length
        ? `<section class="tile stack"><h2>${t('Wash history', 'Historie praní')}</h2>
      <p>${t('This month', 'Tento měsíc')} · ${recent.length} ${t('completed', 'dokončeno')} · ${priced.length ? money(priced.reduce((n, r) => n + r.cost, 0)) : '—'} (${priced.length}/${recent.length} ${t('priced', 's cenou')})</p>
      ${state.history.map((r) => `<div class="spread"><div><b>${title(load(r.id))}</b><p>${localDate(r.end)} · ${hm(r.end)}</p></div>${money(r.cost)}</div>`).join('')}</section>`
        : ''
    }`;
}

function verdict(run, now) {
  const { left, expired, spare } = timing(run, now);
  let html = t('Estimated finish', 'Předpokládaný konec') + ' <b>' + when(run.end) + '</b>';
  if (!left)
    return t(
      'Time is up. Check the machine before unloading.',
      'Čas vypršel. Před vyjmutím prádla zkontrolujte pračku.',
    );
  if (expired)
    return (
      html +
      '<p>' +
      t('Departure time has passed. Choose a new time.', 'Čas odchodu už uplynul. Zvolte nový čas.') +
      '</p>'
    );
  if (spare != null) {
    const summary =
      spare >= 10
        ? duration(spare) + ' ' + t('to spare', 'rezerva')
        : spare < 0
          ? duration(-spare) + ' ' + t('too late', 'po odchodu')
          : t('Less than 10 minutes to unload', 'Na vyjmutí zbývá méně než 10 minut');
    html += `<p>${t('Leave', 'Odchod')} ${when(run.leave)} · ${summary}</p>`;
    if (spare < 10)
      html += `<p>${t('Check the current wash phase before making changes.', 'Před změnou ověřte fázi programu.')} ${link('trouble/cut', t('Options', 'Možnosti'), '', 'text')}</p>`;
  }
  return html;
}

function preview() {
  const f = $('timerForm'),
    now = Date.now();
  const n = minutes(f.left.value);
  const leave = deadline(f.day.value, f.leave.value, now);
  const error = Number.isNaN(leave)
    ? t('Choose a future departure or select Tomorrow.', 'Zvolte pozdější odchod nebo vyberte Zítra.')
    : !n && (f.left.value || !state.run)
      ? t('Enter a valid time from 1 minute to 24 hours.', 'Zadejte platný čas od 1 minuty do 24 hodin.')
      : '';
  const run = {
    start: state.run?.start || now,
    end: n ? now + n * 60000 : state.run?.end,
    leave,
    id: state.run?.id || null,
    cost: state.run?.cost ?? null,
  };
  $('preview').innerHTML = error ? `<p class="watch">${error}</p>` : verdict(run, now);
  return error ? null : run;
}
export function previewTimer() {
  preview();
}
export function refreshTimer() {
  const { run, soak } = state,
    bar = $('activity'),
    now = Date.now();
  const onTimerPage = !!$('timerForm');
  if (onTimerPage || (!run && !soak)) {
    if (bar.firstElementChild) bar.replaceChildren();
  } else if (!!$('miniWash') !== !!run || !!$('miniSoak') !== !!soak) {
    bar.innerHTML = `<a href="#running${soak ? '/soakClock' : ''}"><div class="timer-lines">
      ${soak ? `<div>${icon('drop')}<span>${soakTitle()}</span><b id="miniSoak"></b></div>` : ''}
      ${run ? `<div>${icon('running')}<span>${esc(title(load(run.id)))}</span><b id="miniWash"></b></div>` : ''}
    </div>${icon('right')}</a>`;
  }
  if (soak) {
    const { left, progress } = timing(soak, now);
    if (onTimerPage) {
      $('soakCount').textContent = soakTime(left);
      $('soakProgress').value = progress;
      const message = left
        ? t('Rinse at ', 'Vymáchat v ') + when(soak.end)
        : soak.plan.gymCondition
          ? t('Time to rinse the gym gear', 'Čas vymáchat sportovní prádlo')
          : t('Time to rinse the socks', 'Čas vymáchat ponožky');
      if ($('soakMessage').textContent !== message) $('soakMessage').textContent = message;
      $('soakClock').querySelector('[data-action=soakCalendar]').hidden = !left;
    } else {
      $('miniSoak').textContent = left ? soakTime(left) : t('Rinse now', 'Vymáchat');
    }
  }
  if (!run) return;
  const { left, progress } = timing(run, now);
  const text = left ? clock(left) : t('Check wash', 'Zkontrolovat');
  if (onTimerPage) {
    $('count').textContent = clock(left);
    $('progress').value = progress;
    const message = verdict(run, now);
    if ($('finish').innerHTML !== message) $('finish').innerHTML = message;
  } else {
    $('miniWash').textContent = text;
  }
}
export function submitTimer() {
  const run = preview();
  if (!run) return false;
  const changed = state.run && state.run.end !== run.end;
  state.run = run;
  save(
    changed
      ? t(
          'Time changed. Update any imported calendar reminder.',
          'Čas změněn. Upravte i případnou událost v kalendáři.',
        )
      : t('Timer saved', 'Časovač uložen'),
  );
  return true;
}
export function startWash(id, left, cost) {
  const n = minutes(left);
  if (!n) {
    toast(t('Use a time like 1.49 or 26.', 'Zadejte například 1.49 nebo 26.'));
    return false;
  }
  if (state.run && !confirm(t('Replace your current timer?', 'Nahradit stávající časovač?'))) return false;
  const start = Date.now();
  state.run = { id, start, end: start + n * 60000, leave: null, cost };
  save();
  return true;
}
export function stopTimer(done) {
  if (!state.run) return;
  if (
    !done &&
    !confirm(
      t('Cancel this timer? Your machine will keep running.', 'Zrušit časovač? Pračka bude pokračovat.'),
    )
  )
    return;
  if (done) {
    state.history.unshift({ ...state.run, end: Math.max(state.run.start + 1, Date.now()) });
    state.history = state.history.slice(0, 100);
  }
  state.run = null;
  save();
}
export function reminder(run) {
  if (!run || run.end <= Date.now()) return toast(t('The timer has ended.', 'Časovač skončil.'));
  download(
    run.plan ? 'WashApp-soak.ics' : 'WashApp.ics',
    calendar(run, Date.now()),
    'text/calendar;charset=utf-8',
  );
  toast(
    t('Open the file in Calendar and check the alert.', 'Otevřete soubor v kalendáři a ověřte upozornění.'),
  );
}
