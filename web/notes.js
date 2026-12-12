import {section} from './ecg-sources.js';
import {bookLessons} from './ecg-book-lessons.js';
import {interpretation, rhythms} from './ecg-curriculum.js';

import {lessonDepth} from './ecg-depth.js';
import {cardioLessons} from './cardio-topics.js';
import {physiologyLessons} from './physio-topics.js';

export const ecgCore = [
 {id:'waveform',module:'ECG fundamentals',title:'The ECG waveform',kind:'waves',caption:'Connect each deflection to the electrical event behind it.',sections:[
 section('The P wave','The P wave records electrical activation of the atria. On a teaching trace, look for the small rounded deflection before the QRS. The trace shows electrical activity; the mechanical contraction follows.','standard waves','p wave atrial depolarization small hump before spike upper chambers atria contraction',[
 ['Which chambers generate the P wave?','The atria. The P wave reflects their electrical activation.'],['What electrical event does the P wave record?','Atrial depolarization.']]),
 section('The QRS complex','The QRS complex marks ventricular depolarization. Atrial repolarization usually occurs at the same time and is obscured by the larger ventricular signal.','physiology standard','qrs sharp spike ventricles depolarize atrial repolarization hidden atria recover',[
 ['What does the QRS complex represent?','Ventricular depolarization.'],['Why is atrial repolarization usually hard to see?','The much larger QRS complex obscures it.']]),
 section('The T wave','The T wave represents ventricular repolarization, when the ventricles electrically recover after activation. In the schematic, it is the broader, rounded wave after the QRS.','waves standard','t wave ventricular recovery repolarization broad bump after spike',[
 ['Which wave represents ventricular recovery?','The T wave.'],['Which comes first in the illustrated beat, ventricular activation or recovery?','Activation at the QRS comes before recovery at the T wave.']]),
 section('PR and QT intervals','Measure PR from the beginning of the P wave to the beginning of the QRS complex. Measure QT from the beginning of the QRS to the end of the T wave. QT spans ventricular activation and recovery.','waves standard','pr interval start end qt interval boundaries time electrical cycle measure p qrs t',[
 ['Where does the PR interval start?','At the onset of the P wave.'],['Where does the PR interval end?','At the onset of the QRS complex.'],['What are the two boundaries of QT?','The onset of the QRS and the end of the T wave.'],['What electrical processes does QT span?','Ventricular depolarization and repolarization.']])
 ]},
 {id:'grid',module:'ECG fundamentals',title:'Reading the ECG grid',kind:'grid',caption:'Use the paper speed and gain to measure time and voltage.',sections:[
 section('Time runs horizontally','At a paper speed of 25 mm/s, a 1 mm horizontal square represents 0.04 seconds (40 ms). Five small squares make one large square, so its width represents 0.20 seconds. Check the printed speed before measuring.','rate overview','horizontal time x axis small square box 25 mm speed 40 ms large boxes 0.2 seconds',[
 ['Which direction on ECG paper measures time?','Horizontal, from left to right.'],['At 25 mm/s, how long is one small horizontal square?','0.04 seconds, or 40 ms.'],['At 25 mm/s, how long is one large horizontal square?','0.20 seconds.']]),
 section('Voltage runs vertically','The vertical axis measures voltage. With a gain of 10 mm/mV, a 10 mm deflection represents 1 mV. One small vertical square (1 mm) therefore represents 0.1 mV. Read the gain printed on the tracing before converting a height.','overview gain','gain calibration amplitude height vertical millivolts voltage y axis 10 mm 0.1 mv',[
 ['What does the vertical axis measure?','Voltage, also called amplitude.'],['At 10 mm/mV, how tall is a 1 mV calibration pulse?','10 mm.'],['At standard gain, what voltage is a 5 mm deflection?','0.5 mV.']]),
 section('Convert boxes into time','At 25 mm/s, multiply the number of small horizontal boxes by 40 ms. Four boxes span 160 ms. If the speed doubles to 50 mm/s, the same 1 mm spans half as much time (20 ms).','rate overview','conversion milliseconds 160 4 four boxes 50 mm speed doubles half 20 ms',[
 ['At 25 mm/s, how long do four small boxes take?','160 ms (4 × 40 ms).'],['At 25 mm/s, how many large boxes fit in one second?','Five.'],['At 50 mm/s, how long is one small box?','20 ms.'],['Which setting changes the time represented by a square?','Paper speed.']])
 ]},
 {id:'rhythm',module:'ECG fundamentals',title:'Rate and rhythm',kind:'rhythm',caption:'Compare R–R intervals and estimate the ventricular rate.',sections:[
 section('Compare R–R intervals','Locate several consecutive R peaks. Compare the spacing from each peak to the next. Similar R–R intervals indicate a regular ventricular rhythm. Varying intervals call for an average rate over a longer tracing.','rhythm method','regular irregular variability spacing consecutive peaks rr r-r regularity rhythm distance',[
 ['Which landmarks are used to compare ventricular beat spacing?','Consecutive R peaks.'],['What suggests a regular ventricular rhythm?','Similar R–R intervals across several beats.'],['Why compare several R–R intervals?','A single interval cannot show whether beat spacing varies.']]),
 section('Estimate a regular rate','On a regular tracing at 25 mm/s, divide 300 by the number of large squares between consecutive R peaks. Four large squares give 300 ÷ 4 = 75 beats/min. The 300 comes from 60 seconds per minute divided by 0.20 seconds per large square.','rate overview','regular rate calculation 300 rule large boxes estimate bpm 75 4 squares heart rate formula',[
 ['What is the large-box rule at 25 mm/s for a regular rhythm?','Rate = 300 divided by the number of large boxes between R peaks.'],['Four large squares separate regular R peaks at 25 mm/s. Estimate the rate.','75 beats/min.'],['Five large squares separate regular R peaks at 25 mm/s. Estimate the rate.','60 beats/min.'],['Where does the 300 in the large-box rule come from?','60 seconds per minute divided by 0.20 seconds per large square.']]),
 section('Average an irregular rate','Count the QRS complexes in a strip of known duration. Divide the count by the duration in seconds, then multiply by 60. For example, 12 complexes in 10 seconds give an average ventricular rate of 72 beats/min.','rate overview','irregular average rate count beats ten second strip qrs 6 seconds duration sampling',[
 ['For an irregular strip, which values do you need to estimate average rate?','The number of QRS complexes and the time observed.'],['What multiplier converts a 10-second QRS count into beats/min?','Six.'],['A 10-second strip has 12 QRS complexes. What is the average ventricular rate?','72 beats/min (12 × 6).']])
 ]},
 ...interpretation,
 ...rhythms,
 ...bookLessons,
].map(l=>({...l,depth:lessonDepth[l.id]}));
export const starter=[...ecgCore,...cardioLessons,...physiologyLessons];
export function subject(l){
 if(l.kind==='custom')return l.module;
 if(l.module.startsWith('Renal'))return 'Renal';
 if(l.module.startsWith('Respiratory'))return 'Respiratory';
 return 'Cardiovascular';
}
export function cardsFor(lessons){return lessons.flatMap(l=>l.sections.flatMap((s,n)=>s.cards.map(([q,a],i)=>({id:l.id+':'+n+':'+i,lesson:l.id,section:n,q,a}))))}
