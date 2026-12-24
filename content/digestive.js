// Part II, chapter 6
add('dig','Digestive system','Part II, chapter 6',{
decks:[{id:'dg1',name:'Digestive tract: key terms',cards:`
saliva | slightly alkaline secretion of the salivary glands |
bolus | ball-like mixture of food and saliva |
mastication | chewing |
deglutition | swallowing |
peristalsis | wave-like muscle contractions that move food along |
chyme | semi-liquid food mixed with gastric juice |
chyle | milky lymph that contains emulsified fats |
palate | roof of the mouth, separating it from the nasal cavity |
dentin | the bulk of the tooth, harder and more compact than bone |
enamel | hardest substance in the body, covers the crown of the tooth |
cementum | bone-like connective tissue that supports the tooth |
gingiva | the gum |
periodontium | the tissue around a tooth |
canine | the cuspid tooth |
premolar | a bicuspid tooth |
epiglottis | flap that closes the airway during swallowing |
rugae | temporary folds of the stomach lining |
villi | finger-like projections that absorb nutrients |
pylorus | opening from the stomach to the duodenum |
sphincter | muscular ring that closes an opening |
cecum | blind first part of the large intestine |
appendix | worm-like structure projecting from the cecum |
bile | fluid from the liver that emulsifies fats |
gallbladder | sac that stores bile |
peritoneum | serous lining of the abdominal and pelvic cavities |
cholecyst/o | gallbladder | cholecyst/itis
an/o | anus | an/al
-pepsia | digestion | dys/pepsia
-emesis | vomiting | hemat/emesis
-clysis | irrigation | enter/o/clysis
-stasis | stoppage of normal flow | chol/e/stasis`},
{id:'dg2',name:'Digestive disorders',cards:`
ulcer | an open sore or lesion of the skin or mucous membrane |
peptic ulcer | ulcer caused by acidic gastric juice |
perforation | a hole through the wall of an organ |
hemorrhage | heavy bleeding |
polyp | small growth on a mucous membrane |
metastasis | spread of cancer to distant parts of the body |
stool | feces, solid waste |
diarrhea | frequent, watery stools |
constipation | difficult or infrequent bowel movements |
hemorrhoids | enlarged veins in the lining of the anal canal |
hepatitis | inflammation of the liver |
cirrhosis | chronic liver disease with scarring |
jaundice | yellow color of the skin and eyes from bilirubin |
hernia | protrusion of an organ through the wall of its cavity |
hiatus | a gap or opening |
reflux | abnormal backflow of liquid |
pyloric stenosis | narrowing of the opening between stomach and small intestine |
dyspepsia | indigestion |
dysphagia | difficulty in swallowing |
cholelithiasis | presence of gallstones |
cholecystitis | inflammation of the gallbladder |
ileus | obstruction that stops flow in the intestines |
malocclusion | poor alignment of the teeth or jaws |
gastroenterologist | specialist in digestive diseases |`}],
words:`
stomat -itis = inflammation of the mouth
cheil -itis = inflammation of the lips
gloss o -plasty = surgical repair of the tongue
gingiv -itis = inflammation of the gums
hepat o -megaly = enlargement of the liver
duoden o -tomy = incision of the duodenum
duoden o jejun -al = pertaining to the duodenum and jejunum
cholecyst -itis = inflammation of the gallbladder
gastr o enter o log -ist = specialist in the study of the stomach and intestines
col o -ptosis = prolapse of the colon
sigmoid o -scopy = visual examination of the sigmoid colon
dys- -pepsia = difficult digestion
append -ectomy = removal of the appendix
sial o -lith = stone in a salivary gland
hemat -emesis = vomiting of blood`,
lex:{stomat:'mouth',cheil:'lips',gloss:'tongue',gingiv:'gums',duoden:'duodenum',jejun:'jejunum',cholecyst:'gallbladder',sigmoid:'sigmoid colon',append:'appendix',sial:'saliva',hemat:'blood','-pepsia':'digestion','-emesis':'vomiting','-lith':'stone'},
quiz:[
{id:'dg-mc',name:'Multiple choice test',src:'Revision, task 8',qs:[
['Dysphagia is difficulty with ____.','swallowing',['absorption','digestion','mobility'],'dys- = difficult, -phagia = eating, swallowing'],
['A gastroenterologist specializes in ____ and related structures.','stomach and intestines',['mouth and teeth','vascular system','glandular bodies'],'gastr/o = stomach, enter/o = intestine'],
['An incision of the duodenum is ____.','duodenotomy',['duodenectomy','duodenostomy','duodenoscopy'],'-tomy = incision'],
['Surgical repair of the tongue is ____.','glossoplasty',['gingivoplasty','cheiloplasty','buccoplasty'],'gloss/o = tongue, -plasty = surgical repair'],
['A synonym of digestive tract is ____.','alimentary canal',['eupepsia','aphagia','alimentation'],'It runs from the mouth to the anus.'],
['Inflammation of the intestine is ____.','enteritis',['colitis','gastritis','gastroenteritis'],'enter/o = intestine'],
['Prolapse of the colon is ____.','coloptosis',['coloscopy','colectasis','colopexy'],'-ptosis = downward displacement'],
['The serous membrane of the abdomen is known as ____.','peritoneum',['bolus','chyme','sphincter'],'It lines the abdominal cavity.'],
['Glossectomy is removal of the ____.','tongue',['lips','endodontium','intestinal content'],'gloss/o = tongue'],
['Inflammation of the gallbladder is ____.','cholecystitis',['cystitis','cholelithiasis','cholestasis'],'cholecyst/o = gallbladder. Cystitis affects the urinary bladder.'],
['The fingerlike projections inside the small intestine are called ____.','villi',['cilia','rugae','strata'],'Rugae are the folds of the stomach.'],
['Poor alignment of the teeth, resulting in improper meeting of the teeth or jaws, is ____.','malocclusion',['dyspepsia','dysdentation','malnutrition'],'mal- = bad, occlusion = closing']]},
{id:'dg-ma',name:'Matching',src:'Tasks 6.4, 6.5, 6.12, 6.13 and revision',qs:[
['Match the names of the teeth.',{match:[['central incisor','first tooth next to the midline'],['canine','the cuspid tooth'],['first premolar','first bicuspid'],['first molar','first tooth which grinds food'],['third molar','wisdom tooth']]},'Molar comes from the Latin for millstone.'],
['Match the terms with their definitions.',{match:[['mastication','chewing'],['deglutition','swallowing'],['plexus','an intertwined network'],['vascular','rich in blood vessels'],['moist','slightly wet']]},'All from the passage about the tongue'],
['Match the terms with their definitions.',{match:[['inguinal','pertaining to the groin'],['hiatus','gap, space'],['reflux','abnormal backflow of liquid'],['stenosis','abnormal narrowing'],['dysphagia','difficulty eating']]},'From the passage about hernias'],
['Match the word parts with their meanings.',{match:[['-lith','stone'],['-pepsia','digestion'],['-emesis','vomiting'],['-stasis','stoppage of normal flow'],['-clysis','irrigation'],['-iasis','presence of a condition']]},'Task 6.13'],
['Match each organ with its description.',{match:[['duodenum','C-shaped'],['stomach','J-shaped'],['sigmoid colon','S-shaped'],['transverse colon','horizontal'],['cecum','blind lower end of the large intestine']]},'The shapes help you remember the order.'],
['Match the terms with their meanings.',{match:[['ulcer','an open sore or lesion'],['hernia','protrusion through the wall of a cavity'],['dentin','the bulk of the tooth'],['bolus','mass of chewed food'],['gingiva','gums'],['peritoneum','lining of the abdominal and pelvic cavities']]},'Revision, task 6'],
['Match the combining forms with their meanings.',{match:[['sial/o','saliva'],['cheil/o','lips'],['ile/o','ileum'],['cec/o','cecum'],['proct/o','rectum'],['chol/e','bile']]},'Revision, task 9']]},
{id:'dg-gp',name:'The journey of food',src:'Tasks 6.7 to 6.10 and revision, task 4',qs:[
['Put the organs in the order food passes through them.',{order:['mouth','pharynx','esophagus','stomach','duodenum','jejunum','ileum','cecum']},'After the cecum come the colon, the rectum and the anus.'],
['The parts of the colon, in order:',{order:['ascending','transverse','descending','sigmoid']},'Up, across, down, then S-shaped'],
['Food is formed into a small, round mass called the ____.','bolus',['chyme','chyle','villus'],'Chyme is the semi-liquid mass in the stomach.'],
['The epiglottis closes during swallowing to prevent food from entering the ____.','trachea',['esophagus','stomach','nasal cavity'],'epi- = above: it lies above the glottis.'],
['The inner mucosal layer of the stomach forms temporary folds called ____.','rugae',['villi','plexuses','sulci'],'They allow the stomach to stretch.'],
['The semi-liquid substance that leaves the stomach is ____.','chyme',['bolus','bile','saliva'],'It enters the duodenum through the pylorus.'],
['Bile is produced by the ____.','liver',['gallbladder','pancreas','duodenum'],'The gallbladder only stores it.'],
['Bile contains salts that ____ fats.','emulsify',['absorb','secrete','propel'],'To emulsify is to break fat into tiny droplets.'],
['When the circular muscles contract, the longitudinal muscles ____.','relax',['contract too','undergo peristalsis','dilate'],'They are antagonistic muscles.'],
['The large intestine mainly absorbs ____.','water and minerals',['proteins','fats','bile'],'Most nutrients are absorbed in the small intestine.'],
['The pancreas is both an endocrine and an ____ gland.','exocrine',['external','accessory','apocrine'],'It secretes insulin into the blood and enzymes into a duct.']]},
{id:'dg-wf',name:'Form the term',src:'Tasks 6.13 and 6.14, typed answers',qs:[
['Incision of the lips',{type:['cheilotomy','labiotomy']},'cheil/o + -tomy'],
['Enlargement of the liver',{type:['hepatomegaly']},'hepat/o + -megaly'],
['Any disease of the liver',{type:['hepatopathy']},'hepat/o + -pathy'],
['Good digestion',{type:['eupepsia']},'eu- + -pepsia'],
['Bad digestion',{type:['dyspepsia']},'dys- + -pepsia'],
['Absence of eating',{type:['aphagia']},'a- + -phagia'],
['Dilation of the stomach',{type:['gastrectasis','gastrectasia']},'gastr + -ectasis'],
['Formation of a new opening into the duodenum',{type:['duodenostomy']},'duoden/o + -stomy'],
['Visual exam of the sigmoid colon',{type:['sigmoidoscopy']},'sigmoid/o + -scopy'],
['Removal of the appendix',{type:['appendectomy','appendicectomy']},'append + -ectomy'],
['Inflammation of the mouth',{type:['stomatitis']},'stomat + -itis'],
['Presence of gallstones',{type:['cholelithiasis']},'chol/e + lith + -iasis'],
['Vomiting of blood',{type:['hematemesis','haematemesis']},'hemat + -emesis'],
['Inflammation of the pancreas',{type:['pancreatitis']},'pancreat + -itis']]},
{id:'dg-tf',name:'Diseases: true or false',src:'Task 6.12',qs:[
['Colorectal cancer usually has clear symptoms from the beginning.',false,'There may be little or no symptoms at the initial stages.'],
['Most bowel cancers develop in the rectum.',false,'Two-thirds develop in the colon.'],
['Metastasis is the spread of cancer to distant parts of the body.',true,'meta- = beyond'],
['Hemorrhoids are enlarged veins in the anal canal.',true,'Straining and long sitting can cause them.'],
['A peptic ulcer is caused by gastric juice.',true,'Its acid and the enzyme pepsin damage the lining.'],
['Jaundice occurs when the liver no longer removes bilirubin.',true,'Bilirubin is a yellow compound.'],
['In a hiatal hernia, part of the stomach moves up through the diaphragm.',true,'It passes through the esophageal hiatus.'],
['Pyloric stenosis is most common in elderly women.',false,'It usually appears in infants, more often in males.']]}]});
