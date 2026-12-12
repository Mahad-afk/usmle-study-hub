// Original worked cases. Each entry can accompany its lesson and serve as a cited tutor answer.
const utah = 'https://ecg.utah.edu/lesson/';
const litfl = 'https://litfl.com/';
const merck = 'https://www.merckmanuals.com/professional/';
const references = {
  signals: ['University of Utah · ECG waves and intervals', utah + '1'],
  method: ['University of Utah · A method of ECG interpretation', utah + '2'],
  normal: ['University of Utah · Normal adult ECG measurements', utah + '3'],
  recording: ['StatPearls · Electrocardiogram', 'https://www.ncbi.nlm.nih.gov/sites/books/NBK549803/'],
  rate: ['LITFL · Rate and paper speed', litfl + 'ecg-rate-interpretation/'],
  leads: ['LITFL · Electrode positioning', litfl + 'ecg-lead-positioning/'],
  axis: ['LITFL · QRS axis', litfl + 'ecg-axis-interpretation/'],
  qt: ['LITFL · Measuring and correcting the QT interval', litfl + 'qt-interval-ecg-library/'],
  sinus: ['LITFL · Normal sinus rhythm', litfl + 'normal-sinus-rhythm-ecg-library/'],
  breathing: ['Cleveland Clinic · Respiratory sinus arrhythmia', 'https://my.clevelandclinic.org/health/diseases/21666-sinus-arrhythmia'],
  flutter: ['Merck Manual Professional · Atrial flutter', merck + 'cardiovascular-disorders/specific-cardiac-arrhythmias/atrial-flutter'],
  af: ['Merck Manual Professional · Atrial fibrillation', merck + 'cardiovascular-disorders/specific-cardiac-arrhythmias/atrial-fibrillation'],
  av: ['ACC/AHA/HRS · Definitions of conduction disorders', 'https://doi.org/10.1016/j.jacc.2018.10.044'],
  avExamples: ['Merck Manual Professional · Patterns of AV block', merck + 'cardiovascular-disorders/specific-cardiac-arrhythmias/atrioventricular-block'],
  reverse: ['LITFL · Arm electrode reversal', litfl + 'ecg-limb-lead-reversal-ecg-library/'],
  rightBundle: ['LITFL · Right bundle branch block', litfl + 'right-bundle-branch-block-rbbb-ecg-library/'],
  preexcitation: ['LITFL · Pre-excitation patterns', litfl + 'pre-excitation-syndromes-ecg-library/'],
  lvh: ['LITFL · LVH voltage criteria', litfl + 'left-ventricular-hypertrophy-lvh-ecg-library/'],
  lvhEvidence: ['ESC/ESH · Electrocardiography and left ventricular hypertrophy, §5.5.1', 'https://www.eshonline.org/esh-content/uploads/2019/07/1.-2018-ESCESH-Guidelines-for-the-managemetn-of-arterial-hypertension.pdf#page=24'],
  pac: ['LITFL · Recognizing a premature atrial complex', litfl + 'premature-atrial-complex-pac/'],
  pacing: ['European Society of Cardiology · Clinical troubleshooting of cardiac implantable electronic devices', 'https://www.escardio.org/communities/councils/cardiology-practice/education/cardiopractice/clinical-troubleshooting-of-cardiac-implantable-electronic-devices-a-practical-bedside-approach-for-the-general-cardiologist/'],
  pacingPatterns: ['LITFL · Pacemaker sensing and capture', litfl + 'pacemaker-malfunction-ecg-library/'],
  infarct: ['Merck Manual Professional · ECG and troponin in acute myocardial infarction', merck + 'cardiovascular-disorders/coronary-artery-disease/acute-myocardial-infarction-mi'],
  pericarditis: ['LITFL · ECG changes in pericarditis', litfl + 'pericarditis-ecg-library/'],
  highK: ['KDIGO · Acute hyperkalemia conference report, ECG findings', 'https://kdigo.org/wp-content/uploads/2018/04/KDIGO-Acute-Hyperkalemia-conf-report-FINAL.pdf#page=3'],
  lowK: ['Merck Manual Professional · ECG in hypokalemia', merck + 'nephrology/electrolyte-disorders/hypokalemia'],
};
function entry(reasoning, question, worked, pitfall, ...sourceKeys) {
  return {reasoning, question, worked, pitfall, sources:sourceKeys.map(key => references[key])};
}
export const lessonDepth = {
  waveform: entry(
    'Read a beat from left to right. The beginning of P marks the start of atrial depolarization. The first deflection of QRS marks the start of ventricular depolarization, even on a beat with no visible Q wave. The T wave reflects ventricular repolarization. To measure an interval, first name the two electrical events that define its endpoints.',
    'On a teaching strip, P starts at 0 ms, QRS at 160 ms, QRS ends at 250 ms and T ends at 540 ms. What are PR, QRS duration and QT?',
    'PR is 160 − 0 = 160 ms. QRS duration is 250 − 160 = 90 ms. QT is 540 − 160 = 380 ms. The last measurement includes ventricular activation and recovery.',
    'Measuring from the R peak misses the early part of ventricular activation. Find the first departure from baseline at QRS onset.', 'signals', 'normal'
  ),
  grid: entry(
    'The horizontal scale measures time and the vertical scale measures voltage. Read both settings printed on the ECG. Horizontal distance in millimeters divided by paper speed gives seconds. Vertical height divided by gain gives millivolts. Changing one setting alters only its own axis.',
    'A strip is printed at 50 mm/s and 5 mm/mV. A deflection spans 6 mm horizontally and rises 8 mm above baseline. Convert each dimension.',
    'Duration is 6 ÷ 50 = 0.12 s, or 120 ms. Amplitude is 8 ÷ 5 = 1.6 mV. On another recording at 10 mm/mV, the same voltage would be 16 mm tall.',
    'Using 40 ms per small box assumes 25 mm/s. The 50 mm/s setting in this example gives 20 ms per small box.', 'rate', 'recording'
  ),
  rhythm: entry(
    'First compare several R–R intervals. A single interval can represent a regular rhythm fairly well, but an irregular sequence has a range of instantaneous rates. Count ventricular complexes throughout a strip of known length when estimating its average ventricular rate.',
    'Two irregular ten-second strips contain 11 and 15 QRS complexes, respectively. What is the average ventricular rate across the combined 20 seconds?',
    'Count 26 complexes in 20 seconds. Multiply by 60/20 to estimate 78 beats/min. The two short windows individually give 66 and 90 beats/min. Their difference shows why one short window can misrepresent an irregular rhythm.',
    'Multiplying by six applies only to a ten-second sample. Read the time marks before choosing a multiplier.', 'rate', 'method'
  ),
  'twelve-leads': entry(
    'A lead is an electrical view computed from electrodes on the body. Establish the chest landmarks before placing the intermediate electrodes. V2 is at the fourth left intercostal space beside the sternum. Locate V4 at the left fifth intercostal space on the midclavicular line, then place V3 halfway between V2 and V4.',
    'V4 is correctly positioned. On the left chest, V5 sits on the anterior axillary line and V6 on the midaxillary line, but each electrode has been placed a little lower than the previous one. How should the recording be corrected?',
    'Keep the two axillary landmarks. Move both electrodes to the horizontal level of V4, then record the tracing again. This restores consistent chest views for comparison.',
    'Following a rib downward around the chest can shift V5 and V6. Use the horizontal reference through V4.', 'leads', 'recording'
  ),
  'qrs-axis': entry(
    'Estimate the frontal ventricular axis by comparing the positive and negative parts of QRS in limb leads. A positive net QRS in I and a negative net QRS in aVF place the axis between −90° and 0°. Lead II then locates the axis relative to the adult −30° boundary.',
    'An adult tracing has positive net QRS in I, negative in aVF and clearly positive in II. Is the direction within the usual adult range? Can you state an exact angle?',
    'The three signs place the axis between −30° and 0°, within the usual adult range. They define a sector. An exact number needs more information, such as a nearly equiphasic limb lead.',
    'Looking only at aVF can turn a mildly leftward normal axis into a false label of left axis deviation. Check I and II before naming the quadrant.', 'axis'
  ),
  intervals: entry(
    'QT varies with cycle length. Measure from QRS onset to the end of T, then use the preceding R–R interval in the specified correction formula. Bazett divides QT by the square root of RR. Enter both in seconds. The formula tends to overcorrect at high heart rates and undercorrect at low rates.',
    'A regular rhythm has QT 360 ms and RR 640 ms. Calculate Bazett QTc and explain the direction of the correction.',
    'Convert to 0.360 s and 0.640 s. The square root of 0.640 is 0.800. QTc is 0.360/0.800 = 0.450 s, or 450 ms. Since RR is less than one second, this corrected value is larger than the measured QT.',
    'Taking the square root of 640 instead of 0.640 mixes units. Write the original values in seconds before doing the calculation.', 'qt', 'normal'
  ),
  'sinus-rhythm': entry(
    'Separate impulse origin from impulse timing. Consistent sinus P waves usually point upward in leads I and II and downward in aVR. In a normally conducted sinus rhythm each P precedes a QRS. Respiratory changes in sinus rate can make the R–R interval vary while preserving that atrial pattern.',
    'A young adult has identical P waves before each QRS and a stable PR. RR gradually shortens from 0.96 to 0.72 seconds during inspiration, then lengthens during expiration. Which observation explains the irregular pulse?',
    'The sinus node speeds up with inspiration and slows with expiration. The matching P waves and continued conduction support respiratory sinus arrhythmia. The variation follows the breathing cycle.',
    'An irregular pulse alone cannot identify atrial fibrillation. Check the repeating atrial activity and whether the timing changes in a recognizable cycle.', 'sinus', 'breathing'
  ),
  'atrial-rhythms': entry(
    'Distinguish atrial activity from the ventricular response. Flutter has organized atrial cycles. The AV node may pass a fixed fraction of them, giving regular ventricular timing, or change the fraction, making QRS spacing irregular. In atrial fibrillation, consistent discrete P waves are absent and the ventricular response is usually irregular.',
    'A flutter pattern has an atrial rate of 300/min. The first portion conducts 2:1 and the next 4:1. What ventricular rates do you expect?',
    'Two atrial cycles per QRS give 300/2 = 150 ventricular beats/min. Four cycles per QRS give 300/4 = 75/min. The rate changes even though the underlying atrial cycle remains constant.',
    'A ventricular rate close to 150/min can prompt a search for flutter waves. The rate alone cannot distinguish flutter from other regular tachycardias.', 'flutter', 'af'
  ),
  'av-block': entry(
    'Mark every P wave, including those without a following QRS. Compare PR intervals across successive conducted beats and across the pause. In a classic Wenckebach sequence the conduction time increases before a blocked P, and the first conducted PR after the pause is shorter.',
    'Regular P waves have successive PR intervals of 160, 200 and 240 ms. The next P has no QRS, then conduction resumes at 160 ms. How would a tracing showing only 2:1 conduction limit the interpretation?',
    'The full sequence demonstrates progressive PR prolongation and resetting, which supports Mobitz I. A segment with every other P blocked offers no consecutive conducted PR intervals to compare. Report that shorter segment as 2:1 AV block.',
    'Two atrial waves per QRS do not establish Mobitz II. The pattern of conducted intervals is what makes the distinction possible.', 'av', 'avExamples'
  ),
  acquisition: entry(
    'Compare simultaneous leads when a recording seems implausible. Swapping the right and left arm electrodes reverses the measuring direction of lead I. It also exchanges the views in II and III. The correctly positioned chest electrodes can retain their prior R-wave progression.',
    'Against an earlier ECG, P, QRS and T have all reversed in lead I. Today’s II looks like the previous III and the chest leads look similar. What should you check before assigning a new axis?',
    'Inspect the right and left arm electrode connections and repeat the recording with placement verified. The changes fit a recording reversal. If the repeat remains abnormal, interpret that verified tracing on its own findings.',
    'An isolated negative complex in lead I has several explanations. Use the behavior of the whole lead and supporting changes elsewhere to assess the recording.', 'reverse'
  ),
  'qrs-morphology': entry(
    'Look separately at the first and last part of a wide QRS. With right bundle branch block, delayed activation of the right ventricle changes the terminal portion. Manifest pre-excitation instead can produce an early slur because part of the ventricle activates through an accessory pathway ahead of the usual conduction wavefront.',
    'On an adult ECG, PR is 170 ms and QRS is 144 ms. The beginning is sharp. At the end there is a broad R′ in V1 and a broad S in I and V6. Which finding distinguishes this pattern from a delta wave?',
    'The extra deflection is terminal. Its right-precordial direction and corresponding terminal S in lateral leads support a complete right bundle branch block pattern. A delta wave would slur the onset of QRS.',
    'The broad complex alone identifies conduction delay. Check duration, the location of the slur and the pattern in other leads before assigning a mechanism.', 'rightBundle', 'preexcitation', 'av'
  ),
  voltage: entry(
    'At 10 mm/mV, the Sokolow–Lyon screen adds the magnitude of S in V1 to the taller R in V5 or V6. The 35 mm criterion corresponds to 3.5 mV. When a trace uses a different gain, convert the measurements to voltage or to their equivalent standard-gain heights before interpreting the sum.',
    'An adult ECG printed at 5 mm/mV shows S in V1 at 8 mm, R in V5 at 9 mm and R in V6 at 11 mm. What does the voltage criterion show?',
    'Use 8 + 11 = 19 mm at the actual gain. That equals 19/5 = 3.8 mV, or 38 mm at standard gain. The ECG meets this voltage criterion. Anatomical wall thickness and mass require separate assessment.',
    'A raw sum of 19 mm looks below threshold if the printed gain is ignored. Also, a below-threshold voltage can occur in someone with anatomical hypertrophy.', 'lvh', 'recording', 'lvhEvidence'
  ),
  ectopy: entry(
    'Find the earliest event on the premature beat. An ectopic atrial impulse can appear early enough for its P wave to distort the preceding T. If the AV conduction system is still refractory, no QRS follows that premature P. The visible result can resemble a pause.',
    'Most T waves have one smooth peak. Before a pause, one T has a new small notch earlier than the next expected sinus P. Another lead confirms an early atrial deflection with no following QRS. What explains the pause?',
    'An early atrial impulse occurred but failed to conduct to the ventricles. This is a blocked premature atrial complex. Comparing the altered T with neighboring T waves reveals the atrial event that was easy to miss.',
    'Counting only QRS complexes can make a blocked PAC look like sinus arrest. Establish whether atrial activity actually ceased during the apparent pause.', 'pac'
  ),
  pacing: entry(
    'Identify the chamber targeted by a pacing stimulus, then inspect what immediately follows it. A ventricular pacing stimulus with capture produces a ventricular depolarization. Sensing describes whether the device recognizes native activity. The two functions answer different questions about the same tracing.',
    'Three ventricular stimuli occur when capture is expected. The first and third produce paced QRS complexes. After the second there is no QRS before the next scheduled stimulus. Which function appears intermittent?',
    'The device emitted the second stimulus, but no ventricular response followed. In this setting the observation supports intermittent loss of ventricular capture. Correlate the ECG with device interrogation to determine the cause.',
    'A missing QRS after a spike and a missing spike are different observations. To evaluate sensing, inspect how stimuli are timed relative to spontaneous beats.', 'pacing', 'pacingPatterns'
  ),
  'st-patterns': entry(
    'Map the affected leads before interpreting the ST shape. Changes confined to related leads and changes distributed across many territories carry different information. Look for reciprocal changes. Compare with earlier tracings, symptoms and serial cardiac troponin results when assessing a possible acute coronary syndrome.',
    'Tracing A shows new ST elevation in II, III and aVF with ST depression in aVL. Tracing B shows widespread ST elevation, PR depression in several leads and PR elevation in aVR. What does each distribution suggest?',
    'A has an inferior regional injury pattern with a reciprocal lateral change. B has a pattern compatible with acute pericarditis. These are interpretations of ECG patterns. Establishing the cause requires the surrounding clinical evidence.',
    'Concave ST elevation can occur with multiple causes. Compare location, reciprocal changes and the clinical course before assigning a diagnosis.', 'infarct', 'pericarditis'
  ),
  potassium: entry(
    'Compare T-wave shape with any following U wave. Hypokalemia can flatten T and enlarge U until the two merge. Hyperkalemia can produce peaked T waves and conduction slowing. The degree of ECG change varies widely, so a laboratory measurement is needed to establish the potassium concentration.',
    'The onset of QRS is at 0 ms. A small T visibly ends at 360 ms and a separate prominent U ends at 480 ms. Which duration should be labeled QT, and what does the longer measurement represent?',
    'QT is 360 ms because it ends at the end of T. The 480 ms measurement extends to the end of U and is QU. A prominent U can support suspicion of low potassium, but its height cannot give a numerical serum value.',
    'If T and U merge and their boundary cannot be identified confidently, look at another lead with a clearer T ending. Document uncertainty if the endpoint remains indistinct.', 'lowK', 'highK', 'qt'
  ),
  'integrated-read': entry(
    'Build the final impression from observations that another reader can check. State the rate and rhythm, conduction intervals, axis and significant waveform or ST–T findings. Name the leads involved. If an earlier ECG is available, identify which feature changed and which findings were already present.',
    'An adult 12-lead ECG shows sinus P waves at 72/min, one QRS per P, PR 228 ms, QRS 92 ms and a normal frontal axis. There are no new ST–T changes. An older ECG showed the same rhythm with PR 170 ms. Give a one-sentence impression.',
    'Sinus rhythm at 72/min with new first-degree AV conduction delay, narrow QRS, normal frontal axis and no new ST–T change. The PR has increased by 58 ms and exceeds 200 ms while every atrial impulse still conducts.',
    'A summary of “sinus rhythm” would omit the main interval change. Comparing tracings is useful even when the rhythm name stays the same.', 'method', 'av'
  )
};
