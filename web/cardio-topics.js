// Original teaching examples. Each section links to the references used for its mechanism.
const references = {
  mi: ['ESC/ACC/AHA/WHF · Universal Definition of Myocardial Infarction (2026)', 'https://www.jacc.org/doi/full/10.1016/j.jacc.2026.07.025'],
  placement: ['LITFL · ECG lead positioning', 'https://litfl.com/ecg-lead-positioning/'],
  posterior: ['LITFL · Posterior myocardial infarction', 'https://litfl.com/posterior-myocardial-infarction-ecg-library/'],
  extra: ['ESC/ACC/AHA/WHF · Supplemental ECG leads, section 28 (2018)', 'https://www.jacc.org/doi/full/10.1016/j.jacc.2018.08.1038'],
  junction: ['University of Utah ECG Learning Center · Junctional rhythms', 'https://ecg.utah.edu/lesson/5-2'],
  atlas: ['The Atlas of Emergency Medicine, 5e · Junctional escape rhythm', 'https://accessmedicine.mhmedical.com/content.aspx?bookid=2969&sectionid=250463155'],
  rhythm: ['StatPearls · Junctional rhythm', 'https://www.ncbi.nlm.nih.gov/books/NBK507715/'],
  ions: ['The Permanente Journal · Ionized calcium and the ECG', 'https://pubmed.ncbi.nlm.nih.gov/24626084/'],
  lowCa: ['Merck Manual Professional · Hypocalcemia', 'https://www.merckmanuals.com/en-ca/professional/nephrology/electrolyte-disorders/hypocalcemia'],
  highCa: ['Merck Manual Professional · Hypercalcemia', 'https://www.merckmanuals.com/en-ca/professional/nephrology/electrolyte-disorders/hypercalcemia'],
  total: ['Endotext · Hypocalcemia', 'https://www.ncbi.nlm.nih.gov/sites/books/NBK344077/'],
  measured: ['Rumancik et al. · QT interval and ionized calcium', 'https://pubmed.ncbi.nlm.nih.gov/660871/'],
  cycle: ['OpenStax Anatomy and Physiology · Cardiac cycle', 'https://openstax.org/books/anatomy-and-physiology/pages/19-3-cardiac-cycle'],
  first: ['Clinical Methods · The first heart sound', 'https://www.ncbi.nlm.nih.gov/sites/books/NBK333/?report=printable'],
  second: ['Clinical Methods · The second heart sound', 'https://www.ncbi.nlm.nih.gov/sites/books/NBK341/?report=reader'],
  split: ['Stanford Medicine 25 · Cardiac second sounds', 'https://med.stanford.edu/content/sm/stanfordmedicine25/the25/cardiac.html']
};
function sources(...keys) { return keys.map(key => references[key]); }
function task(prompt, choices, why, hint, distractors) { return {prompt, choices, why, hint, distractors}; }
function section(title, body, tags, sources, cards, task) { return {title, body, tags, sources, cards, task}; }
function lesson(id, title, caption, sections, depth) {
  return {id, module:'Advanced ECG and cardiac physiology', title, kind:'cardio-extension', caption, sections, depth};
}

export const cardioLessons = [
  lesson('extended-leads','Posterior and right ventricular ECG views',
    'Use the direction of ST changes to choose an additional view and explain what it contributes.', [
    section('A posterior change seen from the front',
      'V1 through V3 record from the anterior chest. Injury facing the posterior wall can therefore appear as horizontal ST depression in these anterior leads. A prominent R wave and upright T wave can strengthen that interpretation. A student seeing this combination should describe the distribution first. ST depression has several possible causes, and a standard ECG does not directly sample the posterior surface.',
      'posterior reciprocal mirror inferior infarct V1 V2 V3 ST depression tall R upright T', sources('mi','posterior'), [
        ['Why might posterior injury produce ST depression in V2?', 'V2 views the injury from the opposite direction, so posterior ST elevation can appear as reciprocal anterior depression.'],
        ['What accompanying QRS and T features can strengthen a posterior interpretation of ST depression in V1–V3?', 'A prominent R wave and upright T wave in the involved anterior leads.']
      ], task('A teaching ECG has horizontal ST depression most evident in V1–V3, broad prominent R waves there, and upright T waves. Which hypothesis best unifies that distribution?',
        ['Reciprocal changes from posterior injury','A right-sided infarct confirmed solely by V2','An infarct excluded by the absence of anterior ST elevation'],
        'The anterior leads can display an inverted view of a posterior injury current. A posterior recording would test this hypothesis more directly.',
        'Think about the wall opposite the electrodes showing the greatest ST depression.',
        ['V2 is a standard anterior lead. The case gives no right-sided recording to support that conclusion.','A posterior injury can be visible mainly through reciprocal anterior depression on the standard tracing.'])),
    section('Give the posterior wall its own leads',
      'V7, V8 and V9 extend the chest leads around the left side to the back. Keep the electrodes level with V6. Moving from V7 to V9 takes you from the posterior axillary line to the midscapular line and then to the left paraspinal region. ST elevation in these posterior views adds direct evidence when the anterior tracing shows reciprocal depression. Correct labels preserve the meaning of the added views.',
      'V7 V8 V9 posterior axillary midscapular paraspinal V6 posterior leads placement', sources('extra','placement'), [
        ['Which additional leads directly sample a suspected posterior injury distribution?', 'V7, V8 and V9.'],
        ['Along the back, what anatomical landmark identifies V8 between V7 and V9?', 'The left midscapular line, at the horizontal level of V6.']
      ], task('You add three electrodes at V6 height. The middle electrode lies on the left midscapular line. Which label belongs on that channel?',
        ['V8','V7','V4R'], 'V8 occupies the midscapular position between posterior axillary V7 and left paraspinal V9.',
        'Trace the numbering as the electrodes move from the left side toward the spine.',
        ['V7 is the more lateral electrode on the posterior axillary line.','V4R is a right anterior chest lead.'])),
    section('Look right during an inferior pattern',
      'When II, III and aVF show an inferior injury pattern, a right-sided tracing can show whether the right ventricle is also involved. V4R sits at the fifth right intercostal space on the midclavicular line. ST elevation in V4R supports right ventricular involvement in the appropriate setting. Right-sided ST changes can fade, so the time of recording matters when comparing two tracings.',
      'inferior right ventricular infarct RV V4R II III aVF right midclavicular transient', sources('mi','extra','placement'), [
        ['Where is the V4R electrode placed for a right ventricular recording?', 'At the fifth right intercostal space on the right midclavicular line.'],
        ['How does ST elevation in V4R refine an inferior injury pattern?', 'It supports accompanying right ventricular involvement.']
      ], task('An inferior ST-elevation pattern is followed by a right-sided ECG with ST elevation in V4R. What does the extra lead contribute?',
        ['Evidence of right ventricular involvement','Direct examination of the posterior left ventricular wall','Proof that the entire infarct is limited to the right ventricle'],
        'The added channel faces the right ventricle. Combine it with the inferior pattern already present.',
        'Ask which chamber lies under a right-sided precordial lead.',
        ['V7 through V9 add the direct posterior views.','One regional lead cannot establish the full extent of an infarct.']))
  ], {reasoning:'Begin with the leads that share a change, then choose a new electrode position that directly faces the proposed region. Record the original and added leads as distinct observations.',
    question:'II, III and aVF show ST elevation, while V1–V3 show horizontal ST depression. What different questions would V4R and V7–V9 answer?',
    worked:'V4R asks whether the right ventricle also shows an injury pattern. V7–V9 ask whether the anterior depression is reciprocal to posterior ST elevation. Either or both extensions are possible.',
    pitfall:'An inferior lead label describes a view. It cannot by itself settle which additional wall is involved.',sources:sources('mi','posterior','placement')}),

  lesson('junctional-escape','Escape beats and junctional rhythms',
    'Use a pause, the direction of atrial activation, and the ventricular rate to explain where a beat began.', [
    section('Decide whether the new beat is early or late',
      'Use several ordinary beats to estimate the expected next R peak. A premature beat arrives ahead of that prediction. An escape beat appears after the usual impulse is delayed, absent or fails to reach the lower pacemaker. A narrow QRS appearing late without the usual preceding sinus P wave can reflect a junctional escape. The pause supplies evidence that QRS shape alone cannot give.',
      'late escape early premature beat pause junctional backup pacemaker timing RR', sources('junction','rhythm'), [
        ['Which timing clue distinguishes an escape beat from a premature beat?', 'An escape follows a delay in the expected beat. A premature beat interrupts the expected cycle early.'],
        ['Why can a junctional escape produce a narrow QRS?', 'The impulse can reach the ventricles through the usual His–Purkinje conduction system.']
      ], task('Sinus beats have R–R intervals of 0.80 s. A narrow beat lacking the usual preceding sinus P wave appears 1.45 s after the last R. Which label best uses the timing?',
        ['Likely junctional escape beat','Premature junctional beat','Premature ventricular complex'],
        'The expected beat is overdue by about 0.65 s. The timing supports escape, and the narrow QRS with altered atrial activity favors a junctional source.',
        'Predict when the next sinus beat would have appeared before examining its shape.',
        ['A premature junctional impulse arrives earlier than the expected beat.','A PVC is premature. The late timing and narrow QRS here favor a junctional escape.'])),
    section('Follow atrial activation around the QRS',
      'An impulse beginning in the AV junction can activate the ventricles in the usual direction and the atria in reverse. A retrograde P wave often points downward in the inferior leads. Its position depends on when atrial activation occurs relative to ventricular activation. Look immediately before the QRS, within it and just after it. Overlap can hide the P wave from view.',
      'retrograde P hidden P after QRS inverted inferior II III aVF junctional atrium', sources('atlas','rhythm'), [
        ['In a junctional rhythm, why can the P wave be inverted in the inferior leads?', 'Retrograde activation travels upward through the atria, away from the inferior leads.'],
        ['Where can a retrograde P wave fall relative to its junctional QRS?', 'Just before, within, or shortly after the QRS, depending on the relative activation times.']
      ], task('A regular narrow rhythm at 48/min has a small negative deflection immediately after each QRS in lead II. Which reading fits?',
        ['Retrograde atrial activation following a junctional impulse','A normal sinus P wave conducting forward to that same QRS','Evidence of absent atrial activation'],
        'The timing and inferior-lead polarity fit a retrograde P wave following ventricular activation.',
        'Consider both the timing of the deflection and the direction from which lead II views the atria.',
        ['Forward conduction from a sinus P wave must precede the QRS it produces.','The recurring deflection can be visible evidence of atrial activation.'])),
    section('Use the rate to qualify a junctional rhythm',
      'After identifying a junctional pattern, report its rate. The usual adult junctional escape range is about 40–60 beats/min. A junctional rhythm running above that range but below 100/min is commonly called accelerated. Rate is a qualifier for an origin already supported by atrial timing and QRS features. For a regular tracing, divide 60 by the R–R interval in seconds.',
      'accelerated junctional rhythm 40 60 100 rate 60 divided RR interval origin', sources('junction','rhythm'), [
        ['A junctional rhythm has a regular R–R of 1.25 s. What is the rate?', '48 beats/min, calculated as 60 ÷ 1.25.'],
        ['With junctional origin already established, how would you describe a rhythm at 78/min?', 'Accelerated junctional rhythm.']
      ], task('A rhythm strip has established retrograde atrial activation from the AV junction. R–R is consistently 0.75 s. Which report fits?',
        ['Accelerated junctional rhythm at 80/min','Usual junctional escape rhythm at 45/min','Sinus rhythm established by a rate of 80/min'],
        '60 ÷ 0.75 gives 80/min. With junctional origin already established, this is above the usual escape range.',
        'Calculate beats per minute before selecting the rhythm qualifier.',
        ['A 0.75-second cycle produces 80 beats/min. A rate of 45 would require a longer cycle.','A rate within the usual adult sinus range does not establish sinus origin.']))
  ], {reasoning:'Compare timing with the preceding rhythm, inspect atrial deflections in the inferior leads, and calculate a rate only after examining the rhythm features.',
    question:'A 0.9-second sinus rhythm pauses. A later narrow beat appears with an inverted P immediately after QRS, followed by identical beats 1.2 s apart. How would you describe the sequence?',
    worked:'A late junctional escape initiates a regular junctional escape rhythm around 50/min (60 ÷ 1.2). The negative deflection can be a retrograde P wave. The strip alone does not tell you why the usual impulses stopped reaching the ventricles.',
    pitfall:'Calling a junctional beat premature because it looks unfamiliar misses the most informative measurement: its timing relative to the expected beat.',sources:sources('junction','atlas','rhythm')}),

  lesson('calcium-qt','Calcium and the QT interval',
    'Locate the portion of QT that changes, then check the electrical clue against an ionized calcium measurement.', [
    section('Separate the ST segment from the QT interval',
      'Measure QT from QRS onset to the end of T. The ST segment occupies the portion between the end of the QRS and the beginning of the T wave. When ionized calcium is low, this segment can lengthen and move T-wave onset later. Compare tracings at similar rates and check QRS width separately. An increased QT can otherwise combine changes in ventricular activation time and recovery time.',
      'hypocalcemia low calcium prolonged QT ST segment QTc QRS T onset end J point', sources('ions','lowCa'), [
        ['When low ionized calcium prolongs QT, which part of the tracing typically lengthens?', 'The ST segment.'],
        ['Which measurement separates a wider ventricular activation complex from ST lengthening in a long QT?', 'Measure QRS duration separately, then compare the interval from the end of QRS to the start of T.']
      ], task('Two tracings have the same rate and QRS width. On the second, T begins later and the ST segment is visibly longer. Which laboratory change would fit this pattern?',
        ['A fall in ionized calcium','A rise in ionized calcium','A fall in albumin with unchanged ionized calcium as the direct electrical explanation'],
        'Low ionized calcium can prolong ST and thereby increase QT. The unchanged rate and QRS width help focus the comparison on repolarization.',
        'In this question the T wave starts later. Higher free calcium tends to make it start earlier. Which choice moves calcium in the opposite direction?',
        ['Higher ionized calcium tends to shorten ST.','Albumin changes can shift the total calcium measurement while leaving the active fraction unchanged.'])),
    section('Recognize the opposite pattern when calcium is high',
      'Higher ionized calcium can shorten the ST segment so that T begins closer to the QRS. The overall QT can consequently shorten. This is a pattern to correlate with laboratory data. Heart rate also affects the measured QT, so comparing raw QT values at very different rates can be misleading. The ECG cannot supply a numerical serum calcium concentration.',
      'hypercalcemia high calcium short QT ST short T wave earlier same rate', sources('ions','highCa','measured'), [
        ['What happens to T-wave onset when raised calcium shortens the ST segment?', 'T begins closer to the end of the QRS.'],
        ['Why compare heart rates before attributing a shorter raw QT to calcium?', 'QT changes with heart rate, so different rates can contribute to the measured difference.']
      ], task('At the same heart rate and QRS width, tracing B has a shorter ST segment and an earlier T onset than tracing A. Which inference is appropriate?',
        ['Raised ionized calcium is one possible explanation','The tracing gives the exact serum calcium concentration','Low calcium is the classic cause of this shortening'],
        'This direction of ST change fits raised calcium. The electrical pattern supports a hypothesis that a blood measurement can check.',
        'Separate a recognizable association from a quantitative measurement.',
        ['Timing on a tracing cannot be converted reliably into an individual serum calcium value.','Low calcium classically lengthens the ST segment.'])),
    section('Distinguish total and ionized calcium',
      'A laboratory total includes free calcium and calcium bound to proteins or other molecules. Albumin binds some circulating calcium. With low albumin, total calcium can fall while the free, biologically active fraction remains normal. An ionized calcium measurement helps reconcile this mismatch. A long QT in a vignette with low total calcium still requires an explanation supported by the active fraction and the rest of the case.',
      'ionized calcium total albumin hypoalbuminemia free active bound low calcium QT laboratory', sources('lowCa','total'), [
        ['Why can low albumin lower total calcium while ionized calcium remains normal?', 'Less albumin means less protein-bound calcium contributes to the total.'],
        ['Which calcium measurement directly tests whether the active fraction is low?', 'Ionized calcium.']
      ], task('Total calcium is low, albumin is low and measured ionized calcium is normal. Which conclusion follows?',
        ['Reduced protein-bound calcium can explain the low total','Low ionized calcium is established by the total value','A prolonged QT must be present'],
        'The direct ionized result measures the active fraction. Low albumin can reduce the bound contribution to total calcium.',
        'Identify which value includes the protein-bound fraction.',
        ['The measured ionized result is normal in the vignette.','A low total value alone cannot predict the tracing, particularly when ionized calcium is normal.']))
  ], {reasoning:'Measure the waveform change at a comparable rate. Ask whether the change lies within the QRS or after it. Then compare the electrical pattern with the laboratory measurement.',
    question:'At the same heart rate and QRS width, the ST segment lasts 80 ms longer and T duration is unchanged. What happens to QT, and which calcium result would support an electrolyte explanation?',
    worked:'QT lengthens by 80 ms because its ST component accounts for the entire added time. Low measured ionized calcium would fit the direction. The interval change alone cannot determine the concentration.',
    pitfall:'A low total calcium value with low albumin can mimic true hypocalcemia on the lab sheet. Look at ionized calcium before assigning a long QT to that mechanism.',sources:sources('lowCa','ions','total')}),

  lesson('cardiac-cycle-sounds','Cardiac cycle and heart sounds',
    'Read a pressure snapshot, predict the valve positions, and locate the event relative to S1 and S2.', [
    section('Relate the QRS and S1 to pressure',
      'Ventricular depolarization appears as the QRS complex and precedes the mechanical rise in ventricular pressure. When ventricular pressure exceeds atrial pressure, the AV valves close. The associated vibrations contribute to S1. Initially the outflow valves are still closed. Ventricular pressure rises rapidly while volume remains nearly constant during this isovolumetric contraction phase.',
      'QRS S1 first heart sound mitral tricuspid AV valves isovolumetric contraction pressure volume systole', sources('cycle','first'), [
        ['Which valve closures are associated with S1 at the start of ventricular systole?', 'Mitral and tricuspid valve closure.'],
        ['Why does ventricular volume stay nearly constant early in systole despite rising pressure?', 'The inlet and outlet valves are both closed during isovolumetric contraction.']
      ], task('Just after QRS, left ventricular pressure is rising. It has exceeded left atrial pressure but remains below aortic pressure. What is happening?',
        ['Mitral and aortic valves are closed during isovolumetric contraction','The aortic valve is open and blood is being ejected','The mitral valve is open and rapid filling is occurring'],
        'The rising ventricular pressure has closed the mitral valve but has not yet overcome aortic pressure.',
        'For each valve, compare the pressure immediately upstream with that immediately downstream.',
        ['Ejection begins when ventricular pressure rises enough to open the aortic valve.','The stated ventricular-to-atrial gradient favors mitral closure.'])),
    section('Distinguish ejection from isovolumetric relaxation',
      'Once left ventricular pressure exceeds aortic pressure, the aortic valve opens and ventricular volume falls during ejection. At the end of ejection, aortic valve closure contributes the A2 component of S2. Both left-sided valves then remain closed briefly as ventricular pressure falls. When ventricular pressure falls below left atrial pressure, the mitral valve opens and filling begins.',
      'systole ejection isovolumetric relaxation A2 S2 mitral opening aortic closure ventricular filling pressure', sources('cycle','first'), [
        ['Which pressure crossing opens the aortic valve during a normal beat?', 'Rising left ventricular pressure overtakes aortic pressure.'],
        ['After A2, what event ends left ventricular isovolumetric relaxation?', 'Mitral opening as left ventricular pressure falls below left atrial pressure.']
      ], task('Immediately after A2, left ventricular volume remains at its minimum while ventricular pressure falls. Both left-sided valves are closed. Name the phase.',
        ['Isovolumetric relaxation','Rapid filling','Isovolumetric contraction'],
        'A2 marks aortic closure. The minimum volume remains fixed until the mitral valve opens.',
        'Check whether pressure is going up or down during the constant-volume interval.',
        ['Rapid filling requires mitral opening and an increase in ventricular volume.','During isovolumetric contraction pressure rises at end-diastolic volume.'])),
    section('Explain physiologic splitting of S2',
      'S2 includes an aortic component, A2, and a pulmonic component, P2. In a normal split, A2 precedes P2. During inspiration, greater right-sided filling can prolong right ventricular ejection, delaying P2 and widening the audible separation. The two components move closer together during expiration and can sound like one. Compare the spacing across breaths before describing a split as fixed.',
      'physiologic splitting S2 inspiration expiration A2 P2 pulmonic aortic valve ejection venous return', sources('split','second'), [
        ['Which component follows A2 during normal inspiratory splitting of S2?', 'P2, the pulmonic component.'],
        ['What happens to the normal A2–P2 separation from inspiration to expiration?', 'It narrows and may become inaudible as a split.']
      ], task('At the upper left sternal border, two close sounds near the end of systole separate more during inspiration and nearly merge during expiration. Which description fits?',
        ['Physiologic splitting of S2','A fixed split of S2','Two separate S1 sounds from successive beats'],
        'Both sounds lie at the end of one systole. Variation with breathing supports the normal A2–P2 pattern.',
        'Use the phase of the cardiac cycle and the change across a breath.',
        ['A fixed split shows little change in separation across the respiratory cycle.','S1 occurs near the beginning of systole. Consecutive beats would span an entire cardiac cycle.']))
  ], {reasoning:'The direction of pressure change distinguishes two intervals that share the same valve positions. Identify whether the ventricle has just filled or has just ejected.',
    question:'At time A both left-sided valves are closed and LV pressure rises at 125 mL. At time B both are closed and pressure falls at 55 mL. Which events precede A and B, and what stroke volume links them?',
    worked:'A follows mitral closure at the start of systole. B follows aortic closure at the start of diastole. In this example the ventricle ejects 125 − 55 = 70 mL between the two constant-volume phases.',
    pitfall:'Both valves are closed twice per cycle. Valve position alone cannot distinguish contraction from relaxation. Add pressure direction or identify which volume plateau you are seeing.',sources:sources('cycle','first','second')})
];
