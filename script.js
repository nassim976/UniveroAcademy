
/* ==========================================
   UNIVERO ACADEMY - MAIN JAVASCRIPT
   Premium Learning Platform
   Languages: English / French / Arabic
========================================== */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  // ==========================================
  // 1. SELECTORS
  // ==========================================

  const html = document.documentElement;
  const body = document.body;

  const languageSelect = document.getElementById("languageSelect");
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  const currentYear = document.getElementById("currentYear");

  // ==========================================
  // 2. TRANSLATIONS
  // ==========================================

  const translations = {

    en: {
      nav_home: "Home",
      nav_courses: "Courses",
      nav_categories: "Categories",
      nav_instructors: "Instructors",
      nav_about: "About Us",

      login: "Log In",
      signup: "Get Started",

      hero_tag: "YOUR FUTURE STARTS HERE",
      hero_title: "Learn Today. Lead Tomorrow.",
      hero_description:
        "Discover world-class courses, develop valuable skills and unlock your potential with UNIVERO Academy.",
      explore_courses: "Explore Courses",
      become_instructor: "Become an Instructor",
      hero_trust: "Learn without limits",
      hero_trust_sub: "Knowledge for everyone, everywhere.",

      card_learning: "Flexible Learning",
      card_learning_sub: "Learn at your own pace",
      card_skills: "New Skills",
      card_skills_sub: "Build your future",

      category_label: "EXPLORE YOUR INTERESTS",
      category_title: "Learn What You Love",
      category_description:
        "Explore different fields and find the skills that match your ambitions.",

      cat_ai: "AI & Technology",
      cat_cyber: "Cybersecurity",
      cat_languages: "Languages",
      cat_design: "Creative Skills",
      view_courses: "Explore Category",

      courses_label: "POPULAR LEARNING",
      courses_title: "Featured Courses",
      courses_description:
        "Start learning with carefully selected courses designed to help you grow.",
      all_courses: "View All Courses",

      instructor_label: "TEACH AND INSPIRE",
      instructor_title: "Share Your Knowledge With The World",
      instructor_description:
        "Join our learning community and turn your expertise into meaningful educational experiences.",

      benefit_1: "Reach learners worldwide",
      benefit_2: "Create your own courses",
      benefit_3: "Share your expertise",
      benefit_4: "Grow your professional profile",

      join_instructor: "Become an Instructor",
      verified_teachers: "Expert instructors",

      why_label: "WHY UNIVERO ACADEMY",
      why_title: "A Better Way to Learn",
      why_description:
        "We make learning accessible, flexible and meaningful for everyone.",

      feature_1_title: "Learn Anywhere",
      feature_1_desc:
        "Access your learning experience from any device, wherever you are.",

      feature_2_title: "Expert Content",
      feature_2_desc:
        "Discover valuable educational content created by knowledgeable instructors.",

      feature_3_title: "Flexible Learning",
      feature_3_desc:
        "Learn at your own pace and build skills according to your schedule.",

      feature_4_title: "Career Growth",
      feature_4_desc:
        "Develop practical skills that can support your academic and professional future.",

      cta_label: "START YOUR JOURNEY",
      cta_title: "Your Next Chapter Starts With Learning",
      cta_description:
        "Take the first step towards your goals with UNIVERO Academy.",
      cta_button: "Start Learning",

      footer_description:
        "Empowering people through knowledge, education and lifelong learning.",

      footer_platform: "Platform",
      footer_support: "Support",
      footer_help: "Help Center",
      footer_contact: "Contact Us",
      footer_privacy: "Privacy Policy",
      footer_company: "Company",
      footer_terms: "Terms of Service",
      footer_tagline: "Learn. Grow. Achieve."
    },

    fr: {
      nav_home: "Accueil",
      nav_courses: "Formations",
      nav_categories: "Catégories",
      nav_instructors: "Formateurs",
      nav_about: "À propos",

      login: "Connexion",
      signup: "Commencer",

      hero_tag: "VOTRE AVENIR COMMENCE ICI",
      hero_title: "Apprenez aujourd'hui. Réussissez demain.",
      hero_description:
        "Découvrez des formations de qualité, développez vos compétences et libérez votre potentiel avec UNIVERO Academy.",
      explore_courses: "Découvrir les formations",
      become_instructor: "Devenir formateur",
      hero_trust: "Apprenez sans limites",
      hero_trust_sub: "Le savoir pour tous, partout.",

      card_learning: "Apprentissage flexible",
      card_learning_sub: "Apprenez à votre rythme",
      card_skills: "Nouvelles compétences",
      card_skills_sub: "Construisez votre avenir",

      category_label: "EXPLOREZ VOS INTÉRÊTS",
      category_title: "Apprenez ce que vous aimez",
      category_description:
        "Explorez différents domaines et trouvez les compétences adaptées à vos ambitions.",

      cat_ai: "IA et Technologie",
      cat_cyber: "Cybersécurité",
      cat_languages: "Langues",
      cat_design: "Compétences créatives",
      view_courses: "Découvrir",

      courses_label: "APPRENTISSAGE POPULAIRE",
      courses_title: "Formations à la une",
      courses_description:
        "Commencez votre apprentissage avec des formations sélectionnées pour vous aider à progresser.",
      all_courses: "Voir toutes les formations",

      instructor_label: "ENSEIGNEZ ET INSPIREZ",
      instructor_title: "Partagez votre savoir avec le monde",
      instructor_description:
        "Rejoignez notre communauté éducative et transformez votre expertise en expériences d'apprentissage.",

      benefit_1: "Touchez des apprenants partout dans le monde",
      benefit_2: "Créez vos propres formations",
      benefit_3: "Partagez votre expertise",
      benefit_4: "Développez votre profil professionnel",

      join_instructor: "Devenir formateur",
      verified_teachers: "Formateurs experts",

      why_label: "POURQUOI UNIVERO ACADEMY",
      why_title: "Une meilleure façon d'apprendre",
      why_description:
        "Nous rendons l'apprentissage accessible, flexible et enrichissant pour tous.",

      feature_1_title: "Apprenez partout",
      feature_1_desc:
        "Accédez à vos formations depuis n'importe quel appareil.",

      feature_2_title: "Contenu de qualité",
      feature_2_desc:
        "Découvrez des contenus éducatifs créés par des formateurs expérimentés.",

      feature_3_title: "Apprentissage flexible",
      feature_3_desc:
        "Apprenez à votre rythme et selon votre emploi du temps.",

      feature_4_title: "Évolution professionnelle",
      feature_4_desc:
        "Développez des compétences utiles pour votre avenir académique et professionnel.",

      cta_label: "COMMENCEZ VOTRE PARCOURS",
      cta_title: "Votre avenir commence par l'apprentissage",
      cta_description:
        "Faites le premier pas vers vos objectifs avec UNIVERO Academy.",
      cta_button: "Commencer à apprendre",

      footer_description:
        "Accompagner chacun grâce au savoir, à l'éducation et à l'apprentissage continu.",

      footer_platform: "Plateforme",
      footer_support: "Assistance",
      footer_help: "Centre d'aide",
      footer_contact: "Contactez-nous",
      footer_privacy: "Confidentialité",
      footer_company: "Entreprise",
      footer_terms: "Conditions d'utilisation",
      footer_tagline: "Apprendre. Évoluer. Réussir."
    },

    ar: {
      nav_home: "الرئيسية",
      nav_courses: "الدورات",
      nav_categories: "التخصصات",
      nav_instructors: "المدربون",
      nav_about: "من نحن",

      login: "تسجيل الدخول",
      signup: "ابدأ الآن",

      hero_tag: "مستقبلك يبدأ من هنا",
      hero_title: "تعلّم اليوم، واصنع نجاح الغد.",
      hero_description:
        "اكتشف دورات تعليمية متميزة، وطوّر مهاراتك، واكتشف إمكانياتك مع UNIVERO Academy.",
      explore_courses: "اكتشف الدورات",
      become_instructor: "كن مدرّباً",

      hero_trust: "تعلّم بلا حدود",
      hero_trust_sub: "المعرفة للجميع وفي كل مكان.",

      card_learning: "تعلم مرن",
      card_learning_sub: "تعلّم حسب وتيرتك الخاصة",
      card_skills: "مهارات جديدة",
      card_skills_sub: "ابنِ مستقبلك",

      category_label: "اكتشف اهتماماتك",
      category_title: "تعلّم ما تحب",
      category_description:
        "اكتشف مجالات متنوعة واختر المهارات التي تتناسب مع طموحاتك.",

      cat_ai: "الذكاء الاصطناعي والتكنولوجيا",
      cat_cyber: "الأمن السيبراني",
      cat_languages: "اللغات",
      cat_design: "المهارات الإبداعية",
      view_courses: "اكتشف المجال",

      courses_label: "التعلم الأكثر شعبية",
      courses_title: "دورات مميزة",
      courses_description:
        "ابدأ رحلتك التعليمية مع دورات مختارة لمساعدتك على التطور.",
      all_courses: "عرض جميع الدورات",

      instructor_label: "علّم وألهم الآخرين",
      instructor_title: "شارك معرفتك مع العالم",
      instructor_description:
        "انضم إلى مجتمعنا التعليمي وحوّل خبرتك إلى تجارب تعليمية مفيدة.",

      benefit_1: "الوصول إلى متعلمين من جميع أنحاء العالم",
      benefit_2: "إنشاء دوراتك الخاصة",
      benefit_3: "مشاركة خبراتك ومعارفك",
      benefit_4: "تطوير مسيرتك المهنية",

      join_instructor: "انضم كمدرب",
      verified_teachers: "مدربون متخصصون",

      why_label: "لماذا UNIVERO ACADEMY",
      why_title: "طريقة أفضل للتعلم",
      why_description:
        "نجعل التعلم متاحاً ومرناً ومفيداً للجميع.",

      feature_1_title: "تعلّم من أي مكان",
      feature_1_desc:
        "استمتع بتجربتك التعليمية من أي جهاز وفي أي مكان.",

      feature_2_title: "محتوى تعليمي متميز",
      feature_2_desc:
        "اكتشف محتوى تعليمياً قيّماً يقدمه مدربون متخصصون.",

      feature_3_title: "تعلم بمرونة",
      feature_3_desc:
        "تعلّم بالسرعة التي تناسبك ووفق جدولك الخاص.",

      feature_4_title: "التطور المهني",
      feature_4_desc:
        "اكتسب مهارات عملية تساعدك في مستقبلك الدراسي والمهني.",

      cta_label: "ابدأ رحلتك الآن",
      cta_title: "خطوتك القادمة تبدأ بالتعلم",
      cta_description:
        "اتخذ الخطوة الأولى نحو أهدافك مع UNIVERO Academy.",
      cta_button: "ابدأ التعلم",

      footer_description:
        "نساهم في تمكين الأفراد من خلال المعرفة والتعليم والتعلم المستمر.",

      footer_platform: "المنصة",
      footer_support: "الدعم",
      footer_help: "مركز المساعدة",
      footer_contact: "اتصل بنا",
      footer_privacy: "سياسة الخصوصية",
      footer_company: "الشركة",
      footer_terms: "شروط الاستخدام",
      footer_tagline: "تعلّم. تطوّر. حقّق أهدافك."
    }
  };

  // ==========================================
  // 3. LANGUAGE SYSTEM
  // ==========================================

  function changeLanguage(language) {

    if (!translations[language]) {
      language = "en";
    }

    const selectedTranslations = translations[language];

    // HTML language and direction
    html.lang = language;
    html.dir = language === "ar" ? "rtl" : "ltr";

    body.dir = html.dir;
    body.classList.toggle("rtl", language === "ar");
    body.classList.toggle("ltr", language !== "ar");

    // Translate all elements with data-i18n
    document.querySelectorAll("[data-i18n]").forEach(element => {

      const key = element.getAttribute("data-i18n");

      if (selectedTranslations[key] !== undefined) {

        // Preserve highlighted spans inside titles
        const highlighted = element.querySelector("span");

        if (highlighted) {
          const translatedText = selectedTranslations[key];

          // Preserve the span as the final highlighted phrase
          const originalHighlight = highlighted.textContent.trim();

          if (language === "ar") {
            element.textContent = translatedText;
          } else {
            element.textContent = translatedText;
          }

        } else {
          element.textContent = selectedTranslations[key];
        }
      }
    });

    // Update selector
    if (languageSelect) {
      languageSelect.value = language;
    }

    // Save selected language
    try {
      localStorage.setItem("univeroAcademyLanguage", language);
    } catch (error) {
      console.warn("Language preference could not be saved.");
    }

    // Update page title
    const titles = {
      en: "UNIVERO Academy | Learn. Grow. Achieve.",
      fr: "UNIVERO Academy | Apprendre. Évoluer. Réussir.",
      ar: "UNIVERO Academy | تعلّم. تطوّر. حقّق أهدافك."
    };

    document.title = titles[language];

    // Update accessibility
    if (menuToggle) {
      menuToggle.setAttribute(
        "aria-label",
        language === "ar" ? "فتح القائمة" :
        language === "fr" ? "Ouvrir le menu" :
        "Open menu"
      );
    }
  }

  // Load saved language
  let savedLanguage = "en";

  try {
    savedLanguage =
      localStorage.getItem("univeroAcademyLanguage") || "en";
  } catch (error) {
    savedLanguage = "en";
  }

  changeLanguage(savedLanguage);

  // Language selector event
  if (languageSelect) {
    languageSelect.addEventListener("change", event => {
      changeLanguage(event.target.value);
    });
  }

  // ==========================================
  // 4. MOBILE NAVIGATION
  // ==========================================

  function closeMenu() {

    if (!navMenu || !menuToggle) return;

    navMenu.classList.remove("active");

    menuToggle.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
  }

  function openMenu() {

    if (!navMenu || !menuToggle) return;

    navMenu.classList.add("active");

    menuToggle.classList.add("active");

    menuToggle.setAttribute("aria-expanded", "true");
  }

  if (menuToggle && navMenu) {

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.addEventListener("click", () => {

      const isOpen = navMenu.classList.contains("active");

      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }

    });

    // Close menu after clicking a navigation link
    navMenu.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", () => {
        closeMenu();
      });

    });

    // Close menu when clicking outside
    document.addEventListener("click", event => {

      const clickedInsideMenu = navMenu.contains(event.target);
      const clickedToggle = menuToggle.contains(event.target);

      if (!clickedInsideMenu && !clickedToggle) {
        closeMenu();
      }

    });

    // Close menu when screen becomes desktop size
    window.addEventListener("resize", () => {

      if (window.innerWidth > 850) {
        closeMenu();
      }

    });

  }

  // ==========================================
  // 5. CURRENT YEAR
  // ==========================================

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  // ==========================================
  // 6. SMOOTH SCROLL
  // ==========================================

  document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {

        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

        // Update URL without reloading
        history.replaceState(null, "", targetId);
      }

    });

  });

  // ==========================================
  // 7. SCROLL REVEAL ANIMATIONS
  // ==========================================

  const revealElements = document.querySelectorAll(
    ".category-card, .course-card, .feature-card, " +
    ".instructor-content, .instructor-visual, .hero-content"
  );

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.12
      }
    );

    revealElements.forEach(element => {

      element.classList.add("reveal");

      revealObserver.observe(element);

    });

  }

  // ==========================================
  // 8. HEADER SCROLL EFFECT
  // ==========================================

  const header = document.querySelector(".header");

  function handleHeaderScroll() {

    if (!header) return;

    if (window.scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

  }

  window.addEventListener("scroll", handleHeaderScroll, {
    passive: true
  });

  handleHeaderScroll();

  // ==========================================
  // 9. ACTIVE NAVIGATION LINK
  // ==========================================

  const sections = document.querySelectorAll(
    "main section[id]"
  );

  const navLinks = document.querySelectorAll(
    ".nav-menu a[href^='#']"
  );

  if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
      entries => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            navLinks.forEach(link => {

              link.classList.toggle(
                "active",
                link.getAttribute("href") ===
                "#" + entry.target.id
              );

            });

          }

        });

      },
      {
        rootMargin: "-35% 0px -55% 0px"
      }
    );

    sections.forEach(section => {
      sectionObserver.observe(section);
    });

  }

  // ==========================================
  // 10. PREVENT EMPTY LINK JUMPS
  // ==========================================

  document.querySelectorAll('a[href="#"]').forEach(link => {

    link.addEventListener("click", event => {
      event.preventDefault();
    });

  });

  // ==========================================
  // 11. CONSOLE MESSAGE
  // ==========================================

  console.log(
    "%cUNIVERO ACADEMY",
    "font-size:22px;font-weight:bold;color:#2864E8;"
  );

  console.log(
    "Platform initialized successfully."
  );

});
