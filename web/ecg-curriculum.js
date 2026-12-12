import {section} from './ecg-sources.js';

const twelveLead = 'Reading a 12-lead ECG';
const rhythmModule = 'Rhythm and conduction';

export const interpretation = [
  {
    id: 'twelve-leads', module: twelveLead, kind: 'lead-map', title: 'Twelve views of one heartbeat',
    caption: 'Distinguish electrodes from leads, then orient yourself on a 12-lead recording.',
    sections: [
      section('Ten electrodes, twelve leads',
        'An electrode is a sensor on the skin. A lead is a voltage difference viewed from a particular direction. A standard ECG uses four limb electrodes and six chest electrodes. Together they produce six frontal-plane leads and six horizontal-plane leads.',
        'overview merckECG', 'lead versus electrode sensor wires chest precordial frontal horizontal plane ten twelve', [
          ['How many electrodes produce a standard 12-lead ECG?', 'Ten: four limb electrodes and six chest electrodes.'],
          ['Which leads view the heart in the horizontal plane?', 'The six chest leads, V1 through V6.'],
          ['How does an ECG lead differ from an electrode?', 'An electrode senses a signal at the skin. A lead displays a voltage difference along a viewing direction.'],
        ]),
      section('Orient the limb leads',
        'Lead I looks from the right arm toward the left arm. Lead II looks from the right arm toward the left leg. Lead III looks from the left arm toward the left leg. The augmented leads look toward the right arm (aVR), left arm (aVL) and left leg (aVF). Leads II, III and aVF form the inferior group.',
        'standard placement', 'inferior leads|II III aVF|limb leads inferior two three avf augmented positive pole einthoven', [
          ['Which limb leads make up the inferior group?', 'II, III and aVF.'],
          ['Which two limbs define lead I and which end is positive?', 'Right arm to left arm. The left arm is positive.'],
          ['Which augmented lead looks toward the left arm?', 'aVL.'],
        ]),
      section('Locate the chest electrodes',
        'V1 and V2 sit in the fourth intercostal space, immediately to the right and left of the sternum respectively. Locate V4 in the fifth intercostal space at the left midclavicular line, then place V3 halfway between V2 and V4. Keep V5 and V6 level with V4, at the left anterior and midaxillary lines respectively.',
        'placement overview', 'v1 v2 v3 v4 v5 v6 placement precordial landmarks intercostal sternum midclavicular axillary', [
          ['At which landmarks do V1 and V2 sit?', 'Fourth intercostal space at the sternal borders: V1 on the right, V2 on the left.'],
          ['Why locate V4 before V3?', 'V3 lies midway between V2 and V4.'],
          ['How do the heights of V5 and V6 relate to V4?', 'All three are on the same horizontal level.'],
        ]),
    ],
  },
  {
    id: 'qrs-axis', module: twelveLead, kind: 'axis', title: 'Finding the QRS axis',
    caption: 'Use the direction of the QRS in leads I, aVF and II to place the adult frontal axis.',
    sections: [
      section('Read net QRS polarity',
        'The frontal QRS axis describes the average direction of ventricular activation in the frontal plane. Compare the upward and downward parts of the whole QRS in each limb lead. A net upward complex points toward that lead’s positive pole. A nearly balanced complex places the axis close to perpendicular to that lead.',
        'axis standard', 'axis polarity net upright downward equiphasic isoelectric ventricular depolarization vector perpendicular', [
          ['Which electrical event is summarized by the QRS axis?', 'Ventricular depolarization, averaged in the frontal plane.'],
          ['What does a nearly equiphasic QRS suggest about its axis relative to that lead?', 'The axis is approximately perpendicular to that lead.'],
        ]),
      section('Start with I and aVF',
        'When the net QRS is positive in both I and aVF, the axis falls between 0° and +90°, within the usual adult range. A negative I with a positive aVF places it between +90° and +180°, a rightward deviation. If both leads are negative, the axis lies in the extreme quadrant. A nearly flat net complex needs a closer look at the boundary.',
        'axis merckECG', 'lead one avf quadrants normal right axis extreme deviation polarity positive negative', [
          ['Net QRS is clearly positive in I and aVF. Which quadrant is this?', '0° to +90°, within the usual adult range.'],
          ['Net QRS is negative in I and positive in aVF. Which direction does this indicate?', 'Right axis deviation.'],
          ['Which quadrant has a clearly negative net QRS in both I and aVF?', 'The extreme axis quadrant.'],
        ]),
      section('Use lead II at the left boundary',
        'With I positive and aVF negative, the axis can still fall within the usual adult range of about −30° to +90°. Lead II resolves the ambiguity. A positive II places the axis between −30° and 0°. A negative II places it beyond −30° toward −90°. An equiphasic II in this setting lies near the −30° boundary.',
        'axis normal', 'normal adult QRS axis|normal QRS axis in adults|lead ii left axis negative avf positive i minus thirty borderline degrees lad', [
          ['I is positive, aVF negative and II positive. Is this left axis deviation?', 'The axis lies between −30° and 0°, within the usual adult range.'],
          ['I is positive, aVF negative and II negative. What does lead II establish?', 'The axis is more negative than −30°, consistent with left axis deviation.'],
        ]),
    ],
  },
  {
    id: 'intervals', module: twelveLead, kind: 'interval', title: 'Measuring PR, QRS and QT',
    caption: 'Choose the correct landmarks, keep track of units, and account for heart rate.',
    sections: [
      section('Measure the PR interval',
        'Start at the first deflection of the P wave and stop at the first deflection of the QRS. A common adult reference range is 120–200 ms. At 25 mm/s, that spans three to five small squares. For example, a four-square PR is 4 × 40 ms = 160 ms.',
        'normal overview', 'normal PR interval|usual adult PR interval|PR duration normal adult seconds milliseconds 120 200 onset atrioventricular conduction', [
          ['What is the usual adult reference range for the PR interval?', '120–200 ms.'],
          ['At 25 mm/s, a PR spans four small squares. Where does it fall in the adult range?', '160 ms, within the usual 120–200 ms range.'],
        ]),
      section('Measure QRS width',
        'Measure from the earliest onset of ventricular depolarization to the end of the QRS. In adults a QRS of 120 ms or longer is wide. At 25 mm/s, 3.5 small squares span 140 ms. Width alone cannot establish which bundle branch is involved; the shape of the QRS across leads matters.',
        'merckECG blockGuideline', 'QRS width duration threshold 120 ms 0.12 wide broad bundle branch conduction', [
          ['At 25 mm/s, is a QRS measuring 3.5 small squares wide in an adult?', 'Yes. 3.5 × 40 ms = 140 ms, above the 120 ms threshold.'],
          ['Can QRS width alone identify a right bundle branch block?', 'No. The QRS shape in specific leads is also part of the criteria.'],
        ]),
      section('Correct QT for heart rate',
        'Measure QT from the start of QRS to the end of T. QT tends to shorten as heart rate rises. QTc estimates a rate-corrected value. For Bazett’s formula, use seconds: QTc = QT ÷ √RR. With QT 0.36 s and RR 0.81 s, QTc = 0.36 ÷ 0.90 = 0.40 s (400 ms). Bazett tends to overcorrect at fast rates and undercorrect at slow rates.',
        'qt normal', 'QTc corrected QT bazett square root RR rate correction formula fast slow seconds', [
          ['Which two intervals enter Bazett’s QT correction?', 'QT and RR. In seconds, QTc = QT ÷ √RR.'],
          ['Using Bazett, what is QTc when QT is 0.36 s and RR is 0.81 s?', '0.40 s, or 400 ms. The square root of 0.81 is 0.90.'],
          ['How does Bazett correction behave at a fast heart rate?', 'It tends to overcorrect, yielding a QTc that is too long.'],
        ]),
    ],
  },
];

export const rhythms = [
  {
    id: 'sinus-rhythm', module: rhythmModule, kind: 'sinus', title: 'Recognizing sinus rhythm',
    caption: 'Identify the atrial pacemaker before you describe the rate.',
    sections: [
      section('Look for the sinus P wave',
        'A sinus impulse begins in the sinoatrial node. The usual sinus P wave is upright in leads I and II and negative in aVR. With normal one-to-one AV conduction, each P precedes one QRS, and each QRS follows one P with a consistent PR interval.',
        'sinus overview', 'sinus node SA origin pacemaker lead ii avr p waves orientation opposite normal one to one', [
          ['Which structure initiates a sinus beat?', 'The sinoatrial node.'],
          ['How does normal sinus P-wave polarity compare in II and aVR?', 'The P wave is usually upright in II and negative in aVR.'],
          ['What P-to-QRS relationship is expected with normal sinus rhythm and intact AV conduction?', 'One P for each QRS, in sequence, with a consistent PR interval.'],
        ]),
      section('Describe origin and rate separately',
        'For an adult at rest, the conventional teaching range for normal sinus rhythm is 60–100 beats/min. Sinus P waves can persist outside that range. An otherwise sinus tracing at 52 beats/min is described as sinus bradycardia. At 112 beats/min it is sinus tachycardia. Rate alone does not identify the pacemaker.',
        'sinus overview', 'sinus bradycardia tachycardia adult resting 60 100 fast slow normal range', [
          ['What is the conventional teaching range for normal adult resting sinus rhythm?', '60–100 beats/min.'],
          ['A resting adult has sinus P waves, 1:1 conduction and a rate of 52 beats/min. How is the rhythm described?', 'Sinus bradycardia.'],
          ['Does an adult ventricular rate of 112 beats/min alone establish sinus tachycardia?', 'No. You must also identify sinus atrial activation.'],
        ]),
      section('Account for breathing',
        'In respiratory sinus arrhythmia, the sinus node speeds up during inspiration and slows during expiration. With one-to-one conduction, the R peaks move closer together during inspiration and farther apart during expiration. The P waves retain their sinus shape.',
        'breathing sinusVariation', 'respiratory sinus arrhythmia inhale inspiration exhale expiration pp rr breathing', [
          ['In respiratory sinus arrhythmia, what happens to beat spacing during inspiration?', 'The rate rises and the beats move closer together.'],
          ['Which atrial finding persists during respiratory sinus arrhythmia?', 'P waves keep their sinus morphology as the rate varies.'],
        ]),
    ],
  },
  {
    id: 'atrial-rhythms', module: rhythmModule, kind: 'atrial', title: 'Atrial fibrillation and flutter',
    caption: 'Read the atrial activity and ventricular response as two separate clues.',
    sections: [
      section('Atrial fibrillation',
        'In atrial fibrillation (AF), atrial activation is disorganized. Look for absence of discrete repeating P waves and irregular atrial activity. With impulses conducting through the AV node, the R–R spacing is typically irregularly irregular. An irregular pulse or a device alert by itself needs confirmation on the tracing.',
        'afGuideline fibrillation', 'AF AFib fibrillation irregularly irregular no distinct p waves baseline fibrillatory atria', [
          ['What happens to discrete sinus P waves during atrial fibrillation?', 'They are replaced by disorganized atrial activity.'],
          ['With AV conduction present, what beat-spacing pattern is typical of AF?', 'Irregularly irregular R–R intervals.'],
          ['Is an automated AF alert sufficient to establish the rhythm?', 'The tracing needs visual confirmation.'],
        ]),
      section('Typical flutter',
        'Atrial flutter is organized atrial activity sustained by a large reentry circuit. Typical counterclockwise flutter often has repetitive, downward sawtooth waves in II, III and aVF. The pattern can be easier to recognize in these inferior leads. The atrial rate is often near 300/min, though it varies.',
        'flutter flutterECG', 'atrial flutter sawtooth inferior leads regular atrial macroreentry F waves', [
          ['Which leads commonly show downward flutter waves in typical counterclockwise flutter?', 'II, III and aVF.'],
          ['How does atrial organization differ between flutter and fibrillation?', 'Flutter has repetitive organized atrial activation. AF has disorganized atrial activation.'],
        ]),
      section('Calculate the ventricular response',
        'In flutter, a fixed AV conduction ratio produces a regular ventricular response when atrial timing is regular. If the atria activate at 300/min, 2:1 conduction gives 150 ventricular beats/min and 4:1 gives 75. A changing ratio can make the R–R intervals irregular even while the flutter waves remain regular.',
        'flutterECG flutter', 'atrial flutter variable fixed AV 2:1 4:1 ventricular rate ratio 150 75', [
          ['At an atrial flutter rate of 300/min with fixed 4:1 conduction, what is the ventricular rate?', '75 beats/min: 300 ÷ 4.'],
          ['Can flutter produce irregular R–R intervals?', 'Yes. The AV conduction ratio can change while atrial flutter waves stay regular.'],
          ['Does a regular ventricular rate of 150 beats/min alone establish atrial flutter?', 'No. It is compatible with 2:1 flutter, but look for supporting atrial activity.'],
        ]),
    ],
  },
  {
    id: 'av-block', module: rhythmModule, kind: 'conduction', title: 'Distinguishing AV blocks',
    caption: 'Track the P waves that conduct, the ones that don’t, and how PR changes around a pause.',
    sections: [
      section('First-degree AV block',
        'In first-degree AV block, every atrial impulse conducts to the ventricles, but the adult PR exceeds 200 ms. In a teaching strip with sinus P waves, a constant PR of 240 ms and one QRS after every P, the finding is delayed AV conduction.',
        'blockGuideline block', 'first degree heart block PR prolonged 1:1 conduction delay 200 ms', [
          ['What distinguishes first-degree AV block from a pattern with dropped beats?', 'Every P wave conducts, with a PR interval longer than 200 ms in adults.'],
          ['Does an adult PR of exactly 200 ms meet the greater-than-200 ms criterion?', 'No. This criterion requires a PR longer than 200 ms.'],
        ]),
      section('Classic Wenckebach',
        'In the classic Mobitz I sequence, the PR lengthens over successive conducted beats. Then a P wave fails to conduct and the next conducted PR shortens again. For example, PR intervals of 160, 200 and 240 ms followed by an unpaired P and a return to 160 ms illustrate this sequence.',
        'block utahBlock', 'Mobitz I type 1 Wenckebach progressive lengthening PR reset second degree grouped beats', [
          ['What happens to the PR before a dropped QRS in classic Wenckebach?', 'It progressively lengthens across the conducted beats.'],
          ['After a nonconducted P in classic Mobitz I, what happens to the next conducted PR?', 'It shortens relative to the last conducted PR before the pause.'],
        ]),
      section('Mobitz II and the 2:1 trap',
        'In classic Mobitz II, a sinus P wave unexpectedly fails to conduct despite a stable atrial rate and unchanged PR intervals in conducted beats before and after it. In an isolated fixed 2:1 AV block, every second P conducts. That pattern alone does not show enough consecutive conducted beats to distinguish Mobitz I from Mobitz II.',
        'blockGuideline utahBlock', 'Mobitz II type 2 stable PR dropped beat fixed 2:1 two to one AV block cannot classify', [
          ['What PR pattern accompanies an isolated dropped beat in classic Mobitz II with stable sinus timing?', 'The conducted PR intervals before and after the blocked P are unchanged.'],
          ['Can fixed 2:1 AV block alone distinguish Mobitz I from Mobitz II?', 'No. Label it 2:1 AV block. The isolated pattern cannot settle the subtype.'],
        ]),
      section('Complete AV block',
        'In third-degree AV block, no atrial impulses conduct to the ventricles. An escape pacemaker can drive the ventricles independently while the atria follow their own timing. On the strip, P waves may appear before, inside or after QRS complexes; there is no consistent conducted PR relationship.',
        'blockGuideline block', 'third degree complete heart block independent atria ventricles AV dissociation escape rhythm', [
          ['What defines complete AV block?', 'Absence of atrial impulse conduction to the ventricles.'],
          ['Why can a P wave appear just before a QRS in complete AV block?', 'The independent atrial and ventricular rhythms can align by chance.'],
        ]),
    ],
  },
];
