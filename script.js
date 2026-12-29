'use strict';
// Paste your Formspree URL here, e.g. https://formspree.io/f/abcd1234
const FORM_ENDPOINT = '';
const EMAIL = 'rihem4085@gmail.com';

const T = {
en:{skip:'Skip to content',home:'Home',about:'About',skills:'Skills',experience:'Experience',projects:'Projects',contact:'Contact',hello:"Hello, I'm",
roles:['Data Analyst','Computer Engineer','Data Science Instructor'],
intro:'I turn raw data into actionable insights and build intelligent solutions.',cv:'Download CV',contactMe:'Contact Me',
bio:'Computer engineer specialised in data science and data analysis, combining technical expertise (Python, SQL, machine learning, data visualisation) with teaching experience.',
education:'Education',edu:['Engineering degree in Computer Science and Multimedia — ISAMM, Manouba (2022–2024)','Master 1 in Data Science — ISG Tunis (2021–2022)',"Bachelor's degree in IT Management — ISG Tunis (2018–2021)"],
journey:'My journey',journeyText:'From IT management to data science and engineering, then to data work and teaching.',
languages:'Languages',langList:'Arabic (native) · French (advanced) · English (advanced) · German (A2)',certs:'Certifications',
cats:['Programming & Web','Data Science & AI','BI & Visualisation','Databases & Cloud','Automation & ERP','Tools & Methods'],
present:'Present',all:'All',web:'Web',details:'Details',code:'GitHub',demo:'Live demo',soon:'link coming soon',
location:'📍 Tunisia',name:'Name',email:'Email',subject:'Subject',message:'Message',send:'Send message',
invalid:'Please complete all fields with a valid email and at least 10 characters.',sending:'Sending…',sent:'Thank you, your message was sent.',failed:'Sending failed. Please email me directly.',mail:'Your email app should open with the message ready to send.',
jobs:[['Data Science Instructor',['Design and deliver Python, machine learning, NLP, SQL and visualisation programmes','Supervise end-to-end data projects and review learners’ models and code']],
['Lecturer (part-time) — Data Science, Python, Predictive Analytics',['Deliver data science courses','Support students on practical projects']],
['Data Specialist',['Cleaned and transformed unstructured data into usable datasets','Applied quality rules and Open Data metadata standards']],
['Final-year intern — Data Science & AI',['Built a mobile app with user sentiment analysis (NLP)','Designed an RPA bot and interactive dashboards']],
['Machine Learning intern',['Explored HR data','Built an employee retention model with 85% accuracy']],
['Web development intern',['Designed and developed a human resources management web application']]],
hobbies:'Hobbies',video:'Video content creation',photo:'Photography',chess:'Playing chess',biz:'Business',quality:'Quality',
x4:[["Project", "Multicoloured vegetable pasta in several shapes, to help parents who struggle to get their children to eat."], ["Target", "Families and children, restaurants and school canteens."], ["Business Model Canvas", "Value: fun, tasty colourful pasta that pleases children. Segments: picky children, food lovers, restaurants. Channels: online sales, supermarkets, exhibition stands. Relationships: social media, website, face to face, exhibitions, contracts. Revenue: product sales. Resources: staff, equipment, ingredients. Activities: mixing, kneading, shaping, drying, distribution across Tunisia. Partners: ingredient and equipment suppliers. Costs: raw materials, equipment, salaries, marketing."], ["SWOT analysis", "Strengths: high quality, innovative culinary sector, balanced and original concept. Weaknesses: little national awareness, high price (quality and margin). Opportunities: wider range, export, health and environment. Threats: volatile raw materials, cheaper competitors, few and geographically limited suppliers."], ["Marketing strategy", "Product: rainbow spaghetti, coloured farfalle, ravioli and more. Price: penetration pricing at launch with low prices. Communication: above-the-line and below-the-line. Distribution: as many outlets as possible, from hypermarkets to small grocery stores."], ["Conclusion", "Pasta is essential to consumers in an evolving market. Keeping a place among major players requires innovation around both pleasure and health."]],
proj:['Predicting which customers are likely to leave.','A conversational assistant based on natural language processing.','Machine learning classification of fake news.','A web application for university management.',"University project (corporate culture): ColoPasta, a start-up offering original multicoloured vegetable-based pasta.",'Human resources management application (internship).',"Software quality audit (2023): structured evaluation against ISO/IEC 25010, with monitoring and testing tools.","Massive data reporting (2022): academic project on large-scale reporting and visualisation with complementary tools.","Understanding workplace climate (2024, final-year project, Mobelite): mobile sentiment analysis app, automated analysis and interactive dashboards."]},
fr:{skip:'Aller au contenu',home:'Accueil',about:'À propos',skills:'Compétences',experience:'Expérience',projects:'Projets',contact:'Contact',hello:'Bonjour, je suis',
roles:['Data Analyst','Ingénieure en informatique','Formatrice en Data Science'],
intro:'Je transforme les données brutes en informations exploitables et je conçois des solutions intelligentes.',cv:'Télécharger le CV',contactMe:'Me contacter',
bio:'Ingénieure en informatique spécialisée en data science et analyse de données, alliant expertise technique (Python, SQL, machine learning, data visualisation) et pédagogie.',
education:'Formation',edu:['Cycle ingénieur en informatique et multimédia — ISAMM, Manouba (2022–2024)','M1 en data science — ISG Tunis (2021–2022)','Licence en informatique de gestion — ISG Tunis (2018–2021)'],
journey:'Mon parcours',journeyText:'De l’informatique de gestion à la data science et à l’ingénierie, puis aux métiers de la donnée et à l’enseignement.',
languages:'Langues',langList:'Arabe (maternelle) · Français (avancé) · Anglais (avancé) · Allemand (A2)',certs:'Certifications',
cats:['Programmation et Web','Data Science et IA','BI et visualisation','Bases de données et cloud','Automatisation et ERP','Outils et méthodes'],
present:'Aujourd’hui',all:'Tous',web:'Web',details:'Détails',code:'GitHub',demo:'Démo',soon:'lien bientôt disponible',
location:'📍 Tunisie',name:'Nom',email:'E-mail',subject:'Objet',message:'Message',send:'Envoyer le message',
invalid:'Veuillez remplir tous les champs avec un e-mail valide et au moins 10 caractères.',sending:'Envoi…',sent:'Merci, votre message a été envoyé.',failed:'Échec de l’envoi. Écrivez-moi directement par e-mail.',mail:'Votre messagerie devrait s’ouvrir avec le message prêt à envoyer.',
jobs:[['Formatrice en Data Science',['Conception et animation de programmes Python, machine learning, NLP, SQL et visualisation','Encadrement de projets data de bout en bout et revue des modèles et du code']],
['Enseignante vacataire — Data Science, Python, analyse prédictive',['Animation de formations en data science','Accompagnement des étudiants dans leurs projets']],
['Data Specialist',['Nettoyage et transformation de données non structurées','Règles de qualité et métadonnées selon les standards Open Data']],
['Stagiaire PFE — Data Science et IA',['Application mobile avec analyse de sentiment (NLP)','Conception d’un bot RPA et de tableaux de bord interactifs']],
['Stagiaire en machine learning',['Analyse exploratoire des données RH','Modèle de rétention des employés avec 85 % de précision']],
['Stagiaire en développement web',['Conception et développement d’une application web de gestion des ressources humaines']]],
hobbies:'Loisirs',video:'Création de contenu vidéo',photo:'Photographie',chess:'Jouer aux échecs',biz:'Business',quality:'Qualité',
x4:[["Projet", "Des pâtes multicolores à base de légumes, sous plusieurs formes, pour soulager les parents qui ont du mal à faire manger leurs enfants."], ["Cible", "Familles et enfants, restaurants et cantines scolaires."], ["Business Model Canvas", "Valeur : des pâtes colorées, amusantes et gourmandes qui font plaisir aux enfants. Segments : enfants à la fine bouche, gourmands, restaurants. Canaux : vente en ligne, grandes surfaces, stands d’exposition. Relation client : réseaux sociaux, site web, face à face, expositions, contrats. Revenus : vente du produit. Ressources : employés, équipements, ingrédients. Activités : dosage, pétrissage, façonnage, séchage, diffusion en Tunisie. Partenaires : fournisseurs d’ingrédients et de matériel. Coûts : matières premières, équipements, salaires, marketing."], ["Analyse SWOT", "Forces : grande qualité, secteur culinaire propice à l’innovation, concept équilibré et original. Faiblesses : peu de notoriété nationale, prix élevé (qualité et marge). Opportunités : élargir la gamme, exporter, santé et environnement. Menaces : volatilité des matières premières, concurrents moins chers, fournisseurs peu nombreux et géographiquement limités."], ["Stratégies marketing", "Produit : spaghetti arc-en-ciel, papillons colorés, raviolis, etc. Prix : stratégie de pénétration au démarrage avec des prix bas. Communication : médias (ATL) et hors médias (BTL). Distribution : le plus grand nombre de points de vente, des hypermarchés aux supérettes."], ["Conclusion", "Les pâtes sont essentielles aux consommateurs, sur un marché en évolution. Garder sa place face aux leaders exige d’innover, côté plaisir comme côté santé."]],
proj:['Prédire les clients susceptibles de partir.','Un assistant conversationnel basé sur le traitement du langage naturel.','Classification des fausses informations par machine learning.','Une application web de gestion universitaire.',"Projet universitaire (culture d’entreprise) : ColoPasta, une start-up qui propose des pâtes multicolores originales à base de légumes.",'Application de gestion des ressources humaines (stage).',"Qualité logicielle (2023) : évaluation structurée selon ISO/IEC 25010 et mise en place d’outils de suivi et de tests.","Reporting de données massives (2022) : projet académique de reporting et visualisation à grande échelle avec plusieurs outils complémentaires.","Comprendre le climat interne (2024, PFE, Mobelite) : application mobile d’analyse de sentiment, automatisation de l’analyse et tableaux de bord interactifs."]},
ar:{skip:'الانتقال إلى المحتوى',home:'الرئيسية',about:'نبذة عني',skills:'المهارات',experience:'الخبرات',projects:'المشاريع',contact:'التواصل',hello:'مرحبًا، أنا',
roles:['محلّلة بيانات','مهندسة إعلامية','مدرّبة في علم البيانات'],
intro:'أحوّل البيانات الخام إلى رؤى قابلة للتطبيق، وأبني حلولًا ذكية.',cv:'تنزيل السيرة الذاتية',contactMe:'تواصل معي',
bio:'مهندسة إعلامية متخصصة في علم البيانات وتحليلها، أجمع بين الخبرة التقنية (بايثون وSQL وتعلّم الآلة وتمثيل البيانات) والخبرة في التدريس.',
education:'التعليم',edu:['شهادة مهندس في الإعلامية والوسائط المتعددة — المعهد العالي لفنون الملتيميديا بمنوبة (2022–2024)','السنة الأولى ماجستير في علم البيانات — المعهد العالي للتصرف بتونس (2021–2022)','الإجازة في إعلامية التصرف — المعهد العالي للتصرف بتونس (2018–2021)'],
journey:'مسيرتي المهنية',journeyText:'بدأتُ بإعلامية التصرف، ثم تخصصتُ في علم البيانات والهندسة، وانتقلتُ بعدها إلى العمل في مجال البيانات والتدريس.',
languages:'اللغات',langList:'العربية (اللغة الأم) · الفرنسية (متقدم) · الإنجليزية (متقدم) · الألمانية (A2)',certs:'الشهادات المهنية',
cats:['البرمجة وتطوير الويب','علم البيانات والذكاء الاصطناعي','ذكاء الأعمال وتمثيل البيانات','قواعد البيانات والحوسبة السحابية','الأتمتة وأنظمة تخطيط الموارد','الأدوات والمنهجيات'],
present:'حتى الآن',all:'الكل',web:'الويب',details:'التفاصيل',code:'GitHub',demo:'عرض مباشر',soon:'الرابط قريبًا',
location:'📍 تونس',name:'الاسم',email:'البريد الإلكتروني',subject:'الموضوع',message:'الرسالة',send:'إرسال الرسالة',
invalid:'يرجى ملء جميع الحقول ببريد إلكتروني صحيح ورسالة من 10 أحرف على الأقل.',sending:'جارٍ الإرسال…',sent:'شكرًا لك، تم إرسال رسالتك.',failed:'تعذّر الإرسال. يرجى مراسلتي مباشرة عبر البريد الإلكتروني.',mail:'من المفترض أن يُفتح تطبيق البريد وفيه رسالتك جاهزة للإرسال.',
jobs:[['مدرّبة في علم البيانات',['تصميم وتقديم برامج في بايثون وتعلّم الآلة ومعالجة اللغات وSQL وتمثيل البيانات','الإشراف على مشاريع البيانات من بدايتها إلى نهايتها ومراجعة النماذج والشيفرة']],
['أستاذة متعاقدة — علم البيانات وبايثون والتحليل التنبؤي',['تقديم دورات في علم البيانات','مرافقة الطلبة في إنجاز المشاريع التطبيقية']],
['أخصائية بيانات',['تنظيف البيانات غير المهيكلة وتحويلها إلى بيانات قابلة للاستغلال','تطبيق قواعد الجودة ومعايير البيانات الوصفية للبيانات المفتوحة']],
['متدربة في مشروع التخرج — علم البيانات والذكاء الاصطناعي',['تطوير تطبيق جوال لتحليل آراء المستخدمين','تصميم روبوت أتمتة (RPA) ولوحات متابعة تفاعلية']],
['متدربة في تعلّم الآلة',['التحليل الاستكشافي لبيانات الموارد البشرية','بناء نموذج للاحتفاظ بالموظفين بدقة 85%']],
['متدربة في تطوير الويب',['تصميم وتطوير تطبيق ويب لإدارة الموارد البشرية']]],
hobbies:'الهوايات',video:'إنتاج محتوى الفيديو',photo:'التصوير الفوتوغرافي',chess:'لعب الشطرنج',biz:'الأعمال',quality:'الجودة',
x4:[["المشروع", "معكرونة ملوّنة من الخضروات بأشكال متنوعة، للتخفيف من معاناة الأولياء في إطعام أبنائهم."], ["الفئة المستهدفة", "العائلات والأطفال، والمطاعم والمطاعم المدرسية."], ["نموذج العمل التجاري", "القيمة المقترحة: معكرونة ملوّنة ممتعة ولذيذة تُسعد الأطفال. الشرائح: الأطفال صعاب الإرضاء ومحبو الطعام والمطاعم. القنوات: البيع عبر الإنترنت والمساحات التجارية الكبرى وأجنحة المعارض. علاقة الحرفاء: الشبكات الاجتماعية والموقع واللقاء المباشر والمعارض والعقود. الإيرادات: بيع المنتج. الموارد: العاملون والمعدات والمكوّنات. الأنشطة: الخلط والعجن والتشكيل والتجفيف والتوزيع في تونس. الشركاء: مزوّدو المكوّنات والمعدات. التكاليف: المواد الأولية والمعدات والأجور والتسويق."], ["تحليل SWOT", "نقاط القوة: جودة عالية، وقطاع مشجّع على الابتكار، ومفهوم متوازن وأصيل. نقاط الضعف: شهرة محدودة وطنيًا وسعر مرتفع (للجودة وهامش الربح). الفرص: توسيع التشكيلة والتصدير والصحة والبيئة. التهديدات: تقلّب أسعار المواد الأولية، ومنافسون أرخص، ومزوّدون قلائل ومحدودون جغرافيًا."], ["استراتيجية التسويق", "المنتج: سباغيتي بألوان قوس قزح وفراشات ملوّنة ورافيولي وغيرها. السعر: اختراق السوق عند الانطلاق بأسعار منخفضة. التواصل: عبر وسائل الإعلام (ATL) وخارجها (BTL). التوزيع: أكبر عدد ممكن من نقاط البيع، من المساحات الكبرى إلى المتاجر الصغيرة."], ["الخلاصة", "المعكرونة غذاء أساسي في سوق متطوّرة، والحفاظ على مكانة أمام كبار المنافسين يتطلّب الابتكار في جانبَي المتعة والصحة."]],
proj:['التنبؤ بالعملاء المرجّح تخلّيهم عن الخدمة.','مساعد محادثة يعتمد على معالجة اللغات الطبيعية.','تصنيف الأخبار الزائفة باستخدام تعلّم الآلة.','تطبيق ويب لإدارة الشؤون الجامعية.',"مشروع جامعي (ثقافة المؤسسة): ‏ColoPasta‏، شركة ناشئة تقدّم معكرونة مبتكرة متعددة الألوان مصنوعة من الخضروات.",'تطبيق لإدارة الموارد البشرية (تدريب).',"جودة البرمجيات (2023): تقييم منهجي وفق معيار ISO/IEC 25010 وإرساء أدوات للمتابعة والاختبار.","إعداد تقارير البيانات الضخمة (2022): مشروع أكاديمي لإعداد التقارير وتمثيل البيانات على نطاق واسع بأدوات متكاملة.","فهم المناخ الداخلي للمؤسسة (2024، مشروع التخرج، Mobelite): تطبيق جوال لتحليل المشاعر، مع أتمتة التحليل ولوحات متابعة تفاعلية."]}
};

// Language-neutral data
const JOBS=[['GOMYCODE, Tunis','07/2025'],['ISGT · ISAMM · ENSI · ESEN','12/2024'],['Progress Consulting Service (PCS)','11/2024 – 2025'],['Mobelite, Tunis','04/2024 – 09/2024'],['RAPIDID, Bizerte','07/2023 – 09/2023'],['Charles Nicolle Hospital — Biochemistry Laboratory','2021']];
const OPEN=2; // first two jobs are ongoing
const SKILLS=['Python:python,Java:java,JavaScript:javascript,TypeScript:typescript,R:r,SQL,PL/SQL,HTML:html5,CSS:css3,Angular:angular,Spring Boot:spring,Bootstrap:bootstrap',
'Machine Learning,Deep Learning,NLP,Computer Vision,Predictive Analytics,Scikit-learn:scikitlearn',
'Power BI,Tableau,Excel,D3.js:d3js,Gephi,SPSS',
'PostgreSQL:postgresql,MySQL:mysql,MongoDB:mongodb,Firebase:firebase,Azure:azure',
'UiPath,Talend,Odoo',
'Git:git,GitHub:github,Jira:jira,Trello:trello,Agile / Scrum,Cisco Packet Tracer,Overleaf / LaTeX:latex,Prometheus:prometheus,Grafana:grafana,Cypress:cypressio'];
// title, category, emoji, technologies, image path, GitHub URL, demo URL
const PROJECTS=[['Customer Churn Prediction','data','📉','Machine Learning','','',''],
['NLP Chatbot','ai','🤖','NLP','','',''],
['Fake News Detection','ai','📰','Machine Learning · Classification','','',''],
['University Management Application','web','🎓','Web','','',''],
['COLOPASTA','biz','🍝','Business Model Canvas · SWOT · Marketing','assets/colopasta.png','','https://canva.link/550wahxw25ttyd9'],
['HR Management App','web','👥','Angular · Spring Boot · TypeScript · MySQL · Bootstrap','','',''],
['Software Quality Audit','quality','✅','ISO/IEC 25010 · Prometheus · Grafana · ZAP · Cypress','','',''],
['Massive Data Visualization','data','📈','D3.js · Gephi · Tableau Public · Python','','',''],
['Workplace Sentiment Analysis (PFE)','ai','💬','NLP · RPA · Firebase · Data visualisation','','','']];
const CATS={all:t=>t.all,data:()=>'Data',ai:()=>'AI',web:t=>t.web,biz:t=>t.biz,quality:t=>t.quality};

const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
const store={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}};
let lang=T[store.get('lang')]?store.get('lang'):'en', filter='all';

function skillTag(s){
  const [label,icon]=s.split(':');
  const badge=`<i>${label.slice(0,2)}</i>`;
  const img=icon?`<img alt="" src="https://cdn.jsdelivr.net/gh/devicons/devicon@2.16.0/icons/${icon}/${icon}-original.svg" onerror="this.outerHTML='<i>◆</i>'">`:badge;
  return `<span class="tag" dir="ltr">${img}${label}</span>`;
}
function link(url,label){
  return url?`<a class="btn" href="${url}" target="_blank" rel="noopener">${label}</a>`:`<small>${label}: ${T[lang].soon}</small>`;
}
function renderProjects(){
  const t=T[lang];
  $('#filters').innerHTML=Object.keys(CATS).map(c=>`<button class="btn ${c===filter?'on':''}" data-f="${c}" aria-pressed="${c===filter}">${CATS[c](t)}</button>`).join('');
  $('#projectList').innerHTML=PROJECTS.map(([title,cat,icon,tech,img,git,demo],i)=>filter!=='all'&&filter!==cat?'':
    `<article class="card">${img?`<img class="thumb" src="${img}" alt="${title}" style="width:100%;height:180px;object-fit:cover">`:`<div class="thumb" aria-hidden="true">${icon}</div>`}
    <h3 dir="ltr">${title}</h3><p>${t.proj[i]}</p><details><summary>${t.details}</summary>${i===4?t.x4.map(([h,p])=>`<h4>${h}</h4><p>${p}</p>`).join(''):''}<p dir="ltr">${tech}</p><p class="row">${link(git,t.code)} ${link(demo,t.demo)}</p></details></article>`).join('');
}
function setLang(l){
  lang=l; store.set('lang',l);
  const t=T[l];
  document.documentElement.lang=l;
  document.documentElement.dir=l==='ar'?'rtl':'ltr';
  $('#lang').value=l;
  $$('[data-i18n]').forEach(e=>e.textContent=t[e.dataset.i18n]);
  $$('.cv').forEach(a=>a.href=`assets/cv-${l==='fr'?'fr':'en'}.pdf`);
  $('#edu').innerHTML=t.edu.map(x=>`<li>${x}</li>`).join('');
  $('#skillList').innerHTML=SKILLS.map((s,i)=>`<article class="card"><h3>${t.cats[i]}</h3><div class="tags">${s.split(',').map(skillTag).join('')}</div></article>`).join('');
  $('#timeline').innerHTML=JOBS.map(([company,date],i)=>`<li><small><bdi>${date}</bdi>${i<OPEN?' – '+t.present:''}</small><h3>${t.jobs[i][0]}</h3><strong><bdi>${company}</bdi></strong><ul>${t.jobs[i][1].map(x=>`<li class="task">${x}</li>`).join('')}</ul></li>`).join('');
  $('#status').textContent='';
  renderProjects();
}

const social=[['LinkedIn','https://www.linkedin.com/in/rihem-dridi/'],['GitHub','https://github.com/RihemDri'],['Email','mailto:'+EMAIL]];
$$('.social').forEach(e=>e.innerHTML=social.map(([n,u])=>`<a class="btn" href="${u}" target="_blank" rel="noopener">${n}</a>`).join(''));
$('#year').textContent=new Date().getFullYear();
$('#lang').addEventListener('change',e=>setLang(e.target.value));
$('#filters').addEventListener('click',e=>{const f=e.target.dataset.f;if(f){filter=f;renderProjects();$(`[data-f="${f}"]`).focus()}});

document.documentElement.dataset.theme=store.get('theme')||'dark';
$('#theme').onclick=()=>{const n=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=n;store.set('theme',n)};

const menu=open=>{$('#nav').classList.toggle('open',open);$('#burger').setAttribute('aria-expanded',open)};
$('#burger').onclick=()=>menu(!$('#nav').classList.contains('open'));
$('#nav').onclick=()=>menu(false);
addEventListener('keydown',e=>e.key==='Escape'&&menu(false));

// Typing effect
let role=0,chars=0,step=1;
(function type(){
  const list=T[lang].roles, word=list[role%list.length];
  chars=Math.max(0,Math.min(chars+step,word.length));
  $('#typed').textContent=word.slice(0,chars);
  let wait=step>0?80:40;
  if(chars===word.length&&step>0){step=-1;wait=1500}
  else if(chars===0&&step<0){step=1;role++}
  setTimeout(type,wait);
})();

document.documentElement.classList.add('js');
const reveal=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('seen')),{threshold:.05});
$$('.reveal').forEach(e=>reveal.observe(e));
const spy=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&$$('#nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+e.target.id))),{rootMargin:'-40% 0px -55% 0px'});
$$('main section').forEach(e=>spy.observe(e));
addEventListener('scroll',()=>$('#top').classList.toggle('show',scrollY>500),{passive:true});
addEventListener('pointermove',e=>{document.body.style.setProperty('--x',e.pageX+'px');document.body.style.setProperty('--y',e.pageY+'px')});

$('#form').addEventListener('submit',async e=>{
  e.preventDefault();
  const form=e.target, t=T[lang], status=$('#status');
  const fields=[...form.querySelectorAll('input,textarea')];
  fields.forEach(f=>f.setAttribute('aria-invalid',!f.value.trim()||!f.checkValidity()||(f.name==='message'&&f.value.trim().length<10)));
  const bad=fields.find(f=>f.getAttribute('aria-invalid')==='true');
  if(bad){status.textContent=t.invalid;bad.focus();return}
  const d=new FormData(form);
  if(!FORM_ENDPOINT){
    location.href=`mailto:${EMAIL}?subject=${encodeURIComponent(d.get('subject'))}&body=${encodeURIComponent(d.get('message')+'\n\n'+d.get('name')+' <'+d.get('email')+'>')}`;
    status.textContent=t.mail;return;
  }
  status.textContent=t.sending;
  try{
    const r=await fetch(FORM_ENDPOINT,{method:'POST',body:d,headers:{Accept:'application/json'}});
    if(!r.ok)throw new Error(r.status);
    form.reset();status.textContent=t.sent;
  }catch{status.textContent=t.failed}
});

setLang(lang);

// Moving neural network background
const cv=$('#net'), ctx=cv.getContext('2d'), still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let nodes=[];
function size(){
  cv.width=innerWidth; cv.height=innerHeight;
  nodes=Array.from({length:Math.min(90,innerWidth/14)|0},()=>({x:Math.random()*cv.width,y:Math.random()*cv.height,vx:Math.random()-.5,vy:Math.random()-.5}));
}
function draw(){
  ctx.clearRect(0,0,cv.width,cv.height);
  nodes.forEach((a,i)=>{
    a.x+=a.vx; a.y+=a.vy;
    if(a.x<0||a.x>cv.width)a.vx*=-1;
    if(a.y<0||a.y>cv.height)a.vy*=-1;
    ctx.fillStyle='#22d3ee'; ctx.beginPath(); ctx.arc(a.x,a.y,2,0,7); ctx.fill();
    nodes.slice(i+1).forEach(b=>{
      const d=Math.hypot(a.x-b.x,a.y-b.y);
      if(d<140){ctx.strokeStyle=`rgba(47,139,255,${.5*(1-d/140)})`;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}
    });
  });
  if(!still)requestAnimationFrame(draw);
}
addEventListener('resize',()=>{size();if(still)draw()});
size(); draw();
