// Each table recaps the cited sections immediately below it.
export const tables = {
  'twelve-leads': {
    label: 'Two planes on one recording',
    columns: ['Plane', 'Leads'],
    rows: [['Frontal', 'I, II, III, aVR, aVL, aVF'], ['Horizontal', 'V1 through V6']],
  },
  'qrs-axis': {
    label: 'Adult axis when the net QRS is clearly positive or negative',
    columns: ['Lead I', 'aVF', 'Lead II', 'Interpretation'],
    rows: [
      ['Positive', 'Positive', '—', '0° to +90°'],
      ['Positive', 'Negative', 'Positive', '−30° to 0°'],
      ['Positive', 'Negative', 'Negative', 'Left deviation'],
      ['Negative', 'Positive', '—', 'Right deviation'],
      ['Negative', 'Negative', '—', 'Extreme axis'],
    ],
  },
  'intervals': {
    label: 'Measurement landmarks',
    columns: ['Measurement', 'Start', 'End'],
    rows: [['PR', 'P onset', 'QRS onset'], ['QRS duration', 'QRS onset', 'QRS end'], ['QT', 'QRS onset', 'T end']],
  },
  'sinus-rhythm': {
    label: 'Sinus P-wave polarity',
    columns: ['Lead I', 'Lead II', 'Lead aVR'],
    rows: [['Usually upright', 'Usually upright', 'Usually negative']],
  },
  'atrial-rhythms': {
    label: 'Worked flutter example at an atrial rate of 300/min',
    columns: ['AV conduction', 'Calculation', 'Ventricular rate'],
    rows: [['2:1', '300 ÷ 2', '150 beats/min'], ['4:1', '300 ÷ 4', '75 beats/min']],
  },
  'av-block': {
    label: 'A classic Wenckebach sequence',
    columns: ['Atrial beat', 'Conducted PR'],
    rows: [['1', '160 ms'], ['2', '200 ms'], ['3', '240 ms'], ['4', 'P without a QRS'], ['5', '160 ms']],
  },
};
const cover = {
  'cardio-extension':['Cardiac physiology','ECG · cycle'],
  'physiology':['System physiology','Structure · function'],
  report:['12-lead report','Rate to ST–T'],signal:['Signal quality','SA → AV'],branches:['Ventricular activation','RBBB / LBBB'],voltage:['Voltage criterion','S + R'],ectopy:['Premature beats','PAC / PVC'],pacing:['Pacemakers','Sense · capture'],st:['Injury patterns','ST / PR'],potassium:['Electrolytes','T · U'],
  'lead-map': ['Frontal leads', 'I · II · III'],
  'axis': ['Frontal axis', 'I / aVF'],
  'interval': ['Intervals', 'PR · QRS · QT'],
  'sinus': ['Sinus origin', 'P-wave axis'],
  'atrial': ['Flutter conduction', '2:1 · 4:1'],
  'conduction': ['AV conduction', 'P to QRS'],
};
export function topicCover(kind) {
  const data = cover[kind];
  if (!data) return '';
  return '<div class="lesson-art type-cover cover-' + kind + '" aria-hidden="true"><span>' +
    data[0] + '</span><b>' + data[1] + '</b></div>';
}
