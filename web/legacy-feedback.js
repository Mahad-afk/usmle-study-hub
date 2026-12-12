const feedback = (hint, first, second) => ({hint, distractors: [first, second]});

export const legacyFeedback = {
  'integrated-read-0': feedback(
    'Look for an addition that contributes both a new measurement and a way to judge change over time.',
    'Repeating the heart rate adds no information about the duration of ventricular activation or recovery.',
    'Ejection fraction describes ventricular emptying. The ECG records electrical activity and cannot supply that measurement directly.'),
  'integrated-read-1': feedback(
    'Check whether the ventricular complexes are organized. Then consider whether two electrical events might overlap.',
    'VF lacks repeating, organized QRS complexes. A regular series of narrow complexes contradicts that description.',
    'Narrow QRS complexes describe how the ventricles are activated. Several supraventricular rhythms can use the usual ventricular conduction pathway.'),
  'integrated-read-2': feedback(
    'Look at the beat before the run. Which interval covers ventricular activation through the end of recovery?',
    'PR describes the timing from atrial activation to ventricular activation. It does not measure ventricular recovery.',
    'The height of R in a single lead is a voltage measurement. It cannot establish the repolarization abnormality associated with torsades.'),
  'integrated-read-3': feedback(
    'Separate the state of the recording system from the state of the heart.',
    'The disconnection removed the signal. A flat display under these circumstances cannot establish loss of ventricular activity.',
    'A pulse is evidence of mechanical output. This disconnected channel cannot establish whether a pulse is present.'),
  'integrated-read-4': feedback(
    'Group the limb and chest leads by the surface of the heart they face.',
    'An inferior distribution involves II, III and aVF. Those leads are absent from the cluster described.',
    'V3 and V4 are conventional anterior views. An isolated anterior label overlooks the paired limb and chest views listed here.'),

  'waveform-0': feedback(
    'Follow one beat from left to right and locate the named deflection relative to QRS.',
    'The T wave follows the QRS and reflects ventricular recovery. The stem asks about atrial activation before the QRS.',
    'The ST segment begins at the end of QRS. It comes later than the atrial signal in this beat.'),
  'waveform-1': feedback(
    'Ask what physical quantity the electrodes detect at the body surface.',
    'Ventricular pressure is a mechanical measurement. It cannot be read from the amplitude or width of a QRS complex.',
    'Stroke volume is the amount of blood ejected per beat. An electrical activation complex alone gives no ejected volume.'),
  'waveform-2': feedback(
    'First identify which chamber was just activated by the QRS. Then consider what happens electrically as it recovers.',
    'Atrial depolarization normally produces a P wave earlier in the beat. The broad wave described follows the QRS.',
    'AV nodal delay occurs during conduction from atria to ventricles, before the QRS. It does not produce this later recovery wave.'),
  'waveform-3': feedback(
    'Name the starting and ending landmarks before choosing an interval.',
    'PR begins at P onset and ends at QRS onset. Here the student started where the PR interval normally ends.',
    'R–R requires two consecutive R peaks. Both marks in the question belong to one ventricular beat.'),

  'grid-0': feedback(
    'Use distance divided by paper speed, and distinguish a bold interval from a fine one.',
    'At 25 mm/s, 0.04 s corresponds to one 1 mm square. The bold spacing contains five of them.',
    'At 25 mm/s, half a second covers 12.5 mm. The question gives only 5 mm.'),
  'grid-1': feedback(
    'Write the height as a fraction over the gain and cancel the millimetres.',
    'At this gain, 0.1 mV would move the tracing only 1 mm vertically.',
    'At this gain, 10 mV would require a 100 mm deflection. A height in millimetres is not itself the voltage.'),
  'grid-2': feedback(
    'Compute the time for 1 mm at the new speed before multiplying by the number of squares.',
    '240 ms would fit six squares at 25 mm/s. The faster paper moves the same distance in half that time.',
    'At 50 mm/s, 60 ms spans only 3 mm. There are six 1 mm squares to include.'),

  'rhythm-0': feedback(
    'Mark three or more R peaks. Compare adjacent gaps using the grid as a ruler.',
    'Progressive shortening requires each successive gap to be smaller. The regular grid spacing does not show that trend.',
    'An irregularly irregular rhythm has varying gaps without a repeating pattern. The peaks here recur at equal distances.'),
  'rhythm-1': feedback(
    'Count the large boxes between, rather than including, the two R peaks. Use the paper speed shown.',
    'At 25 mm/s, 60/min would put the R peaks five large boxes apart. Count the actual gaps on this strip.',
    'At 25 mm/s, 100/min would put three large boxes between peaks. The displayed interval is longer.'),
  'rhythm-2': feedback(
    'Work out how many ten-second windows fit into a minute, then scale the count.',
    'Multiplying by ten would scale a six-second sample to a minute. This sample already spans ten seconds.',
    'Multiplying by five scales ten seconds to fifty seconds. The answer needs a full sixty-second equivalent.'),

  'twelve-leads-0': feedback(
    'Count contact points on the chest and limbs separately. A lead is a view derived from those contact points.',
    'Twelve is the number of standard views. Multiple limb views can be derived from the same set of limb electrodes.',
    'Six accounts for the precordial electrodes only. There are also limb electrodes.'),
  'twelve-leads-1': feedback(
    'Picture which limb-lead directions look toward the feet.',
    'I, aVL and V6 contribute lateral views. They face a different direction from the inferior group.',
    'V1 through V3 are precordial views across the anterior chest. They are not the three inferior limb leads.'),
  'twelve-leads-2': feedback(
    'Use V4 as a height reference before moving toward the side of the chest.',
    'Climbing an intercostal space at each step raises the electrodes above the intended reference level.',
    'Following the downward slope shifts the electrodes below the V4 level and changes which signals they record.'),

  'qrs-axis-0': feedback(
    'Apply a positive sign above baseline and a negative sign below, then sum.',
    'A negative result would require the downward deflection to exceed the upward one. The 3 mm S is smaller than the 8 mm R.',
    'An isoelectric net result requires the upward and downward magnitudes to balance. The two measurements differ by 5 mm.'),
  'qrs-axis-1': feedback(
    'Draw the positive directions of I and aVF, then translate each polarity into toward or away.',
    'A negative QRS in I points away from the positive direction of I, outside the usual adult normal-axis range.',
    'In the extreme-axis quadrant, both I and aVF are negative. Here aVF is positive.'),
  'qrs-axis-2': feedback(
    'The dividing angle is −30°. Think of the limb lead whose axis is perpendicular to that boundary.',
    'V4 is a chest lead in the horizontal plane. This question asks about the frontal-plane axis.',
    'The positive/negative transition for aVR does not occur at −30°. Its sign alone cannot resolve this boundary.'),

  'intervals-0': feedback(
    'Convert a single millimetre at 25 mm/s to milliseconds first.',
    '100 ms corresponds to 2.5 small squares at this speed. Five squares represent a longer interval.',
    '250 ms would require 6.25 small squares at this speed. Do not use 50 ms per square.'),
  'intervals-1': feedback(
    'Calculate the width before applying the adult 120 ms threshold.',
    '80 ms would cover two small squares at 25 mm/s. The question gives four.',
    '120 ms would cover three small squares at this speed. It is also at the adult wide-QRS threshold.'),
  'intervals-2': feedback(
    'Evaluate the square root of the R–R interval in seconds before changing QTc to milliseconds.',
    'A result of 200 ms would halve the measured QT. The square root of the supplied R–R interval is 1.',
    'A result of 800 ms would double the measured QT. Dividing by 1 leaves its numerical value in seconds unchanged.'),

  'sinus-rhythm-0': feedback(
    'Combine P-wave polarity with the repeated order of P and QRS.',
    'A ventricular origin does not explain the consistent normal-direction P wave conducting into each QRS with a stable PR.',
    'AF typically lacks a consistent discrete P before each QRS. Repeating P waves with a stable PR argue against it.'),
  'sinus-rhythm-1': feedback(
    'Name the rhythm origin first. Then describe the adult rate independently.',
    'An adult sinus rate of 48/min is slow. Tachycardia describes an elevated rate.',
    'Ventricular bigeminy requires a repeating alternation with premature ventricular beats. No such alternation is described.'),
  'sinus-rhythm-2': feedback(
    'Compare what changes with breathing against what remains consistent from beat to beat.',
    'Complete block requires atrial impulses to fail to conduct. Cyclic variation with breathing does not establish this.',
    'VF does not preserve recognizable, regularly conducted ventricular complexes that vary cyclically with breathing.'),

  'atrial-rhythms-0': feedback(
    'Use both the atrial waveform and the pattern of ventricular spacing.',
    'Regular sinus tachycardia would have recognizable sinus P waves and regular R–R spacing. Neither appears here.',
    'First-degree AV block requires identifiable conducted P waves with a prolonged PR. No repeating P waves can be measured here.'),
  'atrial-rhythms-1': feedback(
    'Look at the baseline between QRS complexes. Decide whether atrial activity is discrete or continuous and repetitive.',
    'Respiratory sinus arrhythmia changes beat spacing with breathing while retaining separate sinus P waves.',
    'A ventricular couplet is a pair of consecutive PVCs. It does not produce sustained sawtooth atrial activity.'),
  'atrial-rhythms-2': feedback(
    'Interpret the ratio as atrial activations per ventricular response.',
    '150/min from an atrial rate of 300/min would require 2:1 conduction.',
    '100/min from an atrial rate of 300/min would require 3:1 conduction.'),

  'av-block-0': feedback(
    'Check two things separately: whether each atrial impulse conducts and how long conduction takes.',
    'Mobitz I includes a nonconducted P wave, typically after progressive PR lengthening. Every P conducts here.',
    'Complete AV block separates atrial and ventricular rhythms. The stable one-to-one relationship here shows conduction.'),
  'av-block-1': feedback(
    'Track PR across several conducted beats, then locate the P wave during the pause.',
    'In classic Mobitz II the conducted PR intervals stay constant around the dropped beat. Here they lengthen progressively.',
    'With sinus arrest the expected sinus P wave is absent during the pause. Here a P wave appears but fails to conduct.'),
  'av-block-2': feedback(
    'Ask how many consecutive conducted PR intervals you can compare in this pattern.',
    'Every second P being blocked does not demonstrate a Mobitz II sequence of stable conducted PR intervals before a drop.',
    'Wenckebach requires a visible sequence of changing conduction. The fixed 2:1 pattern hides that sequence.'),
  'av-block-3': feedback(
    'Trace the atrial and ventricular clocks separately and look for evidence that one drives the other.',
    'First-degree block preserves conduction from every P to a QRS, with a prolonged PR. Here no P drives a QRS.',
    'Respiratory sinus arrhythmia varies the sinus cycle with breathing. It does not explain two independent atrial and ventricular rates.'),

  'acquisition-0': feedback(
    'Trace activation from the central conducting trunk out to the fine terminal network.',
    'Purkinje fibers are the distal network serving ventricular muscle. They do not carry the normal impulse upstream into the His bundle.',
    'The SA node initiates sinus activation before the impulse reaches the AV node. It is not an intermediate stop after the bundle branches.'),
  'acquisition-1': feedback(
    'The leads were recorded at the same time. Use that fact to decide whether a disturbance is shared or confined to one channel.',
    'The organized complexes visible in the simultaneous clean channel contradict a diagnosis of VF based on the noisy channel alone.',
    'A clean QRS establishes electrical activation. Cardiac output requires information about mechanical pumping.'),
  'acquisition-2': feedback(
    'Locate the changes first: limb leads, chest leads, or both?',
    'A V5/V6 swap affects the ordering of chest views. It cannot exchange the appearances of II and III or invert lead I.',
    'Paper speed stretches or compresses time. It does not reverse polarity or swap the views obtained from limb electrodes.'),

  'qrs-morphology-0': feedback(
    'After confirming that QRS is wide, compare the last part of V1 with the last part of a lateral lead.',
    'Classic LBBB usually gives a predominantly negative V1 with broad lateral R waves. The terminal R′ in V1 and broad lateral S point elsewhere.',
    'PR measures atrioventricular timing. An isolated short PR does not explain these terminal changes within a wide QRS.'),
  'qrs-morphology-1': feedback(
    'Look at the dominant direction in V1 and the shape of the R wave in the lateral leads.',
    'Isolated first-degree AV block is identified by a prolonged PR. It does not account for this specific broad lateral QRS morphology.',
    'Classic RBBB shows a terminal positive deflection in V1 and a broad terminal S in lateral leads. The described pattern is different.'),
  'qrs-morphology-2': feedback(
    'Ask why ventricular activation would start early and why the first part of QRS would look different.',
    'Slower AV nodal conduction tends to lengthen PR. It does not explain the combination of a short PR and a slurred QRS onset.',
    'A blocked premature atrial impulse does not generate a conducted QRS. It cannot explain the characteristic onset of each QRS described.'),

  'voltage-0': feedback(
    'Choose the taller of the two lateral R waves before making the sum.',
    '34 mm uses the smaller 18 mm R in V5. The criterion calls for the larger lateral R amplitude.',
    '56 mm adds both lateral R amplitudes. The score counts only one lateral R wave alongside S in V1.'),
  'voltage-1': feedback(
    'Distinguish an indirect electrical marker from a measurement of ventricular structure.',
    'The ECG voltage threshold has limited sensitivity. A person can have LVH on imaging even with a lower voltage sum.',
    'The tracing measures voltage at the body surface. Direct assessment of wall thickness and mass requires structural imaging.'),

  'ectopy-0': feedback(
    'Find the first deflection that arrives early, even if it partly overlaps the preceding T wave.',
    'A ventricular couplet requires two consecutive premature ventricular complexes. The stem describes one early atrial deflection followed by a narrow QRS.',
    'VF lacks an organized beat sequence. A distinct early P followed by QRS shows organized activation.'),
  'ectopy-1': feedback(
    'Distinguish a run of adjacent premature beats from an alternating sequence.',
    'In ventricular bigeminy, sinus beats alternate with PVCs. Here two premature ventricular beats occur next to each other.',
    'Flutter describes organized atrial activity. It does not name the grouping of two consecutive ventricular premature beats.'),
  'ectopy-2': feedback(
    'Describe the electrical tracing and the bedside evidence of mechanical output separately.',
    'VF is electrically disorganized and lacks identifiable, organized QRS complexes. The stem explicitly describes organized activity.',
    'A detectable mechanical response would be needed to confirm mechanical capture. The stem describes absent detectable pulse.'),

  'pacing-0': feedback(
    'Pair each ventricular stimulus with the electrical response expected immediately afterward.',
    'Normal capture on every spike would produce a ventricular depolarization after each effective pacing stimulus. Several spikes have no QRS here.',
    'Flutter is recognized from organized atrial activity. Pacing spikes with absent ventricular responses do not establish it.'),
  'pacing-1': feedback(
    'Ask whether the device missed a genuine signal or counted an extra one.',
    'Undersensing means a real intrinsic depolarization is missed. Here the device is reacting to additional signals from noise.',
    'ECG display gain changes the displayed height of deflections. It does not explain a pacemaker interpreting noise as a beat.'),

  'st-patterns-0': feedback(
    'Group the leads with elevation, then check whether another view has an opposite change.',
    'Diffuse elevation should extend across many lead territories. The elevation here is concentrated in a specific related group.',
    'Anterior changes typically center on anterior chest leads. II, III and aVF are limb leads pointing toward the inferior surface.'),
  'st-patterns-1': feedback(
    'Consider what a short recording captures, how findings can evolve, and what evidence comes from outside the ECG.',
    'A longer strip records more time in the same view or views. It cannot replace a clinical assessment, serial 12-lead tracings and cardiac biomarkers.',
    'The paper manufacturer does not determine whether myocardial injury is present. The study needs evidence about the heart and its changes over time.'),
  'st-patterns-2': feedback(
    'Consider the spread of the changes and the PR segment as well as the ST segment.',
    'First-degree AV block prolongs the PR interval. PR-segment depression and widespread ST elevation describe different findings.',
    'Arm electrode reversal produces a predictable rearrangement of limb-lead views. It does not explain widespread inflammatory-type ST and PR changes by itself.'),

  'potassium-0': feedback(
    'Distinguish a suggestive waveform from a quantitative measurement of an electrolyte.',
    'T-wave height varies with lead and context. There is no dependable conversion from its height to a serum potassium concentration.',
    'A normal QRS duration cannot quantify serum potassium and can occur even when the measured level is dangerously high.'),
  'potassium-1': feedback(
    'Ignore the apparent length for a moment. Name the last deflection included in the marking.',
    'The QT endpoint is the end of the T wave. Extending the measurement through the U wave changes what is being measured.',
    'PR runs from P onset to QRS onset. It does not extend through either T or U.'),

  'case-0': feedback(
    'Break the report into rate, organization of atrial activity, and what a single lead can establish.',
    'AF at 150/min would be inconsistent with the repeating P-to-QRS relationship and the four-large-box R–R spacing on this strip.',
    'A single lead cannot determine the frontal axis. At this paper speed, 60/min would also require five large boxes between R peaks.'),
  'case-1': feedback(
    'Decide whether atrial impulses conduct, measure their delay, and interpret QRS duration separately.',
    'Complete AV block would lack consistent atrioventricular conduction. A measured QRS of 90 ms is narrow in an adult.',
    'Manifest pre-excitation typically shortens PR and slurs the initial QRS. The data here show a prolonged PR with a narrow QRS.'),
  'case-2': feedback(
    'Separate evidence from the noisy channel, the simultaneous clean channels, and the pulse examination.',
    'VF would disrupt organized ventricular activity across the tracing. Regular QRS complexes in simultaneous leads suggest the noise is local to the channel.',
    'PEA requires organized electrical activity with no detectable pulse. A pulse is explicitly present in this case.')
};
