import { t, back, btn, link, header, download, toast, localDate } from './common.js';
import { dateKey } from './logic.js';
import { garment, icon } from './art.js';

export const gymTitle = () => t('After the gym', 'Po tréninku');
export const airKit = () =>
  t(
    'Washing later? Turn damp kit inside out and hang it with space between pieces. Put it in the basket once dry.',
    'Budete prát později? Vlhké oblečení obraťte naruby a rozvěste s mezerami. Do koše ho dejte až po uschnutí.',
  );

const weekdays = ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'];

export function gymGuide() {
  const days = t(
    ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    ['Pondělí', 'Úterý', 'Středa', 'Čtvrtek', 'Pátek', 'Sobota', 'Neděle'],
  );
  const short = t(
    ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    ['Po', 'Út', 'St', 'Čt', 'Pá', 'So', 'Ne'],
  );
  return `<div class="spread">${back('guide', t('Laundry guide', 'Rádce praním'))}</div>
    ${header(gymTitle())}
    <section class="tile stack air-kit">
      <div class="row">${garment('sport')}<h2>${t('Wash now or hang to dry', 'Hned vyprat nebo rozvěsit')}</h2></div>
      <p>${airKit()}</p>
      <p>${t(
        'Sweat and body oils can leave a lingering smell, especially when damp shirts sit in a pile. Airing buys time until wash day.',
        'Pot a kožní maz mohou zanechat zápach, zvlášť když vlhká trička leží na hromadě. Rozvěšení pomůže do dalšího praní.',
      )}</p>
      <details class="gym-calendar" id="workout"><summary>${icon('calendar')} ${t('Remind me after workouts', 'Připomenout po tréninku')}</summary>
        <form class="stack" id="airReminder">
          <fieldset><legend>${t('Repeat weekly on', 'Opakovat každý týden')}</legend><div class="gym-days">
            ${weekdays.map((day, i) => `<label><input type="checkbox" name="day" value="${day}" aria-label="${days[i]}"><span>${short[i]}</span></label>`).join('')}
          </div></fieldset>
          <label>${t('Time you get home', 'Čas návratu domů')}<input type="time" name="at" required></label>
          <button class="btn primary">${icon('download')}${t('Download calendar reminder', 'Stáhnout připomínku')}</button>
          <p role="status">${t(
            'Import the file into your phone calendar and check its alert. Edit or stop the weekly reminder there.',
            'Soubor načtěte do kalendáře v telefonu a ověřte upozornění. Tam můžete týdenní připomínku upravit nebo zrušit.',
          )}</p>
        </form>
      </details>
    </section>
    <section class="tile stack">
      <h2>${t('Still smells after drying?', 'Prádlo po uschnutí stále zapáchá?')}</h2>
      <p>${t(
        'If only the gym tops smell, rewash those tops inside out on a full Syntetické cycle at 30°C and 800 rpm if the labels allow. Skip softener. Unload promptly and dry with good airflow.',
        'Pokud zapáchají jen sportovní trička, vyperte znovu pouze ta. Obraťte je naruby a podle štítku použijte celý program Syntetické na 30 °C a 800 ot/min. Vynechte aviváž. Ihned vyjměte a sušte na vzdušném místě.',
      )}</p>
      ${btn('rewashGym', t('Rewash gym T-shirts', 'Znovu vyprat sportovní trička'), 'washer', 'primary')}
      <p>${t(
        'If the whole load smells musty, check drying time, detergent dose and the washer seal before repeating the wash.',
        'Pokud je zatuchlá celá náplň, zkontrolujte před dalším praním dobu sušení, dávku prostředku a těsnění pračky.',
      )}</p>
      <div class="actions">${link('care', t('Machine care', 'Péče o pračku'), 'care', 'text')}</div>
    </section>
    <section class="tile stack"><h2>${t('Next wash day', 'Příští praní')}</h2>
      <p>${t(
        'Lightly worn, colourfast dark kit can go with compatible dark tees and trunks. For sweatier gear, Builder offers a separate soak before the shared wash.',
        'Lehce nošené stálobarevné tmavé oblečení můžete přidat k vhodným tmavým tričkům a spodnímu prádlu. U propocených kusů lze před společným praním zvolit samostatné namáčení.',
      )}</p>
      ${link('build', t('Build a wash', 'Navrhnout praní'), 'build')}
    </section>`;
}

// Floating local time keeps recurring reminders at the same clock time across DST.
export function workoutReminder(selected, at, now = new Date()) {
  const days = weekdays.filter((day) => selected.includes(day));
  if (!days.length || !/^([01]\d|2[0-3]):[0-5]\d$/.test(at)) return null;
  const [hours, minutes] = at.split(':').map(Number);
  const first = new Date(now);
  first.setHours(hours, minutes, 0, 0);
  while (first <= now || !days.includes(weekdays[(first.getDay() + 6) % 7]))
    first.setDate(first.getDate() + 1);
  const start = dateKey(first).replaceAll('-', '') + 'T' + at.replace(':', '') + '00';
  const stamp = now.toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
  const summary = t('WashApp - Hang up damp gym gear', 'WashApp - Rozvěsit vlhké sportovní oblečení');
  const content = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//WashApp//Gym//EN',
    'BEGIN:VEVENT',
    'UID:gym-' + stamp + '@washapp',
    'DTSTAMP:' + stamp,
    'DTSTART:' + start,
    'DURATION:PT5M',
    'RRULE:FREQ=WEEKLY;BYDAY=' + days.join(','),
    'TRANSP:TRANSPARENT',
    'SUMMARY:' + summary,
    'BEGIN:VALARM',
    'TRIGGER:PT0S',
    'ACTION:DISPLAY',
    'DESCRIPTION:' + summary,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');
  return { first, content };
}

export function exportWorkout(form) {
  const fields = new FormData(form);
  const reminder = workoutReminder(fields.getAll('day'), fields.get('at'));
  if (!reminder) {
    toast(t('Choose at least one workout day.', 'Vyberte alespoň jeden tréninkový den.'));
    form.querySelector('input').focus();
    return;
  }
  download('WashApp-gym.ics', reminder.content, 'text/calendar;charset=utf-8');
  form.querySelector('[role=status]').textContent = t(
    'First reminder on ' +
      localDate(reminder.first) +
      '. Import the file and enable alerts in your calendar. Edit or stop the weekly reminder there.',
    'První připomínka dne ' +
      localDate(reminder.first) +
      '. Soubor načtěte do kalendáře a zapněte upozornění. Tam připomínku upravíte nebo zrušíte.',
  );
}
