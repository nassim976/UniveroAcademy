/* =========================================================
   UNIVERO ACADEMY — COMPLETE JAVASCRIPT V3
   Public Website + Instructor Space + Supabase
   Languages: EN / FR / AR
========================================================= */

"use strict";

/* =========================================================
   1. SUPABASE CONFIGURATION
========================================================= */

const SUPABASE_URL = "https://bwidcbsydufpqxsezhxf.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_iRoZ7NDBtSqUW_eSkYQdSQ_3NjXGgmy";
const SUPABASE_CONFIGURED =
  SUPABASE_URL.startsWith("https://") &&
  !SUPABASE_URL.includes("YOUR_") &&
  SUPABASE_ANON_KEY.length > 20 &&
  !SUPABASE_ANON_KEY.includes("YOUR_");

const db = SUPABASE_CONFIGURED && window.supabase
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;


/* =========================================================
   2. GLOBAL STATE
========================================================= */

const state = {
  user: null,
  profile: null,
  courses: [],
  lessons: [],
  assignments: [],
  withdrawals: [],
  payments: [],
  students: [],
  language: "en",
  loading: false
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
    nav_categories: "Categories",
    nav_languages: "Languages",
    nav_instructors: "Instructors",
    nav_about: "About Us",
    login: "Log In",
    signup: "Get Started",
    hero_tag: "YOUR FUTURE STARTS HERE",
    hero_title: "Learn New Skills. Build Your Future.",
    hero_description: "Discover professional courses, learn from experienced instructors and develop the skills that open doors to new opportunities.",
    explore_courses: "Explore Courses",
    become_instructor: "Become an Instructor",
    hero_trust: "Learn without limits",
    hero_trust_sub: "Skills for your next opportunity",
    card_learning: "Smart Learning",
    card_learning_sub: "Learn at your own pace",
    card_skills: "Build Your Skills",
    card_skills_sub: "Grow professionally",
    category_label: "EXPLORE LEARNING",
    category_title: "Explore Our Categories",
    category_description: "Discover the knowledge and skills you need to move forward.",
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
    courses_description: "Discover courses designed to help you develop real-world skills.",
    coming_soon: "Coming Soon",
    all_courses: "Explore All Courses",
    paths_label: "YOUR LEARNING JOURNEY",
    paths_title: "Structured Learning Paths",
    paths_description: "Follow organized learning journeys, from beginner foundations to advanced skills.",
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
    instructor_title: "Share Your Knowledge. Inspire The Future.",
    instructor_description: "Join UNIVERO Academy as an instructor. Share your expertise, create professional courses and reach learners around the world.",
    benefit_1: "Create and manage your courses",
    benefit_2: "Build your professional profile",
    benefit_3: "Submit qualifications for verification",
    benefit_4: "Earn from your expertise",
    join_instructor: "Become an Instructor",
    instructor_login: "Instructor Login",
    verified_teachers: "Verified Instructors",
    why_label: "WHY UNIVERO",
    why_title: "Learning That Moves You Forward",
    why_description: "More than courses. A place to develop your potential.",
    feature_1_title: "Verified Instructors",
    feature_1_desc: "Learn from instructors whose qualifications and experience are reviewed.",
    feature_2_title: "Flexible Learning",
    feature_2_desc: "Learn online and develop skills at your own pace.",
    feature_3_title: "Career Development",
    feature_3_desc: "Build practical skills that support your professional future.",
    feature_4_title: "Global Community",
    feature_4_desc: "Connect with instructors and learners from different countries.",
    cta_label: "YOUR JOURNEY STARTS TODAY",
    cta_title: "Invest in Yourself. Build Your Future.",
    cta_description: "Take the next step towards your professional goals.",
    cta_button: "Join UNIVERO Academy",
    footer_description: "Empowering people through education, professional skills and lifelong learning.",
    footer_platform: "Platform",
    footer_support: "Support",
    footer_tagline: "Learn. Grow. Become."
  },

  fr: {
    nav_home: "Accueil",
    nav_courses: "Cours",
    nav_categories: "Catégories",
    nav_languages: "Langues",
    nav_instructors: "Formateurs",
    nav_about: "À propos",
    login: "Connexion",
    signup: "Commencer",
    hero_tag: "VOTRE AVENIR COMMENCE ICI",
    hero_title: "Apprenez de nouvelles compétences. Construisez votre avenir.",
    hero_description: "Découvrez des cours professionnels, apprenez avec des formateurs expérimentés et développez vos compétences.",
    explore_courses: "Explorer les cours",
    become_instructor: "Devenir formateur",
    hero_trust: "Apprendre sans limites",
    hero_trust_sub: "Des compétences pour vos opportunités",
    card_learning: "Apprentissage intelligent",
    card_learning_sub: "Apprenez à votre rythme",
    card_skills: "Développez vos compétences",
    card_skills_sub: "Évoluez professionnellement",
    category_label: "EXPLOREZ L'APPRENTISSAGE",
    category_title: "Explorez nos catégories",
    category_description: "Découvrez les connaissances et compétences nécessaires pour avancer.",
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
    courses_description: "Des cours pour développer des compétences pratiques.",
    coming_soon: "Bientôt disponible",
    all_courses: "Explorer tous les cours",
    paths_label: "VOTRE PARCOURS",
    paths_title: "Parcours d'apprentissage structurés",
    paths_description: "Suivez des parcours organisés, des bases jusqu'aux compétences avancées.",
    lang_center_label: "CENTRE DE LANGUES UNIVERO",
    lang_center_title: "Apprenez des langues. Connectez-vous au monde.",
    lang_center_description: "Ressources linguistiques organisées selon les niveaux CECR, de A1 à C2.",
    resources_label: "APPRENEZ DE SOURCES FIABLES",
    resources_title: "Ressources et plateformes éducatives",
    resources_description: "Découvrez des sites externes, documentations officielles et ressources gratuites.",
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
    instructor_title: "Partagez vos connaissances. Inspirez l'avenir.",
    instructor_description: "Rejoignez UNIVERO Academy comme formateur et partagez votre expertise.",
    benefit_1: "Créer et gérer vos cours",
    benefit_2: "Développer votre profil professionnel",
    benefit_3: "Soumettre vos qualifications",
    benefit_4: "Gagner grâce à votre expertise",
    join_instructor: "Devenir formateur",
    instructor_login: "Connexion formateur",
    verified_teachers: "Formateurs vérifiés",
    why_label: "POURQUOI UNIVERO",
    why_title: "Un apprentissage qui vous fait avancer",
    why_description: "Plus que des cours : un espace pour développer votre potentiel.",
    feature_1_title: "Formateurs vérifiés",
    feature_1_desc: "Apprenez auprès de formateurs dont les qualifications sont examinées.",
    feature_2_title: "Apprentissage flexible",
    feature_2_desc: "Apprenez en ligne à votre propre rythme.",
    feature_3_title: "Développement professionnel",
    feature_3_desc: "Développez des compétences utiles pour votre carrière.",
    feature_4_title: "Communauté mondiale",
    feature_4_desc: "Connectez-vous avec des apprenants de différents pays.",
    cta_label: "VOTRE PARCOURS COMMENCE AUJOURD'HUI",
    cta_title: "Investissez en vous. Construisez votre avenir.",
    cta_description: "Faites le prochain pas vers vos objectifs professionnels.",
    cta_button: "Rejoindre UNIVERO Academy",
    footer_description: "Donner à chacun les moyens de réussir grâce à l'éducation et aux compétences.",
    footer_platform: "Plateforme",
    footer_support: "Assistance",
    footer_tagline: "Apprendre. Évoluer. Réussir."
  },

  ar: {
    nav_home: "الرئيسية",
    nav_courses: "الدورات",
    nav_categories: "التصنيفات",
    nav_languages: "اللغات",
    nav_instructors: "المدربون",
    nav_about: "من نحن",
    login: "تسجيل الدخول",
    signup: "ابدأ الآن",
    hero_tag: "مستقبلك يبدأ من هنا",
    hero_title: "تعلم مهارات جديدة. ابنِ مستقبلك.",
    hero_description: "اكتشف دورات احترافية وتعلم من مدربين ذوي خبرة وطوّر مهاراتك لفتح آفاق جديدة.",
    explore_courses: "استكشف الدورات",
    become_instructor: "كن مدربًا",
    hero_trust: "تعلم بلا حدود",
    hero_trust_sub: "مهارات لفرصك القادمة",
    card_learning: "تعلم ذكي",
    card_learning_sub: "تعلم حسب وتيرتك",
    card_skills: "طوّر مهاراتك",
    card_skills_sub: "تقدم مهنيًا",
    category_label: "اكتشف التعلم",
    category_title: "استكشف تصنيفاتنا",
    category_description: "اكتشف المعارف والمهارات التي تحتاجها للتقدم.",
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
    courses_description: "دورات تساعدك على اكتساب مهارات عملية.",
    coming_soon: "قريبًا",
    all_courses: "استكشف جميع الدورات",
    paths_label: "رحلتك التعليمية",
    paths_title: "مسارات تعلم منظمة",
    paths_description: "اتبع رحلات تعلم منظمة من الأساسيات حتى المهارات المتقدمة.",
    lang_center_label: "مركز اللغات في UNIVERO",
    lang_center_title: "تعلم اللغات. تواصل مع العالم.",
    lang_center_description: "مصادر تعلم اللغات المنظمة حسب مستويات CEFR من A1 إلى C2.",
    resources_label: "تعلم من مصادر موثوقة",
    resources_title: "مصادر ومنصات تعليمية",
    resources_description: "استكشف مواقع تعلم خارجية وتوثيقات رسمية ومواد مجانية.",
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
    instructor_title: "شارك معرفتك. ألهم المستقبل.",
    instructor_description: "انضم إلى UNIVERO Academy كمدرب وشارك خبرتك وأنشئ دورات احترافية.",
    benefit_1: "إنشاء وإدارة دوراتك",
    benefit_2: "بناء ملفك المهني",
    benefit_3: "تقديم مؤهلاتك للتحقق",
    benefit_4: "تحقيق دخل من خبرتك",
    join_instructor: "انضم كمدرب",
    instructor_login: "دخول المدربين",
    verified_teachers: "مدربون معتمدون",
    why_label: "لماذا UNIVERO",
    why_title: "تعلم يدفعك إلى الأمام",
    why_description: "أكثر من مجرد دورات، مساحة لتطوير قدراتك.",
    feature_1_title: "مدربون موثوقون",
    feature_1_desc: "تعلم مع مدربين تتم مراجعة مؤهلاتهم وخبراتهم.",
    feature_2_title: "تعلم مرن",
    feature_2_desc: "تعلم عبر الإنترنت وبالوتيرة التي تناسبك.",
    feature_3_title: "التطوير المهني",
    feature_3_desc: "اكتسب مهارات عملية تدعم مستقبلك المهني.",
    feature_4_title: "مجتمع عالمي",
    feature_4_desc: "تواصل مع مدربين ومتعلمين من مختلف البلدان.",
    cta_label: "رحلتك تبدأ اليوم",
    cta_title: "استثمر في نفسك وابنِ مستقبلك.",
    cta_description: "اتخذ الخطوة التالية نحو أهدافك المهنية.",
    cta_button: "انضم إلى UNIVERO Academy",
    footer_description: "تمكين الأفراد من خلال التعليم والمهارات المهنية والتعلم المستمر.",
    footer_platform: "المنصة",
    footer_support: "الدعم",
    footer_tagline: "تعلم. تطور. حقق."
  }
};


/* =========================================================
   4. LANGUAGE SYSTEM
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

  $$("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    const translated = translations[language][key];

    if (translated) {
      const icon = element.querySelector("i");
      if (icon) {
        element.textContent = translated + " ";
        element.appendChild(icon);
      } else {
        element.textContent = translated;
      }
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

  byId("languageSelect")?.addEventListener("change", event => {
    applyLanguage(event.target.value);
  });
}


/* =========================================================
   5. PUBLIC WEBSITE NAVIGATION
========================================================= */

function initializePublicNavigation() {
  const toggle = byId("menuToggle");
  const menu = byId("navMenu");

  toggle?.addEventListener("click", () => {
    const isOpen = menu?.classList.toggle("active");
    toggle.setAttribute("aria-expanded", String(Boolean(isOpen)));

    const icon = toggle.querySelector("i");
    if (icon) {
      icon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
    }
  });

  $$("#navMenu a").forEach(link => {
    link.addEventListener("click", () => {
      menu?.classList.remove("active");
      toggle?.setAttribute("aria-expanded", "false");

      const icon = toggle?.querySelector("i");
      if (icon) icon.className = "fa-solid fa-bars";
    });
  });

  document.addEventListener("click", event => {
    if (!menu || !toggle) return;

    if (!menu.contains(event.target) && !toggle.contains(event.target)) {
      menu.classList.remove("active");
      toggle.setAttribute("aria-expanded", "false");

      const icon = toggle.querySelector("i");
      if (icon) icon.className = "fa-solid fa-bars";
    }
  });
}


/* =========================================================
   6. PUBLIC WEBSITE EFFECTS
========================================================= */

function initializePublicEffects() {
  const year = byId("currentYear");
  if (year) year.textContent = new Date().getFullYear();

  window.addEventListener("scroll", () => {
    const header = $(".header");
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 30);
    }
  }, { passive: true });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    $$(".section, .course-card, .feature-card, .category-card")
      .forEach(element => observer.observe(element));
  }

  $$('a[href="#"]').forEach(link => {
    link.addEventListener("click", event => event.preventDefault());
  });
}


/* =========================================================
   7. INSTRUCTOR APPLICATION
========================================================= */

function openInstructorApplication() {
  const section = byId("instructorApplication");
  if (!section) return;

  section.hidden = false;
  section.scrollIntoView({ behavior: "smooth", block: "start" });
}

function closeInstructorApplication() {
  const section = byId("instructorApplication");
  const form = byId("instructorApplicationForm");

  if (section) section.hidden = true;
  form?.reset();
}

function isValidHttpUrl(value) {
  if (!value) return true;
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch (_) {
    return false;
  }
}

async function submitInstructorApplication(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const message = byId("applicationMessage");
  const submitButton = form.querySelector('[type="submit"]');

  const payload = {
    full_name: byId("appFullName").value.trim(),
    email: byId("appEmail").value.trim().toLowerCase(),
    country: byId("appCountry").value.trim(),
    phone: byId("appPhone").value.trim(),
    specialization: byId("appSpecialization").value,
    experience: byId("appExperience").value,
    bio: byId("appBio").value.trim(),
    qualifications: byId("appQualifications").value.trim(),
    portfolio: byId("appPortfolio").value.trim(),
    status: "pending"
  };

  if (!payload.full_name || !payload.email ||
      !payload.country || !payload.specialization || !payload.bio) {
    showMessage(message, "Please complete all required fields.", "error");
    return;
  }

  if (!isValidHttpUrl(payload.portfolio)) {
    showMessage(message, "Please enter a valid http:// or https:// portfolio URL.", "error");
    return;
  }

  if (!db) {
    showMessage(
      message,
      "Supabase is not configured yet. Connect Supabase to submit applications.",
      "error"
    );
    return;
  }

  setButtonLoading(submitButton, true, "Submitting...");

  try {
    const { error } = await db
      .from("instructor_applications")
      .insert(payload);

    if (error) throw error;

    form.reset();

    showMessage(
      message,
      "Your application has been submitted successfully. It is awaiting review.",
      "success"
    );
  } catch (error) {
    console.error(error);
    showMessage(message, friendlyError(error), "error");
  } finally {
    setButtonLoading(submitButton, false);
  }
}


/* =========================================================
   8. LOGIN MODAL
========================================================= */

function openInstructorLogin(event) {
  event?.preventDefault();

  const modal = byId("instructorLoginModal");
  if (modal) {
    modal.hidden = false;
    document.body.classList.add("modal-open");
    setTimeout(() => byId("loginEmail")?.focus(), 100);
  }
}

function closeInstructorLogin() {
  const modal = byId("instructorLoginModal");

  if (modal) modal.hidden = true;
  document.body.classList.remove("modal-open");
}

function initializeLoginModal() {
  const modal = byId("instructorLoginModal");

  modal?.addEventListener("click", event => {
    if (event.target === modal) closeInstructorLogin();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeInstructorLogin();
      $(".dashboard-layout")?.classList.remove("sidebar-open");
    }
  });
}


/* =========================================================
   9. SUPABASE AUTHENTICATION
========================================================= */

async function loginInstructor(event) {
  event.preventDefault();

  const email = byId("loginEmail").value.trim().toLowerCase();
  const password = byId("loginPassword").value;
  const message = byId("loginMessage");
  const button = event.currentTarget.querySelector('[type="submit"]');

  if (!db) {
    showMessage(message, "Supabase is not configured yet.", "error");
    return;
  }

  setButtonLoading(button, true, "Signing in...");

  try {
    const { data, error } = await db.auth.signInWithPassword({
      email,
      password
    });

    if (error) throw error;

    await loadInstructorWorkspace(data.user);

    closeInstructorLogin();
    byId("instructorLoginForm").reset();
    showMessage(message, "", "info");
  } catch (error) {
    console.error(error);
    showMessage(message, friendlyError(error), "error");
  } finally {
    setButtonLoading(button, false);
  }
}

async function loadInstructorWorkspace(user) {
  if (!db || !user) return;

  const { data: profile, error } = await db
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (error) throw error;

  if (profile.role !== "instructor" && profile.role !== "admin") {
    await db.auth.signOut();
    throw new Error("This account does not have instructor access.");
  }

  state.user = user;
  state.profile = profile;

  openDashboard(profile);

  await Promise.all([
    loadCourses(),
    loadLessons(),
    loadAssignments(),
    loadWithdrawals(),
    loadPayments()
  ]);

  await loadStudents();
  renderAll();
}

function openDashboard(profile) {
  const publicSite = byId("publicWebsite");
  const dashboard = byId("instructorDashboard");

  if (publicSite) publicSite.hidden = true;
  if (dashboard) dashboard.hidden = false;
  if (byId("instructorApplication")) {
    byId("instructorApplication").hidden = true;
  }

  const name = profile.full_name || "Instructor";

  setText("instructorDisplayName", name);
  setText("welcomeInstructorName", name);
  setText("instructorAvatar", name.trim().charAt(0).toUpperCase() || "I");

  setValue("profileName", name);
  setValue("profileTitle", profile.professional_title || "");
  setValue("profileEmail", state.user?.email || "");
  setValue("profileCountry", profile.country || "");
  setValue("profileBio", profile.bio || "");
  setValue("profileExpertise", profile.expertise || "");
  setValue("profilePortfolio", profile.portfolio || "");

  setValue("settingsPaymentMethod", profile.preferred_payment_method || "");
  setValue("settingsPaymentAccount", profile.payment_account || "");

  setText(
    "accountInformation",
    `Email: ${state.user?.email || ""} | Role: ${profile.role || "instructor"}`
  );

  showDashboardPanel("overview");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function logoutInstructor() {
  if (db) {
    const { error } = await db.auth.signOut();
    if (error) console.error(error);
  }

  state.user = null;
  state.profile = null;
  state.courses = [];
  state.lessons = [];
  state.assignments = [];
  state.withdrawals = [];
  state.payments = [];
  state.students = [];

  byId("instructorDashboard").hidden = true;
  byId("publicWebsite").hidden = false;

  closeInstructorLogin();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function initializeAuth() {
  if (!db) {
    console.warn("UNIVERO: Supabase is not configured.");
    return;
  }

  const { data, error } = await db.auth.getSession();

  if (error) {
    console.error(error);
    return;
  }

  if (data.session?.user) {
    try {
      await loadInstructorWorkspace(data.session.user);
    } catch (error) {
      console.error("Session restoration failed:", error);
      await db.auth.signOut();
    }
  }

  db.auth.onAuthStateChange((event, session) => {
    if (event === "SIGNED_OUT" || !session) {
      state.user = null;
      state.profile = null;
      byId("instructorDashboard").hidden = true;
      byId("publicWebsite").hidden = false;
    }
  });
}


/* =========================================================
   10. DASHBOARD NAVIGATION
========================================================= */

function showDashboardPanel(panelName) {
  $$(".dashboard-panel").forEach(panel => {
    panel.classList.remove("active");
  });

  const panel = byId("panel-" + panelName);
  if (panel) panel.classList.add("active");

  $$(".dashboard-nav-item").forEach(button => {
    button.classList.toggle("active", button.dataset.panel === panelName);
  });

  $(".dashboard-layout")?.classList.remove("sidebar-open");

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function initializeDashboardNavigation() {
  $$(".dashboard-nav-item").forEach(button => {
    button.addEventListener("click", () => {
      showDashboardPanel(button.dataset.panel);
    });
  });

  byId("dashboardMenuToggle")?.addEventListener("click", () => {
    $(".dashboard-layout")?.classList.toggle("sidebar-open");
  });
}


/* =========================================================
   11. DATABASE HELPERS
========================================================= */

function requireInstructor() {
  if (!db || !state.user) {
    throw new Error("Please log in with your instructor account.");
  }

  return state.user.id;
}

async function fetchOwned(table, orderColumn = "created_at") {
  const instructorId = requireInstructor();

  const { data, error } = await db
    .from(table)
    .select("*")
    .eq("instructor_id", instructorId)
    .order(orderColumn, { ascending: false });

  if (error) throw error;
  return data || [];
}

async function insertOwned(table, payload) {
  const instructorId = requireInstructor();

  const { data, error } = await db
    .from(table)
    .insert({
      ...payload,
      instructor_id: instructorId
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

async function deleteOwned(table, id) {
  const instructorId = requireInstructor();

  const { error } = await db
    .from(table)
    .delete()
    .eq("id", id)
    .eq("instructor_id", instructorId);

  if (error) throw error;
}


/* =========================================================
   12. COURSES
========================================================= */

async function loadCourses() {
  state.courses = await fetchOwned("courses");
}

async function createCourse(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const message = byId("courseMessage");
  const button = form.querySelector('[type="submit"]');

  const imageUrl = byId("courseImage").value.trim();

  const payload = {
    title: byId("courseTitle").value.trim(),
    category: byId("courseCategory").value,
    level: byId("courseLevel").value,
    language: byId("courseLanguage").value,
    price: Number(byId("coursePrice").value || 0),
    description: byId("courseDescription").value.trim(),
    image_url: imageUrl || null,
    requirements: byId("courseRequirements").value.trim(),
    objectives: byId("courseObjectives").value.trim(),
    status: "draft"
  };

  if (!payload.title || !payload.category ||
      !payload.level || !payload.description) {
    showMessage(message, "Please complete all required fields.", "error");
    return;
  }

  if (!isValidHttpUrl(imageUrl)) {
    showMessage(message, "Please enter a valid http:// or https:// image URL.", "error");
    return;
  }

  setButtonLoading(button, true, "Saving...");

  try {
    await insertOwned("courses", payload);
    await loadCourses();
    renderCourses();

    form.reset();
    showMessage(message, "Course saved successfully.", "success");
  } catch (error) {
    console.error(error);
    showMessage(message, friendlyError(error), "error");
  } finally {
    setButtonLoading(button, false);
  }
}

async function deleteCourse(id) {
  if (!confirm("Are you sure you want to delete this course?")) return;

  try {
    await deleteOwned("courses", id);
    state.lessons = state.lessons.filter(item => String(item.course_id) !== String(id));
    state.assignments = state.assignments.filter(item => String(item.course_id) !== String(id));
    await Promise.all([loadCourses(), loadLessons(), loadAssignments()]);
    renderAll();
  } catch (error) {
    console.error(error);
    alert(friendlyError(error));
  }
}

function renderCourses() {
  const table = byId("instructorCoursesTable");
  const recent = byId("recentCoursesList");

  if (!table || !recent) return;

  setText("statCourses", state.courses.length);
  setText("courseCountLabel", `${state.courses.length} courses`);

  if (!state.courses.length) {
    table.innerHTML = `
      <tr><td colspan="5" class="table-empty">No courses created yet.</td></tr>
    `;

    recent.innerHTML = `
      <i class="fa-solid fa-book-open"></i>
      <p>You haven't created any courses yet.</p>
      <button type="button" class="outline-btn" data-action="create-first-course">
        Create Your First Course
      </button>
    `;

    updateCourseSelects();
    return;
  }

  table.innerHTML = state.courses.map(course => `
    <tr>
      <td>${escapeHTML(course.title)}</td>
      <td>${escapeHTML(course.category)}</td>
      <td>${escapeHTML(course.level)}</td>
      <td><span class="status-badge ${escapeHTML(course.status)}">${escapeHTML(course.status)}</span></td>
      <td>
        <button type="button" class="text-btn" data-delete-course="${escapeHTML(course.id)}">
          Delete
        </button>
      </td>
    </tr>
  `).join("");

  recent.innerHTML = state.courses.slice(0, 3).map(course => `
    <div class="recent-course-item">
      <strong>${escapeHTML(course.title)}</strong>
      <span>${escapeHTML(course.category)} · ${escapeHTML(course.status)}</span>
    </div>
  `).join("");

  updateCourseSelects();
}

function updateCourseSelects() {
  ["lessonCourse", "assignmentCourse"].forEach(id => {
    const select = byId(id);
    if (!select) return;

    const previous = select.value;

    select.innerHTML = '<option value="">Select Course</option>';

    state.courses.forEach(course => {
      const option = document.createElement("option");
      option.value = course.id;
      option.textContent = course.title;
      select.appendChild(option);
    });

    if (state.courses.some(course => String(course.id) === previous)) {
      select.value = previous;
    }
  });
}


/* =========================================================
   13. LESSONS
========================================================= */

async function loadLessons() {
  state.lessons = await fetchOwned("lessons");
}

async function createLesson(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const message = byId("lessonMessage");
  const button = form.querySelector('[type="submit"]');

  const payload = {
    course_id: byId("lessonCourse").value,
    title: byId("lessonTitle").value.trim(),
    type: byId("lessonType").value,
    content: byId("lessonContent").value.trim()
  };

  if (!payload.course_id || !payload.title) {
    showMessage(message, "Choose a course and enter a lesson title.", "error");
    return;
  }

  setButtonLoading(button, true, "Adding...");

  try {
    await insertOwned("lessons", payload);
    await loadLessons();
    renderLessons();

    form.reset();
    showMessage(message, "Lesson added successfully.", "success");
  } catch (error) {
    console.error(error);
    showMessage(message, friendlyError(error), "error");
  } finally {
    setButtonLoading(button, false);
  }
}

function renderLessons() {
  const container = byId("lessonsList");
  if (!container) return;

  if (!state.lessons.length) {
    container.innerHTML = `
      <i class="fa-solid fa-video"></i>
      <p>No lessons added yet.</p>
    `;
    return;
  }

  container.innerHTML = state.lessons.map(lesson => {
    const course = state.courses.find(
      item => String(item.id) === String(lesson.course_id)
    );

    return `
      <div class="recent-course-item">
        <strong>${escapeHTML(lesson.title)}</strong>
        <span>${escapeHTML(course?.title || "Course")} · ${escapeHTML(lesson.type)}</span>
      </div>
    `;
  }).join("");
}


/* =========================================================
   14. ASSIGNMENTS & QUIZZES
========================================================= */

async function loadAssignments() {
  state.assignments = await fetchOwned("assignments");
}

async function createAssignment(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const message = byId("assignmentMessage");
  const button = form.querySelector('[type="submit"]');

  const payload = {
    course_id: byId("assignmentCourse").value,
    title: byId("assignmentTitle").value.trim(),
    type: byId("assignmentType").value,
    description: byId("assignmentDescription").value.trim()
  };

  if (!payload.course_id || !payload.title) {
    showMessage(message, "Choose a course and enter a title.", "error");
    return;
  }

  setButtonLoading(button, true, "Creating...");

  try {
    await insertOwned("assignments", payload);
    await loadAssignments();
    renderAssignments();

    form.reset();
    showMessage(message, "Activity created successfully.", "success");
  } catch (error) {
    console.error(error);
    showMessage(message, friendlyError(error), "error");
  } finally {
    setButtonLoading(button, false);
  }
}

function renderAssignments() {
  const container = byId("assignmentsList");
  if (!container) return;

  if (!state.assignments.length) {
    container.innerHTML = `
      <i class="fa-solid fa-clipboard-check"></i>
      <p>No activities created yet.</p>
    `;
    return;
  }

  container.innerHTML = state.assignments.map(item => `
    <div class="recent-course-item">
      <strong>${escapeHTML(item.title)}</strong>
      <span>${escapeHTML(item.type)}</span>
    </div>
  `).join("");
}


/* =========================================================
   15. STUDENTS
========================================================= */

async function loadStudents() {
  requireInstructor();

  const courseIds = state.courses.map(course => course.id);
  if (!courseIds.length) {
    state.students = [];
    return;
  }

  const { data, error } = await db
    .from("enrollments")
    .select(`
      id,
      progress,
      status,
      course_id,
      profiles:student_id (
        full_name,
        email
      )
    `)
    .in("course_id", courseIds);

  if (error) {
    console.warn("Student records are unavailable:", error.message);
    state.students = [];
    return;
  }

  state.students = data || [];
}

function renderStudents() {
  const table = byId("studentsTable");
  if (!table) return;

  if (!state.students.length) {
    table.innerHTML = `
      <tr><td colspan="5" class="table-empty">
        No student records available yet.
      </td></tr>
    `;
    setText("statStudents", "0");
    return;
  }

  table.innerHTML = state.students.map(student => {
    const course = state.courses.find(
      item => String(item.id) === String(student.course_id)
    );

    return `
      <tr>
        <td>${escapeHTML(student.profiles?.full_name || "Student")}</td>
        <td>${escapeHTML(student.profiles?.email || "")}</td>
        <td>${escapeHTML(course?.title || "Course")}</td>
        <td>${Number(student.progress || 0)}%</td>
        <td>${escapeHTML(student.status || "Active")}</td>
      </tr>
    `;
  }).join("");

  setText("statStudents", state.students.length);
}


/* =========================================================
   16. PAYMENTS & EARNINGS
========================================================= */

async function loadPayments() {
  state.payments = await fetchOwned("payments");
}

function renderPayments() {
  const table = byId("paymentHistoryTable");
  if (!table) return;

  const confirmed = state.payments.filter(
    payment => payment.status === "confirmed" || payment.status === "paid"
  );

  const pending = state.payments.filter(
    payment => payment.status === "pending"
  );

  const total = confirmed.reduce(
    (sum, payment) => sum + Number(payment.amount || 0), 0
  );

  const pendingTotal = pending.reduce(
    (sum, payment) => sum + Number(payment.amount || 0), 0
  );

  const withdrawn = state.withdrawals
    .filter(item => item.status === "approved" || item.status === "paid")
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const available = Math.max(0, total - withdrawn);

  setText("totalEarnings", formatMoney(total));
  setText("availableBalance", formatMoney(available));
  setText("pendingPayments", formatMoney(pendingTotal));
  setText("statEarnings", formatMoney(total));

  if (!state.payments.length) {
    table.innerHTML = `
      <tr><td colspan="4" class="table-empty">
        No confirmed payment records yet.
      </td></tr>
    `;
    return;
  }

  table.innerHTML = state.payments.map(payment => `
    <tr>
      <td>${formatDate(payment.created_at)}</td>
      <td>${escapeHTML(payment.description || "Course payment")}</td>
      <td>${formatMoney(payment.amount)}</td>
      <td>${escapeHTML(payment.status)}</td>
    </tr>
  `).join("");
}


/* =========================================================
   17. WITHDRAWALS
========================================================= */

async function loadWithdrawals() {
  state.withdrawals = await fetchOwned("withdrawals");
}

async function createWithdrawal(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const message = byId("withdrawalMessage");
  const button = form.querySelector('[type="submit"]');

  const amount = Number(byId("withdrawalAmount").value);
  const method = byId("withdrawalMethod").value;
  const account = byId("withdrawalAccount").value.trim();

  if (!Number.isFinite(amount) || amount <= 0 || !method || !account) {
    showMessage(message, "Please enter valid withdrawal details.", "error");
    return;
  }

  setButtonLoading(button, true, "Submitting...");

  try {
    const confirmed = state.payments
      .filter(item => item.status === "confirmed" || item.status === "paid")
      .reduce((sum, item) => sum + Number(item.amount || 0), 0);

    const alreadyWithdrawn = state.withdrawals
      .filter(item => ["pending", "approved", "paid"].includes(item.status))
      .reduce((sum, item) => sum + Number(item.amount || 0), 0);

    const available = Math.max(0, confirmed - alreadyWithdrawn);

    if (amount > available) {
      throw new Error("The requested amount exceeds your available balance.");
    }

    await insertOwned("withdrawals", {
      amount,
      method,
      account_details: account,
      status: "pending"
    });

    await loadWithdrawals();
    renderWithdrawals();
    renderPayments();

    form.reset();

    showMessage(
      message,
      "Your withdrawal request has been submitted for administrative review.",
      "success"
    );
  } catch (error) {
    console.error(error);
    showMessage(message, friendlyError(error), "error");
  } finally {
    setButtonLoading(button, false);
  }
}

function renderWithdrawals() {
  const table = byId("withdrawalsTable");
  if (!table) return;

  if (!state.withdrawals.length) {
    table.innerHTML = `
      <tr><td colspan="4" class="table-empty">
        No withdrawal requests yet.
      </td></tr>
    `;
    return;
  }

  table.innerHTML = state.withdrawals.map(item => `
    <tr>
      <td>${formatDate(item.created_at)}</td>
      <td>${formatMoney(item.amount)}</td>
      <td>${escapeHTML(item.method)}</td>
      <td>${escapeHTML(item.status)}</td>
    </tr>
  `).join("");
}


/* =========================================================
   18. INSTRUCTOR PROFILE
========================================================= */

async function saveInstructorProfile(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const message = byId("profileMessage");
  const button = form.querySelector('[type="submit"]');

  const portfolio = byId("profilePortfolio").value.trim();
  if (!isValidHttpUrl(portfolio)) {
    showMessage(message, "Please enter a valid http:// or https:// portfolio URL.", "error");
    return;
  }

  try {
    requireInstructor();
    setButtonLoading(button, true, "Saving...");

    const payload = {
      full_name: byId("profileName").value.trim(),
      professional_title: byId("profileTitle").value.trim(),
      country: byId("profileCountry").value.trim(),
      bio: byId("profileBio").value.trim(),
      expertise: byId("profileExpertise").value.trim(),
      portfolio
    };

    const { error } = await db
      .from("profiles")
      .update(payload)
      .eq("id", state.user.id);

    if (error) throw error;

    state.profile = { ...state.profile, ...payload };

    setText("instructorDisplayName", payload.full_name || "Instructor");
    setText("welcomeInstructorName", payload.full_name || "Instructor");
    setText(
      "instructorAvatar",
      (payload.full_name || "I").charAt(0).toUpperCase() || "I"
    );

    showMessage(message, "Profile updated successfully.", "success");
  } catch (error) {
    console.error(error);
    showMessage(message, friendlyError(error), "error");
  } finally {
    setButtonLoading(button, false);
  }
}


/* =========================================================
   19. CERTIFICATE UPLOAD
========================================================= */

async function uploadInstructorCertificates() {
  const input = byId("profileCertificates");
  const files = [...(input?.files || [])];

  if (!files.length) return;

  requireInstructor();

  const allowedTypes = [
    "application/pdf",
    "image/jpeg",
    "image/png"
  ];

  for (const file of files) {
    if (!allowedTypes.includes(file.type)) {
      throw new Error("Only PDF, JPG and PNG files are allowed.");
    }

    if (file.size > 5 * 1024 * 1024) {
      throw new Error("Each certificate must be smaller than 5 MB.");
    }

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const path = `${state.user.id}/${Date.now()}-${safeName}`;

    const { error } = await db.storage
      .from("instructor-certificates")
      .upload(path, file, {
        upsert: false,
        contentType: file.type
      });

    if (error) throw error;
  }
}


/* =========================================================
   20. PAYMENT SETTINGS
========================================================= */

async function savePaymentSettings(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const message = byId("paymentSettingsMessage");
  const button = form.querySelector('[type="submit"]');

  try {
    requireInstructor();
    setButtonLoading(button, true, "Saving...");

    const payload = {
      preferred_payment_method: byId("settingsPaymentMethod").value,
      payment_account: byId("settingsPaymentAccount").value.trim()
    };

    const { error } = await db
      .from("profiles")
      .update(payload)
      .eq("id", state.user.id);

    if (error) throw error;

    state.profile = { ...state.profile, ...payload };

    showMessage(message, "Payment settings saved successfully.", "success");
  } catch (error) {
    console.error(error);
    showMessage(message, friendlyError(error), "error");
  } finally {
    setButtonLoading(button, false);
  }
}


/* =========================================================
   21. DASHBOARD RENDERING
========================================================= */

function renderAll() {
  renderCourses();
  renderLessons();
  renderAssignments();
  renderStudents();
  renderWithdrawals();
  renderPayments();
}


/* =========================================================
   22. EVENT LISTENERS
========================================================= */

function initializeForms() {
  byId("instructorApplicationForm")
    ?.addEventListener("submit", submitInstructorApplication);

  byId("instructorLoginForm")
    ?.addEventListener("submit", loginInstructor);

  byId("createCourseForm")
    ?.addEventListener("submit", createCourse);

  byId("lessonForm")
    ?.addEventListener("submit", createLesson);

  byId("assignmentForm")
    ?.addEventListener("submit", createAssignment);

  byId("withdrawalForm")
    ?.addEventListener("submit", createWithdrawal);

  byId("instructorProfileForm")
    ?.addEventListener("submit", saveInstructorProfile);

  byId("paymentSettingsForm")
    ?.addEventListener("submit", savePaymentSettings);

  byId("profileCertificates")
    ?.addEventListener("change", async () => {
      const message = byId("profileMessage");

      try {
        await uploadInstructorCertificates();
        showMessage(message, "Certificates uploaded successfully.", "success");
      } catch (error) {
        console.error(error);
        showMessage(message, friendlyError(error), "error");
      }
    });

  byId("instructorCoursesTable")?.addEventListener("click", event => {
    const button = event.target.closest("[data-delete-course]");
    if (button) deleteCourse(button.dataset.deleteCourse);
  });

  byId("recentCoursesList")?.addEventListener("click", event => {
    if (event.target.closest('[data-action="create-first-course"]')) {
      showDashboardPanel("createCourse");
    }
  });
}


/* =========================================================
   23. UTILITIES
========================================================= */

function setText(id, value) {
  const element = byId(id);
  if (element) element.textContent = value ?? "";
}

function setValue(id, value) {
  const element = byId(id);
  if (element) element.value = value ?? "";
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
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[character]);
}

function formatMoney(value) {
  return `${Number(value || 0).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })} TND`;
}

function formatDate(value) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString(state.language, {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}

function friendlyError(error) {
  const message = error?.message || "An unexpected error occurred.";

  if (message.includes("Invalid login credentials")) {
    return "Incorrect email or password.";
  }

  if (message.includes("row-level security")) {
    return "Access denied. Please check your account permissions.";
  }

  if (message.includes("Failed to fetch")) {
    return "Connection problem. Please check your internet connection.";
  }

  return message;
}


/* =========================================================
   24. APPLICATION STARTUP
========================================================= */

async function initializeUnivero() {
  initializeLanguage();
  initializePublicNavigation();
  initializePublicEffects();
  initializeLoginModal();
  initializeDashboardNavigation();
  initializeForms();

  if (!SUPABASE_CONFIGURED || !db) {
    console.warn(
      "UNIVERO: Supabase is not configured. Public website is available; instructor data operations are disabled."
    );
    return;
  }

  try {
    await initializeAuth();
  } catch (error) {
    console.error("UNIVERO initialization error:", error);
  }
}


/* =========================================================
   25. GLOBAL FUNCTIONS
========================================================= */

window.openInstructorApplication = openInstructorApplication;
window.closeInstructorApplication = closeInstructorApplication;
window.openInstructorLogin = openInstructorLogin;
window.closeInstructorLogin = closeInstructorLogin;
window.logoutInstructor = logoutInstructor;
window.showDashboardPanel = showDashboardPanel;
window.deleteCourse = deleteCourse;


/* =========================================================
   START
========================================================= */

document.addEventListener("DOMContentLoaded", initializeUnivero);