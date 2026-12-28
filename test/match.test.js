import test from 'node:test';
import assert from 'node:assert/strict';
import { eventIcon, matchIcon } from '../src/index.js';

const SAMPLES = {
  'Geburtstag Anna': 'cake', 'Annas 40er': 'cake', 'Geburtstagsessen bei Oma': 'cake', 'Zahnarzt': 'tooth', 'Kinderzahnarzt': 'tooth', 'Hautarzt Dr. Muster': 'skin', 'Kinderarzt': 'doctor',
  'Müll': 'bin', 'Restmüll': 'bin-waste', 'Altpapier': 'bin-paper', 'Gelber Sack': 'bin-plastic', 'Oma': 'grandma', 'Kaffee bei Oma': 'coffee', 'Mädelsabend': 'ladiesnight', 'MAEDELSABEND': 'ladiesnight',
  'M-SA': 'subject-math', 'E-SA': 'subject-language', 'Bio-Test': 'subject-biology', 'Elternsprechtag': 'school', 'Adventsmarkt': 'christmas-market', 'Urlaub Italien': 'flag-it', 'Urlaub': 'palm',
  'Fußballtraining': 'soccer', 'Tag der offenen Tür': 'opendoor', 'Weltspartag': 'piggybank', 'Weihnachtsferien': 'winter', 'Hochzeit': 'ring', 'Hochzeitstag': 'anniversary', 'Christi Himmelfahrt': 'church',
  'Skikurs': 'ski', 'Protest': 'demo', 'nicht vergessen': 'note', 'Laternenumzug': 'lantern', 'Umzug': 'truck', 'Heilige Drei Könige': 'crown', 'Stephanstag': 'tree', 'Christtag': 'tree',
  'Birthday party': 'cake', 'Dentist': 'tooth', "Mother's Day": 'mom', 'Trip to Rome': 'city-rome', 'Dinner with Tom': 'plate', 'Parent-teacher conference': 'school', 'Flight to New York': 'city-newyork',
  'Piano lesson': 'piano', 'New Year’s Eve': 'firework', 'Christmas market': 'christmas-market', 'Baby shower': 'baby', 'Job interview': 'handshake', 'Take out the trash': 'bin', 'Oil change': 'car',
  '✈️ morgen': 'plane', '🇯🇵': 'flag-jp', '🏃🏽 mit Tom': 'run', 'Geb Tom': 'cake', 'Toms 50ger': 'cake', 'Konstanz': 'calendar', 'Toyota': 'car', 'Osterferien': 'egg', 'Sommerschule': 'school', 'Lieferung Holz': 'firewood', 'Holzlieferung': 'firewood', 'Lieferung Sofa': 'sofa', 'Lieferung': 'parcel', 'Paketlieferung': 'parcel', 'Pizza delivery': 'pizza', 'Delivery': 'parcel', 'Tigers vs Lions': 'lion', 'Tigers vs Rockets': 'ball', 
  'Stand Up Paddling': 'sup', 'Stand Up Comedy': 'comedy', 'Drohne fliegen': 'drone', 'Solarium': 'sunbed', 'Photovoltaik': 'solar', 'Alarmanlage Wartung': 'alarmsystem', 'Krampuslauf': 'krampus', 'Blutspenden': 'blood', 'Blut spenden': 'blood', 'Spenden': 'donation', 'Fastenbrechen': 'crescent', 'Fastenzeit': 'fasting', 'Stromrechnung': 'invoice', 'Kündigungsfrist': 'note', 'Handyvertrag kündigen': 'smartphone', 'Abo kündigen': 'contractend', 'Kaffee trinken': 'coffee', 'Babyschwimmen': 'swim', 'Weihnachtsbasar': 'tree', 'Kinderbasar': 'fleamarket', 'Hüpfburg': 'bouncycastle', 'Tanken': 'fuel', 'Wurmkur': 'deworming', 'Ölwechsel': 'oil', 'Donate blood': 'blood', 'Pay bills': 'invoice', 'Software update': 'update', 'Car': 'car', 'Rental car': 'rentalcar',
  'Städtereise Rom': 'city-rome', 'Urlaub Paris': 'city-paris', 'Urlaub Schweden': 'flag-se', 'Städtetrip': 'city', 'Rome, Italy': 'city-rome', 'Konzert Wien': 'microphone', 'Buß- und Bettag': 'church', 'Karfreitag': 'goodfriday', 'Fronleichnam': 'corpuschristi', 'Pfingstmontag': 'dove', '1. April': 'aprilfools', '21. April': 'calendar', 'Chinesisches Neujahr': 'redlantern', 'Neujahr': 'firework', 'Erntedankfest': 'harvest', 'Holi': 'colorpowder', 'Weltkindertag': 'playground', 'Wiener Schnitzel': 'calendar', 'Teneriffa': 'volcano', '🗽': 'city-newyork',
  'Soccer practice': 'soccer', 'Piano practice': 'piano',
  'xyz': 'calendar', '': 'calendar',
};
for (const [title, icon] of Object.entries(SAMPLES)) test(`"${title}" -> ${icon}`, () => assert.equal(matchIcon(title), icon));

test('missing title gives the fallback', () => {
  assert.equal(matchIcon(undefined), 'calendar');
  assert.equal(matchIcon(null, { fallback: null }), null);
  assert.equal(eventIcon('xyz', { fallback: null }), '');
});
test('own rules win over everything', () => {
  assert.equal(matchIcon('🎂 Rex', { rules: { dog: 'rex' } }), 'dog');
  assert.equal(matchIcon('Anna turns 7', { rules: { cake: ['bday', /turns \d+/i] } }), 'cake');
  assert.equal(matchIcon('Dentist', { rules: { dog: 'rex' } }), 'tooth');
});
test('a global regular expression keeps working', () => {
  const rules = { dog: /rex/gi };
  assert.deepEqual([1, 2, 3].map(() => matchIcon('Rex', { rules })), ['dog', 'dog', 'dog']);
});
test('one language only', () => {
  assert.equal(matchIcon('Zahnarzt', { languages: ['en'] }), 'calendar');
  assert.equal(matchIcon('Dentist', { languages: ['de'] }), 'calendar');
});
test('mistakes are reported', () => {
  assert.throws(() => matchIcon('x', { languages: ['xx'] }), RangeError);
  assert.throws(() => matchIcon('x', { rules: { nothing: 'x' } }), RangeError);
  assert.throws(() => matchIcon('x', { rules: { dog: '' } }), TypeError);
});
