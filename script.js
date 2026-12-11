/* =========================================================
   UNIVERO ACADEMY — COMPLETE JAVASCRIPT V5
   Connected to Supabase: profiles, courses, lessons,
   assignments, services, payments (Flouci/D17 + Commission)
========================================================= */

"use strict";

/* =========================================================
   1. CONFIGURATION & COMMISSION MODEL
========================================================= */

const SUPABASE_URL = "https://bwidcbsydufpqxsezhxf.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_iRoZ7NDBtSqUW_eSkYQdSQ_3NjXGgmy";

// 15% UNIVERO platform commission, 85% net share to Formateur / Student service provider
const PLATFORM_COMMISSION_RATE = 0.15;

const SUPABASE_CONFIGURED =
  SUPABASE_URL.startsWith("https://") &&
  !SUPABASE_URL.includes("YOUR_") &&
  SUPABASE_ANON_KEY.length > 20 &&
  !SUPABASE_ANON_KEY.includes("YOUR_");

const db = SUPABASE_CONFIGURED && window.supabase
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;


/* =========================================================
   2. GLOBAL STATE & DEFAULT INSTRUCTORS
========================================================= */

const DEFAULT_INSTRUCTORS = [
  {
    id: "inst-1",
    full_name: "Youssef Mansouri",
    specialization: "Cybersecurity",
    academic_degree: "Master in Information Security",
    bio: "Practical SOC, network defense, and web security training with real labs.",
    icon: "fa-user-shield"
  },
  {
    id: "inst-2",
    full_name: "Salma Trabelsi",
    specialization: "AI & Python",
    academic_degree: "Engineering Degree in Data & AI",
    bio: "Applied Python, data workflows, and practical AI solutions for projects.",
    icon: "fa-brain"
  },
  {
    id: "inst-3",
    full_name: "Karim Ben Salem",
    specialization: "UI/UX & Design",
    academic_degree: "Bachelor in Digital Design",
    bio: "Interface systems, visual design kits, and client-ready portfolio work.",
    icon: "fa-pen-ruler"
  },
  {
    id: "inst-4",
    full_name: "Nadia Gharbi",
    specialization: "Languages",
    academic_degree: "Master in Applied Languages",
    bio: "Business French, English, translation, and academic communication.",
    icon: "fa-language"
  }
];

const state = {
  user: null,
  role: null,
  profile: null,
  courses: [],
  lessons: [],
  assignments: [],
  withdrawals: [],
  payments: [],
  students: [],
  services: [],
  orders: [],
  instructorsDirectory: [...DEFAULT_INSTRUCTORS],
  checkoutItem: null,
  language: "en"
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const byId = (id) => document.getElementById(id);


/* =========================================================
   3. TRANSLATIONS
========================================================= */

const translations = {
  en: {
    nav_home: "Home",
    nav_courses: "Courses",
    nav_services: "Services",
    nav_categories: "Categories",
    nav_languages: "Languages",
    nav_instructors: "Instructors",
    nav_about: "About Us",
    login: "Log In",
    signup: "Sign Up",
    hero_tag: "YOUR FUTURE STARTS HERE",
    hero_title: "Learn New Skills. Build Your Future.",
    hero_description: "Learn practical skills in AI, cybersecurity, programming, languages and design, then turn what you learn into real services and monthly income.",
    explore_courses: "Explore Courses",
    explore_services: "Student Services",
    hero_trust: "Learn & Earn Practically",
    hero_trust_sub: "Courses + Freelance Services · Flouci & D17",
    card_learning: "Smart Learning",
    card_learning_sub: "Learn at your own pace",
    card_skills: "Turn Skills Into Income",
    card_skills_sub: "Offer services & get paid",
    category_label: "EXPLORE LEARNING",
    category_title: "Explore Our Categories",
    category_description: "Discover the knowledge and skills you need to learn and launch real services.",
    cat_ai_title: "AI & Technology",
    cat_ai: "Artificial Intelligence, Python and Data Science",
    cat_cyber_title: "Cybersecurity",
    cat_cyber: "Network Security and Ethical Hacking",
    cat_languages_title: "Languages",
    cat_languages: "English, German, French and Italian",
    cat_design_title: "Creative Skills",
    cat_design: "Graphic Design, UI/UX and Video Editing",
    cat_business_title: "Business & Entrepreneurship",
    cat_business: "Business management, marketing and startup skills.",
    cat_personal_title: "Personal Development",
    cat_personal: "Communication, productivity and leadership skills.",
    view_courses: "Explore",
    courses_label: "START LEARNING",
    courses_title: "Featured Courses",
    courses_description: "Discover courses designed to help you develop real-world skills and start offering services.",
    all_courses: "Explore Learning Paths",
    services_label: "TURN SKILLS INTO INCOME",
    services_title: "Student & Graduate Services",
    services_description: "Students and job-seeking graduates offer practical services based on their skills to build experience and monthly income.",
    offer_your_service: "Join as Student & Offer Services",
    paths_label: "YOUR LEARNING JOURNEY",
    paths_title: "Structured Learning Paths",
    paths_description: "Follow organized learning journeys, from beginner foundations to real service delivery.",
    lang_center_label: "UNIVERO LANGUAGE CENTER",
    lang_center_title: "Learn Languages. Connect with the World.",
    lang_center_description: "Explore language learning resources organized around CEFR levels, from A1 to C2.",
    resources_label: "LEARN FROM TRUSTED SOURCES",
    resources_title: "Educational Resources & Platforms",
    resources_description: "Explore external learning websites, official documentation and free educational material.",
    blog_label: "KNOWLEDGE & INSIGHTS",
    blog_title: "Articles & Learning Guides",
    blog_description: "Explore educational articles, practical advice and insights to support your development.",
    tutorials_label: "PRACTICAL LEARNING",
    tutorials_title: "Tutorials & Step-by-Step Guides",
    tutorials_description: "Learn by doing with practical tutorials and guided exercises.",
    career_label: "YOUR PROFESSIONAL FUTURE",
    career_title: "Career Development Center",
    career_description: "Develop practical skills and prepare for professional opportunities.",
    tools_label: "TOOLS FOR YOUR JOURNEY",
    tools_title: "Useful Digital Tools",
    tools_description: "Discover platforms that can help you study, design, code and organize your work.",
    instructor_label: "TEACH WITH US",
    instructor_title: "Share Your Knowledge. Show Your Credentials.",
    instructor_description: "Formateurs sign up directly and present their academic degrees, diplomas and expertise so learners can see who teaches them and judge credibility openly.",
    benefit_1: "Direct Sign Up & Login without manual approval delay",
    benefit_2: "Display academic degree, diploma & credentials to students",
    benefit_3: "Create and manage courses with transparent commission",
    benefit_4: "Receive payouts via Flouci, D17, PayPal or Bank Transfer",
    join_instructor: "Formateur Sign Up",
    instructor_login: "Formateur Login",
    verified_teachers: "Academic Credentials Visible to Students",
    credentials_label: "TRANSPARENCY FOR LEARNERS",
    credentials_title: "Instructors & Academic Credentials",
    credentials_desc: "Check each instructor's specialization and academic degree/diploma directly before enrolling.",
    why_label: "WHY UNIVERO",
    why_title: "Learning That Moves You Forward",
    why_description: "Courses, academic transparency, student services and clear platform commission.",
    feature_1_title: "Visible Academic Credentials",
    feature_1_desc: "Instructors display their degrees and qualifications so learners judge credibility directly.",
    feature_2_title: "Services & Monthly Income",
    feature_2_desc: "Students and graduates offer real services based on what they learn and earn income.",
    feature_3_title: "Fair Platform Commission",
    feature_3_desc: "Transparent marketplace commission model like global platforms while keeping creators rewarded.",
    feature_4_title: "Flouci & D17 Ready",
    feature_4_desc: "Supports Flouci and D17 alongside PayPal and bank transfers for smooth transactions.",
    cta_label: "YOUR JOURNEY STARTS TODAY",
    cta_title: "Learn a Skill. Offer a Service. Build Your Future.",
    cta_description: "Create your account as a Student or Formateur in seconds.",
    cta_button: "Sign Up as Student",
    footer_description: "Connecting learning, academic credentials, student services, and Flouci/D17 payments in one platform.",
    footer_platform: "Platform",
    footer_support: "Payments & Support",
    footer_tagline: "Learn. Grow. Become."
  },

  fr: {
    nav_home: "Accueil",
    nav_courses: "Cours",
    nav_services: "Services",
    nav_categories: "Catégories",
    nav_languages: "Langues",
    nav_instructors: "Formateurs",
    nav_about: "À propos",
    login: "Connexion",
    signup: "Inscription",
    hero_tag: "VOTRE AVENIR COMMENCE ICI",
    hero_title: "Apprenez de nouvelles compétences. Construisez votre avenir.",
    hero_description: "Formez-vous en IA, cybersécurité, programmation, langues et design, puis transformez vos compétences en services et revenus mensuels.",
    explore_courses: "Explorer les cours",
    explore_services: "Services étudiants",
    hero_trust: "Apprendre & gagner concrètement",
    hero_trust_sub: "Cours + Services · Flouci & D17",
    card_learning: "Apprentissage intelligent",
    card_learning_sub: "Apprenez à votre rythme",
    card_skills: "Revenus par compétences",
    card_skills_sub: "Proposez des services & encaissez",
    category_label: "EXPLOREZ L'APPRENTISSAGE",
    category_title: "Explorez nos catégories",
    category_description: "Découvrez les compétences clés pour apprendre et proposer des services concrets.",
    cat_ai_title: "IA & Technologie",
    cat_ai: "Intelligence artificielle, Python et science des données",
    cat_cyber_title: "Cybersécurité",
    cat_cyber: "Sécurité réseau et hacking éthique",
    cat_languages_title: "Langues",
    cat_languages: "Anglais, allemand, français et italien",
    cat_design_title: "Compétences créatives",
    cat_design: "Design graphique, UI/UX et montage vidéo",
    cat_business_title: "Business & Entrepreneuriat",
    cat_business: "Gestion d'entreprise, marketing et création de projets.",
    cat_personal_title: "Développement personnel",
    cat_personal: "Communication, productivité et leadership.",
    view_courses: "Explorer",
    courses_label: "COMMENCEZ À APPRENDRE",
    courses_title: "Cours recommandés",
    courses_description: "Des formations pratiques pour développer vos compétences et lancer vos services.",
    all_courses: "Explorer les parcours",
    services_label: "COMPÉTENCES → REVENUS",
    services_title: "Services des étudiants et diplômés",
    services_description: "Les étudiants et jeunes diplômés proposent des services pratiques pour acquérir de l'expérience et un revenu mensuel.",
    offer_your_service: "S'inscrire comme étudiant & proposer un service",
    paths_label: "VOTRE PARCOURS",
    paths_title: "Parcours d'apprentissage structurés",
    paths_description: "Des fondations jusqu'à la réalisation de services professionnels.",
    lang_center_label: "CENTRE DE LANGUES UNIVERO",
    lang_center_title: "Apprenez des langues. Connectez-vous au monde.",
    lang_center_description: "Ressources linguistiques organisées selon les niveaux CECR, de A1 à C2.",
    resources_label: "APPRENEZ DE SOURCES FIABLES",
    resources_title: "Ressources et plateformes éducatives",
    resources_description: "Sites externes, documentations officielles et ressources gratuites.",
    blog_label: "SAVOIR & PERSPECTIVES",
    blog_title: "Articles et guides d'apprentissage",
    blog_description: "Articles pratiques et conseils pour soutenir votre progression.",
    tutorials_label: "APPRENTISSAGE PRATIQUE",
    tutorials_title: "Tutoriels et guides étape par étape",
    tutorials_description: "Apprenez par la pratique avec des tutoriels guidés.",
    career_label: "VOTRE AVENIR PROFESSIONNEL",
    career_title: "Centre de développement de carrière",
    career_description: "Développez des compétences pratiques et préparez vos opportunités.",
    tools_label: "OUTILS POUR VOTRE PARCOURS",
    tools_title: "Outils numériques utiles",
    tools_description: "Plateformes pour étudier, concevoir, coder et organiser votre travail.",
    instructor_label: "ENSEIGNEZ AVEC NOUS",
    instructor_title: "Partagez votre savoir. Affichez vos diplômes.",
    instructor_description: "Les formateurs s'inscrivent directement et affichent leurs diplômes et qualifications afin que les étudiants jugent la crédibilité en toute transparence.",
    benefit_1: "Inscription et connexion directes sans attente de validation",
    benefit_2: "Diplôme et parcours académique visibles par les étudiants",
    benefit_3: "Création de cours avec commission transparente",
    benefit_4: "Paiements et retraits via Flouci, D17, PayPal ou virement",
    join_instructor: "Inscription Formateur",
    instructor_login: "Connexion Formateur",
    verified_teachers: "Diplômes visibles par les étudiants",
    credentials_label: "TRANSPARENCE ÉTUDIANTE",
    credentials_title: "Formateurs & Diplômes académiques",
    credentials_desc: "Consultez le diplôme et la spécialité de chaque formateur avant de vous inscrire.",
    why_label: "POURQUOI UNIVERO",
    why_title: "Un apprentissage qui vous fait avancer",
    why_description: "Formations, transparence académique, services étudiants et commission claire.",
    feature_1_title: "Diplômes visibles",
    feature_1_desc: "Chaque formateur affiche son diplôme pour que l'étudiant évalue sa crédibilité.",
    feature_2_title: "Services & revenus mensuels",
    feature_2_desc: "Les étudiants et diplômés proposent des services et génèrent des revenus.",
    feature_3_title: "Commission claire",
    feature_3_desc: "Modèle de commission inspiré des grandes plateformes avec part nette visible.",
    feature_4_title: "Flouci & D17",
    feature_4_desc: "Prise en charge de Flouci et D17 en plus de PayPal et virement bancaire.",
    cta_label: "VOTRE PARCOURS COMMENCE AUJOURD'HUI",
    cta_title: "Apprenez. Proposez un service. Construisez votre avenir.",
    cta_description: "Créez votre compte Étudiant ou Formateur en quelques secondes.",
    cta_button: "Inscription Étudiant",
    footer_description: "Réunir formation, diplômes, services étudiants et paiements Flouci/D17.",
    footer_platform: "Plateforme",
    footer_support: "Paiements & Support",
    footer_tagline: "Apprendre. Évoluer. Réussir."
  },

  ar: {
    nav_home: "الرئيسية",
    nav_courses: "الدورات",
    nav_services: "الخدمات",
    nav_categories: "التصنيفات",
    nav_languages: "اللغات",
    nav_instructors: "المدربون",
    nav_about: "من نحن",
    login: "تسجيل الدخول",
    signup: "إنشاء حساب",
    hero_tag: "مستقبلك يبدأ من هنا",
    hero_title: "تعلم مهارات جديدة. ابنِ مستقبلك.",
    hero_description: "تعلّم مهارات عملية في الذكاء الاصطناعي، الأمن السيبراني، البرمجة، اللغات والتصميم، ثم حوّل ما تعلّمته إلى خدمات ومدخول شهري.",
    explore_courses: "استكشف الدورات",
    explore_services: "خدمات الطلبة",
    hero_trust: "تعلّم واكسب عملياً",
    hero_trust_sub: "تكوينات + خدمات · Flouci و D17",
    card_learning: "تعلم ذكي",
    card_learning_sub: "تعلم حسب وتيرتك",
    card_skills: "حوّل مهاراتك لمدخول",
    card_skills_sub: "قدّم خدمات واربح",
    category_label: "اكتشف التعلم",
    category_title: "استكشف تصنيفاتنا",
    category_description: "اكتشف المجالات التي تساعدك على التعلّم وتقديم خدمات حقيقية.",
    cat_ai_title: "الذكاء الاصطناعي والتقنية",
    cat_ai: "الذكاء الاصطناعي وبايثون وعلوم البيانات",
    cat_cyber_title: "الأمن السيبراني",
    cat_cyber: "أمن الشبكات والاختراق الأخلاقي",
    cat_languages_title: "اللغات",
    cat_languages: "الإنجليزية والألمانية والفرنسية والإيطالية",
    cat_design_title: "المهارات الإبداعية",
    cat_design: "التصميم الجرافيكي وتصميم الواجهات والمونتاج",
    cat_business_title: "الأعمال وريادة الأعمال",
    cat_business: "إدارة الأعمال والتسويق ومهارات المشاريع الناشئة.",
    cat_personal_title: "التطوير الشخصي",
    cat_personal: "مهارات التواصل والإنتاجية والقيادة.",
    view_courses: "استكشف",
    courses_label: "ابدأ التعلم",
    courses_title: "دورات مميزة",
    courses_description: "دورات عملية تساعدك على اكتساب مهارة وتقديم خدمة بها.",
    all_courses: "استكشف المسارات",
    services_label: "حوّل مهارتك لمدخول",
    services_title: "خدمات الطلبة والمتخرّجين",
    services_description: "الطلبة والمتخرّجون الباحثون عن عمل يقدّمون خدمات عملية بناءً على مهاراتهم لبناء خبرة ومدخول شهري.",
    offer_your_service: "سجّل كطالب وقدّم خدماتك",
    paths_label: "رحلتك التعليمية",
    paths_title: "مسارات تعلم منظمة",
    paths_description: "اتبع مسارات منظمة من الأساسيات حتى تقديم خدمات مهنية.",
    lang_center_label: "مركز اللغات في UNIVERO",
    lang_center_title: "تعلم اللغات. تواصل مع العالم.",
    lang_center_description: "مصادر تعلم اللغات المنظمة حسب مستويات CEFR من A1 إلى C2.",
    resources_label: "تعلم من مصادر موثوقة",
    resources_title: "مصادر ومنصات تعليمية",
    resources_description: "مواقع تعلم خارجية وتوثيقات رسمية ومواد مجانية.",
    blog_label: "المعرفة والرؤى",
    blog_title: "مقالات وأدلة تعلم",
    blog_description: "مقالات تعليمية ونصائح عملية لدعم تطورك.",
    tutorials_label: "تعلم عملي",
    tutorials_title: "دروس تطبيقية وأدلة خطوة بخطوة",
    tutorials_description: "تعلم بالممارسة عبر شروحات وتمارين موجهة.",
    career_label: "مستقبلك المهني",
    career_title: "مركز التطوير المهني",
    career_description: "طوّر مهارات عملية واستعد للفرص المهنية.",
    tools_label: "أدوات لرحلتك",
    tools_title: "أدوات رقمية مفيدة",
    tools_description: "منصات تساعدك على الدراسة والتصميم والبرمجة وتنظيم أعمالك.",
    instructor_label: "درّس معنا",
    instructor_title: "شارك معرفتك. واستظهر بشهادتك.",
    instructor_description: "الـ Formateur يسجّل مباشرة ويعرض شهادته العلمية أو الأكاديمية ليطّلع عليها الطلبة ويحكموا على المصداقية بأنفسهم.",
    benefit_1: "تسجيل ودخول مباشر بدون تعطيل أو مراجعة يدوية",
    benefit_2: "إظهار الشهادة العلمية أو الأكاديمية للطلبة",
    benefit_3: "إنشاء وإدارة الدورات مع عمولة واضحة للمنصة",
    benefit_4: "استلام الأرباح عبر Flouci أو D17 أو PayPal أو تحويل بنكي",
    join_instructor: "تسجيل Formateur",
    instructor_login: "دخول Formateur",
    verified_teachers: "الشهادات العلمية ظاهرة للطلبة",
    credentials_label: "شفافية للطلبة",
    credentials_title: "الأساتذة والشهادات العلمية",
    credentials_desc: "اطّلع على اختصاص وشهادة كل أستاذ مباشرة قبل الالتحاق بالدورة.",
    why_label: "لماذا UNIVERO",
    why_title: "تعلم يدفعك إلى الأمام",
    why_description: "تكوين، مصداقية بشهادات واضحة، خدمات للطلبة، وعمولة عادلة للمنصة.",
    feature_1_title: "شهادات علمية واضحة",
    feature_1_desc: "يستظهر المكوّن بشهادته العلمية ليتمكن الطالب من معرفة من يدرّسه.",
    feature_2_title: "خدمات ومدخول شهري",
    feature_2_desc: "الطلبة والمتخرّجون يقدّمون خدماتهم ويبدؤون في تحقيق مدخول.",
    feature_3_title: "عمولة منصة واضحة",
    feature_3_desc: "نموذج عمولة واضح على غرار المنصات العالمية مع احتساب صافي الربح.",
    feature_4_title: "دعم Flouci و D17",
    feature_4_desc: "تسهيل الدفع والسحب عبر Flouci و D17 إلى جانب الوسائل الأخرى.",
    cta_label: "رحلتك تبدأ اليوم",
    cta_title: "تعلّم مهارة. قدّم خدمة. ابنِ مستقبلك.",
    cta_description: "افتح حسابك كطالب أو Formateur في ثوانٍ.",
    cta_button: "تسجيل كطالب",
    footer_description: "منصة تجمع بين التكوين، الشهادات العلمية، خدمات الطلبة، والدفع عبر Flouci و D17.",
    footer_platform: "المنصة",
    footer_support: "الدفع والدعم",
    footer_tagline: "تعلم. تطور. حقق."
  }
};


/* =========================================================
   4. COMMISSION & LOCAL CACHE HELPERS
========================================================= */

function calculateSplit(grossAmount) {
  const gross = Math.max(0, Number(grossAmount) || 0);
  const commission = Number((gross * PLATFORM_COMMISSION_RATE).toFixed(2));
  const net = Number((gross - commission).toFixed(2));
  return { gross, commission, net };
}

function loadLocalStore() {
  try {
    return JSON.parse(localStorage.getItem("univero_store_v5") || "{}");
  } catch (_) {
    return {};
  }
}

function saveLocalStore(patch) {
  try {
    const current = loadLocalStore();
    localStorage.setItem("univero_store_v5", JSON.stringify({ ...current, ...patch }));
  } catch (_) {}
}


/* =========================================================
   5. LANGUAGE SYSTEM
========================================================= */

function applyLanguage(language) {
  if (!translations[language]) language = "en";
  state.language = language;

  const html = document.documentElement;
  html.lang = language;
  html.dir = language === "ar" ? "rtl" : "ltr";
  document.body.dir = language === "ar" ? "rtl" : "ltr";

  const select = byId("languageSelect");
  if (select) select.value = language;

  $$("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    const translated = translations[language][key];
    if (!translated) return;

    const icon = element.querySelector("i");
    if (icon) {
      const iconHtml = icon.outerHTML;
      const isArrowRight = icon.className.includes("fa-arrow-right");
      element.innerHTML = isArrowRight
        ? `${escapeHTML(translated)} ${iconHtml}`
        : `${iconHtml} ${escapeHTML(translated)}`;
    } else {
      element.textContent = translated;
    }
  });

  try {
    localStorage.setItem("univero_language", language);
  } catch (_) {}
}

function initializeLanguage() {
  let saved = "en";
  try {
    saved = localStorage.getItem("univero_language") || "en";
  } catch (_) {}

  applyLanguage(saved);

  byId("languageSelect")?.addEventListener("change", (event) => {
    applyLanguage(event.target.value);
  });
}


/* =========================================================
   6. PUBLIC NAVIGATION, EFFECTS & SUPABASE PUBLIC DATA
========================================================= */

function initializePublicNavigation() {
  const toggle = byId("menuToggle");
  const menu = byId("navMenu");

  toggle?.addEventListener("click", () => {
    const isOpen = menu?.classList.toggle("active");
    toggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
    const icon = toggle.querySelector("i");
    if (icon) icon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
  });

  $$("#navMenu a").forEach((link) => {
    link.addEventListener("click", () => {
      menu?.classList.remove("active");
      toggle?.setAttribute("aria-expanded", "false");
      const icon = toggle?.querySelector("i");
      if (icon) icon.className = "fa-solid fa-bars";
    });
  });

  document.addEventListener("click", (event) => {
    if (!menu || !toggle) return;
    if (!menu.contains(event.target) && !toggle.contains(event.target)) {
      menu.classList.remove("active");
      toggle.setAttribute("aria-expanded", "false");
      const icon = toggle.querySelector("i");
      if (icon) icon.className = "fa-solid fa-bars";
    }
  });
}

function initializePublicEffects() {
  const year = byId("currentYear");
  if (year) year.textContent = new Date().getFullYear();

  window.addEventListener("scroll", () => {
    const header = $(".header");
    if (header) header.classList.toggle("scrolled", window.scrollY > 30);
  }, { passive: true });
}

function returnToPublicSite(event) {
  event?.preventDefault();
  if (byId("instructorDashboard")) byId("instructorDashboard").hidden = true;
  if (byId("studentDashboard")) byId("studentDashboard").hidden = true;
  if (byId("publicWebsite")) byId("publicWebsite").hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function loadPublicSupabaseData() {
  if (!db) return;

  try {
    const { data: instructorsData, error: instError } = await db
      .from("profiles")
      .select("id, full_name, specialization, expertise, academic_degree, bio")
      .eq("role", "instructor")
      .order("created_at", { ascending: false });

    if (!instError && Array.isArray(instructorsData) && instructorsData.length) {
      const dbMapped = instructorsData.map((row) => ({
        id: row.id,
        full_name: row.full_name || "Formateur",
        specialization: row.specialization || row.expertise || "Instructor",
        academic_degree: row.academic_degree || "Academic Diploma Provided",
        bio: row.bio || "Formateur on UNIVERO Academy.",
        icon: "fa-graduation-cap"
      }));
      state.instructorsDirectory = [...dbMapped, ...DEFAULT_INSTRUCTORS];
    }
  } catch (_) {}

  try {
    const { data: servicesData, error: srvError } = await db
      .from("services")
      .select("*")
      .eq("status", "active")
      .order("created_at", { ascending: false });

    if (!srvError && Array.isArray(servicesData)) {
      state.services = servicesData;
      saveLocalStore({ services: state.services });
    }
  } catch (_) {}
}

function renderPublicInstructorsDirectory() {
  const grid = byId("publicInstructorsGrid");
  if (!grid) return;

  grid.innerHTML = state.instructorsDirectory.map((inst) => `
    <article class="feature-card">
      <i class="fa-solid ${escapeHTML(inst.icon || "fa-graduation-cap")}"></i>
      <h3>${escapeHTML(inst.full_name)}</h3>
      <p><strong>${escapeHTML(inst.specialization || "Instructor")}</strong></p>
      <p><strong>Academic Degree:</strong> ${escapeHTML(inst.academic_degree || "Academic Diploma Provided")}</p>
      <p>${escapeHTML(inst.bio || "")}</p>
    </article>
  `).join("");
}

function renderPublicServices() {
  const grid = byId("publicServicesGrid");
  if (!grid) return;

  const baseCards = [...grid.querySelectorAll("article")].slice(0, 3).map((el) => el.outerHTML).join("");
  if (!state.services.length) {
    grid.innerHTML = baseCards;
    return;
  }

  const extraCards = state.services.map((srv) => `
    <article class="course-card">
      <div class="course-image">
        <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800" alt="${escapeHTML(srv.title)}" loading="lazy">
        <span class="course-badge">${escapeHTML(srv.category)}</span>
      </div>
      <div class="course-info">
        <div class="course-meta">
          <span><i class="fa-solid fa-user-graduate"></i> ${escapeHTML(srv.provider_name || "Student Provider")}</span>
          <span><i class="fa-solid fa-percent"></i> ${Math.round(PLATFORM_COMMISSION_RATE * 100)}% Fee</span>
        </div>
        <h3>${escapeHTML(srv.title)}</h3>
        <p>${escapeHTML(srv.description)}</p>
        <div class="course-footer">
          <strong>${formatMoney(srv.price)}</strong>
          <button type="button" class="text-btn"
                  data-checkout-title="${escapeHTML(srv.title)}"
                  data-checkout-price="${Number(srv.price)}"
                  data-checkout-kind="service"
                  data-checkout-recipient="${escapeHTML(srv.provider_id || "")}">
            Order Service <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </div>
    </article>
  `).join("");

  grid.innerHTML = baseCards + extraCards;
}


/* =========================================================
   7. AUTH MODAL (SIGN UP & LOGIN FOR STUDENT & FORMATEUR)
========================================================= */

function openAuthModal(mode = "login", presetRole = null, event = null) {
  event?.preventDefault();
  const modal = byId("authModal");
  if (!modal) return;

  modal.hidden = false;
  document.body.classList.add("modal-open");
  switchAuthMode(mode);

  if (presetRole && byId("signupRole")) {
    byId("signupRole").value = presetRole;
    toggleInstructorSignupFields();
  }
}

function closeAuthModal() {
  const modal = byId("authModal");
  if (modal) modal.hidden = true;
  document.body.classList.remove("modal-open");
}

function switchAuthMode(mode) {
  const isSignup = mode === "signup";
  if (byId("loginForm")) byId("loginForm").hidden = isSignup;
  if (byId("signupForm")) byId("signupForm").hidden = !isSignup;

  const loginBtn = byId("tabLoginBtn");
  const signupBtn = byId("tabSignupBtn");
  if (loginBtn && signupBtn) {
    loginBtn.className = isSignup ? "outline-btn" : "primary-btn";
    signupBtn.className = isSignup ? "primary-btn" : "outline-btn";
  }
}

function toggleInstructorSignupFields() {
  const role = byId("signupRole")?.value;
  const extra = byId("instructorExtraFields");
  if (extra) extra.hidden = role !== "instructor";
}

function initializeModals() {
  byId("authModal")?.addEventListener("click", (event) => {
    if (event.target === byId("authModal")) closeAuthModal();
  });

  byId("checkoutModal")?.addEventListener("click", (event) => {
    if (event.target === byId("checkoutModal")) closeCheckoutModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeAuthModal();
      closeCheckoutModal();
      $$(".dashboard-layout").forEach((el) => el.classList.remove("sidebar-open"));
    }
  });
}

async function handleSignup(event) {
  event.preventDefault();

  const message = byId("signupMessage");
  const button = event.currentTarget.querySelector('[type="submit"]');

  const role = byId("signupRole").value === "instructor" ? "instructor" : "student";
  const fullName = byId("signupFullName").value.trim();
  const email = byId("signupEmail").value.trim().toLowerCase();
  const password = byId("signupPassword").value;
  const specialization = byId("signupSpecialization")?.value.trim() || "General";
  const academicDegree = byId("signupAcademicDegree")?.value.trim() || "";

  if (!fullName || !email || password.length < 6) {
    showMessage(message, "Please fill all required fields (password min 6 chars).", "error");
    return;
  }

  if (role === "instructor" && !academicDegree) {
    showMessage(message, "Please enter your academic degree or diploma so students can see it.", "error");
    return;
  }

  setButtonLoading(button, true, "Creating...");

  try {
    if (db) {
      const { data, error } = await db.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
            role,
            specialization,
            academic_degree: academicDegree
          }
        }
      });

      if (error) throw error;

      if (data.user) {
        await db.from("profiles").upsert({
          id: data.user.id,
          full_name: fullName,
          role,
          specialization,
          expertise: specialization,
          academic_degree: academicDegree
        });
      }

      const profileObj = {
        id: data.user?.id || "local-" + Date.now(),
        full_name: fullName,
        role,
        specialization,
        expertise: specialization,
        academic_degree: academicDegree
      };

      if (role === "instructor") addInstructorToDirectory(profileObj);

      if (data.session?.user) {
        await activateWorkspace(data.session.user, profileObj);
        closeAuthModal();
        return;
      }

      showMessage(
        message,
        "Account created! You can now log in or check your inbox if email confirmation is enabled.",
        "success"
      );
      return;
    }

    const localUser = { id: "local-user", email };
    const localProfile = {
      id: localUser.id,
      full_name: fullName,
      role,
      specialization,
      expertise: specialization,
      academic_degree: academicDegree
    };

    if (role === "instructor") addInstructorToDirectory(localProfile);
    await activateWorkspace(localUser, localProfile);
    closeAuthModal();
  } catch (error) {
    console.error(error);
    showMessage(message, friendlyError(error), "error");
  } finally {
    setButtonLoading(button, false);
  }
}

function addInstructorToDirectory(profile) {
  if (!profile.academic_degree) return;
  const exists = state.instructorsDirectory.some((i) => i.full_name === profile.full_name);
  if (!exists) {
    state.instructorsDirectory.unshift({
      id: profile.id || "inst-" + Date.now(),
      full_name: profile.full_name,
      specialization: profile.specialization || profile.expertise || "Instructor",
      academic_degree: profile.academic_degree,
      bio: profile.bio || "Registered Formateur on UNIVERO Academy.",
      icon: "fa-graduation-cap"
    });
    saveLocalStore({ instructorsDirectory: state.instructorsDirectory });
    renderPublicInstructorsDirectory();
  }
}

async function handleLogin(event) {
  event.preventDefault();

  const email = byId("loginEmail").value.trim().toLowerCase();
  const password = byId("loginPassword").value;
  const message = byId("loginMessage");
  const button = event.currentTarget.querySelector('[type="submit"]');

  if (!email || !password) {
    showMessage(message, "Please enter email and password.", "error");
    return;
  }

  setButtonLoading(button, true, "Signing in...");

  try {
    if (!db) {
      throw new Error("Supabase is not configured. Use Sign Up to test locally or configure Supabase.");
    }

    const { data, error } = await db.auth.signInWithPassword({ email, password });
    if (error) throw error;

    let profile = null;
    try {
      const { data: profData } = await db
        .from("profiles")
        .select("*")
        .eq("id", data.user.id)
        .single();
      profile = profData;
    } catch (_) {}

    const resolvedProfile = profile || {
      id: data.user.id,
      full_name: data.user.user_metadata?.full_name || email.split("@")[0],
      role: data.user.user_metadata?.role === "instructor" ? "instructor" : "student",
      specialization: data.user.user_metadata?.specialization || "",
      expertise: data.user.user_metadata?.specialization || "",
      academic_degree: data.user.user_metadata?.academic_degree || ""
    };

    if (resolvedProfile.role === "instructor") addInstructorToDirectory(resolvedProfile);

    await activateWorkspace(data.user, resolvedProfile);
    closeAuthModal();
    byId("loginForm").reset();
  } catch (error) {
    console.error(error);
    showMessage(message, friendlyError(error), "error");
  } finally {
    setButtonLoading(button, false);
  }
}

async function activateWorkspace(user, profile) {
  state.user = user;
  state.profile = profile;
  state.role = profile.role === "instructor" ? "instructor" : "student";

  const store = loadLocalStore();
  state.services = store.services || state.services || [];
  state.orders = store.orders || [];
  state.payments = store.payments || [];

  if (byId("publicWebsite")) byId("publicWebsite").hidden = true;

  if (state.role === "instructor") {
    if (byId("studentDashboard")) byId("studentDashboard").hidden = true;
    if (byId("instructorDashboard")) byId("instructorDashboard").hidden = false;

    const name = profile.full_name || "Formateur";
    setText("instructorDisplayName", name);
    setText("welcomeInstructorName", name);
    setText("instructorAvatar", name.trim().charAt(0).toUpperCase() || "F");
    setText(
      "instructorCredentialBadge",
      profile.academic_degree ? profile.academic_degree : "Add Academic Degree"
    );

    setValue("profileName", name);
    setValue("profileTitle", profile.professional_title || "");
    setValue("profileAcademicDegree", profile.academic_degree || "");
    setValue("profileCountry", profile.country || "");
    setValue("profileBio", profile.bio || "");
    setValue("profileExpertise", profile.expertise || profile.specialization || "");
    setValue("profilePortfolio", profile.portfolio || "");
    setValue("settingsPaymentMethod", profile.preferred_payment_method || "Flouci");
    setValue("settingsPaymentAccount", profile.payment_account || "");
    setText("accountInformation", `Email: ${user.email || ""} · Role: Formateur`);
    setText("statCommissionRate", `${Math.round(PLATFORM_COMMISSION_RATE * 100)}%`);

    await loadInstructorDataSafe();
    renderAllInstructor();
    showDashboardPanel("overview");
  } else {
    if (byId("instructorDashboard")) byId("instructorDashboard").hidden = true;
    if (byId("studentDashboard")) byId("studentDashboard").hidden = false;

    const name = profile.full_name || "Student";
    setText("studentDisplayName", name);
    setText("welcomeStudentName", name);
    setText("studentAvatar", name.trim().charAt(0).toUpperCase() || "S");
    setText("stCommissionRate", `${Math.round(PLATFORM_COMMISSION_RATE * 100)}%`);

    setValue("stProfileName", name);
    setValue("stProfileMajor", profile.major || "");
    setValue("stProfileSkills", profile.skills || "");
    setValue("stProfilePayment", profile.payment_account || "");

    await loadStudentDataSafe();
    renderStudentWorkspace();
    showStudentPanel("stOverview");
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function logoutUser() {
  if (db) {
    try {
      await db.auth.signOut();
    } catch (_) {}
  }

  state.user = null;
  state.role = null;
  state.profile = null;

  if (byId("instructorDashboard")) byId("instructorDashboard").hidden = true;
  if (byId("studentDashboard")) byId("studentDashboard").hidden = true;
  if (byId("publicWebsite")) byId("publicWebsite").hidden = false;

  closeAuthModal();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function initializeAuth() {
  if (!db) return;
  const { data } = await db.auth.getSession();
  if (data?.session?.user) {
    const u = data.session.user;
    let prof = null;
    try {
      const { data: p } = await db.from("profiles").select("*").eq("id", u.id).single();
      prof = p;
    } catch (_) {}

    await activateWorkspace(u, prof || {
      id: u.id,
      full_name: u.user_metadata?.full_name || u.email,
      role: u.user_metadata?.role === "instructor" ? "instructor" : "student",
      specialization: u.user_metadata?.specialization || "",
      expertise: u.user_metadata?.specialization || "",
      academic_degree: u.user_metadata?.academic_degree || ""
    });
  }
}


/* =========================================================
   8. DASHBOARD NAVIGATION (INSTRUCTOR & STUDENT)
========================================================= */

function showDashboardPanel(panelName) {
  $$("#instructorDashboard .dashboard-panel").forEach((p) => p.classList.remove("active"));
  byId("panel-" + panelName)?.classList.add("active");

  $$("#instructorDashboard .dashboard-nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.panel === panelName);
  });

  $("#instructorDashboard .dashboard-layout")?.classList.remove("sidebar-open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showStudentPanel(panelName) {
  $$("#studentDashboard .dashboard-panel").forEach((p) => p.classList.remove("active"));
  byId("panel-" + panelName)?.classList.add("active");

  $$("#studentDashboard .dashboard-nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.studentPanel === panelName);
  });

  $("#studentDashboard .dashboard-layout")?.classList.remove("sidebar-open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function initializeDashboardNavigation() {
  $$("#instructorDashboard .dashboard-nav-item").forEach((btn) => {
    btn.addEventListener("click", () => showDashboardPanel(btn.dataset.panel));
  });

  $$("#studentDashboard .dashboard-nav-item").forEach((btn) => {
    btn.addEventListener("click", () => showStudentPanel(btn.dataset.studentPanel));
  });

  byId("dashboardMenuToggle")?.addEventListener("click", () => {
    $("#instructorDashboard .dashboard-layout")?.classList.toggle("sidebar-open");
  });

  byId("studentMenuToggle")?.addEventListener("click", () => {
    $("#studentDashboard .dashboard-layout")?.classList.toggle("sidebar-open");
  });
}


/* =========================================================
   9. INSTRUCTOR DATA & COMMISSION CALCULATIONS
========================================================= */

async function loadInstructorDataSafe() {
  const store = loadLocalStore();
  state.courses = store.courses || [];
  state.lessons = store.lessons || [];
  state.assignments = store.assignments || [];
  state.withdrawals = store.withdrawals || [];
  state.payments = store.payments || [];

  if (!db || !state.user) return;

  try {
    const { data, error } = await db
      .from("courses")
      .select("*")
      .eq("instructor_id", state.user.id)
      .order("created_at", { ascending: false });
    if (!error && Array.isArray(data)) state.courses = data;
  } catch (_) {}

  try {
    const { data, error } = await db
      .from("lessons")
      .select("*")
      .eq("instructor_id", state.user.id)
      .order("created_at", { ascending: false });
    if (!error && Array.isArray(data)) state.lessons = data;
  } catch (_) {}

  try {
    const { data, error } = await db
      .from("assignments")
      .select("*")
      .eq("instructor_id", state.user.id)
      .order("created_at", { ascending: false });
    if (!error && Array.isArray(data)) state.assignments = data;
  } catch (_) {}

  try {
    const { data, error } = await db
      .from("withdrawals")
      .select("*")
      .eq("user_id", state.user.id)
      .order("created_at", { ascending: false });
    if (!error && Array.isArray(data)) state.withdrawals = data;
  } catch (_) {}

  try {
    const { data, error } = await db
      .from("payments")
      .select("*")
      .or(`instructor_id.eq.${state.user.id},recipient_id.eq.${state.user.id},buyer_id.eq.${state.user.id}`)
      .order("created_at", { ascending: false });
    if (!error && Array.isArray(data)) state.payments = data;
  } catch (_) {}
}

function updateCourseCommissionPreview() {
  const price = Number(byId("coursePrice")?.value || 0);
  const { commission, net } = calculateSplit(price);
  const pct = Math.round(PLATFORM_COMMISSION_RATE * 100);
  setText(
    "courseCommissionPreview",
    `UNIVERO Fee (${pct}%): ${formatMoney(commission)} · Your Net Earnings: ${formatMoney(net)}`
  );
}

function updateServiceCommissionPreview() {
  const price = Number(byId("servicePrice")?.value || 0);
  const { commission, net } = calculateSplit(price);
  const pct = Math.round(PLATFORM_COMMISSION_RATE * 100);
  setText(
    "serviceCommissionPreview",
    `UNIVERO Fee (${pct}%): ${formatMoney(commission)} · Your Net Earnings: ${formatMoney(net)}`
  );
}

async function createCourse(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const message = byId("courseMessage");
  const button = form.querySelector('[type="submit"]');

  const title = byId("courseTitle").value.trim();
  const category = byId("courseCategory").value;
  const level = byId("courseLevel").value;
  const language = byId("courseLanguage").value;
  const price = Number(byId("coursePrice").value || 0);
  const description = byId("courseDescription").value.trim();

  if (!title || !category || !level || !description) {
    showMessage(message, "Please complete all required fields.", "error");
    return;
  }

  const { commission, net } = calculateSplit(price);
  const newCourse = {
    id: "course-" + Date.now(),
    instructor_id: state.user?.id || "local",
    title,
    category,
    level,
    language,
    price,
    platform_commission: commission,
    net_earnings: net,
    description,
    status: "published",
    created_at: new Date().toISOString()
  };

  setButtonLoading(button, true, "Saving...");

  try {
    if (db && state.user) {
      const { data, error } = await db
        .from("courses")
        .insert({
          instructor_id: state.user.id,
          title,
          category,
          level,
          language,
          price,
          description,
          status: "published"
        })
        .select()
        .single();
      if (!error && data) newCourse.id = data.id;
    }

    state.courses.unshift(newCourse);
    saveLocalStore({ courses: state.courses });
    renderCourses();
    form.reset();
    updateCourseCommissionPreview();
    showMessage(
      message,
      `Course saved! Price: ${formatMoney(price)} · Net per student after commission: ${formatMoney(net)}.`,
      "success"
    );
  } catch (error) {
    showMessage(message, friendlyError(error), "error");
  } finally {
    setButtonLoading(button, false);
  }
}

async function deleteCourse(id) {
  if (!confirm("Are you sure you want to delete this course?")) return;
  if (db && state.user && !String(id).startsWith("course-")) {
    try {
      await db.from("courses").delete().eq("id", id).eq("instructor_id", state.user.id);
    } catch (_) {}
  }
  state.courses = state.courses.filter((c) => String(c.id) !== String(id));
  saveLocalStore({ courses: state.courses });
  renderCourses();
}

function renderCourses() {
  const table = byId("instructorCoursesTable");
  const recent = byId("recentCoursesList");
  if (!table || !recent) return;

  setText("statCourses", state.courses.length);
  setText("courseCountLabel", `${state.courses.length} courses`);

  if (!state.courses.length) {
    table.innerHTML = `<tr><td colspan="5" class="table-empty">No courses created yet.</td></tr>`;
    recent.innerHTML = `
      <i class="fa-solid fa-book-open"></i>
      <p>You haven't created any courses yet.</p>
      <button type="button" class="outline-btn" data-action="create-first-course">Create Your First Course</button>
    `;
    updateCourseSelects();
    return;
  }

  table.innerHTML = state.courses.map((course) => {
    const { net } = calculateSplit(course.price);
    return `
      <tr>
        <td>${escapeHTML(course.title)}</td>
        <td>${escapeHTML(course.category)}</td>
        <td>${formatMoney(course.price)} <small>(Net: ${formatMoney(net)})</small></td>
        <td><span class="status-badge ${escapeHTML(course.status || "published")}">${escapeHTML(course.status || "published")}</span></td>
        <td>
          <button type="button" class="text-btn" data-delete-course="${escapeHTML(course.id)}">Delete</button>
        </td>
      </tr>
    `;
  }).join("");

  recent.innerHTML = state.courses.slice(0, 3).map((course) => `
    <div class="recent-course-item">
      <strong>${escapeHTML(course.title)}</strong>
      <span>${escapeHTML(course.category)} · ${formatMoney(course.price)}</span>
    </div>
  `).join("");

  updateCourseSelects();
}

function updateCourseSelects() {
  ["lessonCourse", "assignmentCourse"].forEach((id) => {
    const select = byId(id);
    if (!select) return;
    const prev = select.value;
    select.innerHTML = '<option value="">Select Course</option>';
    state.courses.forEach((course) => {
      const opt = document.createElement("option");
      opt.value = course.id;
      opt.textContent = course.title;
      select.appendChild(opt);
    });
    if (state.courses.some((c) => String(c.id) === prev)) select.value = prev;
  });
}

async function createLesson(event) {
  event.preventDefault();
  const message = byId("lessonMessage");
  const courseId = byId("lessonCourse").value;
  const title = byId("lessonTitle").value.trim();
  const type = byId("lessonType").value;
  const content = byId("lessonContent").value.trim();

  if (!courseId || !title) {
    showMessage(message, "Choose a course and enter a lesson title.", "error");
    return;
  }

  const lessonObj = {
    id: "les-" + Date.now(),
    instructor_id: state.user?.id || "local",
    course_id: courseId,
    title,
    type,
    content
  };

  if (db && state.user && !String(courseId).startsWith("course-")) {
    try {
      const { data } = await db.from("lessons").insert(lessonObj).select().single();
      if (data) lessonObj.id = data.id;
    } catch (_) {}
  }

  state.lessons.unshift(lessonObj);
  saveLocalStore({ lessons: state.lessons });
  renderLessons();
  event.currentTarget.reset();
  showMessage(message, "Lesson added successfully.", "success");
}

function renderLessons() {
  const container = byId("lessonsList");
  if (!container) return;
  if (!state.lessons.length) {
    container.innerHTML = `<i class="fa-solid fa-video"></i><p>No lessons added yet.</p>`;
    return;
  }
  container.innerHTML = state.lessons.map((l) => {
    const c = state.courses.find((item) => String(item.id) === String(l.course_id));
    return `
      <div class="recent-course-item">
        <strong>${escapeHTML(l.title)}</strong>
        <span>${escapeHTML(c?.title || "Course")} · ${escapeHTML(l.type)}</span>
      </div>
    `;
  }).join("");
}

async function createAssignment(event) {
  event.preventDefault();
  const message = byId("assignmentMessage");
  const courseId = byId("assignmentCourse").value;
  const title = byId("assignmentTitle").value.trim();
  const type = byId("assignmentType").value;
  const description = byId("assignmentDescription").value.trim();

  if (!courseId || !title) {
    showMessage(message, "Choose a course and enter a title.", "error");
    return;
  }

  const asgObj = {
    id: "asg-" + Date.now(),
    instructor_id: state.user?.id || "local",
    course_id: courseId,
    title,
    type,
    description
  };

  if (db && state.user && !String(courseId).startsWith("course-")) {
    try {
      const { data } = await db.from("assignments").insert(asgObj).select().single();
      if (data) asgObj.id = data.id;
    } catch (_) {}
  }

  state.assignments.unshift(asgObj);
  saveLocalStore({ assignments: state.assignments });
  renderAssignments();
  event.currentTarget.reset();
  showMessage(message, "Activity created successfully.", "success");
}

function renderAssignments() {
  const container = byId("assignmentsList");
  if (!container) return;
  if (!state.assignments.length) {
    container.innerHTML = `<i class="fa-solid fa-clipboard-check"></i><p>No activities created yet.</p>`;
    return;
  }
  container.innerHTML = state.assignments.map((a) => `
    <div class="recent-course-item">
      <strong>${escapeHTML(a.title)}</strong>
      <span>${escapeHTML(a.type)}</span>
    </div>
  `).join("");
}

function renderEarningsAndWithdrawals() {
  const confirmed = state.payments.filter((p) => ["confirmed", "paid"].includes(p.status));
  const grossTotal = confirmed.reduce((sum, p) => sum + Number(p.gross_amount ?? p.amount ?? 0), 0);
  const { commission: totalCommission, net: netEarnings } = calculateSplit(grossTotal);

  const withdrawn = state.withdrawals
    .filter((w) => ["pending", "approved", "paid"].includes(w.status))
    .reduce((sum, w) => sum + Number(w.amount || 0), 0);

  const available = Math.max(0, netEarnings - withdrawn);

  setText("totalEarnings", formatMoney(netEarnings));
  setText("availableBalance", formatMoney(available));
  setText("platformCommissionEarned", formatMoney(totalCommission));
  setText("statEarnings", formatMoney(netEarnings));

  const payTable = byId("paymentHistoryTable");
  if (payTable) {
    payTable.innerHTML = state.payments.length
      ? state.payments.map((p) => {
          const split = calculateSplit(p.gross_amount ?? p.amount ?? 0);
          return `
            <tr>
              <td>${formatDate(p.created_at)}</td>
              <td>${escapeHTML(p.description || p.item_title || "Formation payment")} (${escapeHTML(p.method || "Flouci/D17")})</td>
              <td>${formatMoney(split.net)} <small>(Fee: ${formatMoney(split.commission)})</small></td>
              <td><span class="status-badge ${escapeHTML(p.status)}">${escapeHTML(p.status)}</span></td>
            </tr>
          `;
        }).join("")
      : `<tr><td colspan="4" class="table-empty">No confirmed payment records yet.</td></tr>`;
  }

  const wTable = byId("withdrawalsTable");
  if (wTable) {
    wTable.innerHTML = state.withdrawals.length
      ? state.withdrawals.map((w) => `
          <tr>
            <td>${formatDate(w.created_at)}</td>
            <td>${formatMoney(w.amount)}</td>
            <td>${escapeHTML(w.method)}</td>
            <td><span class="status-badge ${escapeHTML(w.status)}">${escapeHTML(w.status)}</span></td>
          </tr>
        `).join("")
      : `<tr><td colspan="4" class="table-empty">No withdrawal requests yet.</td></tr>`;
  }
}

async function createWithdrawal(event) {
  event.preventDefault();
  const message = byId("withdrawalMessage");
  const amount = Number(byId("withdrawalAmount").value);
  const method = byId("withdrawalMethod").value;
  const account = byId("withdrawalAccount").value.trim();

  const confirmed = state.payments.filter((p) => ["confirmed", "paid"].includes(p.status));
  const grossTotal = confirmed.reduce((sum, p) => sum + Number(p.gross_amount ?? p.amount ?? 0), 0);
  const { net: netEarnings } = calculateSplit(grossTotal);
  const alreadyWithdrawn = state.withdrawals
    .filter((w) => ["pending", "approved", "paid"].includes(w.status))
    .reduce((sum, w) => sum + Number(w.amount || 0), 0);
  const available = Math.max(0, netEarnings - alreadyWithdrawn);

  if (!amount || amount <= 0 || !method || !account) {
    showMessage(message, "Please fill all withdrawal fields.", "error");
    return;
  }
  if (amount > available) {
    showMessage(message, "Requested amount exceeds available net balance.", "error");
    return;
  }

  const wdObj = {
    id: "wd-" + Date.now(),
    user_id: state.user?.id || "local",
    instructor_id: state.user?.id || "local",
    amount,
    method,
    account_details: account,
    status: "pending",
    created_at: new Date().toISOString()
  };

  if (db && state.user) {
    try {
      const { data } = await db.from("withdrawals").insert(wdObj).select().single();
      if (data) wdObj.id = data.id;
    } catch (_) {}
  }

  state.withdrawals.unshift(wdObj);
  saveLocalStore({ withdrawals: state.withdrawals });
  renderEarningsAndWithdrawals();
  event.currentTarget.reset();
  showMessage(message, `Withdrawal request via ${method} submitted.`, "success");
}

async function saveInstructorProfile(event) {
  event.preventDefault();
  const message = byId("profileMessage");

  const payload = {
    full_name: byId("profileName").value.trim(),
    professional_title: byId("profileTitle").value.trim(),
    academic_degree: byId("profileAcademicDegree").value.trim(),
    country: byId("profileCountry").value.trim(),
    bio: byId("profileBio").value.trim(),
    expertise: byId("profileExpertise").value.trim(),
    specialization: byId("profileExpertise").value.trim(),
    portfolio: byId("profilePortfolio").value.trim()
  };

  state.profile = { ...state.profile, ...payload };
  setText("instructorDisplayName", payload.full_name || "Formateur");
  setText("welcomeInstructorName", payload.full_name || "Formateur");
  setText("instructorCredentialBadge", payload.academic_degree || "Add Academic Degree");

  if (payload.academic_degree) addInstructorToDirectory(state.profile);

  if (db && state.user) {
    try {
      await db.from("profiles").update(payload).eq("id", state.user.id);
    } catch (_) {}
  }

  showMessage(message, "Profile & academic credentials updated.", "success");
}

async function savePaymentSettings(event) {
  event.preventDefault();
  const message = byId("paymentSettingsMessage");
  const payload = {
    preferred_payment_method: byId("settingsPaymentMethod").value,
    payment_account: byId("settingsPaymentAccount").value.trim()
  };
  state.profile = { ...state.profile, ...payload };

  if (db && state.user) {
    try {
      await db.from("profiles").update(payload).eq("id", state.user.id);
    } catch (_) {}
  }

  showMessage(message, "Flouci / D17 payment settings saved.", "success");
}

function renderAllInstructor() {
  renderCourses();
  renderLessons();
  renderAssignments();
  renderEarningsAndWithdrawals();
}


/* =========================================================
   10. STUDENT SERVICES & ORDERS (SUPABASE + LOCAL)
========================================================= */

async function loadStudentDataSafe() {
  const store = loadLocalStore();
  state.services = store.services || state.services || [];
  state.orders = store.orders || [];

  if (!db || !state.user) return;

  try {
    const { data, error } = await db
      .from("services")
      .select("*")
      .eq("provider_id", state.user.id)
      .order("created_at", { ascending: false });
    if (!error && Array.isArray(data)) state.services = data;
  } catch (_) {}

  try {
    const { data, error } = await db
      .from("payments")
      .select("*")
      .or(`buyer_id.eq.${state.user.id},recipient_id.eq.${state.user.id}`)
      .order("created_at", { ascending: false });
    if (!error && Array.isArray(data)) {
      state.orders = data.map((p) => ({
        id: p.id,
        title: p.item_title || p.description || "Item",
        type: p.item_type || "course",
        amount: p.gross_amount ?? p.amount ?? 0,
        method: p.method || "Flouci",
        status: p.status || "confirmed",
        created_at: p.created_at
      }));
    }
  } catch (_) {}
}

async function createService(event) {
  event.preventDefault();
  const message = byId("serviceMessage");
  const title = byId("serviceTitle").value.trim();
  const category = byId("serviceCategory").value;
  const price = Number(byId("servicePrice").value || 0);
  const description = byId("serviceDescription").value.trim();

  if (!title || !category || price <= 0 || !description) {
    showMessage(message, "Please complete all required service fields.", "error");
    return;
  }

  const { commission, net } = calculateSplit(price);
  const newService = {
    id: "srv-" + Date.now(),
    provider_id: state.user?.id || "local",
    provider_name: state.profile?.full_name || "Student Provider",
    title,
    category,
    price,
    platform_commission: commission,
    net_earnings: net,
    description,
    status: "active",
    created_at: new Date().toISOString()
  };

  if (db && state.user) {
    try {
      const { data, error } = await db
        .from("services")
        .insert({
          provider_id: state.user.id,
          provider_name: newService.provider_name,
          title,
          category,
          price,
          description,
          status: "active"
        })
        .select()
        .single();
      if (!error && data) newService.id = data.id;
    } catch (_) {}
  }

  state.services.unshift(newService);
  saveLocalStore({ services: state.services });
  renderStudentWorkspace();
  renderPublicServices();
  event.currentTarget.reset();
  updateServiceCommissionPreview();
  showMessage(
    message,
    `Service published! Net earnings per order: ${formatMoney(net)}.`,
    "success"
  );
}

async function saveStudentProfile(event) {
  event.preventDefault();
  const message = byId("studentProfileMessage");
  const updated = {
    ...state.profile,
    full_name: byId("stProfileName").value.trim() || state.profile?.full_name || "Student",
    major: byId("stProfileMajor").value.trim(),
    skills: byId("stProfileSkills").value.trim(),
    payment_account: byId("stProfilePayment").value.trim()
  };
  state.profile = updated;
  setText("studentDisplayName", updated.full_name);
  setText("welcomeStudentName", updated.full_name);

  if (db && state.user) {
    try {
      await db.from("profiles").update({
        full_name: updated.full_name,
        major: updated.major,
        skills: updated.skills,
        payment_account: updated.payment_account
      }).eq("id", state.user.id);
    } catch (_) {}
  }

  showMessage(message, "Student profile & skills saved.", "success");
}

function renderStudentWorkspace() {
  setText("stStatServices", state.services.length);
  setText("stStatOrders", state.orders.length);

  const earnedGross = state.orders
    .filter((o) => o.type === "service")
    .reduce((sum, o) => sum + Number(o.amount || 0), 0);
  setText("stStatEarnings", formatMoney(calculateSplit(earnedGross).net));

  const listEl = byId("myServicesList");
  if (listEl) {
    listEl.innerHTML = state.services.length
      ? state.services.map((s) => `
          <div class="recent-course-item">
            <strong>${escapeHTML(s.title)}</strong>
            <span>${escapeHTML(s.category)} · ${formatMoney(s.price)} (Net: ${formatMoney(calculateSplit(s.price).net)})</span>
          </div>
        `).join("")
      : `<i class="fa-solid fa-briefcase"></i><p>No services published yet.</p>`;
  }

  const ordersTable = byId("studentOrdersTable");
  if (ordersTable) {
    ordersTable.innerHTML = state.orders.length
      ? state.orders.map((o) => `
          <tr>
            <td>${escapeHTML(o.title)}</td>
            <td>${escapeHTML(o.type)}</td>
            <td>${escapeHTML(o.method)}</td>
            <td>${formatMoney(o.amount)}</td>
            <td><span class="status-badge confirmed">${escapeHTML(o.status)}</span></td>
          </tr>
        `).join("")
      : `<tr><td colspan="5" class="table-empty">No orders or enrollments yet.</td></tr>`;
  }
}


/* =========================================================
   11. CHECKOUT MODAL (FLOUCI / D17 + COMMISSION -> SUPABASE)
========================================================= */

function openCheckoutModal(title, amount, kind = "course", recipientId = null) {
  const modal = byId("checkoutModal");
  if (!modal) return;

  const { gross, commission, net } = calculateSplit(amount);
  state.checkoutItem = {
    title,
    amount: gross,
    commission,
    net,
    kind,
    recipientId: recipientId || null
  };

  setText("checkoutItemTitle", title);
  setText(
    "checkoutItemType",
    kind === "service" ? "Student Service Order" : "Course Enrollment"
  );
  setText("checkoutTotalPrice", formatMoney(gross));
  setText("checkoutCommissionAmount", formatMoney(commission));
  setText("checkoutNetAmount", formatMoney(net));
  setText("checkoutMessage", "");

  modal.hidden = false;
  document.body.classList.add("modal-open");
}

function closeCheckoutModal() {
  const modal = byId("checkoutModal");
  if (modal) modal.hidden = true;
  document.body.classList.remove("modal-open");
}

async function handleCheckoutSubmit(event) {
  event.preventDefault();
  const message = byId("checkoutMessage");
  const method = byId("checkoutPaymentMethod").value;
  const walletOrPhone = byId("checkoutPhoneOrWallet").value.trim();

  if (!state.checkoutItem || !method || !walletOrPhone) {
    showMessage(message, "Please choose payment method and enter your Flouci / D17 details.", "error");
    return;
  }

  const item = state.checkoutItem;
  const createdAt = new Date().toISOString();

  const order = {
    id: "ord-" + Date.now(),
    title: item.title,
    type: item.kind,
    amount: item.amount,
    commission: item.commission,
    net: item.net,
    method,
    wallet_or_phone: walletOrPhone,
    status: "confirmed",
    created_at: createdAt
  };

  const paymentRecord = {
    id: "pay-" + Date.now(),
    buyer_id: state.user?.id || null,
    recipient_id: item.recipientId || state.user?.id || null,
    instructor_id: item.kind === "course" ? (item.recipientId || state.user?.id || null) : null,
    item_type: item.kind,
    item_title: item.title,
    description: `${item.title} (${item.kind})`,
    gross_amount: item.amount,
    commission_rate: PLATFORM_COMMISSION_RATE,
    commission_amount: item.commission,
    net_amount: item.net,
    amount: item.net,
    method,
    wallet_or_phone: walletOrPhone,
    status: "confirmed",
    created_at: createdAt
  };

  if (db && state.user) {
    try {
      const { data, error } = await db
        .from("payments")
        .insert({
          buyer_id: state.user.id,
          recipient_id: item.recipientId || state.user.id,
          instructor_id: item.kind === "course" ? (item.recipientId || state.user.id) : null,
          item_type: item.kind,
          item_title: item.title,
          description: paymentRecord.description,
          gross_amount: item.amount,
          commission_rate: PLATFORM_COMMISSION_RATE,
          commission_amount: item.commission,
          net_amount: item.net,
          amount: item.net,
          method,
          wallet_or_phone: walletOrPhone,
          status: "confirmed"
        })
        .select()
        .single();
      if (!error && data) {
        order.id = data.id;
        paymentRecord.id = data.id;
      }
    } catch (_) {}
  }

  state.orders.unshift(order);
  state.payments.unshift(paymentRecord);

  saveLocalStore({ orders: state.orders, payments: state.payments });
  renderEarningsAndWithdrawals();
  renderStudentWorkspace();

  showMessage(
    message,
    `Recorded via ${method}! Total: ${formatMoney(order.amount)} · UNIVERO Commission: ${formatMoney(order.commission)}.`,
    "success"
  );
  event.currentTarget.reset();
}


/* =========================================================
   12. EVENT LISTENERS & UTILITIES
========================================================= */

function initializeForms() {
  byId("loginForm")?.addEventListener("submit", handleLogin);
  byId("signupForm")?.addEventListener("submit", handleSignup);
  byId("checkoutForm")?.addEventListener("submit", handleCheckoutSubmit);

  byId("createCourseForm")?.addEventListener("submit", createCourse);
  byId("coursePrice")?.addEventListener("input", updateCourseCommissionPreview);

  byId("createServiceForm")?.addEventListener("submit", createService);
  byId("servicePrice")?.addEventListener("input", updateServiceCommissionPreview);

  byId("lessonForm")?.addEventListener("submit", createLesson);
  byId("assignmentForm")?.addEventListener("submit", createAssignment);
  byId("withdrawalForm")?.addEventListener("submit", createWithdrawal);
  byId("instructorProfileForm")?.addEventListener("submit", saveInstructorProfile);
  byId("paymentSettingsForm")?.addEventListener("submit", savePaymentSettings);
  byId("studentProfileForm")?.addEventListener("submit", saveStudentProfile);

  document.addEventListener("click", (event) => {
    const checkoutBtn = event.target.closest("[data-checkout-title]");
    if (checkoutBtn) {
      openCheckoutModal(
        checkoutBtn.dataset.checkoutTitle,
        Number(checkoutBtn.dataset.checkoutPrice || 0),
        checkoutBtn.dataset.checkoutKind || "course",
        checkoutBtn.dataset.checkoutRecipient || null
      );
      return;
    }

    const delCourseBtn = event.target.closest("[data-delete-course]");
    if (delCourseBtn) {
      deleteCourse(delCourseBtn.dataset.deleteCourse);
      return;
    }

    if (event.target.closest('[data-action="create-first-course"]')) {
      showDashboardPanel("createCourse");
    }
  });
}

function setText(id, value) {
  const el = byId(id);
  if (el) el.textContent = value ?? "";
}

function setValue(id, value) {
  const el = byId(id);
  if (el) el.value = value ?? "";
}

function showMessage(element, message, type = "info") {
  if (!element) return;
  element.textContent = message;
  element.className = message ? `form-message ${type}` : "";
  element.setAttribute("role", "status");
}

function setButtonLoading(button, loading, loadingText = "Loading...") {
  if (!button) return;
  if (loading) {
    button.dataset.originalText = button.innerHTML;
    button.disabled = true;
    button.innerHTML = loadingText;
  } else {
    button.disabled = false;
    if (button.dataset.originalText) {
      button.innerHTML = button.dataset.originalText;
      delete button.dataset.originalText;
    }
  }
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[ch]);
}

function formatMoney(value) {
  return `${Number(value || 0).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })} TND`;
}

function formatDate(value) {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString(state.language, {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}

function friendlyError(error) {
  const msg = error?.message || "An unexpected error occurred.";
  if (msg.includes("Invalid login credentials")) return "Incorrect email or password.";
  if (msg.includes("row-level security")) return "Access denied. Check your Supabase policies.";
  if (msg.includes("Failed to fetch")) return "Network error. Check your connection.";
  return msg;
}


/* =========================================================
   13. STARTUP & GLOBALS
========================================================= */

async function initializeUnivero() {
  const store = loadLocalStore();
  if (Array.isArray(store.instructorsDirectory) && store.instructorsDirectory.length) {
    state.instructorsDirectory = store.instructorsDirectory;
  }
  if (Array.isArray(store.services)) state.services = store.services;
  if (Array.isArray(store.orders)) state.orders = store.orders;
  if (Array.isArray(store.payments)) state.payments = store.payments;

  initializeLanguage();
  initializePublicNavigation();
  initializePublicEffects();
  initializeModals();
  initializeDashboardNavigation();
  initializeForms();
  toggleInstructorSignupFields();
  updateCourseCommissionPreview();
  updateServiceCommissionPreview();

  renderPublicInstructorsDirectory();
  renderPublicServices();

  try {
    await loadPublicSupabaseData();
    renderPublicInstructorsDirectory();
    renderPublicServices();
    await initializeAuth();
  } catch (err) {
    console.error("UNIVERO init error:", err);
  }
}

document.addEventListener("DOMContentLoaded", initializeUnivero);

window.openAuthModal = openAuthModal;
window.closeAuthModal = closeAuthModal;
window.switchAuthMode = switchAuthMode;
window.toggleInstructorSignupFields = toggleInstructorSignupFields;
window.openCheckoutModal = openCheckoutModal;
window.closeCheckoutModal = closeCheckoutModal;
window.logoutUser = logoutUser;
window.returnToPublicSite = returnToPublicSite;
window.showDashboardPanel = showDashboardPanel;
window.showStudentPanel = showStudentPanel;
window.deleteCourse = deleteCourse;