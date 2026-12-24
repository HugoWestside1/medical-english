// Part II, chapter 13
add('ner','Nervous system','Part II, chapter 13',{
decks:[{id:'ne1',name:'Neurons, brain and nerves: key terms',cards:`
stimulus (pl. stimuli) | something that causes a response |
neuron | nerve cell |
neuroglia | cells that support and surround the neurons |
dendrite | tree-like process that carries impulses toward the cell body |
axon | long process that carries impulses away from the cell body |
myelin sheath | white covering that insulates the axon |
neurilemma | outer surface of the Schwann cell |
node of Ranvier | short unmyelinated gap in the myelin sheath |
synapse | junction between two neurons |
neurotransmitter | chemical substance that crosses the synapse |
astrocyte | star-shaped glial cell that forms the blood-brain barrier |
oligodendrocyte | glial cell that forms myelin in the central nervous system |
microglia | small, phagocytic glial cells |
ependyma | ciliated cells that line the ventricles of the brain |
afferent | carrying toward the centre, sensory |
efferent | carrying away from the centre, motor |
autonomic | self-controlling, involuntary |
somatic | pertaining to the body |
meninges | the three membranes around the brain and spinal cord |
dura mater | tough, outermost membrane |
arachnoid | spider-like, middle membrane |
pia mater | delicate, innermost membrane |
cerebrospinal fluid | fluid in the ventricles and the subarachnoid space |
gray matter | cell bodies and dendrites |
white matter | myelinated axons |
brainstem | midbrain, pons and medulla oblongata |
diencephalon | part of the brain with the thalamus and hypothalamus |
cerebrum | the bulk of the brain |
cerebellum | small, round mass at the back of the cranium |
corpus callosum | structure that joins the two hemispheres |
gyrus (pl. gyri) | convolution of the brain surface |
sulcus (pl. sulci) | groove between two gyri |
plexus | a network of nerves or vessels |
ganglion (pl. ganglia) | knot of nerve cell bodies outside the central nervous system |
cauda equina | "horse's tail", the nerve roots at the end of the spinal cord |`},
{id:'ne2',name:'Neurological and mental disorders',cards:`
lumbar puncture | taking cerebrospinal fluid with a needle, also called spinal tap |
stroke | cerebrovascular accident (CVA) |
transient ischemic attack | stroke symptoms that resolve within 24 hours |
hemiplegia | paralysis of one side of the body |
quadriplegia | paralysis of all four extremities |
aphasia | loss of speech |
ataxia | lack of muscle coordination |
insomnia | inability to sleep |
dyskinesia | difficulty with movement |
palsy | paralysis |
tremor | involuntary shaking |
multiple sclerosis | disease in which axons lose their myelin sheaths |
Parkinson's disease | movement disorder caused by a lack of dopamine |
Alzheimer's disease | most common cause of dementia |
dementia | progressive loss of mental abilities |
plaque | small lesion in the cerebral cortex |
delusion | false belief |
hallucination | perception of something that is not there |
neurosis | mental disorder with a less distorted perception of reality |
psychosis | serious mental illness with delusions and hallucinations |
encephalomalacia | morbid softening of the brain |
irreparable | that cannot be repaired |
intact | complete, not damaged |
adjacent | very close, neighbouring |
encephal/o | brain | encephal/itis
cerebr/o | cerebrum, brain | cerebr/al
myel/o | spinal cord, bone marrow | myel/o/graphy
mening/o | meninges | mening/itis`}],
words:`
poly- neur o -pathy = any disease of many nerves
neur o -sclerosis = hardening of nervous tissue
neur -ectomy = removal of part of a nerve
neur -algia = pain in a nerve
neur o arthr o -pathy = disease of joints and nerves
myel o -malacia = softening of the spinal cord
myel o -graphy = X-ray examination of the spinal cord
myel o -cele = hernia of the spinal cord
encephal o -sclerosis = hardening of the brain
encephal o -malacia = softening of the brain
encephal -itis = inflammation of the brain
mening -itis = inflammation of the meninges
hemi- -plegia = paralysis of half of the body
quadri- -plegia = paralysis of four extremities
a- -phasia = loss of speech
sub- dur -al = pertaining to below the dura mater
dys- -kinesia = difficulty with movement`,
lex:{myel:'spinal cord','hemi-':'half','quadri-':'four','-phasia':'speech','-kinesia':'movement',dur:'dura mater',neur:'nerve',mening:'meninges',encephal:'brain','-malacia':'softening'},
quiz:[
{id:'ne-gp',name:'Neurons and the brain: gap fill',src:'Revision, task 3',qs:[
['Cell processes that usually conduct impulses toward the cell body are called ____.','dendrites',['axons','synapses','sheaths'],'dendr/o = tree'],
['Cell processes that usually conduct impulses away from the cell body are ____.','axons',['dendrites','ganglia','gyri'],'A neuron has a single axon.'],
['Many axons are surrounded by the ____ sheath.','myelin',['meningeal','dural','synaptic'],'It insulates the axon and speeds up the impulse.'],
['____ is characterized by progressive destruction of these sheaths.','Multiple sclerosis',["Parkinson's disease","Alzheimer's disease",'Neurosis'],'-sclerosis = hardening'],
['The area between two neurons is referred to as a ____.','synapse',['plexus','sulcus','node'],'Neurotransmitters cross it.'],
['The area of contact between a neuron and a skeletal muscle is a ____ junction.','neuromuscular',['neurilemma','synaptic','subdural'],'neur/o + muscul + -ar'],
['When an impulse reaches this junction, a ____ is released.','neurotransmitter',['myelin sheath','hormone','plaque'],'Acetylcholine, for example'],
['Three membranes known as the ____ protect the brain and spinal cord.','meninges',['gyri','ventricles','plexuses'],'Singular: meninx'],
['The part of the brain that connects the hemispheres with the spinal cord is the ____.','brainstem',['cerebellum','diencephalon','corpus callosum'],'Medulla oblongata, pons and midbrain'],
['The ____ consists of the thalamus and the hypothalamus.','diencephalon',['mesencephalon','cerebrum','cerebellum'],'The mesencephalon is the midbrain.'],
['The bulk of the brain, responsible for voluntary muscle activity, is the ____.','cerebrum',['cerebellum','brainstem','medulla'],'cerebr/o'],
['Put the meninges in order, from the outside in.',{order:['dura mater','arachnoid','pia mater']},'tough, spider-like, tender']]},
{id:'ne-ma',name:'Matching',src:'Tasks 13.2 to 13.4',qs:[
['Match the parts of the brain.',{match:[['brainstem','midbrain, pons and medulla'],['diencephalon','thalamus and hypothalamus'],['cerebrum','center of higher mental faculties'],['cerebellum','small, round mass at the back']]},'Task 13.3/A'],
['Match the glial cells with their roles.',{match:[['astrocytes','blood-brain barrier'],['oligodendrocytes','form myelin'],['microglia','phagocytic cells'],['ependyma','line the ventricles']]},'Task 13.2/B'],
['Match the terms with their meanings.',{match:[['hemiplegia','paralysis of one side'],['aphasia','loss of speech'],['ataxia','lack of coordination'],['insomnia','inability to sleep'],['tremor','involuntary shaking']]},'Task 13.4'],
['Match the terms with their meanings.',{match:[['afferent','sensory, toward the brain'],['efferent','motor, away from the brain'],['autonomic','involuntary'],['somatic','voluntary'],['craniosacral','parasympathetic'],['thoracolumbar','sympathetic']]},'Task 13.3/B'],
['Match the disorders.',{match:[["Parkinson's disease",'lack of dopamine'],['multiple sclerosis','loss of myelin'],["Alzheimer's disease",'plaques in the cortex'],['stroke','disorder of brain vessels']]},'Task 13.4']]},
{id:'ne-tf',name:'The nervous system: true or false',src:'Revision, task 1',qs:[
['A neuron consists of a cell body, dendrites and an axon.',true,'The dendrites and the axon are its processes.'],
['The axon is a freely branching fiber.',false,'The dendrites are. The axon is a single process.'],
['The main conducting fiber of a neuron is always very long.',false,'The axon varies in length. In interneurons it is often short.'],
['A nerve impulse is a chemical imbalance.',false,'It is a wave of depolarization created by a chemical imbalance.'],
['A synapse is made over the small gap between the end of a nerve fiber and the next cell.',true,'It is a functional junction, bridged chemically.'],
['Transmitters are destroyed by enzymes.',true,'Rapidly, once the synapse has been made'],
['The peripheral nerves arise from the brain and the spinal cord.',true,'That is, from the central nervous system'],
['Nerves may contain axons from both sensory and motor neurons.',true,'These are mixed nerves.'],
['Most of the cranial nerves contain both sensory and motor fibers.',false,'Only five of the twelve do.'],
['There are thirty-one pairs of cranial nerves.',false,'There are 12 pairs of cranial and 31 pairs of spinal nerves.'],
['The cranial nerves supply the head and neck only.',false,'The vagus also supplies the heart and most digestive organs.']]},
{id:'ne-vo',name:"Alzheimer's disease: vocabulary",src:'Task 13.5/C and revision, task 4',qs:[
['tangle','a twisted mass',['a state of uncertainty','a layer'],'"Tangles found inside the nerve cells"'],
['inevitable','unavoidable',['unnecessary','evident'],'"Not an inevitable consequence of ageing"'],
['sporadic','isolated',['frequent','orderly'],'"Sporadic and not inherited"'],
['pathology (of a disease)','the typical behavior of a disease',['the development of a disease','the science of diseases'],'"They develop the pathology of Alzheimer\'s."'],
['compelling (evidence)','convincing',['insignificant','exciting'],'"Compelling evidence for a role of amyloid"'],
['to replenish','to refill',['to turn back','to accomplish'],'"Replenishing the acetylcholine loss"'],
['to cleave','to split',['to adhere','to bend'],'"Enzymes which cleave the protein"'],
['to pay off','to yield a result',['to bring wealth','to have an impact'],'"That strategy might pay off in five years."'],
['to disrupt','to interrupt the normal course of something',['to refill','to repair'],'"Plaques disrupt the passage of signals."'],
['degenerative','gradually getting worse',['inherited','infectious'],'As in a degenerative disease']]},
{id:'ne-wf',name:'Form the term',src:'Task 13.4/F, typed answers',qs:[
['Any disease of many nerves at the same time',{type:['polyneuropathy']},'poly- + neur/o + -pathy'],
['Hardening of nervous tissue',{type:['neurosclerosis']},'neur/o + -sclerosis'],
['Excision of a nerve',{type:['neurectomy']},'neur + -ectomy'],
['Any disease of the joints and the nervous system',{type:['neuroarthropathy','arthroneuropathy']},'neur/o + arthr/o + -pathy'],
['Nerve pain',{type:['neuralgia','neurodynia']},'neur + -algia, or neur/o + -dynia'],
['Morbid softening of the spinal cord',{type:['myelomalacia']},'myel/o + -malacia'],
['Hardening of the brain',{type:['encephalosclerosis','cerebrosclerosis']},'encephal/o + -sclerosis'],
['X-ray of the spinal cord',{type:['myelography','myelogram']},'-graphy = the procedure, -gram = the picture'],
['Inflammation of the coverings of the brain and spinal cord',{type:['meningitis']},'mening + -itis'],
['Hernial protrusion of the spinal cord',{type:['myelocele']},'myel/o + -cele'],
['Paralysis of all four extremities',{type:['quadriplegia','tetraplegia']},'quadri- + -plegia']]}]});
