// Questions and teaching strips are original. Section indices point at the cited reading.
const catalog = {
  'integrated-read': [
    ['Your report gives rate and rhythm but omits ventricular intervals and comparison. Which addition is most informative?', 'Report QRS and QT/QTc and compare with a prior tracing', 'Repeat the rate several times', 'Estimate ejection fraction from the tracing', 'A structured report includes intervals and comparison with an earlier ECG when available.'],
    ['A narrow, regular tachycardia has no easily visible P wave. Which explanation is plausible?', 'A retrograde P may be hidden within QRS in typical AVNRT', 'This feature proves VF', 'Every narrow tachycardia must be sinus', 'The timing of atrial and ventricular activation can obscure the P wave. More than one mechanism can give a regular narrow tachycardia.'],
    ['A polymorphic ventricular run twists around baseline. Which preceding finding supports the name torsades de pointes?', 'A prolonged QT', 'A short PR alone', 'An isolated tall R in V5', 'Torsades is the long-QT-associated form of polymorphic VT.'],
    ['A single displayed lead goes flat precisely when its cable is disconnected. What can you conclude from that lead?', 'The recording is unreliable for rhythm identification', 'Asystole is established', 'A normal pulse is established', 'Loss of the signal can mimic a flat tracing. Check the connections and compare leads.'],
    ['ST changes cluster in I, aVL, V5 and V6. Which distribution would you report?', 'Lateral', 'Inferior', 'Isolated anterior', 'V5 and V6 provide lateral chest views. I and aVL provide complementary limb views.']
  ],
  waveform: [
    ['An atrial electrical signal appears before the QRS. Which deflection represents it?', 'P wave', 'T wave', 'ST segment', 'The P wave records atrial depolarization.'],
    ['A classmate says the QRS measures how strongly the ventricle pumps. What does it actually show?', 'Ventricular depolarization', 'Ventricular pressure', 'Stroke volume', 'Electrical activation is visible on an ECG. Mechanical output requires a separate observation.'],
    ['After the QRS, a broad wave returns to baseline. What electrical event usually creates this wave?', 'Ventricular repolarization', 'Atrial depolarization', 'AV nodal delay', 'Ventricular recovery generates the T wave.'],
    ['A student marks the beginning of QRS and the end of T. Which interval did they measure?', 'QT', 'PR', 'R–R', 'QT includes both ventricular depolarization and repolarization.']
  ],
  grid: [
    ['At 25 mm/s, what elapsed time is represented by one bold horizontal grid interval of 5 mm?', '0.20 s', '0.04 s', '0.50 s', 'Divide 5 mm by 25 mm/s to obtain 0.20 s.'],
    ['A calibration pulse is 10 mm tall at 10 mm/mV. What voltage does it represent?', '1 mV', '0.1 mV', '10 mV', 'Divide the height in mm by the gain in mm/mV.'],
    ['The speed changes to 50 mm/s. What time do six 1 mm squares represent?', '120 ms', '240 ms', '60 ms', 'Each square is now 20 ms. Six squares span 120 ms.']
  ],
  rhythm: [
    ['Inspect the spacing between consecutive R peaks on the strip. Which description fits?', 'Regular R–R intervals', 'Progressively shortening R–R intervals', 'Irregularly irregular R–R intervals', 'The peaks recur every four large boxes.', 'regular'],
    ['Use the grid on this regular strip to estimate the ventricular rate.', '75 beats/min', '60 beats/min', '100 beats/min', 'Four large boxes separate R peaks. At 25 mm/s, 300 divided by 4 is 75.', 'regular'],
    ['A ten-second irregular rhythm strip contains 14 QRS complexes. Estimate the average ventricular rate.', '84 beats/min', '140 beats/min', '70 beats/min', 'Fourteen beats in ten seconds is 14 × 6 beats per minute.']
  ],
  'twelve-leads': [
    ['A technician records a standard 12-lead ECG. How many physical electrodes are used?', '10', '12', '6', 'Six chest electrodes and four limb electrodes produce twelve electrical views.'],
    ['You want to compare all three inferior views. Which group do you select?', 'II, III and aVF', 'I, aVL and V6', 'V1, V2 and V3', 'II, III and aVF view the heart from an inferior direction.'],
    ['V4 is correctly positioned. Where should V5 and V6 sit vertically?', 'On the same horizontal level as V4', 'One space higher at each step', 'Along the downward slope of the ribs', 'Keep the horizontal level of V4 as the electrodes move laterally.']
  ],
  'qrs-axis': [
    ['In lead I, R is 8 mm above baseline and S is 3 mm below. There is no Q wave. What is the net polarity?', 'Positive', 'Negative', 'Isoelectric', 'The net deflection is +5 mm.'],
    ['The net QRS is negative in I and positive in aVF. Which adult axis quadrant does that suggest?', 'Right-axis quadrant', 'Normal quadrant', 'Extreme-axis quadrant', 'The frontal vector points away from I and toward aVF.'],
    ['Lead I is positive and aVF negative. Which extra lead helps distinguish a mildly leftward normal axis from left axis deviation?', 'Lead II', 'V4', 'aVR alone', 'Lead II helps resolve the adult −30° boundary.']
  ],
  intervals: [
    ['A PR interval spans five small squares at 25 mm/s. What value would you report?', '200 ms', '100 ms', '250 ms', 'Five squares × 40 ms per square = 200 ms.'],
    ['A QRS spans four small squares at 25 mm/s. How would you describe its duration in an adult?', '160 ms and wide', '80 ms and narrow', '120 ms and narrow', 'Four squares span 160 ms, beyond the adult wide-QRS threshold.'],
    ['Using Bazett’s formula with QT 0.40 s and RR 1.00 s, what is QTc?', '400 ms', '200 ms', '800 ms', 'QTc = QT / √RR, using seconds. Here the denominator is 1.']
  ],
  'sinus-rhythm': [
    ['P waves are upright in II, negative in aVR, and precede each QRS with a stable PR. Which origin does this support?', 'Sinus', 'Ventricular', 'Atrial fibrillation', 'P-wave direction and a consistent relation to QRS support a sinus origin.'],
    ['The P waves are sinus in origin, with a regular adult rate of 48 beats/min. Choose the description.', 'Sinus bradycardia', 'Sinus tachycardia', 'Ventricular bigeminy', 'Describe the sinus origin and the slow rate separately.'],
    ['Sinus P waves persist while the R–R interval shortens during inspiration. What fits?', 'Respiratory sinus arrhythmia', 'Complete AV block', 'Ventricular fibrillation', 'Respiration can vary sinus rate while preserving the sinus P-wave pattern.']
  ],
  'atrial-rhythms': [
    ['No discrete repeating P waves are visible and R–R spacing has no repeating pattern. Which rhythm is most consistent?', 'Atrial fibrillation', 'Regular sinus tachycardia', 'First-degree AV block', 'An irregularly irregular ventricular response and absent organized P waves support AF.', 'irregular'],
    ['A tracing shows regular repeating sawtooth atrial activity, especially in the inferior leads. What pattern is suggested?', 'Typical atrial flutter', 'Respiratory sinus arrhythmia', 'A ventricular couplet', 'Typical flutter can give continuous organized sawtooth atrial activity.'],
    ['Flutter activity is 300/min with fixed 4:1 AV conduction. What ventricular rate is expected?', '75/min', '150/min', '100/min', 'One QRS follows every four atrial activations. Divide 300 by 4.']
  ],
  'av-block': [
    ['Every P is followed by a QRS. The PR is stable at 240 ms. What pattern is present?', 'First-degree AV block', 'Mobitz I', 'Complete AV block', 'PR exceeds 200 ms with preserved 1:1 conduction.'],
    ['PR lengthens over successive beats until a P wave fails to conduct, then resets. Name the pattern.', 'Mobitz I', 'Mobitz II', 'Sinus arrest', 'Progressive PR lengthening followed by a nonconducted P wave is classic Wenckebach.', 'block'],
    ['Every other P wave conducts. Can the surface pattern alone distinguish Mobitz I from Mobitz II?', 'No, describe it as 2:1 AV block', 'Yes, always Mobitz II', 'Yes, always Mobitz I', 'Only one conducted PR is visible per cycle, so the progression cannot be assessed.'],
    ['The P waves and QRS complexes each march regularly at different rates with no consistent relationship. The atrial rate is faster and no P conducts. What fits?', 'Complete AV block', 'First-degree AV block', 'Respiratory sinus arrhythmia', 'In complete AV block atrial impulses do not reach the ventricles, which have an independent escape rhythm.']
  ],
  acquisition: [
    ['Place the normal ventricular conduction structures in order after the AV node.', 'His bundle → bundle branches → Purkinje fibers', 'Purkinje fibers → His bundle → bundle branches', 'Bundle branches → SA node → His bundle', 'The His–Purkinje system distributes activation to ventricular myocardium.'],
    ['One lead suddenly looks chaotic while another simultaneously shows regular QRS complexes. What is the best recording check?', 'Inspect contact and movement, then repeat the tracing', 'Label VF from the noisy lead alone', 'Infer cardiac output from the clean lead', 'Comparing simultaneous leads helps identify artifact.'],
    ['Lead I has inverted and II and III have exchanged appearances, with unchanged chest-lead progression. What should you verify?', 'Right and left arm electrode positions', 'A swapped V5 and V6 only', 'Paper speed alone', 'The combination suggests arm electrode reversal. Check the placement before drawing a rhythm conclusion.']
  ],
  'qrs-morphology': [
    ['QRS is 140 ms with a terminal R′ in V1 and a broad terminal S in I and V6. Identify the bundle pattern.', 'Complete RBBB pattern', 'Complete LBBB pattern', 'A short PR alone', 'Timing plus terminal rightward activation support right bundle branch block.'],
    ['QRS is 150 ms with a broad notched R in I and V6 and a predominantly negative V1. What fits?', 'LBBB pattern', 'Isolated first-degree AV block', 'Classic RBBB pattern', 'Duration and broad lateral R waves support delayed left ventricular activation.'],
    ['Short PR, slurred QRS onset and a wide QRS occur during sinus rhythm. Which mechanism links the findings?', 'Early ventricular activation through an accessory pathway', 'An isolated AV nodal delay', 'A blocked premature atrial impulse', 'The early activation produces the initial slur called a delta wave.']
  ],
  voltage: [
    ['At standard gain, S in V1 is 16 mm. R is 18 mm in V5 and 22 mm in V6. What is the Sokolow–Lyon sum?', '38 mm', '34 mm', '56 mm', 'Use the taller lateral R. Adding 16 and 22 gives 38 mm.'],
    ['A voltage score falls below the adult LVH criterion. What conclusion is justified?', 'Anatomical LVH can still be present', 'LVH is excluded', 'Left ventricular mass is measured directly', 'Voltage criteria have limited sensitivity. Echocardiography can assess wall thickness and mass.']
  ],
  ectopy: [
    ['An early, differently shaped P deforms the previous T. A narrow QRS follows. What is most likely?', 'A conducted PAC', 'A ventricular couplet', 'VF', 'An early ectopic P wave points to an atrial origin.'],
    ['A strip shows two consecutive premature ventricular beats between sinus beats. Which term fits?', 'Ventricular couplet', 'Ventricular bigeminy throughout', 'Atrial flutter', 'A couplet is two consecutive ventricular premature beats.'],
    ['An organized rhythm is visible, but there is no detectable pulse. Which term describes this combination?', 'Pulseless electrical activity', 'Ventricular fibrillation', 'Confirmed mechanical capture', 'Electrical organization does not guarantee mechanical output.']
  ],
  pacing: [
    ['Ventricular pacing spikes recur but several have no resulting QRS. Which observation fits?', 'Intermittent failure of ventricular capture', 'Normal ventricular capture on every spike', 'Confirmed atrial flutter', 'Look for the expected ventricular response directly after each pacing stimulus.'],
    ['Noise is misread by the pacemaker as intrinsic beats and suppresses needed stimuli. Which term applies?', 'Oversensing', 'Undersensing', 'Increased voltage gain', 'Oversensing occurs when a device treats another signal as intrinsic activity.']
  ],
  'st-patterns': [
    ['ST elevation is concentrated in II, III and aVF, with reciprocal depression in aVL. Describe the distribution.', 'Inferior with a reciprocal change', 'Diffuse in all leads', 'Isolated anterior change', 'Identify neighboring views and the direction of reciprocal changes.'],
    ['A learner uses a normal first ECG to rule out acute MI. Which evidence is missing?', 'Clinical context, serial ECGs and cardiac troponin', 'Only a single longer rhythm strip', 'The paper manufacturer', 'An early tracing may be nondiagnostic. The time course and troponin evidence matter.'],
    ['Widespread ST elevation with PR depression appears in multiple leads. Which process is on the differential?', 'Acute pericarditis', 'Isolated first-degree AV block', 'Isolated right arm electrode reversal', 'The distribution and paired PR change can support pericarditis. They do not establish the cause on their own.']
  ],
  potassium: [
    ['A classmate estimates the serum potassium from a peaked T wave. What information actually establishes the concentration?', 'A laboratory potassium measurement', 'T-wave height alone', 'A normal QRS duration', 'ECG changes vary. A relatively unremarkable tracing can occur even with severe hyperkalemia.'],
    ['A flattened T merges into a prominent U. The marking ends at the end of U. What interval was actually marked?', 'QU', 'QT', 'PR', 'A fused U can produce an apparently prolonged QT when the measurement extends through U.']
  ]
};
export const tasks = Object.entries(catalog).flatMap(([lesson,rows])=>rows.map(([prompt,correct,b,c,why,strip],section)=>({
  id:lesson+'-'+section,lesson,section,prompt,correct,choices:[correct,b,c],why,strip
})));
const cases = [
  ['Read the rhythm strip at standard speed. Each upright P in lead II precedes a narrow QRS. Which report is best supported?', 'Regular rhythm consistent with sinus origin, about 75/min', 'Atrial fibrillation at 150/min', 'Left axis deviation at 60/min', 'The regular R peaks are four large squares apart. The P-to-QRS relationship supports sinus origin. A single lead cannot establish the frontal axis.', 'rhythm',1,'regular'],
  ['An adult ECG shows PR 240 ms, a QRS after every P, and QRS 90 ms. Which report describes both intervals?', 'First-degree AV block with a narrow QRS', 'Complete AV block with a wide QRS', 'Manifest pre-excitation with a delta wave', 'PR is prolonged with 1:1 conduction. QRS duration is below 120 ms.', 'av-block',0],
  ['A learner sees scattered noise in one lead and calls VF. Other simultaneous leads show regular QRS complexes and a pulse is present. What is the strongest next recording step?', 'Inspect electrode contact and obtain a clean tracing', 'Diagnose VF from the noisiest lead', 'Diagnose PEA from the clean leads', 'Preserved QRS complexes in simultaneous leads suggest artifact. A present pulse also contradicts PEA.', 'acquisition',1]
];
export const capstones=cases.map(([prompt,correct,b,c,why,lesson,section,strip],i)=>({id:'case-'+i,lesson,section,prompt,correct,choices:[correct,b,c],why,strip,capstone:true}));
export function displayedChoices(item){
  let n=0;for(const ch of item.id)n=(Math.imul(n,31)+ch.charCodeAt(0))>>>0;
  const start=n%3;return [...item.choices.slice(start),...item.choices.slice(0,start)];
}
export function stripFigure(kind){
  // At 25 mm/s, 100 drawing units = 1 second. One small square = 4 units.
  const beat='l 2 0 q 4 -7 8 0 l 6 0 2 3 2 -27 3 32 2 -8 9 0 q 7 -13 14 0 l 32 0';
  let path='M 0 47 h 12 '+Array(6).fill(beat).join(' ');
  let description='Lead II schematic. Upright P waves precede narrow QRS complexes. Consecutive R peaks are four large squares apart.';
  if(kind==='irregular'){
    description='Lead II schematic. The R peaks have variable spacing and no repeating P waves are visible.';
    const peaks=[18,73,151,205,308,376,459];
    const offsets=[[-3,47],[-1,50],[0,23],[2,55],[4,47],[9,47],[15,42],[19,47]];
    const points=peaks.flatMap(x=>offsets.map(([dx,y])=>[x+dx,y]));path='M 0 47 '+points.map(([x,y])=>'L '+x+' '+y).join(' ')+' L 480 47';
  }
  if(kind==='block'){
    description='Lead II schematic. Regular P waves have progressively longer PR intervals before a P wave is not followed by a QRS. The sequence repeats.';
    const points=[];
    for(let i=0;i<8;i++){
      const p=7+60*i;points.push([p,47],[p+3,43],[p+6,47]);
      if(i%4!==3){const q=p+[14,20,26][i%4];points.push([q,47],[q+1,50],[q+3,23],[q+5,55],[q+7,47],[q+12,47],[q+18,42],[q+24,47])}
    }
    path='M 0 47 '+points.map(([x,y])=>'L '+x+' '+y).join(' ')+' L 480 47';
  }
  return '<figure class="task-strip"><svg viewBox="0 0 480 80" role="img" aria-label="'+description+'"><defs><pattern id="small-box" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M 4 0 H 0 V 4" fill="none" stroke="#efcbd1" stroke-width=".65"/></pattern><pattern id="large-box" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="url(#small-box)"/><path d="M 20 0 H 0 V 20" fill="none" stroke="#d998a5" stroke-width="1"/></pattern></defs><rect width="480" height="80" fill="#fff8f6"/><rect width="480" height="80" fill="url(#large-box)"/><path d="'+path+'" fill="none" stroke="#522639" stroke-width="1.45" stroke-linejoin="round"/></svg><figcaption>Lead II · 25 mm/s · 10 mm/mV · Schematic recording</figcaption></figure>';
}
