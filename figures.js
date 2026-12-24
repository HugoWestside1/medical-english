// Labelled figures. Each label: name =other accepted answers | note | target x y | pin x y (percent of the figure's box "vb").
// credit: author and licence | file name on Wikimedia Commons | licence link. Figures without credit were drawn for this app.
const FIGS = [
{id:'trunk',ch:'mus',name:'Head and trunk',file:'skeleton.svg',vb:'100 6 208 349',credit:"",labels:`
cranium=skull | the bony case around the brain | 38.8 10
mandible=lower jaw | the lower jaw | 50 32.4
clavicle=collar bone,collarbone | the collar bone | 23.2 41
scapula=shoulder blade | the shoulder blade | 81.2 50.6
sternum=breastbone,breast bone | the breastbone | 50 52.6
ribs=rib,costae | twelve pairs of curved bones | 27.7 63.4
humerus | the upper arm bone | 98 60.5
cervical vertebrae=cervical spine | the seven neck bones | 50 37.2 | 67.8 35.3
thoracic vertebrae=thoracic spine | the twelve chest vertebrae | 50 67.9
lumbar vertebrae=lumbar spine | the five vertebrae of the lower back | 50 90.1`},
{id:'arm',ch:'mus',name:'Shoulder, arm and hand',file:'skeleton.svg',vb:'225 130 190 350',credit:"",labels:`
clavicle=collar bone,collarbone | the collar bone | 18 5.8
scapula=shoulder blade | the shoulder blade | 25 15.6
humerus | the upper arm bone | 40 30.6
ulna | the forearm bone on the little finger side | 47 58.6 | 38 61.6
radius | the forearm bone on the thumb side | 60 60.6 | 71 58.6
carpals=carpal bones,wrist bones | the eight wrist bones | 63 81.6 | 50 83.6
metacarpals=metacarpal bones | the five bones of the palm | 74 87.1 | 88 91.6
phalanges=phalanges of the hand,finger bones | the finger bones | 65 94.1 | 52 94.6`},
{id:'leg',ch:'mus',name:'Pelvis, leg and foot',file:'skeleton.svg',vb:'92 318 225 516',credit:"",labels:`
pelvis=pelvic bones,hip bones | the hip bones | 68 5.2
sacrum | the fused bones at the base of the spine | 48 9.3
femur=thigh bone | the thigh bone, the longest bone in the body | 32.9 31.9
patella=kneecap | the kneecap | 61.3 53
tibia=shin bone,shinbone | the shin bone | 57.8 70
fibula | the thin outer bone of the lower leg | 31.1 65.7 | 21.3 65.7
tarsals=tarsal bones,ankle bones | the seven ankle bones | 42.7 88.2 | 33.8 85.6
metatarsals=metatarsal bones | the five bones of the middle foot | 65.8 90.7 | 76.4 87.8
phalanges=phalanges of the foot,toe bones | the toe bones | 21.3 95.8 | 10.7 92.8`},
{id:'longbone',ch:'mus',name:'A long bone',file:'figures/longbone.svg',vb:'-62 0 424 712',credit:"",labels:`
proximal epiphysis | the end nearer to the trunk | 36.8 8 | 7.7 8
epiphyseal line=epiphyseal plate,growth plate | where the growth plate used to be | 34.8 17.8 | 7.7 20
medullary cavity=marrow cavity | the central cavity, which contains marrow | 46.7 38 | 7.7 34
compact bone | the dense, hard outer part | 42.1 50 | 7.7 49
spongy bone=cancellous bone | lattice-like bone in the ends | 38.1 88 | 7.7 88
articular cartilage | smooth cartilage that covers the ends | 64.5 8.5 | 92.3 6
diaphysis=shaft | the straight shaft | 54.6 25 | 92.3 24
periosteum | the fibrous membrane that covers the surface | 65.2 50 | 92.3 50
distal epiphysis | the end farther from the trunk | 61.9 86 | 92.3 86`},
{id:'joint',ch:'mus',name:'A synovial joint',file:'figures/joint.svg',vb:'14 0 372 510',credit:"",labels:`
muscle | tissue that contracts and moves the bones | 21.5 10
tendon | attaches muscle to bone | 18.9 34 | 6.9 28
bursa | fluid-filled sac that avoids friction | 13.8 45.5 | 3.4 56
articular cartilage | covers the ends of the bones | 38.7 45.6
synovial cavity=joint cavity,synovial fluid | space filled with synovial fluid | 51.6 51.8
spongy bone=cancellous bone | lattice-like bone | 49.9 28
bone marrow=marrow | soft tissue inside the bone | 49.9 10
periosteum | membrane that covers the bone | 63.8 12 | 78.3 11
synovial membrane=synovium | lines the capsule and secretes the fluid | 75.4 40 | 96.3 24
ligament | connects bone to bone | 83.9 42 | 96.3 40
joint capsule=capsule,articular capsule,fibrous capsule | fibrous tissue around the joint | 78.7 53 | 96.3 58`},
{id:'digestive',ch:'dig',name:'The digestive tract',file:'figures/digestive.svg',vb:'135 0 315 821',credit:"Mariana Ruiz (LadyofHats) and Jmarchn, public domain|Digestive_system_diagram_en.svg",labels:`
oral cavity=mouth | where digestion begins | 36.4 17 | 7.4 15
pharynx=throat | shared by air and food | 53.9 20 | 73.2 17
esophagus=oesophagus,gullet | muscular tube to the stomach | 52.4 38
liver | produces bile | 26.8 54
gallbladder=gall bladder | stores bile | 33.5 58.7 | 6.4 61
stomach | J-shaped organ that produces gastric juice | 76.1 56
pancreas | secretes enzymes and insulin | 65.5 61.5
duodenum | C-shaped first part of the small intestine | 33.5 64 | 6.4 68
small intestine=jejunum and ileum,jejunum,ileum | where most nutrients are absorbed | 51.9 78
ascending colon | goes up on the right side | 21 74
transverse colon | crosses the abdomen | 48.1 71
descending colon | goes down on the left side | 85.8 74
cecum=caecum | blind first part of the large intestine | 27.7 85
appendix | worm-like projection from the cecum | 36.4 88 | 17.1 93
sigmoid colon | S-shaped last part of the colon | 67.4 89
rectum | ends at the anus | 51 92.5`},
{id:'heart',ch:'cir',name:'The heart',file:'figures/heart.svg',vb:'85 5 490 600',credit:"Wapcaplet, CC BY-SA 3.0|Diagram_of_the_human_heart_(cropped).svg|https://creativecommons.org/licenses/by-sa/3.0/",labels:`
superior vena cava | brings blood from the upper body | 23 18
inferior vena cava | brings blood from the lower body | 20 88
aorta | the largest artery | 35 21
pulmonary artery=pulmonary trunk,pulmonary arteries | takes blood to the lungs | 55 27
pulmonary veins=pulmonary vein | bring oxygenated blood from the lungs | 88 41
right atrium | receives deoxygenated blood | 17 55
left atrium | receives oxygenated blood | 60 40
right ventricle | pumps blood to the lungs | 47 77
left ventricle | pumps blood into the aorta | 65 65
tricuspid valve | between the right atrium and right ventricle | 34 72.5
mitral valve=bicuspid valve | between the left atrium and left ventricle | 74 52
pulmonary valve | at the exit of the right ventricle | 45 59
aortic valve | at the exit of the left ventricle | 57 57
septum=interventricular septum | wall between the two ventricles | 62 84
pericardium | membranous sac around the heart | 96.8 72 | 91 95`},
{id:'respiratory',ch:'res',name:'The respiratory system',file:'figures/respiratory.svg',vb:'100 8 795 945',credit:"LadyofHats and Jmarchn, public domain|Respiratory_system_complete_en.svg",labels:`
nasal cavity=nose | warms, moistens and filters the air | 28 16
oral cavity=mouth | the mouth | 33 26
pharynx=throat | connects the nose and mouth with the larynx | 42.3 22 | 52 18
epiglottis | closes the airway during swallowing | 40.3 29.8 | 52 28
larynx=voice box | contains the vocal cords | 38 36.5 | 24 38
trachea=windpipe | tube with cartilage rings | 41.7 47.5
bronchus=main bronchus,bronchi,left main bronchus,left bronchus | branch of the trachea to one lung | 48 56.5 | 43 66
bronchioles=bronchiole | the smallest branches | 61 66 | 77 63
lung=lungs,right lung | organ of gas exchange | 22 71
diaphragm | the main muscle of inspiration | 30 82
alveoli=alveolar sacs,alveolus,alveolar sac | tiny air sacs | 87 11
capillaries=capillary,capillary network,capillary beds | where gases enter and leave the blood | 80.5 20 | 78 34`},
{id:'kidney',ch:'uri',name:'The kidney',file:'figures/kidney.svg',vb:'480 0 1680 2640',credit:"Piotr Michał Jaworski, CC BY-SA 3.0|KidneyStructures_PioM.svg|https://creativecommons.org/licenses/by-sa/3.0/",labels:`
renal cortex=cortex | the outermost layer | 84.4 24
renal pyramid=pyramid,renal medulla,medulla | cone-shaped part of the medulla | 72.8 31
renal column=column | cortex tissue between two pyramids | 64.3 42
renal capsule=capsule | fibrous membrane around the kidney | 96 62 | 89 78
calyx=major calyx,calyces,renal calyx | cup-shaped tube that collects urine | 45.7 29
renal pelvis=pelvis | funnel that leads to the ureter | 30.2 53
renal artery | brings blood to the kidney | 8.6 38.5
renal vein | takes blood away from the kidney | 14.8 47.5
ureter | takes urine to the bladder | 8.6 71`},
{id:'urinary',ch:'uri',name:'The urinary system',file:'figures/urinary.svg',vb:'62 40 388 616',credit:"Jordi March i Nogué, CC BY-SA 3.0|Urinary_system.svg|https://creativecommons.org/licenses/by-sa/3.0/",labels:`
adrenal gland=suprarenal gland | sits on top of the kidney | 35.5 11.6
kidney | filters the blood | 18 27.2
renal pelvis | collects urine from the calyces | 73 24.7
ureter | moves urine by peristalsis | 31.8 50.3
urinary bladder=bladder | stores urine | 43 89.6
urethra | takes urine out of the body | 48 98.1 | 36 97.6
aorta | the largest artery | 53.5 45.3
inferior vena cava=vena cava | the large vein next to the aorta | 45 37.2
renal artery | brings blood to the kidney | 62 21.6 | 63 8.1`},
{id:'endocrine',ch:'end',name:'The endocrine glands',file:'figures/endocrine.svg',vb:'6 8 250 244',credit:"OpenStax, Tomáš Kebert and umimeto.org, CC BY-SA 4.0|Endocrine_English.svg|https://creativecommons.org/licenses/by-sa/4.0/",labels:`
pineal gland=pineal body,epiphysis | secretes melatonin | 45.5 9.1 | 35.4 3.1
pituitary gland=pituitary,hypophysis | the master gland | 52.9 14.7 | 64.8 4.1
parathyroid glands=parathyroid gland,parathyroids,parathyroid | regulate calcium | 53.7 37.6 | 62.7 28
thyroid gland=thyroid | controls the metabolic rate | 49 41.2 | 49 51.8
adrenal glands=adrenal gland,suprarenal glands,suprarenal gland | produce epinephrine and corticoids | 17.2 63.8 | 8.1 57.1
pancreas | its islets secrete insulin and glucagon | 23.8 67.2 | 49 66.7
ovaries=ovary | produce estrogen and progesterone | 26.2 82.9 | 49 82.6
testes=testis,testicles | produce testosterone | 77.1 92.1 | 62.7 94.2`},
{id:'bloodcells',ch:'blo',name:'Cells in the blood',file:'figures/bloodcells.svg',vb:'0 0 590 410',credit:"",labels:`
erythrocyte=red blood cell,erythrocytes | biconcave cell that carries oxygen, without a nucleus | 35 49
neutrophil=neutrophils | several nuclear lobes and fine granules | 22 33 | 29 38
eosinophil=eosinophils | two lobes and large red granules | 56 29 | 62 37
basophil=basophils | dark granules that hide the nucleus | 78 36 | 74 43
monocyte=monocytes | the largest cell, with a bean-shaped nucleus | 26 82 | 33 90
lymphocyte=lymphocytes | large round nucleus, thin rim of cytoplasm | 55 80 | 60 87
platelets=platelet,thrombocyte,thrombocytes | small cell fragments that start clotting | 81 77 | 81 85`},
{id:'skin',ch:'ski',name:'The skin',file:'figures/skin.svg',vb:'116 8 268 262',credit:"Tomáš Kebert and umimeto.org, CC BY-SA 4.0|Human_skin_structure.svg|https://creativecommons.org/licenses/by-sa/4.0/",labels:`
epidermis | the outer layer | 84 26.5 | 94.9 21.2
dermis=corium | the thick layer with vessels, nerves and glands | 83.8 49.9 | 94.9 49.9
hypodermis=subcutaneous layer,subcutaneous tissue | the fatty layer below the dermis | 83.8 74.3 | 94.9 75.3
hair shaft | the visible part of the hair | 33.2 9.5
sebaceous gland=oil gland | secretes sebum into the hair follicle | 47.7 50.7
arrector pili muscle=arrector pili | raises the hair and causes goose bumps | 25.5 46.7
hair follicle | the root of the hair and its coverings | 45.6 67.9 | 56 60.5
sweat gland=sudoriferous gland | coiled gland that produces sweat | 74 66.8
sweat pore=pore | opening of a sweat gland | 74.6 28.4 | 67.1 12.7
adipose tissue=fat,fat tissue | stores energy | 13 78.5
artery | carries blood to the skin | 22.7 92.3 | 13 97.6
vein | carries blood away from the skin | 26.2 93.9 | 36.6 98.7`},
{id:'neuron',ch:'ner',name:'A neuron',file:'figures/neuron.svg',vb:'-60 -40 860 400',credit:"",labels:`
dendrites=dendrite | carry impulses toward the cell body | 9.8 35.6
cell body=soma | contains the nucleus and organelles | 26.5 57.2 | 34 77
nucleus | the control centre of the cell | 23.5 47.3 | 33 23
axon | carries impulses away from the cell body | 33.2 53.1 | 42 32
myelin sheath | white covering that insulates the axon | 51 59 | 51 79.7
node of Ranvier=node of ranvier,nodes of ranvier | gap in the myelin sheath | 56 58.6 | 58 35.6
Schwann cell=schwann cells | forms the myelin of peripheral nerves | 73 51.8 | 73 30.2
axon terminals=axon terminal,terminal buttons | release the neurotransmitter | 91 53.6 | 97 69.8`},
{id:'lobes',ch:'ner',name:'Lobes of the brain',file:'figures/lobes.svg',vb:'30 36 965 692',credit:"after Henry Vandyke Carter, public domain|Lobes_of_the_brain_NL.svg",labels:`
frontal lobe=frontal | behind the forehead | 22 45.3
parietal lobe=parietal | under the parietal bones | 66 23.6
temporal lobe=temporal | beside the ear | 50 62.9
occipital lobe=occipital | at the back, for vision | 90 49.2
cerebellum | coordinates movement and balance | 76 82.6
brainstem=brain stem | continues as the spinal cord | 60 90.5 | 48 95.4`},
{id:'brain',ch:'ner',name:'Section of the brain',file:'figures/brain.svg',vb:'0 0 292 326',credit:"Patrick J. Lynch and C. Carl Jaffe, CC BY 2.5|Brain_human_sagittal_section.svg|https://creativecommons.org/licenses/by/2.5/",labels:`
cerebrum | the bulk of the brain | 17.1 17
corpus callosum | joins the two hemispheres | 48.8 19.8
thalamus | part of the diencephalon | 54.5 34
hypothalamus | controls the pituitary gland | 43 41.5 | 27.7 57
pituitary gland=pituitary,hypophysis | hangs below the hypothalamus | 36.8 53 | 34.4 67
midbrain=mesencephalon | upper part of the brainstem | 51.2 43
pons | "bridge" between midbrain and medulla | 50.7 55
medulla oblongata=medulla | lowest part of the brainstem | 56.4 67
cerebellum | coordinates movement | 77.5 57
spinal cord | carries impulses to and from the brain | 54.5 89`},
{id:'eye',ch:'eye',name:'The eye',file:'figures/eye.svg',vb:'55 12 385 438',credit:"Rhcastilhos and Jmarchn, CC BY-SA 3.0|Schematic_diagram_of_the_human_eye_en.svg|https://creativecommons.org/licenses/by-sa/3.0/",labels:`
cornea | the transparent front of the eye | 45 5.4 | 32 3.3
aqueous humor=aqueous humour,anterior chamber | watery fluid that nourishes the lens | 56 9.2 | 77 5.8
iris | coloured ring that regulates light | 33 14.6 | 13 9.7
lens | focuses the light | 49 22.4
ciliary body | muscle that changes the shape of the lens | 75 20.5 | 92 15.6
vitreous humor=vitreous humour,vitreous body | jellylike substance that keeps the shape | 48 48
sclera | the white of the eye | 4.3 50.9 | 5 66.6
retina | layer with rods and cones | 89.6 57.8 | 79 50.9
choroid | supplies the eye with blood | 91.2 61.7 | 97 74.5
retinal blood vessels=blood vessels,retinal vessels | supply the retina | 22 50.9
fovea=macula,fovea centralis | point of the sharpest vision | 54.3 81.3 | 62 93.1
optic disc=blind spot,optic disk | where the optic nerve enters | 32 76.9 | 43 68.6
optic nerve | carries impulses to the brain | 22 89.2`},
{id:'ear',ch:'ear',name:'The ear',file:'figures/ear.svg',vb:'0 60 636 420',credit:"Lars Chittka and Axel Brockmann, CC BY 2.5|Anatomy_of_the_Human_Ear.svg|https://creativecommons.org/licenses/by/2.5/",labels:`
auricle=pinna | collects the sound waves | 8.3 42
external auditory canal=ear canal,external auditory meatus,auditory canal | leads to the eardrum | 40.5 57
tympanic membrane=eardrum,ear drum | vibrates when sound waves strike it | 58.6 60 | 48.8 84
malleus=hammer | first ossicle, attached to the eardrum | 56.3 44 | 46.7 22
incus=anvil | second ossicle | 61.2 43 | 58.1 13
stapes=stirrup | third ossicle, rests in the oval window | 67.7 49.5 | 63.3 90
semicircular canals=semicircular canal | control equilibrium | 73.2 28
cochlea | snail-shaped organ of hearing | 77.3 56.5
auditory nerve=acoustic nerve,vestibulocochlear nerve | carries impulses to the brain | 94.4 46.5
Eustachian tube=eustachian tube,auditory tube | connects the middle ear with the throat | 77.8 76`}
];
