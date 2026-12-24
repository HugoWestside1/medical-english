// Study content for the Medical English app.
// Source: Medical English Study Guides I and II (2026). Answers and explanations are not from the guides, which have no key.

// Decks: one card per line, "form | meaning | example (meaning of its root)"
const DECKS = [
{id:'s1',name:'Suffixes: diseases and changes',part:'Part I, chapter 2',cards:`
-algia | pain | cephal/algia (head)
-cele | hernia | gastr/o/cele (stomach)
-dynia | pain | hepat/o/dynia (liver)
-ectasis | dilation, expansion | bronch/ectasis (bronchus)
-(a)emia | blood | leuk/(a)emia (white)
-gen | producing, forming, origin | carcin/o/gen (cancer)
-iasis | abnormal condition (produced by something specified) | chol/e/lith/iasis (gallstone)
-itis | inflammation | appendic/itis (appendix)
-malacia | morbid softening | oste/o/malacia (bone)
-megaly | enlargement | splen/o/megaly (spleen)
-oid | resembling | fibr/oid (fibres)
-oma | tumour | aden/oma (gland)
-osis | abnormal condition; increase | dermat/osis (skin)
-pathy | any disease | nephr/o/pathy (kidney)
-penia | decrease, deficiency | leuk/o/cyt/o/penia (white cell)
-phagia | eating, swallowing | dys/phagia (difficult)
-phasia | speech | a/phasia (without)
-plegia | paralysis | hemi/plegia (half)
-phobia | fear | arachn/o/phobia (spider)
-ptosis | prolapse, downward displacement | mast/o/ptosis (breast)
-rrhage, -rrhagia | bursting forth (of) | h(a)em/o/rrhage (blood)
-rrhea | discharge, flow | ot/o/rrhea (ear)
-rrhexis | rupture | enter/o/rrhexis (intestines)
-sclerosis | hardening | ather/o/sclerosis (yellow fatty plaque)
-spasm | involuntary contraction, twitching | bronch/o/spasm (bronchus)`},
{id:'s2',name:'Suffixes: diagnosis and surgery',part:'Part I, chapter 2',cards:`
-gram | record of data | arteri/o/gram (artery)
-graph | instrument for recording | cardi/o/graph (heart)
-graphy | act or process of recording | radi/o/graphy (radiation, X-ray)
-meter | instrument for measuring | crani/o/meter (cranium)
-metry | measurement of | audi/o/metry (hearing)
-scope | instrument for viewing | laryng/o/scope (larynx)
-scopy | visual examination of | lapar/o/scopy (abdomen)
-centesis | tap, puncture | amni/o/centesis (amniotic sac)
-clasis | to break; surgical fracture | oste/o/clasis (bone)
-desis | binding, fixation (of a bone or joint) | arthr/o/desis (joint)
-ectomy | removal, excision | append/ectomy (appendix)
-lysis | separation; destruction; loosening | enter/o/lysis (small intestine)
-pexy | fixation (of an organ) | nephr/o/pexy (kidney)
-plasty | surgical repair | rhin/o/plasty (nose)
-rrhaphy | suture | arteri/o/rrhaphy (artery)
-stomy | forming an opening (mouth) | col/o/stomy (colon)
-tomy | incision, cutting into | trache/o/tomy (trachea)
-tripsy | crushing | lith/o/tripsy (stone)
-clast | breaking down (cell) | oste/o/clast (bone)
-blast | embryonic form, building (cell) | oste/o/blast (bone)`},
{id:'s3',name:'Suffixes: adjectives and nouns',part:'Part I, chapter 2',cards:`
-ac, -al, -ar, -ary | pertaining to | cardi/ac, skelet/al, muscul/ar, saliv/ary
-ic, -ical, -tic, -ory | pertaining to | pelv/ic, surg/ical, respirat/ory
-ous | pertaining to; producing, characterized by | ven/ous (vein), muc/ous (mucus)
-iac | person afflicted with a certain disease | h(a)emophil/iac
-ia | condition | an/(a)esthes/ia (without feeling)
-is | forms the noun from the root | cut/is (skin)
-ism | condition, state of being | alcohol/ism
-ist | specialist | cardi/o/log/ist (science of the heart)
-logy | science of, study of | dermat/o/logy (skin)
-trophy | growth, nutrition | a/trophy (without)
-y | condition, process | neur/o/path/y (nervous system disease)`},
{id:'p1',name:'Prefixes: position and direction',part:'Part I, chapters 2 and 6',cards:`
super-, supra-, epi- | above, upon | supra/ren/al (kidney)
trans-, dia- | through, across | trans/urethr/al (urethra)
circum-, peri- | around | peri/or/al (mouth)
ef-, ab- | away from | ab/duction
ad-, af- | toward | ad/duction
retro- | backward, behind | retro/peritone/al (peritoneum)
infra-, sub- | below, under | sub/lingu/al (tongue)
inter- | between | inter/cost/al (ribs)
intra-, en-, end-, endo- | in, within | intra/uter/ine (uterus)
extra- | outside | extra/vascul/ar (vessels)
ecto-, exo- | outside, outward | ecto/derm
ec-, ex- | out, out from | ex/cision
para- | beside, near; beyond | para/vertebr/al (spine)
juxta- | near, beside | juxta/position
meta- | beyond, change | meta/carp/al (wrist)
per- | through | per/cutane/ous (skin)
cata- | down | cata/bolism
sym-, syn- | joined, together, union | syn/arthr/osis (joint)
meso-, medi- | middle | meso/derm`},
{id:'p2',name:'Prefixes: number, time and quality',part:'Part I, chapters 1 and 2',cards:`
a-, an- | not, without | an/em/ia (blood)
anti-, contra- | against | anti/bi/otic
im-, in- | not | in/voluntary
ante-, pre-, pro- | before, in front of | pre/nat/al (birth)
post- | after, behind | post/nat/al (birth)
neo- | new | neo/nat/al (birth)
brady- | slow | brady/cardi/a (heart)
tachy- | rapid, fast | tachy/cardi/a (heart)
dys- | bad, painful, difficult | dys/phagia (swallowing)
mal- | bad | mal/nutrition
eu- | good, normal | eu/pnea (breathing)
hyp-, hypo- | below, under, deficient | hypo/glyc/emia (sugar)
ultra- | beyond, excess | ultra/son/ic (sound)
hemi-, semi- | one half | hemi/pleg/ia (paralysis)
mono-, uni- | one | uni/later/al (side)
di-, dipl- | double, two | dipl/opia (vision)
tri- | three | tri/ceps
quadri- | four | quadri/plegia (paralysis)
multi-, poly- | many, much | poly/arthr/itis (joint)
pan- | all | pan/cyt/o/penia (cell)
micro- | small | micro/scope
macro- | large | macro/cyte (cell)
mega- | enlargement | mega/colon
hetero- | different | hetero/graft
allo- | differing from the normal, other | allo/graft
auto- | own, self | auto/immune
homo- | same | homo/graft
homeo- | same, alike | homeo/stasis
iso- | equal, same | iso/metr/ic (measure)
de- | cessation, reverse, from | de/calcification
echo- | repeated sound | echo/cardi/o/gram (heart)`},
{id:'r1',name:'Roots: bones, joints and muscles',part:'Part I, chapter 2',cards:`
oste/o | bone | oste/oma
arthr/o | joint | arthr/itis
chondr/o | cartilage | chondr/o/malacia
myel/o | bone marrow; spinal cord | myel/itis
muscul/o, my/o, myos/o | muscle | my/algia
ten/o, tend/o, tendin/o | tendon | tendin/itis
synov/o | synovial fluid, synovial membrane | synov/itis
burs/o | bursa (fluid-filled sac) | burs/itis
crani/o | cranium (skull) | crani/o/tomy
maxill/o | maxilla (upper jawbone) | maxill/ary
clavicul/o | clavicle (collar bone) | clavicul/ar
scapul/o | scapula (shoulder blade) | infra/scapul/ar
stern/o | sternum (breastbone) | stern/al
cost/o | ribs | inter/cost/al
rachi/o, spin/o | spine | spin/al
spondyl/o, vertebr/o | vertebrae (backbone) | spondyl/itis
lumb/o | loins (lower back) | lumb/ar
sacr/o | sacrum | sacr/al
humer/o | humerus (upper arm bone) | humer/al
uln/o | ulna (bone in the lower arm) | uln/ar
radi/o | radius (lower arm bone, thumb side); also radiation, X-ray | radi/al
carp/o | wrist | carp/al
phalang/o | phalanges (bones of fingers and toes) | phalang/eal
dactyl/o | fingers, toes | dactyl/itis
ili/o | ilium (flaring portion of the hip bone) | ili/ac
ischi/o | ischium (lower portion of the hip bone) | ischi/al
pub/o | pubis (anterior part of the pelvic bone) | pub/ic
pelv/i, pelv/o | pelvis | pelv/ic
femor/o | femur (thigh bone) | femor/al
patell/o | patella (kneecap) | patell/ar
tibi/o | tibia (larger bone of the lower leg) | tibi/al
fibul/o | fibula (smaller bone of the lower leg) | fibul/ar
calcane/o | calcaneus (heel bone) | calcane/al
condyl/o | condyle | condyl/ar
ankyl/o | bent, crooked; stiffness | ankyl/osis`},
{id:'r2',name:'Roots: head, senses and nerves',part:'Part I, chapter 2',cards:`
cephal/o | head | cephal/algia
encephal/o | brain | encephal/itis
cerebr/o | cerebrum | cerebr/al
cerebell/o | cerebellum | cerebell/ar
mening/o, meningi/o | meninges | mening/itis
neur/o | nerve | neur/o/logy
gli/o | glue; neuroglial tissue | gli/oma
faci/o | face | faci/al
bucc/o | cheek | bucc/al
cheil/o, labi/o | lip | labi/al
ocul/o, ophthalm/o | eye | ophthalm/o/scope
opt/o, optic/o | eye, vision | opt/ic
blephar/o | eyelid | blephar/o/ptosis
conjunctiv/o | conjunctiva | conjunctiv/itis
corne/o | cornea | corne/al
kerat/o | cornea; horny tissue; hard | kerat/itis
retin/o | retina | retin/o/pathy
dacry/o, lacrim/o | tear; lacrimal apparatus | lacrim/al
aur/o, auricul/o, ot/o | ear | ot/itis
nas/o, rhin/o | nose | rhin/itis
pituitar/o | pituitary gland | pituitar/ism
esthes/o | feeling | an/esthes/ia
hypn/o, somn/o | sleep | in/somn/ia
narc/o | sleep, stupor, numbness | narc/o/tic
schiz/o | split | schiz/o/phrenia
phren/o | diaphragm; mind | phren/ic`},
{id:'r3',name:'Roots: heart, blood and breathing',part:'Part I, chapter 2',cards:`
cardi/o | heart | cardi/ac
atri/o | atrium | atri/al
ventricul/o | ventricle (of heart or brain) | ventricul/ar
valv/o | valve | valv/ular
aort/o | aorta | aort/ic
arter/o, arteri/o | artery | arteri/o/gram
arteriol/o | arteriole | arteriol/ar
phleb/o, ven/o | vein | phleb/itis
angi/o, vascul/o, vas/o | vessel | angi/o/graphy
aneurysm/o | widened blood vessel | aneurysm/al
hemangi/o | blood vessel | hemangi/oma
hem/o, hemat/o | blood | hemat/o/logy
thromb/o | blood clot | thromb/osis
sphygm/o | pulse | sphygm/o/man/o/meter
lymph/o | lymph | lymph/oma
lymphaden/o | lymph node | lymphaden/itis
lymphangi/o | lymph vessel | lymphangi/o/graphy
splen/o | spleen | splen/o/megaly
thym/o | thymus gland | thym/oma
pector/o, steth/o, thorac/o | chest | thorac/ic
mediastin/o | mediastinum | mediastin/al
pharyng/o | pharynx (throat) | pharyng/itis
epiglott/o | epiglottis | epiglott/itis
laryng/o | larynx (voice box) | laryng/o/scope
trache/o | trachea (windpipe) | trache/o/tomy
bronch/o, bronchi/o | bronchus | bronch/itis
bronchiol/o | bronchiole | bronchiol/itis
alveol/o | alveolus; air sac | alveol/ar
pleur/o | pleura | pleur/al
aer/o, pneum/o, pneumon/o | air (pneum/o also lung) | pneum/o/thorax
ox/i, ox/o | oxygen | ox/i/meter`},
{id:'r4',name:'Roots: digestion',part:'Part I, chapter 2',cards:`
or/o, stomat/o | mouth | stomat/itis
dent/o, odont/o | teeth | dent/al
gingiv/o | gum(s) | gingiv/itis
gloss/o, lingu/o | tongue | sub/lingu/al
palat/o | palate (roof of mouth) | palat/al
tonsill/o | tonsils | tonsill/itis
ptyal/o | saliva | ptyal/ism
sial/o | saliva, salivary gland | sial/o/lith
esophag/o | oesophagus | esophag/itis
gastr/o | stomach | gastr/itis
pylor/o | pylorus | pylor/ic
enter/o | intestine (usually small) | enter/itis
duoden/o | duodenum (first part of small intestine) | duoden/al
jejun/o | jejunum (second part of small intestine) | jejun/o/stomy
ile/o | ileum (third part of small intestine) | ile/o/stomy
cec/o | caecum | cec/al
append/o, appendic/o | appendix | appendic/itis
col/o, colon/o | colon | colon/o/scopy
sigmoid/o | sigmoid colon | sigmoid/o/scopy
rect/o | rectum | rect/al
proct/o | anus, rectum | proct/o/logy
hepat/o | liver | hepat/itis
bil/i, chol/e | bile, gall | chol/e/lith
choledoch/o | bile duct | choledoch/o/tomy
pancreat/o | pancreas | pancreat/itis
abdomin/o, lapar/o | abdomen | lapar/o/scopy
peritone/o | peritoneum | peritone/al
omphal/o, umbilic/o | navel, umbilicus | umbilic/al
phag/o | eating, swallowing | phag/o/cyte
dips/o | thirst | poly/dips/ia`},
{id:'r5',name:'Roots: urinary, reproductive and glands',part:'Part I, chapter 2',cards:`
nephr/o, ren/o | kidney | nephr/ectomy
glomerul/o | glomerulus | glomerul/ar
pyel/o | renal pelvis | pyel/itis
ureter/o | ureter | ureter/al
cyst/o | bladder | cyst/itis
urethr/o | urethra | urethr/itis
ur/o, urin/o | urine | ur/o/logy
hyster/o, metr/o, metri/o, uter/o | uterus (womb) | hyster/ectomy
cervic/o | neck; cervix uteri (neck of the uterus) | cervic/al
mamm/o, mast/o | breast | mamm/o/gram
galact/o, lact/o | milk | lact/ation
gyn/o, gynec/o | female, woman | gynec/o/logy
andr/o | male | andr/o/gen
semin/o, sperm/o, spermat/o | sperm cells | spermat/o/zoa
vas/o | vessel; duct; vas deferens | vas/ectomy
gonad/o | gonads, sex glands | gonad/al
aden/o | gland | aden/oma
adren/o, adrenal/o | adrenal glands | adrenal/ectomy
thyr/o, thyroid/o | thyroid gland | thyroid/ectomy
parathyroid/o | parathyroid glands | parathyroid/ectomy
crin/o | secrete | endo/crin/e
inguin/o | groin | inguin/al
ped/i, ped/o | child; foot | ped/iatr/ic`},
{id:'r6',name:'Roots: skin, body and directions',part:'Part I, chapter 2',cards:`
cutane/o, derm/o, dermat/o | skin | dermat/itis
pil/o, trich/o | hair | trich/o/logy
hidr/o, sudor/o | sweat | hidr/osis
seb/o | sebum, sebaceous | seb/o/rrhea
squam/o | scale | squam/ous
ichthy/o | dry, scaly | ichthy/osis
rhytid/o | wrinkle | rhytid/ectomy
adip/o, lip/o, steat/o | fat | lip/oma
corp/o, corpor/o, somat/o | body | somat/ic
viscer/o | internal organs | viscer/al
brachi/o | arm | brachi/al
acr/o | extremity | acr/o/megaly
anter/o | anterior, front | anter/ior
poster/o | back (of body); behind | poster/ior
ventr/o | belly side, belly | ventr/al
later/o | side, to one side | later/al
medi/o | middle | medi/al
proxim/o | near, nearest | proxim/al
dist/o | far, farthest | dist/al
infer/o | below, lower | infer/ior
caud/o | tail | caud/al
medull/o | medulla | medull/ary
cortic/o | cortex | cortic/al
sept/o | septum | sept/al`},
{id:'r7',name:'Roots: cells, colours and processes',part:'Part I, chapter 2',cards:`
cyt/o | cell | cyt/o/logy
hist/o, histi/o | tissue | hist/o/logy
kary/o, nucle/o | nucleus | nucle/ar
blast/o | embryonic cell | blast/oma
fibr/o | fibre, fibrous tissue | fibr/osis
morph/o | form, shape, structure | morph/o/logy
carcin/o | cancer | carcin/oma
onc/o | tumour | onc/o/logy
polyp/o | small growth | polyp/osis
path/o | disease | path/o/logy
necr/o | death, necrosis | necr/osis
scler/o | hardening; sclera (white of the eye) | scler/osis
sten/o | narrowing, stricture | sten/osis
troph/o | development, nourishment | hyper/troph/y
tom/o | cut | tom/o/graphy
lith/o | calculus, stone | lith/o/tripsy
ather/o | fatty plaque | ather/oma
muc/o, myx/o | mucus | muc/ous
py/o | pus | py/o/genic
tox/o, toxic/o | poison | toxic/o/logy
gluc/o, glyc/o | sugar, sweetness | hyper/glyc/emia
calc/o | calcium | hyper/calc/emia
aque/o, hydr/o | water | hydr/o/cephal/us
pyr/o | fire, fever | pyr/exia
xer/o | dry | xer/o/derma
son/o | sound | son/o/graphy
chrom/o, chromat/o | colour | chromat/ic
albin/o, leuk/o | white | leuk/o/cyte
erythem/o, erythr/o, rube/o | red | erythr/o/cyte
cirrh/o, jaund/o, xanth/o | yellow | xanth/oma
megal/o | enlargement | megal/o/blast
micr/o | small | micr/o/scope
orth/o | straight | orth/o/pedic
pseud/o | false | pseud/o/cyst
idi/o | peculiar, unknown | idi/o/pathic
xen/o | foreign, strange | xen/o/graft
trop/o | stimulate | gonad/o/trop/in
log/o | study of | path/o/log/ist
agglutin/o | gluing, clumping | agglutin/ation
dendr/o | tree | dendr/ite
astr/o | star | astr/o/cyte
roentgen/o | X-rays | roentgen/o/logy`},
{id:'m1',name:'Bones and joints: key terms',part:'Part II, chapter 5',cards:`
foramen (pl. foramina) | a hole through a bone where blood vessels and nerves pass |
fossa | a hollow place, pit, cavity or depression |
meatus | a tube-shaped opening |
sulcus | a groove, trench, furrow or depression |
process | a projection large enough to be grasped with the fingers |
condyle | a rounded, knuckle-like projection |
crest | a ridge on a bone |
protuberance | a swelling-like area on a bone that can be felt |
ramus | a branch-like projection from a larger structure |
diaphysis | the straight part (shaft) of a long bone |
epiphysis | either end of a long bone |
epiphyseal plate | cartilage plate at each end of a growing long bone |
medullary cavity | the central cavity of a long bone, which contains marrow |
compact bone | the dense, hard part of bone |
cancellous bone | lattice-like bone, also called spongy bone |
periosteum | the dense fibrous membrane that covers the surface of a bone |
axial skeleton | skull, vertebral column, breast bone and ribs |
appendicular skeleton | bones of the extremities, shoulder and pelvis |
acetabulum | the hip socket |
osteoclast | bone cell that breaks down old bone tissue |
osteoblast | bone cell that builds up new bone tissue |
ossification | formation of bone, also called osteogenesis |
bursa | a fluid-filled fibrous sac that cushions movement and avoids friction |
diarthrodial joint | a freely movable (synovial) joint |
amphiarthrodial joint | a slightly movable joint |
synarthrodial joint | a joint that does not move |
ligament | strong fibrous tissue that connects bone to bone |
tendon | strong fibrous tissue that attaches muscle to bone |`},
{id:'m2',name:'Disorders, injuries and specialists',part:'Part II, chapter 5',cards:`
ankylosis | stiffening or fusion of a joint |
ankylosing spondylitis | inflammatory spine disease in which the vertebrae fuse |
herniated disc | the central mass of a disc ruptures into the spinal canal |
discectomy | surgical removal of a disc |
bone graft | transplanted bone tissue used to repair or fuse bone |
kyphosis | exaggerated outward curve of the thoracic spine (hunchback) |
lordosis | inward curve of the lumbar spine; when exaggerated, swayback |
scoliosis | sideways curvature of the spine |
osteoporosis | condition in which bones become porous and fragile |
osteopenia | reduced bone mass, less severe than osteoporosis |
osteoarthritis | degenerative joint disease from wear of the cartilage |
rheumatoid arthritis | autoimmune disease in which the synovium is attacked |
remission | a period when a disease is less active or not active |
flare | a bout of intense disease activity |
closed fracture | a broken bone without an open wound in the skin |
open fracture | a broken bone with an open wound in the skin |
stress fracture | a fine crack caused by repeated load |
greenstick fracture | an incomplete break in which the bone bends, typical in children |
comminuted fracture | the bone is broken into several pieces |
closed reduction | realigning a fracture by manipulation, without surgery |
open reduction | realigning a fracture through a surgical incision |
traction | a pulling force that brings a fracture into alignment |
dislocation | a bone is displaced from its normal position in a joint |
sprain | a ligament is stretched, wrenched or torn |
strain | a muscle or tendon is stretched or torn |
atrophy | wasting of tissue (literally: no nourishment) |
myopathy | disease that arises in the muscle, with a normal nerve supply |
myotonia | an inability to relax muscles |
orthopaedist | doctor who treats bones, joints and muscles, often by surgery |
rheumatologist | doctor who treats arthritis and other rheumatic diseases |
podiatrist | specialist in the foot |
chiropractor | practitioner who treats mainly by manipulating the spine |`},
{id:'m3',name:'Muscles and movements',part:'Part II, chapter 5',cards:`
abduction | moving a limb away from the midline |
adduction | moving a limb toward the midline |
extension | straightening out a limb |
flexion | bending a limb |
elevation | lifting a body part |
depression | lowering a body part |
rotation | circular movement around an axis |
circumduction | circular movement at the far end of a limb |
supination | turning the palm to face forward or up |
pronation | turning the palm to face backward or down |
dorsiflexion | bending the foot upward |
plantarflexion | turning the foot downward |
eversion | turning the foot outward |
inversion | turning the foot inward |
retraction | backward movement of a body part |
protraction | forward movement of a body part |
origin (of a muscle) | where the muscle begins |
insertion (of a muscle) | where the muscle ends, attached to a bone or tendon |
rectus | straight (fibre direction) |
oblique | slanted (fibre direction) |
sphincter | ring-like muscle |
myoneural junction | the connection where a nerve meets a muscle |`}
];

// Meaning of each part used in the word builder. "x-" prefix, "-x" suffix, bare = root.
const LEX = {
'supra-':'above','intra-':'within','inter-':'between','sub-':'below','para-':'beside','peri-':'around','retro-':'behind','trans-':'through, across','post-':'after','an-':'without','a-':'without','hemi-':'half','endo-':'within','extra-':'outside','infra-':'below','poly-':'many','dys-':'difficult','brady-':'slow','tachy-':'rapid','pre-':'before',
'-al':'pertaining to','-ar':'pertaining to','-ic':'pertaining to','-ous':'pertaining to','-itis':'inflammation','-dynia':'pain','-algia':'pain','-ectomy':'removal','-tomy':'incision','-stomy':'forming an opening','-plasty':'surgical repair','-malacia':'softening','-megaly':'enlargement','-logy':'study of','-ist':'specialist','-ia':'condition','-oma':'tumour','-osis':'abnormal condition','-pathy':'disease','-scopy':'visual examination','-scope':'instrument for viewing','-graphy':'process of recording','-gram':'record','-lysis':'destruction, loosening','-clast':'breaking down','-blast':'embryonic, building','-desis':'fixation','-pexy':'fixation','-rrhaphy':'suture','-tripsy':'crushing','-iasis':'abnormal condition','-penia':'deficiency','-poiesis':'formation','-emia':'blood','-ptosis':'drooping','-rrhea':'flow, discharge','-sclerosis':'hardening','-phagia':'swallowing','-trophy':'nourishment','-centesis':'puncture',
ren:'kidney',nephr:'kidney',hepat:'liver',tonsill:'tonsils',oste:'bone',arthr:'joint',crani:'skull',dermat:'skin',cutane:'skin',gastr:'stomach',enter:'intestine',cost:'ribs',spondyl:'vertebrae',vertebr:'vertebrae',scapul:'shoulder blade',stern:'breastbone',clavicul:'collar bone',humer:'upper arm bone',radi:'radius',uln:'ulna',lumb:'lower back',sacr:'sacrum',chondr:'cartilage',my:'muscle',card:'heart',cardi:'heart',myel:'bone marrow',burs:'bursa',ten:'tendon',lith:'stone',chol:'bile, gall',cyt:'cell',leuk:'white',erythr:'red',ot:'ear',rhin:'nose',laryng:'larynx',trache:'windpipe',lapar:'abdomen',or:'mouth',lingu:'tongue',nat:'birth',pleg:'paralysis',em:'blood',log:'study',ophthalm:'eye',vascul:'vessels',urethr:'urethra',splen:'spleen',col:'colon',angi:'vessel',arteri:'artery',ather:'fatty plaque',mening:'membranes of the brain',neur:'nerve',synov:'synovial membrane',peritone:'peritoneum',ankyl:'stiff, bent',path:'disease',blephar:'eyelid',femor:'thigh bone',patell:'kneecap',thorac:'chest',
thromb:'clot',hemat:'blood',hem:'blood',macr:'large',py:'pus','hyper-':'excessive','-stasis':'standing still','-stenosis':'narrowing','-cele':'hernia','-plegia':'paralysis','-metry':'measurement','-rrhagia':'bursting forth'
};

// Word builder: "parts = definition". A lone o, i or e is a combining vowel.
const WORDS = `
supra- ren -al = pertaining to above the kidney
hepat o -dynia = pain in the liver
tonsill -itis = inflammation of the tonsils
oste o arthr -itis = inflammation of bone and joint
intra- crani -al = pertaining to within the skull
nephr -ectomy = removal of a kidney
dermat o -logy = study of the skin
sub- cutane -ous = pertaining to below the skin
gastr -algia = pain in the stomach
gastr o enter -itis = inflammation of the stomach and intestine
crani o -tomy = incision into the skull
crani o -plasty = surgical repair of the skull
crani -ectomy = removal of part of the skull
spondyl -itis = inflammation of the vertebrae
spondyl o -dynia = pain in the vertebrae
spondyl o -malacia = softening of the vertebrae
cost o -tomy = incision in a rib
cost -ectomy = removal of a rib
inter- cost -al = pertaining to between the ribs
para- vertebr -al = beside the vertebrae
infra- scapul -ar = pertaining to below the shoulder blade
stern o clavicul -ar = pertaining to the breastbone and collar bone
stern o cost -al = pertaining to the breastbone and ribs
lumb o sacr -al = pertaining to the lower back and sacrum
radi o uln -ar = pertaining to the radius and ulna
humer o scapul -ar = pertaining to the upper arm bone and shoulder blade
patell o femor -al = pertaining to the kneecap and thigh bone
chondr o -malacia = softening of cartilage
burs o -tomy = incision into a bursa
myel -itis = inflammation of the bone marrow or spinal cord
myel o -poiesis = formation of bone marrow
oste o -lysis = destruction of bone
oste -oma = tumour of bone
oste o -clast = cell that breaks down bone
oste o -blast = cell that builds up bone
oste o -malacia = softening of bone
oste o arthr o -pathy = disease of the bones and joints
my o -dynia = pain in a muscle
my o card -itis = inflammation of the heart muscle
my o -pathy = disease of the muscle
ten o -tomy = incision into a tendon
arthr o -desis = surgical fixation of a joint
arthr o -centesis = puncture of a joint
synov -itis = inflammation of the synovial membrane
ankyl -osis = abnormal stiffness of a joint
a- -trophy = wasting; literally, without nourishment
an- em -ia = condition of too little blood; literally, without blood
hemi- pleg -ia = paralysis of one half of the body
post- nat -al = pertaining to after birth
trans- urethr -al = pertaining to through the urethra
sub- lingu -al = pertaining to below the tongue
peri- or -al = pertaining to around the mouth
extra- vascul -ar = pertaining to outside the vessels
retro- peritone -al = pertaining to behind the peritoneum
tachy- card -ia = condition of a rapid heartbeat
brady- card -ia = condition of a slow heartbeat
dys- -phagia = difficulty in swallowing
poly- arthr -itis = inflammation of many joints
ophthalm o log -ist = specialist in the study of the eye
cardi o log -ist = specialist in the study of the heart
splen o -megaly = enlargement of the spleen
chol e lith -iasis = abnormal condition of gallstones
leuk o cyt o -penia = deficiency of white cells
erythr o cyt -osis = abnormal increase of red cells
ather o -sclerosis = hardening from fatty plaque
arteri o -rrhaphy = suture of an artery
angi o -graphy = process of recording the vessels
rhin o -plasty = surgical repair of the nose
laryng o -scope = instrument for viewing the larynx
lapar o -scopy = visual examination of the abdomen
trache o -tomy = incision into the windpipe
col o -stomy = forming an opening in the colon
nephr o -pexy = surgical fixation of a kidney
lith o -tripsy = crushing of a stone
ot o -rrhea = discharge from the ear
blephar o -ptosis = drooping of the eyelid
neur o -logy = study of the nerves
mening -itis = inflammation of the membranes around the brain`;

// Word of the day: [word in WORDS, bone to highlight]
const DAILY = [['spondylomalacia','cervical thoracic lumbar'],['craniotomy','cranium'],['intercostal','ribs'],['infrascapular','scapula'],['sternoclavicular','sternum clavicle'],['costectomy','ribs'],['lumbosacral','lumbar sacrum'],['cranioplasty','cranium'],['sternocostal','sternum ribs'],['humeroscapular','humerus scapula'],['paravertebral','cervical thoracic lumbar']];

// Skeleton: [id in skeleton.svg, name, everyday name, combining form, example]
const BONES = [
['cranium','cranium','skull','crani/o','craniotomy: incision into the skull'],
['mandible','mandible','lower jaw','mandibul/o','submandibular: below the lower jaw'],
['clavicle','clavicle','collar bone','clavicul/o','sternoclavicular: of the breastbone and collar bone'],
['scapula','scapula','shoulder blade','scapul/o','infrascapular: below the shoulder blade'],
['sternum','sternum','breastbone','stern/o','sternocostal: of the breastbone and ribs'],
['ribs','ribs','ribs','cost/o','intercostal: between the ribs'],
['cervical','cervical vertebrae','neck bones','cervic/o','cervical: of the neck'],
['thoracic','thoracic vertebrae','chest part of the backbone','thorac/o','thoracic: of the chest'],
['lumbar','lumbar vertebrae','lower backbone','lumb/o','lumbosacral: of the lower back and sacrum'],
['sacrum','sacrum','base of the spine','sacr/o','sacral: of the sacrum'],
['coccyx','coccyx','tailbone','coccyg/o','coccygeal: of the tailbone'],
['pelvis','pelvis','hip bones','pelv/i, pelv/o','pelvic: of the pelvis'],
['humerus','humerus','upper arm bone','humer/o','humeroscapular: of the upper arm bone and shoulder blade'],
['radius','radius','forearm bone, thumb side','radi/o','radioulnar: of the radius and ulna'],
['ulna','ulna','forearm bone, little finger side','uln/o','ulnar: of the ulna'],
['carpals','carpals','wrist bones','carp/o','carpal: of the wrist'],
['metacarpals','metacarpals','bones of the palm','metacarp/o','metacarpal: of the palm bones'],
['fingers','phalanges of the hand','finger bones','phalang/o','interphalangeal: between the finger or toe bones'],
['femur','femur','thigh bone','femor/o','femoral: of the thigh bone'],
['patella','patella','kneecap','patell/o','patellofemoral: of the kneecap and thigh bone'],
['tibia','tibia','shin bone','tibi/o','tibial: of the shin bone'],
['fibula','fibula','outer bone of the lower leg','fibul/o','fibular: of the fibula'],
['tarsals','tarsals','ankle bones','tars/o','tarsal: of the ankle bones'],
['metatarsals','metatarsals','bones of the middle foot','metatars/o','metatarsal: of the middle foot'],
['toes','phalanges of the foot','toe bones','phalang/o','phalangeal: of the finger or toe bones']
];

// Matching: [question, {match:[[left, right], ...]}, why]. Results are stored by set id and position: add new questions at the end of a set.
// Quizzes. [question, correct, [wrong...], why] | [question, {type:[accepted]}, why] | [question, {order:[...]}, why] | [statement, true/false, why]
const QUIZ = [
{id:'mc',name:'Multiple choice test',src:'Revision, task 3',qs:[
['____ means pertaining to the skull.','Cranial',['Facial','Costal','Ocular'],'crani/o = skull, -al = pertaining to'],
['A membrane around a bone is known as a ____.','periosteum',['perichondrium','pericardium','peritoneum'],'peri- = around, oste/o = bone. The perichondrium surrounds cartilage.'],
['The articulation between the shoulder blade and upper arm bone is called the ____ articulation.','humeroscapular',['humeroulnar','scapulothoracic','clavicoscapular'],'humer/o = upper arm bone, scapul/o = shoulder blade'],
['The ____ consists of the ulna and the radius.','forearm',['upper arm','carpal region','tarsal region'],'The upper arm has only the humerus.'],
['In osteopenia there is loss of calcium in bone tissue, which is called ____.','decalcification',['osteoporosis','osteogenesis','osteotrophy'],'de- = reverse, calc/o = calcium'],
['Bone marrow formation is called ____.','myelopoiesis',['myopoiesis','myogenesis','ossification'],'myel/o = bone marrow, -poiesis = formation. Ossification forms bone itself.'],
['Turning the hand so the palm is upward is called ____.','supination',['pronation','extension','flexion'],'Pronation is the opposite movement.'],
['During ____, the arm moves away from the midline of the body toward the side.','abduction',['adduction','circumduction','rotation'],'ab- = away from, ad- = toward'],
['Inflammation of the muscle of the heart is known as ____.','myocarditis',['peritonitis','pericarditis','periosteitis'],'my/o = muscle, card = heart, -itis = inflammation. Pericarditis affects the sac around the heart.'],
['Bending the foot upward at the ankle is ____.','dorsiflexion',['plantarflexion','circumflexion','eversion','inversion'],'The top of the foot is its dorsum, the sole is the plantar side.'],
['Softening of cartilage is called ____ in medicine.','chondromalacia',['osteomalacia','chondrodynia','chondritis'],'chondr/o = cartilage, -malacia = softening'],
['Any disease involving the bones and joints is known as ____.','osteoarthropathy',['osteoarthritis','chondroarthritis','chondroarthropathy'],'oste/o = bone, arthr/o = joint, -pathy = any disease'],
['Abnormal hardening of bone, when the bone is especially brittle, is known as ____.','osteosclerosis',['osteonecrosis','osteomalacia','ostalgia'],'-sclerosis = hardening, the opposite of -malacia'],
['The medical name of hunchback is ____.','kyphosis',['lordosis','scoliosis','spondylosis'],'Scoliosis is a sideways curve, lordosis an inward one.'],
['The hip socket is known as the ____.','acetabulum',['patella','calcaneus','clavicle'],'The head of the femur fits into it.'],
['____ means pertaining to any internal organ.','Visceral',['Parietal','Ankylosing','Synovial'],'viscer/o = internal organs. Parietal refers to the cavity wall.'],
['When a fracture is put into normal alignment, a pulling force is exerted on the affected limb. This is called ____.','traction',['exertion','immobilization','fixation'],'Traction comes from the Latin for pulling.'],
['Bands of strong fibrous tissue that attach the muscles to the bones are known as ____.','tendons',['ligaments','articular cartilages','articulations'],'Ligaments connect bone to bone.']]},
{id:'wf',name:'Form the term',src:'Tasks 5.3, 5.6 and 5.7, typed answers',qs:[
['Repair of the cranium',{type:['cranioplasty']},'crani/o + -plasty'],
['Removal of a part of the cranium',{type:['craniectomy']},'crani + -ectomy. The suffix begins with a vowel, so the o is dropped.'],
['Inflammation of the vertebrae',{type:['spondylitis']},'spondyl + -itis'],
['Pain in the vertebrae',{type:['spondylodynia','spondylalgia']},'spondyl/o + -dynia, or spondyl + -algia'],
['Softening of the vertebrae',{type:['spondylomalacia']},'spondyl/o + -malacia'],
['Incision in a rib',{type:['costotomy']},'cost/o + -tomy'],
['Adjective: the articulation between the collar bone and the sternum',{type:['sternoclavicular','sternoclavicular joint','sternoclavicular articulation']},'stern/o + clavicul + -ar'],
['Adjective: the meeting point of the ribs and the sternum',{type:['sternocostal','costosternal','sternocostal joint']},'stern/o + cost + -al'],
['Adjective: the meeting point of the low back and sacral vertebrae',{type:['lumbosacral','lumbosacral joint']},'lumb/o + sacr + -al'],
['Adjective: the articulation between the radius and the ulna',{type:['radioulnar','radio-ulnar','radioulnar joint']},'radi/o + uln + -ar'],
['Bone cells which break down old bone tissue',{type:['osteoclasts','osteoclast']},'-clast = breaking down'],
['Bone cells which build up new bone tissue',{type:['osteoblasts','osteoblast']},'-blast = embryonic form']]},
{id:'up',name:'Meaning of word parts',src:'Revision, task 2',qs:[
['CHONDRO in chondromalacia means ____.','cartilage',['bone','tendon','joint'],'chondr/o = cartilage'],
['BURSO in bursotomy means ____.','fluid-filled sac',['bone marrow','muscle','ligament'],'burs/o = bursa'],
['MYEL in myelitis means ____.','bone marrow or spinal cord',['muscle','cartilage','nerve'],'Compare my/o = muscle.'],
['POIESIS in myelopoiesis means ____.','formation',['destruction','softening','inflammation'],'Also in erythropoiesis, formation of red blood cells.'],
['OSTEO in osteolysis means ____.','bone',['joint','rib','spine'],'oste/o = bone'],
['OMA in osteoma means ____.','tumour',['pain','hardening','fracture'],'-oma = tumour'],
['ECTOMY in costectomy means ____.','removal, excision',['incision','repair','fixation'],'-tomy is an incision, -ectomy a removal.'],
['COSTAL in intercostal means ____.','pertaining to the ribs',['pertaining to the spine','pertaining to the chest','pertaining to the breastbone'],'cost/o = rib, -al = pertaining to'],
['MYO in myodynia means ____.','muscle',['bone marrow','nerve','tendon'],'my/o = muscle'],
['TENOTOMY means ____.','incision into a tendon',['removal of a tendon','suture of a tendon','pain in a tendon'],'ten/o = tendon, -tomy = incision']]},
{id:'sh',name:'Shapes on bones',src:'Task 5.4 and revision, task 4',qs:[
['A depression in or on a bone','fossa',['crest','condyle','foramen'],'Latin for ditch'],
['A prominent border or ridge on a bone','crest',['sulcus','fossa','meatus'],'The iliac crest is one you can feel.'],
['A tubelike passageway running inside a bone','meatus',['foramen','sulcus','ramus'],'As in the external acoustic meatus of the ear'],
['A furrow that accommodates soft structures such as blood vessels, nerves or tendons','sulcus',['crest','condyle','protuberance'],'A sulcus is a groove.'],
['A rounded opening through which blood vessels, nerves and ligaments pass','foramen',['fossa','meatus','process'],'Plural: foramina'],
['A relatively large convex, knuckle-like prominence','condyle',['crest','ramus','fossa'],'The femur has two at the knee.'],
['A rounded projection supported on a neck','head',['condyle','process','crest'],'As in the head of the femur'],
['A swelling-like area on a bone that can be felt','protuberance',['ramus','sulcus','foramen'],'As at the back of the skull'],
['A small, branch-like projection from a larger structure','ramus',['meatus','protuberance','crest'],'Latin for branch']]},
{id:'lb',name:'Long bones and the limbs',src:'Tasks 5.4 to 5.7',qs:[
['Put the sections of the vertebral column in order from top to bottom.',{order:['cervical','thoracic','lumbar','sacral','coccygeal']},'Neck, chest, lower back, sacrum, tailbone'],
['The shaft of a long bone is called the ____.','diaphysis',['epiphysis','periosteum','epiphyseal line'],'The epiphyses are the two ends.'],
['The epiphyses are covered with ____.','articular cartilage',['yellow marrow','periosteum','synovial fluid'],'It lets bones glide in the joint.'],
['In adults, the central cavity of a long bone contains ____.','yellow marrow',['red marrow only','spongy bone','cartilage'],'Red marrow is found within spongy bone.'],
['The first seven pairs of ribs, attached directly to the sternum, are called ____ ribs.','true',['false','floating','costal'],'The next five pairs are false ribs.'],
['The last two pairs of ribs, which attach only to the vertebrae, are known as ____ ribs.','floating',['true','lumbar','cervical'],'They are also counted among the false ribs.'],
['The broad, slightly depressed bone of the pelvis is the ____.','ilium',['ischium','pubis','ileum'],'Watch the spelling: the ileum is part of the small intestine.'],
['The hook-like bone on the lower posterior part of the pelvis is the ____.','ischium',['ilium','pubis','acetabulum'],'You sit on it.'],
['The ____ end of the femur fits into the acetabulum.','proximal',['distal','lateral','inferior'],'proximal = nearer to the point of attachment'],
['The knee joint involves the femur, the kneecap and the ____.','tibia',['fibula','tarsals','ischium'],'The fibula takes no part in the knee joint.'],
['The tibia lies on the ____ side of the leg.','medial',['lateral','posterior','distal'],'The fibula is on the lateral side.'],
['The shoulder girdle is made up of the clavicle and the ____.','scapula',['humerus','sternum','first rib'],'Collar bone and shoulder blade'],
['Eight ____ form the wrist.','carpal bones',['metacarpal bones','phalanges','tarsal bones'],'The foot has seven tarsal bones.'],
['Each hand has ____ phalanges.','fourteen',['five','eight','twelve'],'Two in the thumb, three in each finger']]},
{id:'jm',name:'Joints, muscles and movement',src:'Tasks 5.8 and 5.11',qs:[
['The sutures of the skull are ____ joints.','synarthrodial',['amphiarthrodial','diarthrodial'],'syn- = together: not movable'],
['The pubic symphysis is a(n) ____ joint.','amphiarthrodial',['synarthrodial','diarthrodial'],'It is slightly movable.'],
['Hinge joints such as the elbow are ____ joints.','diarthrodial',['amphiarthrodial','synarthrodial'],'Freely movable, also called synovial'],
['The joint cavity is ____ by the capsule.','enclosed',['entered','covered','attached'],'The capsule surrounds the cavity.'],
['The inside of the joint cavity is ____ by synovial membrane.','lined',['attached','entered','filled'],'To line = to cover the inside surface'],
['These muscles are under our conscious control.','skeletal',['smooth','cardiac'],'They are voluntary muscles.'],
['This muscle is found in hollow structures and large internal organs.','smooth',['skeletal','cardiac'],'Also called visceral muscle'],
['This muscle is both involuntary and striated.','cardiac',['skeletal','smooth'],'Smooth muscle is involuntary but unstriated.'],
['The opposite of flexion is ____.','extension',['pronation','elevation','inversion'],'Bending and straightening'],
['The opposite of retraction is ____.','protraction',['depression','rotation','contraction'],'Backward and forward'],
['Turning the foot outward is ____.','eversion',['inversion','dorsiflexion','abduction'],'e- = out'],
['In "gluteus maximus", the word "maximus" tells us about the muscle\'s ____.','size',['location','action','origin'],'The largest of the gluteal muscles'],
['In "biceps", the name refers to the ____.','number of divisions',['fibre direction','action','location'],'bi- = two']]},
{id:'di',name:'Disorders and injuries',src:'Tasks 5.10 and 5.12',qs:[
['Myopathy, both literally and medically, means diseased muscle tissue.',true,'my/o = muscle, -pathy = disease'],
['Myocarditis is a deteriorating disease.',true,'Some textbooks call it a type of degenerative muscle disease. Its core meaning is inflammation of the heart muscle.'],
['In myopathies it can occur that some muscles are noticeably big.',true,'Some muscles may be "conspicuously enlarged".'],
['Muscle weakness can cause scoliosis.',true,'Lack of support for the spine may cause curvature.'],
['Atrophy literally means "no nutrition".',true,'a- = without, -trophy = nutrition'],
['Muscle weakness does not affect the function of joints.',false,'Unbalanced forces restrict movement and can deform joints.'],
['Rheumatoid arthritis usually affects only one side of the body.',false,'It is symmetrical: the same joint on both sides is involved.'],
['A ligament is stretched, wrenched or torn in a ____.','sprain',['strain','dislocation','fracture'],'Strain: muscle or tendon. Sprain: ligament.'],
['A bone is broken into several pieces in a ____ fracture.','comminuted',['greenstick','stress','closed'],'Comminuted = broken into small parts'],
['Osteoarthritis is sometimes called ____ joint disease.','degenerative',['autoimmune','infectious','systemic'],'It comes with weight bearing and frequent use.'],
['In rheumatoid arthritis the immune system attacks the ____.','synovium',['bone marrow','periosteum','tendons'],'A thin membrane that lines the joints'],
['Open reduction means realigning a fracture ____.','through surgery',['by hand only','with a cast only','by exercise'],'Closed reduction is manipulation without an incision.'],
['Surgical removal of a disc is a ____.','discectomy',['discotomy','laminoplasty','spondylosis'],'-ectomy = removal']]},
{id:'vo',name:'Sports injuries: vocabulary',src:'Revision, task 8A',qs:[
['to jeopardize','to put something at risk or in danger',['to pull suddenly','to soothe'],'"It may jeopardize their means of livelihood."'],
['to sustain (an injury)','to suffer',['to continue to exist','to cause to be inactive'],'Sustain can also mean to continue, but not in this passage.'],
['to surpass','to exceed',['to move forward suddenly','to keep up'],'"An athlete often seeks to surpass himself."'],
['entity','something that exists as a particular unit',['an event that takes place outdoors','an event that takes place indoors'],'Sports injuries are "a special entity".'],
['to comprise','to form',['to split','to scatter'],'Hand injuries comprise about a quarter of athletic injuries.'],
['considerable','fairly large',['minute','negligible'],'"Considerable vibration is passed to the hand."'],
['concern','the matter that is of interest',['an idea','the matter of discussion'],'"In tennis, the concern is primarily the way the racket is made."'],
['sprain','to damage a joint by sudden twisting',['damage to a muscle caused by too great effort','to break a bone'],'The second meaning is a strain.'],
['to resume','to start again',['to summarize','to solve a problem'],'A false friend in several languages'],
['to deprive','to take away from',['to promote','to stimulate'],'"An injury will deprive them of their favorite sport."']]}
];

QUIZ.push({id:'mm',name:'Matching',src:'Tasks 5.4 to 5.12',qs:[
['Match the shapes on bones with their meanings.',{match:[['foramen','hole through a bone'],['fossa','hollow place, pit'],['meatus','tube-shaped opening'],['sulcus','groove'],['condyle','rounded, knuckle-like projection'],['crest','ridge']]},'Openings and depressions first, then projections'],
['Match the bones with their everyday names.',{match:[['clavicle','collar bone'],['scapula','shoulder blade'],['sternum','breastbone'],['patella','kneecap'],['tibia','shin bone'],['femur','thigh bone']]},'You can see all of them on the skeleton.'],
['Match the movements with their opposites.',{match:[['abduction','adduction'],['flexion','extension'],['supination','pronation'],['eversion','inversion'],['protraction','retraction'],['elevation','depression']]},'ab- = away from, ad- = toward'],
['Match the types of fracture.',{match:[['closed fracture','no open wound in the skin'],['open fracture','open wound in the skin'],['greenstick fracture','bone bends, incomplete break'],['comminuted fracture','bone broken into several pieces'],['stress fracture','fine crack from repeated load']]},'Task 5.12'],
['Match the parts of a long bone.',{match:[['diaphysis','shaft'],['epiphysis','end of the bone'],['medullary cavity','contains marrow'],['periosteum','membrane that covers the surface'],['spongy bone','lattice-like, cancellous']]},'You can label them on the long bone figure.'],
['Match the disorders of the spine and joints.',{match:[['kyphosis','outward curve of the thoracic spine'],['lordosis','inward curve of the lumbar spine'],['scoliosis','sideways curve'],['ankylosis','stiffening of a joint'],['osteoarthritis','wear of the joint cartilage']]},'-osis = condition'],
['Match the tissues with what they do.',{match:[['ligament','connects bone to bone'],['tendon','attaches muscle to bone'],['bursa','cushions movement'],['articular cartilage','covers the ends of bones'],['synovial membrane','secretes joint fluid']]},'Task 5.8']]});

// Chapters. The other body systems are in content/*.js, one add() call for each chapter.
const CHAPTERS=[{id:'wp',name:'Word parts',src:'Part I, chapters 1, 2 and 6'},{id:'mus',name:'Musculoskeletal system',src:'Part II, chapter 5'}];
const WORDSETS=[['wp',WORDS,{}]];
// lex: meanings of word parts that differ from LEX, or are missing there, for this chapter's words
function add(id,name,src,o){
  CHAPTERS.push({id,name,src});
  DECKS.push(...o.decks.map(d=>({...d,part:src,ch:id})));
  QUIZ.push(...o.quiz.map(q=>({...q,ch:id})));
  WORDSETS.push([id,o.words,o.lex]);
}
