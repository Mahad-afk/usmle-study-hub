// Source keys stay with each section so its flashcards and tutor answers share
// the same evidence. All lesson wording and numerical exercises are authored here.
import {books} from './books.js';
export const checkedOn = '2026-12-10';

const utah = 'https://ecg.utah.edu/lesson/';
const litfl = 'https://litfl.com/';
const merck = 'https://www.merckmanuals.com/professional/cardiovascular-disorders/';
const arrhythmia = merck + 'specific-cardiac-arrhythmias/';
const references = {
  ...Object.fromEntries(books.map(b=>[b.key,[b.title+' · '+b.chapter,b.url]])),
  svtGuide: ['ACC/AHA/ESC · Differential diagnosis of narrow-complex tachycardia','https://academic.oup.com/eurheartj/article/24/20/1857/559145'],
  tdp: ['Merck Manual Professional · Torsades de pointes',arrhythmia+'torsades-de-pointes-ventricular-tachycardia'],
  tdpTrace: ['LITFL · Polymorphic VT and torsades',litfl+'polymorphic-vt-and-torsades-de-pointes-tdp/'],
  flat: ['Resuscitation Council UK · How to read a rhythm strip','https://lms.resus.org.uk/modules/m20-v2-monitoring-rhythm/10346/m20/t10/content/m20_t10_010.htm'],
  territories: ['StatPearls · Anterior myocardial infarction','https://www.ncbi.nlm.nih.gov/sites/books/NBK562234/'],
  artefact: ['Pérez-Riera et al. · Main artifacts in electrocardiography', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6931710/'],
  reversal: ['LITFL · Limb lead reversal', litfl+'ecg-limb-lead-reversal-ecg-library/'],
  rbbb: ['LITFL · Right bundle branch block', litfl+'right-bundle-branch-block-rbbb-ecg-library/'],
  lbbb: ['LITFL · Left bundle branch block', litfl+'left-bundle-branch-block-lbbb-ecg-library/'],
  hypertrophy: ['LITFL · Left ventricular hypertrophy', litfl+'left-ventricular-hypertrophy-lvh-ecg-library/'],
  delta: ['LITFL · Pre-excitation patterns', litfl+'pre-excitation-syndromes-ecg-library/'],
  pac: ['LITFL · Premature atrial complexes', litfl+'premature-atrial-complex-pac/'],
  pvc: ['LITFL · Premature ventricular complexes', litfl+'premature-ventricular-complex-pvc-ecg-library/'],
  vf: ['LITFL · Ventricular fibrillation', litfl+'ventricular-fibrillation-vf-ecg-library/'],
  pace: ['Texas Heart Institute Journal · Pacemaker troubleshooting','https://pmc.ncbi.nlm.nih.gov/articles/PMC5067035/'],
  pacing: ['LITFL · Pacemaker malfunction',litfl+'pacemaker-malfunction-ecg-library/'],
  st: ['LITFL · ST segment',litfl+'st-segment-ecg-library/'],
  mi: ['Medical-Surgical Nursing · 12.5 Myocardial Infarction','https://openstax.org/books/medical-surgical-nursing/pages/12-5-myocardial-infarction'],
  acs: ['Merck Manual Professional · Acute coronary syndromes',merck+'coronary-artery-disease/overview-of-acute-coronary-syndromes-acs'],
  peri: ['LITFL · Pericarditis tracings',litfl+'pericarditis-ecg-library/'],
  highK: ['KDIGO · Acute hyperkalemia conference report','https://kdigo.org/wp-content/uploads/2018/04/KDIGO-Acute-Hyperkalemia-conf-report-FINAL.pdf'],
  highKTrace: ['LITFL · Hyperkalemia tracings',litfl+'hyperkalaemia-ecg-library/'],
  lowK: ['Merck Manual Professional · Hypokalemia','https://www.merckmanuals.com/professional/nephrology/electrolyte-disorders/hypokalemia'],
  lowKTrace: ['LITFL · Hypokalemia tracings',litfl+'hypokalaemia-ecg-library/'],
  standard: ['Utah ECG Learning Center · The standard 12-lead ECG', utah + '1'],
  method: ['Utah ECG Learning Center · A method of interpretation', utah + '2'],
  normal: ['Utah ECG Learning Center · The normal ECG', utah + '3'],
  utahBlock: ['Utah ECG Learning Center · Conduction abnormalities', utah + '6'],
  waves: ['Merck Manual Professional · ECG waves', 'https://www.merckmanuals.com/professional/multimedia/image/electrocardiography-ecg-waves'],
  merckECG: ['Merck Manual Professional · Electrocardiography', merck + 'cardiovascular-tests-and-procedures/electrocardiography'],
  physiology: ['StatPearls · Cardiac repolarization', 'https://www.ncbi.nlm.nih.gov/sites/books/NBK537194/'],
  overview: ['StatPearls · Electrocardiogram', 'https://www.ncbi.nlm.nih.gov/sites/books/NBK549803/'],
  gain: ['Society for Cardiological Science and Technology · Recording a 12-lead ECG', 'https://www.bmj.com/sites/default/files/response_attachments/2016/09/CAC_SCST_Recording_a_12-lead_ECG_final_version_2014_CS2v2.0.pdf#page=14'],
  rate: ['LITFL ECG Library · Rate', litfl + 'ecg-rate-interpretation/'],
  rhythm: ['LITFL ECG Library · Rhythm evaluation', litfl + 'ecg-rhythm-evaluation/'],
  placement: ['LITFL ECG Library · Electrode positions', litfl + 'ecg-lead-positioning/'],
  axis: ['LITFL ECG Library · QRS axis', litfl + 'ecg-axis-interpretation/'],
  qt: ['LITFL ECG Library · QT interval', litfl + 'qt-interval-ecg-library/'],
  sinus: ['LITFL ECG Library · Normal sinus rhythm', litfl + 'normal-sinus-rhythm-ecg-library/'],
  breathing: ['Cleveland Clinic · Respiratory sinus arrhythmia', 'https://my.clevelandclinic.org/health/diseases/21666-sinus-arrhythmia'],
  sinusVariation: ['LITFL ECG Library · Sinus arrhythmia', litfl + 'sinus-arrhythmia-ecg-library/'],
  afGuideline: ['2023 ACC/AHA/ACCP/HRS guideline · Table 4', 'https://www.heart.org/-/media/Files/Professional/Quality-Improvement/Get-With-the-Guidelines/Get-With-The-Guidelines-AFIB/AFib-Month/joglaretal20232023accahaaccphrsguidelineforthediagnosisandmanagementofatrialfibrillation.pdf?sc_lang=en#page=17'],
  fibrillation: ['Merck Manual Professional · Atrial fibrillation', arrhythmia + 'atrial-fibrillation'],
  flutter: ['Merck Manual Professional · Atrial flutter', arrhythmia + 'atrial-flutter'],
  flutterECG: ['LITFL ECG Library · Flutter tracings', litfl + 'atrial-flutter-ecg-library/'],
  blockGuideline: ['2018 ACC/AHA/HRS guideline · AV block definitions, pp. 6–7', 'https://www.acc.org/-/media/Non-Clinical/Files-PDFs-Excel-MS-Word-etc/Guidelines/2018/Guidelines_Made_Simple_2018_Bradycardia.pdf#page=6'],
  block: ['Merck Manual Professional · Atrioventricular block', arrhythmia + 'atrioventricular-block'],
};

export function section(title, body, keys, tags, cards) {
  const sources = keys.split(' ').map(key => {
    if (!references[key]) throw Error('Unknown ECG reference: ' + key);
    return references[key];
  });
  return {title, body, sources, tags, cards};
}
