// Part II, chapter 11
add('blo','Blood','Part II, chapter 11',{
decks:[{id:'bl1',name:'Blood: key terms',cards:`
plasma | liquid component of the blood |
serum | plasma without its clotting factors |
corpuscle | "little body", a formed element of the blood |
erythrocyte | red blood cell |
leukocyte | white blood cell |
thrombocyte | platelet |
reticulocyte | immature red blood cell |
hemoglobin | iron-containing molecule that binds oxygen |
granulocyte | white cell with granules in its cytoplasm |
neutrophil | highly motile, phagocytic granulocyte |
eosinophil | granulocyte associated with allergies |
basophil | granulocyte involved in immediate hypersensitivity |
monocyte | white cell that migrates into tissues and becomes a macrophage |
macrophage | large cell that ingests foreign material |
lymphocyte | white cell that produces antibodies or attacks infected cells |
coagulation | blood clotting |
anticoagulant | chemical that prevents clotting |
hemostasis | stopping of bleeding |
agglutination | clumping of blood cells |
venipuncture | puncture of a vein to obtain blood |
hematocrit | test that shows the volume percentage of red blood cells |
smear | thin film of blood on a slide |
viscosity | thickness of a fluid |
universal donor | person with blood type O Rh negative |
universal recipient | person with blood type AB Rh positive |
-poiesis | formation, production | hemat/o/poiesis
polymorph/o | many forms | polymorph/o/nucle/ar`},
{id:'bl2',name:'Blood disorders',cards:`
polycythemia | abnormal condition with too many red blood cells |
erythrocytosis | increase in red cells caused by a known stimulus |
anemia | too few red cells or too little hemoglobin |
iron deficiency anemia | anemia caused by a lack of iron in the diet |
sickle cell anemia | anemia with crescent-shaped red cells |
megaloblastic anemia | anemia with abnormally large red cells |
microcytic anemia | anemia with abnormally small red cells |
leukocytosis | increase in the number of white blood cells |
leukopenia | decrease in the number of white blood cells |
leukemia | malignant increase of white cells in blood and bone marrow |
thrombocytosis | increased number of platelets |
thrombocytopenia | decreased number of platelets |
hemophilia | hereditary deficiency of a coagulation factor |
thrombosis | formation of a clot inside a vessel |
thrombectomy | surgical removal of a clot |
thrombolysis | dissolving a clot |
bone marrow aspiration | drawing out a sample of marrow with a needle |
in vivo | in the living body |
in vitro | in glass, outside the living body |
prone position | lying on the front |
supine position | lying on the back |
tourniquet | tight band put on the arm before a blood sample is taken |
queasy | feeling slightly sick, nauseous |`}],
words:`
erythr o cyt -osis = increase in red blood cells
erythr o -penia = deficiency of red blood cells
leuk o -penia = deficiency of white blood cells
leuk o cyt -osis = increase in white blood cells
thromb o cyt o -penia = deficiency of platelets
hemat o -poiesis = formation of blood cells
erythr o -poiesis = formation of red blood cells
hemat o log -ist = specialist in the study of blood
hem o -stasis = stopping of blood flow
hem o -philia = tendency to bleed
thromb -ectomy = removal of a blood clot
thromb o -lysis = destruction of a blood clot
an- -emia = lack of blood
macr o -phage = large eating cell
poly- cyt -emia = condition of too many cells in the blood`,
lex:{'-poiesis':'formation','-philia':'attraction, tendency','-phage':'eating cell','an-':'without'},
quiz:[
{id:'bl-ma',name:'Matching',src:'Tasks 11.2 to 11.4 and revision, task 3',qs:[
['Match each cell with its description.',{match:[['leukocyte','body defense'],['erythrocyte','transports oxygen'],['thrombocyte','initiates coagulation'],['reticulocyte','young red blood cell'],['plasma','liquid component of blood']]},'Revision, task 3'],
['Match the white blood cells with their roles.',{match:[['neutrophil','highly motile phagocyte'],['eosinophil','defends against allergy irritants'],['basophil','immediate hypersensitivity'],['monocyte','becomes a macrophage'],['B-lymphocyte','produces antibodies']]},'Task 11.2/C'],
['Match each blood type with the antibodies in its plasma.',{match:[['A','anti-B'],['B','anti-A'],['AB','none'],['O','anti-A and anti-B']]},'The antibodies never match the antigens on the same red cells.'],
['Match the term with its meaning.',{match:[['leukopenia','too few white cells'],['leukocytosis','too many white cells'],['thrombocytopenia','too few platelets'],['polycythemia','too many red cells'],['anemia','too few red cells']]},'-penia = decrease, -osis = increase']]},
{id:'bl-gp',name:'Characteristics of blood: gap fill',src:'Revision, tasks 5 and 6',qs:[
['Blood is obtained from a person’s vein by ____.','venipuncture',['centrifuge','transfusion','coagulation'],'ven/i = vein'],
['Clotting is prevented by adding chemicals called ____.','anticoagulants',['antibodies','antigens','corpuscles'],'anti- = against'],
['The upper layer, which is transparent and yellow, is the ____.','plasma',['serum','buffy coat','hematocrit'],'It is about 55% of the blood volume.'],
['The lower portion consists of the ____ elements.','formed',['liquid','transparent','chemical'],'Red cells, white cells and platelets'],
['The volume percentage of red blood cells is called the ____.','hematocrit',['viscosity','density','hemoglobin'],'About 42 to 52% in healthy males'],
['Blood in the arteries is bright red because it is well ____.','oxygenated',['coagulated','circulated','diluted'],'In the veins it is dark red.'],
['Blood is four to five times thicker than water, a property called ____.','viscosity',['density','volume','transparency'],'viscous = thick, flowing slowly'],
['The universal recipient has blood type ____.','AB Rh positive',['O Rh negative','A Rh positive','O Rh positive'],'There are no anti-A, anti-B or anti-Rh antibodies in the plasma.'],
['The universal donor has blood type ____.','O Rh negative',['AB Rh positive','B Rh negative','AB Rh negative'],'Its red cells carry no A, B or Rh antigens.']]},
{id:'bl-tf',name:'True or false',src:'Tasks 11.2 to 11.4',qs:[
['Mature red blood cells in the circulation have no nuclei.',true,'They lose their nuclei during formation.'],
['Leukocytes have hemoglobin.',false,'They lack hemoglobin, have nuclei and are motile.'],
['Platelets are fragments of cells.',true,'The term thrombocyte suggests a whole cell, but it is not one.'],
['A person with type A blood can receive type O blood.',true,'Type O cells have no A or B antigens.'],
['A person with type O blood can receive type A blood.',false,'Anti-A antibodies would cause agglutination.'],
['A person with Rh negative blood has natural Rh antibodies from birth.',false,'They develop only after contact with Rh positive blood.'],
['In acute leukemia, the number of immature leukocytes increases.',true,'In chronic leukemia, mature leukocytes increase.'],
['In adults, blood cells are formed in the liver.',false,'They are formed in the bone marrow.']]},
{id:'bl-or',name:'Hemostasis and bone marrow',src:'Tasks 11.2/D and 11.4/B',qs:[
['Put the phases of hemostasis in order.',{order:['vascular phase','platelet phase','coagulation phase']},'The vessel constricts, platelets stick, then a permanent clot forms.'],
['For bone marrow aspiration from the back of the pelvis, the patient lies on the ____.','stomach',['back','left arm'],'Afterwards the patient lies on the back, in supine position.'],
['The physician first makes a small ____.','incision',['excision','injection','fissure'],'incision = a cut into, excision = cutting out'],
['The needle used for aspiration is ____.','hollow',['solid','blunt','flat'],'The marrow is drawn in through it.'],
['Lying on the back is called the ____ position.','supine',['prone','lateral','upright'],'prone = lying face down'],
['The syringe draws out a ____ of the bone marrow.','sample',['smear','clot','layer'],'It is examined in the laboratory.']]},
{id:'bl-wf',name:'Form the term',src:'Tasks 11.3, 11.4 and revision, task 4, typed answers',qs:[
['Blood clotting',{type:['coagulation','hemostasis','haemostasis']},'Hemostasis is the wider process that stops bleeding.'],
['A decrease in the number of platelets',{type:['thrombocytopenia','thrombopenia']},'thromb/o + cyt/o + -penia'],
['A decrease in the number of white blood cells',{type:['leukopenia','leucopenia','leukocytopenia','leucocytopenia']},'leuk/o + -penia'],
['An increase in the number of platelets',{type:['thrombocytosis']},'thromb/o + cyt + -osis'],
['Study of blood',{type:['hematology','haematology']},'hemat/o + -logy'],
['A doctor who treats conditions that involve the blood',{type:['hematologist','haematologist']},'hemat/o + -logist'],
['Development of red blood cells',{type:['erythropoiesis']},'erythr/o + -poiesis'],
['Development of white blood cells',{type:['leukopoiesis','leucopoiesis']},'leuk/o + -poiesis'],
['Surgical removal of a blood clot',{type:['thrombectomy']},'thromb + -ectomy'],
['Destruction of a blood clot with medicine',{type:['thrombolysis']},'thromb/o + -lysis'],
['Drawing in or out as by suction',{type:['aspiration']},'As in bone marrow aspiration']]},
{id:'bl-dp',name:'Taking a blood sample: who says it?',src:'Task 11.5/C',qs:[
['"If you feel faint, please let me know."','Doctor',['Patient'],'faint = about to lose consciousness'],
['"Like this?"','Patient',['Doctor'],'The patient checks that the position is right.'],
['"We are finished."','Doctor',['Patient'],'Said when the needle is out'],
['"I feel a bit queasy."','Patient',['Doctor'],'queasy = slightly sick'],
['"You are doing great."','Doctor',['Patient'],'Reassuring the patient'],
['"If the site keeps bleeding, please call us immediately."','Doctor',['Patient'],'site = the place of the injection'],
['"Please make a fist."','Doctor',['Patient'],'It makes the veins easier to see.']]}]});
