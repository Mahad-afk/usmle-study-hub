// Original teaching examples. Each section keeps the references behind its notes and exercises.
const renal = 'Renal and acid–base physiology';
const respiratory = 'Respiratory physiology';

const atsGas = ['American Thoracic Society · Interpretation of ABGs', 'https://site.thoracic.org/assemblies/cc/clinical-education/interpretation-of-abgs'];
const ucsf = ['UCSF Hospital Handbook · Algorithm for acid–base disorders', 'https://hospitalhandbook.ucsf.edu/01-algorithm-acid-base-disorders/01-algorithm-acid-base-disorders'];
const acidBase = ['Merck Manual Professional · Acid–base disorders', 'https://www.merckmanuals.com/professional/nephrology/acid-base-regulation-and-disorders/acid-base-disorders'];
const buffers = ['OpenStax Anatomy and Physiology 2e · Acid–base balance', 'https://openstax.org/books/anatomy-and-physiology-2e/pages/26-4-acid-base-balance'];
const balance = ['OpenStax Anatomy and Physiology 2e · Disorders of acid–base balance', 'https://openstax.org/books/anatomy-and-physiology-2e/pages/26-5-disorders-of-acid-base-balance'];
const acidReview = ['Clinical Journal of the American Society of Nephrology · Acid–base disorders in the critically ill patient', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10101555/'];
const compensation = ['Merck Manual Professional · Expected compensation in simple disorders', 'https://www.merckmanuals.com/professional/multimedia/table/primary-changes-and-compensations-in-simple-acid-base-disorders'];
const breathing = ['OpenStax Anatomy and Physiology 2e · The process of breathing', 'https://openstax.org/books/anatomy-and-physiology-2e/pages/22-3-the-process-of-breathing'];
const deadSpace = ['StatPearls · Physiology, Lung Dead Space', 'https://www.ncbi.nlm.nih.gov/books/NBK482501/?report=reader'];
const bloodGases = ['Clinical Methods · Arterial Blood Gases', 'https://www.ncbi.nlm.nih.gov/books/NBK371/'];
const ventFailure = ['MSD Manual Professional · Ventilatory failure', 'https://www.msdmanuals.com/professional/critical-care-medicine/respiratory-failure-and-mechanical-ventilation/ventilatory-failure'];
const exchange = ['OpenStax Anatomy and Physiology 2e · Gas exchange', 'https://openstax.org/books/anatomy-and-physiology-2e/pages/22-4-gas-exchange'];
const vq = ['University of Michigan · Ventilation and perfusion', 'https://open.umich.edu/sites/default/files/downloads/111908.tsisson.ventilationperfusion.pdf'];
const oxygen = ['StatPearls · Partial Pressure of Oxygen', 'https://www.ncbi.nlm.nih.gov/sites/books/NBK493219/'];
const embolism = ['MSD Manual Professional · Pulmonary embolism, V/Q scan', 'https://www.msdmanuals.com/professional/multimedia/image/pulmonary-embolism-ventilation-perfusion-scan'];
const standards = ['ERS/ATS · Interpretive strategies for routine lung function tests', 'https://publications.ersnet.org/lookup/doi/10.1183/13993003.01499-2021'];
const lungGuide = ['American Lung Association · Spirometry quick guide', 'https://www.lung.org/getmedia/d53c0e59-f3ab-435a-bcaa-a6a195b6b565/spirometry-quick-glance-guide.pdf'];
const volumes = ['MSD Manual Professional · Airflow, lung volumes and flow-volume loop', 'https://www.msdmanuals.com/professional/pulmonary-disorders/tests-of-pulmonary-function-pft/airflow-lung-volumes-and-flow-volume-loop'];

function section(title,body,tags,sources,cards,task){
  return {title,body,tags,sources,cards,task};
}
function task(prompt,choices,why,hint,distractors){
  return {prompt,choices,why,hint,distractors};
}
function lesson(id,module,title,caption,sections,depth){
  return {id,module,title,caption,kind:'physiology',sections,depth};
}

export const physiologyLessons = [
  lesson('acid-base-basics',renal,'Read an arterial blood gas','Start with pH, then identify which change could have moved it in that direction.',[
    section('Name the pH state','An arterial blood gas (ABG) gives a snapshot of acid–base balance. In adults, arterial pH below 7.35 is acidemia and above 7.45 is alkalemia. Acidosis and alkalosis name processes that move pH. Several processes can act at once, so a value inside the reference interval still deserves a look at carbon dioxide and bicarbonate.',
      'arterial blood gas ABG pH acidemia alkalemia acidosis alkalosis normal range mixed', [atsGas,balance],
      [['What term describes an adult arterial pH of 7.28?','Acidemia.'],['How can an ABG have a near-normal pH during two primary acid–base disorders?','Opposing processes can shift pH in opposite directions and partly offset one another.']],
      task('Two adult samples have arterial pH values of 7.32 and 7.49. Which pair of descriptions fits, in that order?',
        ['Acidemia, then alkalemia','Alkalemia, then acidemia','Metabolic acidosis, then respiratory alkalosis'],
        'The first pH is below 7.35 and the second exceeds 7.45. More measurements are needed to identify the processes.','Classify the measured pH before deciding on a mechanism.',
        ['A lower pH is more acidic.','pH alone does not identify which organ system produced the change.'])),
    section('Read carbon dioxide and bicarbonate together','Arterial carbon dioxide pressure (PaCO₂) represents the respiratory component. Retaining CO₂ tends to lower pH. Bicarbonate (HCO₃⁻) represents the metabolic component. Losing bicarbonate also tends to lower pH. For classroom comparisons, use starting values near PaCO₂ 40 mmHg and HCO₃⁻ 24 mEq/L. The opposing pair of changes, lower CO₂ or higher bicarbonate, tends to raise pH.',
      'PaCO2 PCO2 HCO3 bicarbonate carbon dioxide respiratory metabolic acid base ABG component', [atsGas,buffers],
      [['At unchanged bicarbonate, which direction does pH move when PaCO₂ rises?','Downward, because retained CO₂ increases acidity.'],['At unchanged PaCO₂, what is the effect of losing bicarbonate?','The pH falls.']],
      task('An ABG gives pH 7.28, PaCO₂ 55 mmHg and bicarbonate 25 mEq/L. Which measurement best explains the acidemia?',
        ['The elevated PaCO₂','A severe fall in bicarbonate','An increase in pH'],
        'The CO₂ value is above its usual arterial level and moves pH downward. Bicarbonate is close to the classroom baseline.',
        'Compare the direction each value would move pH.', ['Bicarbonate is 25 mEq/L, close to 24.','The measured pH has fallen below the reference interval.'])),
    section('Identify the primary direction','Once you identify acidemia or alkalemia, ask which component pushes pH in that direction. With acidemia, a fall in bicarbonate supports metabolic acidosis and a rise in PaCO₂ supports respiratory acidosis. If bicarbonate and PaCO₂ both fall, their effects on pH oppose each other. Use the measured pH and the expected compensation to decide how they fit together.',
      'identify primary metabolic respiratory changes classify acidemia alkalemia ABG interpretation', [atsGas,acidBase],
      [['During acidemia, which bicarbonate change favors a primary metabolic acidifying process?','A fall in bicarbonate.'],['During alkalemia, which primary respiratory change can explain the pH?','A decrease in PaCO₂.']],
      task('An ABG gives pH 7.30, PaCO₂ 30 mmHg and bicarbonate 14 mEq/L. Which abnormality drives the low pH?',
        ['The fall in bicarbonate','The fall in PaCO₂','Both changes independently lower pH'],
        'Bicarbonate loss lowers pH. Lower CO₂ pushes pH upward, so its direction is compatible with a compensatory response. The size of that response is a separate calculation.',
        'Imagine changing just one of the two measurements at a time.', ['A decrease in PaCO₂ tends to raise pH.','These two abnormalities push pH in opposite directions.']))
  ],{
    reasoning:'Write the measured pH state first. For each abnormal quantity, write the direction it would move pH by itself. Then decide whether one process explains the pattern and check the expected compensation.',
    question:'A practice ABG reads pH 7.52, PaCO₂ 28 mmHg and bicarbonate 22 mEq/L. Which value points to the primary alkalinizing process?',
    worked:'The pH shows alkalemia. CO₂ has fallen from about 40 to 28 mmHg. This is the change that raises pH and supports respiratory alkalosis. The modest fall in bicarbonate pushes pH downward.',
    pitfall:'A low bicarbonate value by itself can reflect respiratory compensation or a primary metabolic disturbance. Read it alongside the pH and PaCO₂.',
    sources:[atsGas,acidBase]
  }),
  lesson('anion-gap',renal,'Calculate and interpret the anion gap','Use the electrolyte panel to see what is replacing bicarbonate.',[
    section('Calculate the gap','Using the convention that omits potassium, the serum anion gap equals sodium minus the sum of chloride and bicarbonate. Use concentrations from the same electrolyte panel. Electrical neutrality still holds: the calculated number reflects charges carried by ions omitted from the formula. Use the laboratory reference interval, because the expected value changes with the assay and the convention.',
      'anion gap sodium chloride bicarbonate Na Cl HCO3 unmeasured anions reference potassium', [ucsf,acidReview],
      [['How is the serum anion gap calculated when potassium is omitted?','Na⁺ − (Cl⁻ + HCO₃⁻), using values from the same panel.'],['Does an elevated calculated gap mean plasma has lost electrical neutrality?','No. The formula lists only some of the ions present.']],
      task('A serum panel shows Na 139, Cl 101 and bicarbonate 17 mEq/L. Calculate the gap using the convention that omits potassium.',
        ['21 mEq/L','55 mEq/L','38 mEq/L'],'Add the two measured anions first. Their sum is 118. Subtracting 118 from 139 gives 21 mEq/L.',
        'Put parentheses around chloride plus bicarbonate.', ['55 comes from adding bicarbonate after subtracting chloride.','38 leaves bicarbonate out of the calculation.'])),
    section('Follow the replacement anion','When bicarbonate buffers an acid such as lactic acid, the accompanying lactate anion may accumulate. The gap rises because lactate is absent from the usual formula. In gastrointestinal bicarbonate loss, chloride can rise as bicarbonate falls and the gap may stay within range. Either pattern can occur with metabolic acidosis. The gap helps organize mechanisms.',
      'high anion gap normal anion gap lactate chloride hyperchloremic acidosis diarrhea gastrointestinal bicarbonate', [acidReview,acidBase],
      [['Why can lactate accumulation raise the serum anion gap?','Lactate contributes an anion that is absent from the usual gap calculation.'],['Which measured anion commonly rises during normal-gap metabolic acidosis from gastrointestinal bicarbonate loss?','Chloride.']],
      task('Assume normal albumin and a lab gap reference of 8–12 mEq/L. After substantial gastrointestinal bicarbonate loss, Na is 140, Cl 113 and bicarbonate 16. Which pattern fits?',
        ['Normal-gap, hyperchloremic metabolic acidosis','High-gap metabolic acidosis from the gap value alone','Primary metabolic alkalosis from bicarbonate gain'],
        '140 − (113 + 16) gives a gap of 11 mEq/L. Bicarbonate is low while chloride is relatively high.',
        'Calculate the gap, then ask which measured anion increased.', ['A gap of 11 lies inside the supplied interval.','The measured bicarbonate has fallen.'])),
    section('Adjust for low albumin','Albumin carries negative charge and contributes to the expected gap. A low albumin reduces the measured gap and can hide a rise in other anions. A common estimate adjusts to an albumin of 4 g/dL by adding 2.5 × (4 − measured albumin in g/dL) to the measured gap. The adjustment estimates what the gap would be at the reference albumin concentration.',
      'albumin correction corrected anion gap low albumin hypoalbuminemia units g/dL', [atsGas,ucsf],
      [['How does hypoalbuminemia affect the expected uncorrected anion gap?','It lowers the expected gap.'],['In the usual albumin correction, how much is added per 1 g/dL below 4 g/dL?','Approximately 2.5 mEq/L.']],
      task('The measured gap is 13 mEq/L and albumin is 2.0 g/dL. Using a reference albumin of 4 g/dL, what is the corrected gap?',
        ['18 mEq/L','8 mEq/L','15 mEq/L'],'The albumin deficit is 2 g/dL. Add 2.5 × 2 = 5 mEq/L to the measured gap of 13.',
        'Calculate the albumin deficit before applying the factor.', ['Subtracting 5 would move the value farther in the direction caused by low albumin.','The correction factor is 2.5 mEq/L per g/dL deficit.']))
  ],{
    reasoning:'First calculate the measured gap using the requested potassium convention. Check the stated reference range and albumin. Once the pattern is clear, connect it to possible mechanisms; several acids can yield the same numerical gap.',
    question:'Na is 136, Cl 102 and bicarbonate 20 mEq/L. Albumin is 2 g/dL. The reference interval at normal albumin is 8–12. How does correction change the interpretation?',
    worked:'The measured gap is 136 − 122 = 14 mEq/L. An albumin 2 g/dL below reference adds about 5 mEq/L, giving a corrected gap of 19. The correction makes the estimated excess of unmeasured anions more apparent.',
    pitfall:'Albumin reported as 20 g/L is 2 g/dL. Convert to the units used by the formula before multiplying.',
    sources:[ucsf,acidReview,atsGas]
  }),
  lesson('acid-base-compensation',renal,'Check expected compensation','Predict the response before you look at the measured value.',[
    section('Use Winter’s formula','In a primary metabolic acidosis, ventilation usually increases and PaCO₂ falls. Winter’s formula estimates the expected arterial PaCO₂ in mmHg as 1.5 × bicarbonate in mEq/L + 8, with a range of ±2 mmHg. Calculate and report the interval. A single midpoint gives a false impression of precision.',
      'Winter Winters formula expected compensation metabolic acidosis bicarbonate respiratory PaCO2 range', [atsGas,compensation],
      [['What does Winter’s formula predict in primary metabolic acidosis?','The expected arterial PaCO₂ for that bicarbonate concentration.'],['For bicarbonate of 12 mEq/L, what PaCO₂ range does Winter’s formula predict?','24–28 mmHg. The midpoint is 26 mmHg.']],
      task('In primary metabolic acidosis, bicarbonate is 18 mEq/L. What is the expected PaCO₂ range?',
        ['33–37 mmHg','25–29 mmHg','35–39 mmHg'],'1.5 × 18 = 27. Adding 8 gives 35 mmHg; applying ±2 gives 33–37.',
        'Add the constant before constructing the interval.', ['This centers the interval at 27 and omits the +8.','The midpoint is 35, so the lower end must be below 35.'])),
    section('Compare measured with expected PaCO₂','For a metabolic acidosis, compare the measured PaCO₂ with the entire predicted range. A value above it suggests an added respiratory acidosis; a value below it suggests an added respiratory alkalosis. Even a PaCO₂ near 40 mmHg can be inappropriately high when bicarbonate has fallen substantially.',
      'mixed respiratory acidosis alkalosis compensation above below Winters measured observed expected range', [atsGas,acidReview],
      [['If measured PaCO₂ exceeds the Winter range, which additional process is suggested?','Respiratory acidosis in addition to the metabolic acidosis.'],['If measured PaCO₂ is below the Winter range, which additional process is suggested?','An additional respiratory alkalosis.']],
      task('In metabolic acidosis, the expected PaCO₂ is 27–31 mmHg. The measured value is 37 mmHg. Which interpretation is best?',
        ['Added respiratory acidosis','Appropriate compensation because 37 is near 40','Added respiratory alkalosis'],
        'The observed PaCO₂ is higher than the upper expected limit of 31. Ventilation has not reduced CO₂ as much as this metabolic acidosis predicts.',
        'Use the predicted range for this bicarbonate level.', ['A usual population reference does not account for this primary disorder.','An added respiratory alkalosis would move PaCO₂ below the predicted range.'])),
    section('Distinguish acute and chronic CO₂ retention','The expected bicarbonate rise during respiratory acidosis depends on time. Early buffering usually raises bicarbonate about 1–2 mEq/L per 10 mmHg rise in PaCO₂. After renal adaptation over days, the increase is often closer to 3–4 mEq/L per 10 mmHg. Compare with a known baseline when available and interpret the estimate alongside the time course.',
      'acute chronic respiratory acidosis retention renal adaptation bicarbonate increase compensation days', [compensation,acidReview],
      [['Why is bicarbonate usually higher in chronic than in acute respiratory acidosis at the same PaCO₂?','Kidney adaptation over days increases bicarbonate retention and generation.'],['For a sustained PaCO₂ rise of 20 mmHg, what approximate chronic rise in bicarbonate is expected?','About 6–8 mEq/L above baseline.']],
      task('Baseline PaCO₂ was 40 mmHg and bicarbonate 24 mEq/L. After sustained CO₂ retention for several days, PaCO₂ is 60 mmHg. Which bicarbonate best fits chronic adaptation?',
        ['31 mEq/L','25 mEq/L','17 mEq/L'],'The 20 mmHg rise amounts to two increments of 10. Add about 6–8 mEq/L to 24. A value of 31 lies inside that estimate.',
        'Use the chronic bicarbonate change for two 10 mmHg steps.', ['A small rise is more typical of early buffering.','A fall in bicarbonate would add an acidifying effect.']))
  ],{
    reasoning:'Decide which disturbance is primary before choosing an equation. In metabolic acidosis the unknown you predict is PaCO₂. In primary respiratory acidosis the unknown you predict is bicarbonate, and the duration matters.',
    question:'A sample shows metabolic acidosis with bicarbonate 10 mEq/L and PaCO₂ 18 mmHg. Could the low CO₂ be fully explained by the expected response?',
    worked:'Predicted PaCO₂ is 1.5 × 10 + 8 = 23, with a range of 21–25 mmHg. The measured value of 18 is below the range, supporting an additional respiratory alkalosis.',
    pitfall:'Both processes can lower PaCO₂. The magnitude of the reduction distinguishes a response within the expected range from an additional alkalinizing process.',
    sources:[atsGas,compensation]
  }),
  lesson('alveolar-ventilation',respiratory,'Ventilation, dead space and CO₂','Track how much of each breath reaches functioning gas-exchange units.',[
    section('Calculate minute ventilation','Minute ventilation is tidal volume per breath multiplied by breaths per minute. Tidal volume describes one ordinary breath. Write the volume unit before multiplying: 450 mL per breath at 16 breaths/min gives 7,200 mL/min, or 7.2 L/min. This measurement includes air moving through the conducting airways.',
      'minute ventilation tidal volume VT respiratory rate frequency liters breaths per minute VE', [bloodGases,breathing],
      [['Which two quantities determine minute ventilation?','Tidal volume and respiratory rate.'],['What is minute ventilation at 600 mL per breath and 10 breaths/min?','6 L/min.']],
      task('A student measures a tidal volume of 400 mL and a breathing rate of 18/min. What is the total expired minute ventilation?',
        ['7.2 L/min','0.72 L/min','4.5 L/min'],'400 × 18 = 7,200 mL/min. Divide by 1,000 to express the result in liters.',
        'Multiply first, then convert mL to L.', ['One liter contains 1,000 mL.','4.5 L/min would be an alveolar estimate if dead space were 150 mL per breath. No dead-space subtraction is required here.'])),
    section('Subtract dead space per breath','Anatomical dead space is conducting-airway volume. Alveolar dead space is ventilation reaching alveoli that exchange little or no gas with blood. Physiologic dead space combines the two. Estimate effective alveolar ventilation with (tidal volume − physiologic dead-space volume per breath) × respiratory rate. Each added breath incurs its own dead-space cost.',
      'alveolar ventilation VA physiologic dead space anatomical conducting airways alveolar VD shallow breathing', [deadSpace,breathing],
      [['What two components make up physiologic dead space?','Anatomical dead space plus alveolar dead space.'],['How do you calculate effective alveolar ventilation from tidal volume, dead space and rate?','Subtract dead space per breath from tidal volume and multiply the remainder by the breathing rate.']],
      task('Tidal volume is 450 mL, physiologic dead space is 150 mL per breath and the rate is 14/min. What is effective alveolar ventilation?',
        ['4.2 L/min','6.3 L/min','6.15 L/min'],'Each breath supplies 300 mL to effective gas exchange. Fourteen such breaths give 4,200 mL/min.',
        'Subtract the dead-space volume before multiplying by the number of breaths.', ['6.3 L/min counts the entire minute ventilation.','This subtracts 150 mL only once from the whole minute.'])),
    section('Predict the direction of PaCO₂','At steady state, arterial PaCO₂ depends on the rate of CO₂ production relative to effective alveolar ventilation. If production is constant, reducing alveolar ventilation raises PaCO₂. If production and ventilation both double, their ratio stays constant and PaCO₂ should remain approximately unchanged. Allow time for the new steady state before using this relationship.',
      'PaCO2 hypercapnia alveolar ventilation inverse proportional carbon dioxide metabolic production steady state hypoventilation', [bloodGases,ventFailure],
      [['What happens to steady-state PaCO₂ if effective alveolar ventilation doubles at unchanged CO₂ production?','It falls to approximately half its previous value.'],['Can higher CO₂ production raise PaCO₂ at the same alveolar ventilation?','Yes. More CO₂ is produced relative to the ventilation available to remove it.']],
      task('A model begins at PaCO₂ 36 mmHg. Effective alveolar ventilation then falls to three quarters of its original value while CO₂ production stays constant. Estimate the new steady-state PaCO₂.',
        ['48 mmHg','27 mmHg','36 mmHg'],'PaCO₂ changes inversely with alveolar ventilation at fixed production. Divide 36 by 0.75 to obtain 48 mmHg.',
        'Less effective ventilation must shift CO₂ upward.', ['27 mmHg comes from assuming direct proportionality.','Keeping production fixed does not keep the production-to-ventilation ratio fixed.']))
  ],{
    reasoning:'When comparing two breathing patterns, calculate total minute ventilation first, then subtract the dead-space ventilation for each pattern. A rapid rate spends the same assumed airway volume many more times per minute.',
    question:'Pattern A is 500 mL at 12/min. Pattern B is 250 mL at 24/min. Assume physiologic dead space stays 150 mL per breath. Which pattern delivers more effective ventilation?',
    worked:'Both move 6 L/min overall. A delivers (500 − 150) × 12 = 4.2 L/min to gas exchange. B delivers (250 − 150) × 24 = 2.4 L/min. At unchanged CO₂ production, B would yield the higher steady-state PaCO₂.',
    pitfall:'Multiplying tidal volume and rate alone makes the two patterns look equivalent. The comparison depends on treating dead space as a per-breath volume.',
    sources:[deadSpace,bloodGases,breathing]
  }),
  lesson('ventilation-perfusion',respiratory,'Match ventilation to perfusion','Infer what changed by tracking air delivery and blood flow separately.',[
    section('Set up the local V/Q ratio','For a lung region, V/Q compares alveolar ventilation with blood flow. Use the same units of volume per minute for both. At unchanged perfusion, a drop in ventilation lowers V/Q. At unchanged ventilation, a drop in flow raises V/Q. A whole-lung average can conceal one region with too much ventilation for its flow and another with too little.',
      'V/Q VQ ventilation perfusion low high region ratio air flow perfusion mismatch', [exchange,vq],
      [['What does Q stand for in the pulmonary V/Q ratio?','Perfusion, or blood flow through the region.'],['If regional airflow falls by half and perfusion stays fixed, what happens to regional V/Q?','It falls to half its previous value.']],
      task('Unit A receives 0.6 L/min of alveolar ventilation and 1.2 L/min of blood flow. What is its V/Q?',
        ['0.5','2.0','1.8'],'Ventilation is the numerator. 0.6 ÷ 1.2 gives 0.5.',
        'Put air delivery above blood flow in the fraction.', ['2.0 is the reciprocal, Q/V.','1.8 is a sum of flows, not a ratio.'])),
    section('Recognize the two limiting cases','A perfused region receiving no fresh alveolar ventilation has V/Q = 0 and acts as a shunt. A ventilated region with no perfusion contributes alveolar dead space; its V/Q approaches infinity as flow approaches zero. Complete collapse with persistent perfusion models the first case. An occluded arterial branch supplying an otherwise ventilated region models the second.',
      'V/Q zero infinity shunt dead space embolism collapse regional ventilation oxygen blood perfusion absent', [vq,embolism,oxygen],
      [['What is the V/Q limit of a fully unventilated but perfused lung unit?','Zero, the shunt limit.'],['Why does a ventilated region downstream of complete loss of pulmonary blood flow act as dead space?','Gas reaches the region but there is no perfusing blood available for exchange.']],
      task('Region A remains perfused after its air supply is completely interrupted. Region B stays ventilated after local perfusion falls to zero. Which pair is correct?',
        ['A is shunt-like; B is dead space','A is dead space; B is shunt-like','Both are examples of V/Q = 0'],
        'A has zero ventilation in the numerator. B has ongoing ventilation while the denominator approaches zero.',
        'Identify the missing flow separately in A and B.', ['This swaps the missing ventilation and missing perfusion.','Only A has zero ventilation with continuing perfusion.'])),
    section('Compare apex and base in the upright lung','In a healthy upright adult at rest, both ventilation and perfusion per unit lung volume generally increase toward the base. Perfusion has the steeper gradient. Relative to the base, the apex therefore has a higher V/Q and alveolar gas with a higher oxygen pressure and lower carbon dioxide pressure. A regional ratio alone does not give the absolute ventilation at that location.',
      'apex base upright gravity apical basal perfusion gradient regional alveolar oxygen carbon dioxide', [vq,oxygen],
      [['Which has the higher average V/Q in a healthy upright lung, apex or base?','The apex.'],['Why can the lung base have lower V/Q despite receiving more ventilation per unit volume?','Perfusion increases toward the base more steeply than ventilation does.']],
      task('A diagram of the upright lung shows increasingly tall ventilation bars toward the base. Which feature would still allow the base to have lower V/Q?',
        ['Perfusion increases even more steeply toward the base','Perfusion is identical at every level','Ventilation is zero at the apex'],
        'A larger increase in the denominator can lower the ratio even when the numerator also increases.',
        'Check the slope of the perfusion bars as well as the ventilation bars.', ['With fixed perfusion the ratio would follow ventilation upward.','The healthy apex receives ventilation. Zero apical ventilation would lower the apical ratio.']))
  ],{
    reasoning:'Draw a pair of columns for air and blood. If a problem changes only one, predict the direction of V/Q first. Once the direction is clear, decide whether the change is partial or reaches a zero-flow limit.',
    question:'Two lung units together receive 4 L/min of ventilation and 4 L/min of blood. Unit A receives 2 L/min of ventilation with zero flow. What can you infer about unit B?',
    worked:'A contributes dead space. B must receive the other 2 L/min of ventilation and all 4 L/min of flow. Its V/Q is 0.5. The combined numerical ratio is 1, even though neither unit has a ratio of 1.',
    pitfall:'A single ratio for the whole lung misses regional mismatching. Keep the numerator and denominator paired for each unit.',
    sources:[vq,exchange]
  }),
  lesson('spirometry',respiratory,'Read spirometry in three steps','Check maneuver quality, calculate the expiratory ratio, then decide what lung volumes would add.',[
    section('Read the forced maneuver','After a full inhalation, a subject exhales forcefully and as completely as possible. FEV₁ is the volume expired during the first second. FVC is the total volume expelled during the forced maneuver. Review quality and repeatability before interpreting either. A cough in the first second can compromise FEV₁; an early stop can underestimate FVC.',
      'spirometry FEV1 FVC forced vital capacity expiration first second cough quality early termination', [lungGuide,volumes],
      [['What does FEV₁ measure during a forced expiration?','Volume exhaled in the first second.'],['Which spirometry measurement may be underestimated if expiration ends too early?','FVC, because part of the available exhaled volume is missing.']],
      task('A tracing reaches one second without cough, but the subject then stops well before finishing the forced expiration. Which interpretation error is most likely?',
        ['Underestimating the measured FVC','Directly measuring residual volume','Proving total lung capacity is reduced'],
        'An incomplete expiration can truncate the accumulated exhaled volume. This can also make FEV₁/FVC appear higher.',
        'Which measurement depends on seeing the complete expiration?', ['Residual volume stays in the lungs after maximal expiration.','A poor-quality FVC cannot establish total lung capacity.'])),
    section('Compare FEV₁/FVC with its reference','Divide FEV₁ in liters by FVC in liters. Use the measured volumes from the report rather than dividing their percent-predicted values. In general physiological interpretation, a ratio below its age-appropriate lower limit of normal supports an obstructive ventilatory pattern. The pattern alone does not identify the particular airway disease.',
      'obstruction airflow limitation FEV1 FVC ratio lower limit normal LLN spirometry age adjusted', [standards,lungGuide],
      [['Which ratio is used to detect an obstructive ventilatory pattern on spirometry?','FEV₁/FVC compared with its lower limit of normal.'],['If FEV₁ is 1.8 L and FVC is 3.0 L, what is the measured FEV₁/FVC?','0.60, or 60%.']],
      task('On acceptable spirometry, FEV₁ is 2.2 L and FVC is 4.0 L. The report gives 0.70 as this subject’s lower limit for FEV₁/FVC. What does the ratio support?',
        ['Airflow obstruction','Preserved expiratory ratio','Confirmed restriction from a low ratio'],
        '2.2 ÷ 4.0 = 0.55. The measured ratio lies below the supplied lower limit and supports obstruction.',
        'Calculate the ratio from the absolute volumes.', ['The calculated 0.55 falls below the stated reference limit.','A reduced total lung capacity is needed to confirm restriction.'])),
    section('Confirm restriction with total lung capacity','A reduced FVC with a preserved ratio raises the possibility of restriction. Total lung capacity (TLC) below its lower reference limit establishes a restrictive ventilatory impairment. Spirometry alone cannot measure the residual gas left after maximal expiration. With obstruction, air trapping can reduce FVC even when TLC is preserved or elevated.',
      'restriction restrictive ventilatory pattern TLC total lung capacity FVC preserved ratio residual volume air trapping', [standards,volumes],
      [['Which measurement confirms restrictive ventilatory impairment?','TLC below the lower limit of normal.'],['Why can FVC be low in an obstructive disorder with preserved TLC?','Air trapping leaves more gas in the lungs after expiration, reducing the volume available to exhale.']],
      task('Quality is adequate. FVC is below its lower limit, and FEV₁/FVC is preserved. What additional finding would confirm restriction?',
        ['TLC below its lower limit','FEV₁ alone below its predicted mean','A second FVC with the same low value'],
        'Restriction is defined by reduced total lung capacity. A repeatable low FVC with a preserved ratio is suggestive and warrants lung-volume interpretation.',
        'Which quantity includes the gas still present after a maximal expiration?', ['FEV₁ can fall in several patterns and a value below the mean can still be normal.','Repeatability supports test quality but does not supply TLC.']))
  ],{
    reasoning:'Work from a reliable maneuver to the ratio, then to lung volumes. Obstruction and restriction can coexist, so interpret each using its own criterion.',
    question:'Acceptable tests show FEV₁/FVC 0.58 (lower limit 0.69), FVC below its lower limit, and TLC 4.1 L (lower limit 4.6 L). Which ventilatory pattern do these measurements support?',
    worked:'The reduced ratio supports obstruction. TLC is also below its lower limit and independently establishes restriction. Together they support a mixed obstructive and restrictive ventilatory impairment.',
    pitfall:'A low ratio plus low FVC alone can also occur with air trapping. In this example the separate low TLC supplies the evidence for an additional restrictive component.',
    sources:[standards,volumes]
  })
];
