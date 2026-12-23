export const labels = {
  en: {
    nav: { home: "Home", exp: "Experience", proj: "Projects", stack: "Tech stack", edu: "Education", hobbies: "Hobbies", contact: "Contact" },
    titles: { 
      skills: "Technical Skills", 
      exp: "Work Experience", 
      proj: "Projects Showcase", 
      edu: "Education", 
      hobbies: "My Passions & Hobbies",
      contact: "Get in Touch",
      certifications: "Certifications",
      stack: "Tech stack"
    },
    buttons: { viewGithub: "View on GitHub", grade: "Grade", readMore: "Read Summary", readLess: "Hide Summary", sendMessage: "Send Message", funFact: "See Fun Fact", viewCurriculum: "View Curriculum & Courses", hideCurriculum: "Hide Curriculum" },
    filters: { all: "General (All)", embSw: "Embedded Software", web: "Web Sites & Apps", mobile: "Mobile Apps", hw: "Embedded Hardware", soft: "General Software" },
    certFilters: { all: "All", embed_hw: "Embedded & HW", soft_dev: "Software & DevOps", ai_ml: "AI/ML", cybersec: "Cybersecurity", prof_skills: "Professional Skills" },
    contact: { name: "Your Name", email: "Your Email", subject: "Subject", message: "Message", copy: "Copied!", hello: "Say Hello!" },
    appStack: {
      title: "Mobile apps (Android & iOS)",
      subtitle: "Hover to pause the reel — click an app to open its page.",
      soon: "In development — no public link yet",
      playStore: "View on Google Play"
    }
  },
  ro: {
    nav: { home: "Acasă", exp: "Experiență", proj: "Proiecte", stack: "Stack tehnologic", edu: "Studii", hobbies: "Hobby", contact: "Contact" },
    titles: { 
      skills: "Abilități Tehnice", 
      exp: "Experiență Profesională", 
      proj: "Portofoliu Proiecte", 
      edu: "Educație", 
      hobbies: "Pasiuni & Timp Liber",
      contact: "Intră în legătură",
      certifications: "Certificări",
      stack: "Stack tehnologic"
    },
    buttons: { viewGithub: "Vezi pe GitHub", grade: "Notă", readMore: "Vezi Descrierea", readLess: "Ascunde Descrierea", sendMessage: "Trimite Mesaj", funFact: "Curiozitate", viewCurriculum: "Vezi Curriculum & Cursuri", hideCurriculum: "Ascunde Curriculum" },
    filters: { all: "General (Toate)", embSw: "Embedded Software", web: "Site-uri Web & App", mobile: "Aplicații Mobile", hw: "Embedded Hardware", soft: "Software Simplu" },
    certFilters: { all: "Toate", embed_hw: "Embedded & HW", soft_dev: "Software & DevOps", ai_ml: "AI/ML", cybersec: "Securitate Cibernetică", prof_skills: "Abilități Profesionale" },
    contact: { name: "Numele Tău", email: "Email-ul Tău", subject: "Subiect", message: "Mesajul Tău", copy: "Copiat!", hello: "Salut!" },
    appStack: {
      title: "Aplicații mobile (Android & iOS)",
      subtitle: "Treci cu mouse-ul pentru a opri banda — apasă pe o aplicație pentru pagina ei.",
      soon: "În dezvoltare — fără link public încă",
      playStore: "Vezi pe Google Play"
    }
  }
};

/** Google Play — aplicații publicate */
export const playStoreLinks = {
  bible: 'https://play.google.com/store/apps/details?id=com.bibleprayer.bible_prayer',
  focusnet: 'https://play.google.com/store/apps/details?id=com.rafaelmarian.focusnet',
  budget: 'https://play.google.com/store/apps/details?id=com.aplicatiiidentifier.budgetapp',
  accounting: 'https://play.google.com/store/apps/details?id=com.accountingapp.accounting_app',
  fitness: 'https://play.google.com/store/apps/details?id=com.nrstrength.app',
  photoboom: 'https://play.google.com/store/apps/details?id=com.vanca.photobooth360studio',
  timemoney: 'https://play.google.com/store/apps/details?id=com.timesmeansmoney.app',
  stockflow: 'https://play.google.com/store/apps/details?id=com.stockflow.inventory.stockflow',
  barometer: 'https://play.google.com/store/apps/details?id=com.aplicatiiidentifier.barometer_altimeter',
  plantlux: 'https://play.google.com/store/apps/details?id=com.vanca.plantluxmeter',
  clientcrm: 'https://play.google.com/store/apps/details?id=com.clientbase.client_base_crm',
  emfradar: 'https://play.google.com/store/apps/details?id=com.emfradar.detector',
  harrowtide: 'https://play.google.com/store/apps/details?id=com.harrowtide.survivor',
  battery: 'https://play.google.com/store/apps/details?id=com.battery.chargemonitor.charging_speed_monitor',
};

/** Mobile apps: logos in /public/LogoAplicatii — url = site, playStore = Google Play */
export const mobileApps = [
  { id: 'harrowtide', name: 'Harrowtide Survivor', logo: '/LogoAplicatii/LogoHarrowtide.webp', url: playStoreLinks.harrowtide, playStore: playStoreLinks.harrowtide },
  { id: 'bibble', name: 'Bible: Daily Prayer', logo: '/LogoAplicatii/LogoBibble.webp', url: '/apps/bible-daily-prayer', playStore: playStoreLinks.bible },
  { id: 'focusnet', name: 'Focus Net Timer', logo: '/LogoAplicatii/LogoFocusNet.webp', url: '/apps/focus-net', playStore: playStoreLinks.focusnet },
  { id: 'accounting', name: 'Accounting OfflineBooks', logo: '/LogoAplicatii/LogoAccounting.webp', url: '/apps/offlinebooks', playStore: playStoreLinks.accounting },
  { id: 'budget', name: 'Budget Planner MoneyTrack', logo: '/LogoAplicatii/LogoBudget.webp', url: '/apps/budget-planner', playStore: playStoreLinks.budget },
  { id: 'fitness', name: 'NRStrength', logo: '/LogoAplicatii/LogoFitness.webp', url: '/apps/nrstrength', playStore: playStoreLinks.fitness },
  { id: 'photoboom', name: 'PhotoBooth 360 Studio', logo: '/LogoAplicatii/LogoPhotoBoom.webp', url: '/apps/photoboom', playStore: playStoreLinks.photoboom },
  { id: 'timemoney', name: 'Time Means Money', logo: '/LogoAplicatii/LogoTimeMoney.webp', url: '/apps/time-means-money', playStore: playStoreLinks.timemoney },
  { id: 'stockflow', name: 'StockFlow: Offline Inventory', logo: '/LogoAplicatii/LogoStockFlow.webp', url: '/apps/stockflow', playStore: playStoreLinks.stockflow },
  { id: 'plantmonitor', name: 'Plant Light Meter', logo: '/LogoAplicatii/LogoPlantCareMonitorLight.webp', url: '/apps/plant-light-meter', playStore: playStoreLinks.plantlux },
  { id: 'metaldetector', name: 'EMF Radar', logo: '/LogoAplicatii/LogoMetalDetector.webp', url: '/apps/emf-radar', playStore: playStoreLinks.emfradar },
  { id: 'clientcrm', name: 'ClientBase: Offline CRM', logo: '/LogoAplicatii/LogoClientBaseOfflineCRM.webp', url: '/apps/client-base-crm', playStore: playStoreLinks.clientcrm },
  { id: 'batterycharge', name: 'Battery Charging Monitor', logo: '/LogoAplicatii/LogoBatteryChargingSpeed.webp', url: playStoreLinks.battery, playStore: playStoreLinks.battery },
  { id: 'barometer', name: 'BaroScan', logo: '/LogoAplicatii/LogoBarometer.webp', url: '/apps/baroscan', playStore: playStoreLinks.barometer }
];

export const personalInfo = {
  name: "Vanca Rafael Marian",
  role: "Embedded Software Engineer",
  subRole: "Advance Innovation Team",
  email: "vanca.rafael.marian@gmail.com",
  phone: "+40 742 734 989",
  location: "Cluj-Napoca, Romania", 
  github: "https://github.com/RafaelMarian",
  linkedin: "https://www.linkedin.com/in/rafael-vanca-958399209/",
  tiktok: "https://www.tiktok.com/@vanrasystems",
  youtube: "https://www.youtube.com/@rafaelmarianvanca",
  x: "https://x.com/vanrasystems",
  facebook: "https://www.facebook.com/vancarafael.vancarafael/",
  instagram: "https://www.instagram.com/rafael.vanca/",
  producthunt: "https://www.producthunt.com/@rafael_marian_vanca",
  playStore: "https://play.google.com/store/apps/developer?id=Vanra+Systems",
  about: {
    en: "Embedded Software Engineer in the Advance Innovation Team, working to develop products that will innovate the Automotive Industry. Passionate about new technologies, from FPGA and Control Logic to Machine Learning integration in embedded systems.",
    ro: "Inginer Software Embedded în echipa de Inovație Avansată, lucrând la dezvoltarea produselor care vor inova industria auto. Pasionat de noile tehnologii, de la FPGA și logică de control până la integrarea Machine Learning în sisteme embedded."
  }
};

export const skills = [
  { category: "Embedded & FPGA", items: ["C/C++", "VHDL", "Verilog", "Vivado", "Vitis SDK", "FPGA (Xilinx)", "System-on-Chip", "Microcontrollers (8051, ARM)"] },
  { category: "Software & Tools", items: ["Matlab/Simulink", "Python", "Jenkins", "Docker", "Git/GitHub", "Jira/Confluence", "CI/CD Pipelines", "AWS Amazon"] },
  { category: "Engineering Concepts", items: ["PCB Design", "Signal Processing", "Control Systems (FOC)", "Electronics", "Reinforcement Learning"] },
  { category: "Languages", items: ["English (Fluent)", "Romanian (Fluent)", "German (Basic)"] }
];

export const experience = [
  {
    company: "Hanna Instruments",
    role: "Embedded Software Engineer",
    period: "02.2026 - Present",
    techStack: ["C", "C++", "PIC", "Renesas", "I2C", "SPI", "UART", "Firmware", "Test Stands"],
    summary: {
      en: "Firmware and system engineering for precision analytical instrumentation on PIC and Renesas microcontrollers.",
      ro: "Dezvoltare firmware și inginerie de sistem pentru instrumentație analitică de precizie pe microcontrolere PIC și Renesas."
    },
    details: {
      en: [
        "Engineered and maintained robust firmware in C/C++ for PIC and Renesas microcontrollers, ensuring high reliability for precision analytical instrumentation.",
        "Interfaced directly with hardware registers and peripherals (I2C, SPI, UART) to optimize memory management, power consumption, and processing speed.",
        "Acted as the primary technical escalation point for a 40-person production unit, resolving critical hardware and software issues across 12 distinct product lines.",
        "Engineered integrated hardware-software test stands enabling manufacturing staff to mount PCBs, flash microcontroller firmware, and run functional diagnostics."
      ],
      ro: [
        "Proiectare și mentenanță firmware robust în C/C++ pentru microcontrolere PIC și Renesas, asigurând fiabilitate ridicată pentru instrumentație analitică de precizie.",
        "Interfațare directă cu registre hardware și periferice (I2C, SPI, UART) pentru optimizarea memoriei, consumului de energie și vitezei de procesare.",
        "Punct principal de escaladare tehnică pentru o unitate de producție de 40 de persoane, rezolvând probleme critice hardware și software pe 12 linii de produse distincte.",
        "Proiectare standuri integrate hardware-software care permit personalului de producție montarea PCB-urilor, flash-ul firmware-ului și rularea diagnosticelor funcționale."
      ]
    }
  },
  {
    company: "Schaeffler",
    role: "Embedded Software Engineer - Advance Innovation",
    period: "03.2024 - 02.2026",
    techStack: ["Matlab", "Simulink", "Reinforcement Learning", "AWS", "Jenkins", "SpeedGoat", "MicroAutoBox"],
    summary: {
      en: "Developing innovative automotive products using advanced control logic and AI.",
      ro: "Dezvoltarea de produse auto inovatoare folosind logică de control avansată și AI."
    },
    details: {
      en: [
        "Study and implementation of energy systems: 3-phase grid to DC conversion using rectifiers.",
        "Developing DC-DC Boost converters for battery storage systems.",
        "Implementing Current Control for 3L inverters.",
        "Using Machine Learning and Reinforcement Learning to optimize Field Oriented Control (FOC).",
        "CI/CD implementation using Jenkins and GitHub Actions.",
        "Testing on hardware: SpeedGoat, MicroAutoBox 3, Oscilloscopes.",
        "Working in Agile with Jira & Polarion."
      ],
      ro: [
        "Studiul și implementarea sistemelor energetice: conversie trifazată în DC.",
        "Dezvoltarea convertoarelor DC-DC Boost pentru sisteme de baterii.",
        "Implementarea Controlului de Curent pentru invertoare 3L.",
        "Utilizarea Machine Learning și Reinforcement Learning pentru optimizarea FOC.",
        "Implementare CI/CD folosind Jenkins și GitHub Actions.",
        "Testare pe hardware: SpeedGoat, MicroAutoBox 3, Osciloscoape.",
        "Lucru în sistem Agile cu Jira & Polarion."
      ]
    }
  },
  {
    company: "Digilent",
    role: "Student - VHDL Club",
    period: "03.2023 - 06.2023",
    techStack: ["FPGA", "VHDL", "C Embedded", "Linux", "Zybo Z7", "Vivado"],
    summary: {
      en: "FPGA and System-on-Chip development on ARM processors.",
      ro: "Dezvoltare FPGA și System-on-Chip pe procesoare ARM."
    },
    details: {
      en: [
        "Working with Vitis SDK to develop projects using C Embedded for Zybo Z7 and Basys 3.",
        "Implementing tasks using Vivado with VHDL.",
        "Using Linux and PetaLinux to implement projects on Zybo Z7 development board."
      ],
      ro: [
        "Lucru cu Vitis SDK pentru dezvoltarea proiectelor în C Embedded.",
        "Implementarea task-urilor folosind Vivado și VHDL.",
        "Utilizarea Linux și PetaLinux pentru implementarea proiectelor pe plăci Zybo Z7."
      ]
    }
  },
  {
    company: "SC PROELECTRO SRL",
    role: "Technology Assistant",
    period: "06.2022 - 08.2022",
    techStack: ["Electronics", "Surveillance Systems", "Hardware Installation"],
    summary: {
      en: "Implementation of security systems.",
      ro: "Implementarea sistemelor de securitate."
    },
    details: {
      en: [
        "Study and implementation of alarm systems.",
        "Study and implementation of video surveillance systems.",
        "Field installation and testing."
      ],
      ro: [
        "Studiul și implementarea sistemelor de alarmă.",
        "Studiul și implementarea sistemelor de supraveghere video.",
        "Instalare și testare pe teren."
      ]
    }
  }
];

export const education = [
  {
    id: "master",
    institution: "Technical University of Cluj Napoca",
    degree: { 
      en: "Master - Circuits and Integrated Systems", 
      ro: "Master - Circuite și Sisteme Integrate" 
    },
    period: "2023 - 2025",
    grade: "10.0 / 10.0",
    location: "Cluj-Napoca, Romania",
    link: "http://bel.utcluj.ro/index.htm",
    desc: {
      en: "Specialization focused on the design of electronic systems found in automotive, medical, and industrial equipment. It combines Information Technology with advanced Electronics.",
      ro: "Specializare axată pe proiectarea sistemelor cu circuite electronice care se regăsesc în echipamente auto, medicale și industriale. Îmbină Tehnologia Informației cu Electronica avansată."
    },
    curriculum: [
      {
        year: { en: "Year 1", ro: "Anul 1" },
        subjects: [
          { en: "Advanced Analog Blocks", ro: "Blocuri analogice avansate" },
          { en: "Advanced Signal Processing", ro: "Prelucrarea avansată a semnalelor" },
          { en: "VLSI Digital Circuit Design", ro: "Proiectarea circuitelor digitale VLSI" },
          { en: "Elements of Artificial Intelligence", ro: "Elemente de inteligență artificială" },
          { en: "Statistical Signal Modeling", ro: "Modelarea statistică a semnalelor" },
          { en: "Intelligent Sensor Networks and IoT Technologies", ro: "Rețele senzori inteligenți și tehnologii IoT" },
          { en: "Reconfigurable Digital Systems (FPGA)", ro: "Sisteme digitale reconfigurabile (FPGA)" },
          { en: "Testing Technologies and Environments", ro: "Tehnologii și medii de testare" }
        ]
      },
      {
        year: { en: "Year 2", ro: "Anul 2" },
        subjects: [
          { en: "Integrated Circuits for the Automotive Industry", ro: "Circuite integrate pentru industria auto" },
          { en: "Digital Circuit Design and Testing", ro: "Proiectarea și testarea circuitelor digitale" },
          { en: "Game Theory", ro: "Teoria jocurilor" },
          { en: "Digital Economy and Electronic Services", ro: "Economie digitală și servicii electronice" },
          { en: "Research Activity and Dissertation", ro: "Activitate de cercetare și Disertație" }
        ]
      }
    ]
  },
  {
    id: "bachelor",
    institution: "Technical University of Cluj Napoca",
    degree: { 
      en: "Bachelor - Applied Electronics", 
      ro: "Licență - Electronică Aplicată" 
    },
    period: "2019 - 2023",
    grade: "9.4 / 10.0",
    location: "Cluj-Napoca, Romania",
    link: "https://www.utcluj.ro/",
    desc: {
      en: "Faculty of Electronics, Telecommunications and Information Technology. A comprehensive 4-year engineering program covering hardware and software fundamentals.",
      ro: "Facultatea de Electronică, Telecomunicații și Tehnologia Informației. Un program complet de inginerie de 4 ani care acoperă fundamentele hardware și software."
    },
    curriculum: [
      {
        year: { en: "Year 1 (Fundamentals)", ro: "Anul 1 (Fundamente)" },
        subjects: [
          { en: "Mathematical Analysis & Linear Algebra", ro: "Analiză matematică & Algebră liniară" },
          { en: "Physics I & II", ro: "Fizică I & II" },
          { en: "Computer Programming (C/C++)", ro: "Programarea calculatoarelor (C/C++)" },
          { en: "Passive Components and Circuits", ro: "Componente și circuite pasive" },
          { en: "Applied Informatics", ro: "Informatică aplicată" },
          { en: "Fundamentals of Electrical Engineering I", ro: "Bazele electrotehnicii I" }
        ]
      },
      {
        year: { en: "Year 2 (Core Electronics)", ro: "Anul 2 (Electronică)" },
        subjects: [
          { en: "Fundamentals of Electrical Engineering II", ro: "Bazele electrotehnicii II" },
          { en: "Signals and Systems", ro: "Semnale și sisteme" },
          { en: "Digital Integrated Circuits", ro: "Circuite integrate digitale" },
          { en: "Fundamental Electronic Circuits", ro: "Circuite electronice fundamentale" },
          { en: "Measurements in Electronics", ro: "Măsurări în electronică" },
          { en: "Microwaves", ro: "Microunde" },
          { en: "Circuit Analysis and Synthesis", ro: "Analiza și sinteza circuitelor" },
          { en: "CAD Techniques (OrCad)", ro: "Tehnici CAD (OrCad)" },
          { en: "Software Engineering", ro: "Inginerie software" }
        ]
      },
      {
        year: { en: "Year 3 (Specialization)", ro: "Anul 3 (Specializare)" },
        subjects: [
          { en: "Systems with Analog Integrated Circuits", ro: "Sisteme cu circuite integrate analogice" },
          { en: "Microprocessor Architecture", ro: "Arhitectura microprocesoarelor" },
          { en: "Optoelectronics", ro: "Optoelectronică" },
          { en: "Web Technologies", ro: "Tehnologii Web" },
          { en: "Power Electronics", ro: "Electronică de putere" },
          { en: "Microprocessor Systems", ro: "Sisteme cu microprocesoare" },
          { en: "Digital Signal Processing (DSP)", ro: "Prelucrarea digitală a semnalelor (DSP)" },
          { en: "Microcontrollers (uC)", ro: "Microcontrolere (uC)" },
          { en: "Regulation and Control Elements", ro: "Elemente de reglare și control" }
        ]
      },
      {
        year: { en: "Year 4 (Advanced)", ro: "Anul 4 (Avansat)" },
        subjects: [
          { en: "FPGA Systems", ro: "Sisteme cu FPGA" },
          { en: "Sensors and Transducers", ro: "Senzori și traductoare" },
          { en: "Virtual Instrumentation (LabView)", ro: "Instrumentație virtuală (LabView)" },
          { en: "Power Supplies", ro: "Surse de alimentare" },
          { en: "Digital Image Processing", ro: "Prelucrarea numerică a imaginilor" },
          { en: "Fuzzy Systems & Artificial Intelligence", ro: "Sisteme fuzzy & Inteligență Artificială" },
          { en: "Data Acquisition Systems", ro: "Sisteme de achiziții de date" },
          { en: "Project Management", ro: "Managementul proiectelor" }
        ]
      }
    ]
  },
  {
    id: "highschool",
    institution: "Colegiul Național „Silvania” Zalău",
    degree: { 
      en: "High School Diploma", 
      ro: "Diplomă de Bacalaureat" 
    },
    period: "2015 - 2019",
    grade: "-",
    location: "Zalău, Sălaj",
    link: "https://cnszalau.ro/",
    desc: {
      en: "The oldest high school in Zalău (roots in 1646), known for academic excellence and tradition. Focused on Mathematics and Informatics.",
      ro: "Cel mai vechi liceu din Zalău (rădăcini din 1646), cunoscut pentru excelență academică și tradiție. Profil Real (Matematică-Informatică)."
    },
    curriculum: [
      {
        year: { en: "History & Values", ro: "Istoric & Valori" },
        subjects: [
          { en: "Tradition of over 375 years", ro: "Tradiție de peste 375 de ani" },
          { en: "Historic monument building (Neoclassical style)", ro: "Clădire monument istoric (Stil Neoclasic)" },
          { en: "Promoting excellence and performance", ro: "Promovarea excelenței și performanței" },
          { en: "Education based on European values", ro: "Educație fundamentată pe valori europene" }
        ]
      }
    ]
  }
];

export const projects = [

  // --- FPGA SOUND EQUALIZER (LICENTA) ---
  {
    id: "sound-eq",
    categoryFilter: ["hardware", "embedded-sw"],
    title: "FPGA Hardware Sound Equalizer",
    category: "FPGA & Embedded",
    tech: "VHDL, C, Zybo Z7, Vivado",
    image: "/images/sound-eq/cover.webp",
    gallery: ["/images/sound-eq/img1.webp", "/images/sound-eq/img2.webp", "/images/sound-eq/img3.webp", "/images/sound-eq/img4.webp", "/images/sound-eq/img5.webp", "/images/sound-eq/img6.webp"],
    link: "https://github.com/RafaelMarian/SoundEqualizer",
    github: "https://github.com/RafaelMarian/SoundEqualizer",
    desc: {
      en: "Real-time digital audio equalizer on Zybo Z7 FPGA with VGA spectrum visualization.",
      ro: "Egalizator audio digital în timp real pe FPGA Zybo Z7 cu vizualizarea spectrului pe VGA."
    },
    extendedSummary: {
      en: "A Hardware/Software co-design project. The Zynq-7000 SoC is utilized to its full potential: custom VHDL IP cores handle high-speed VGA signal generation (1920x1080) and AXI interconnection, while the ARM Cortex-A9 processor runs Embedded C code to manage the SSM2603 Audio Codec via I2C and apply EMA (Exponential Moving Average) filters for noise reduction.",
      ro: "Un proiect de co-design Hardware/Software. SoC-ul Zynq-7000 este utilizat la potențial maxim: IP-uri VHDL custom gestionează generarea semnalului VGA (1920x1080) și interconectarea AXI, în timp ce procesorul ARM Cortex-A9 rulează cod C Embedded pentru a gestiona Codecul Audio SSM2603 prin I2C și a aplica filtre EMA pentru reducerea zgomotului."
    },
    details: {
      en: ["Zynq-7000 SoC Architecture.", "VHDL IP Cores for AXI & VGA.", "I2C Communication with Audio Codec.", "Digital Signal Processing (EMA Filters)."],
      ro: ["Arhitectură SoC Zynq-7000.", "IP-uri VHDL pentru AXI & VGA.", "Comunicație I2C cu Codec Audio.", "Procesare Digitală de Semnal (Filtre EMA)."]
    }
  },

  // --- EV CONTROL (DISERTATIE) ---
  {
    id: "foc-ml",
    categoryFilter: "embedded-sw",
    title: "EV Control System (RL)",
    category: "Automotive & AI",
    tech: "Matlab, Simulink, Reinforcement Learning",
    image: "/images/disertatie/cover.webp",
    gallery: ["/images/disertatie/img1.webp", "/images/disertatie/img2.webp", "/images/disertatie/img3.webp", "/images/disertatie/img4.webp", "/images/disertatie/img5.webp", "/images/disertatie/img6.webp"],
    link: "https://github.com/RafaelMarian/DisertatieRaf",
    github: "https://github.com/RafaelMarian/DisertatieRaf",
    desc: {
      en: "Optimization of Field Oriented Control (FOC) for Porsche Taycan powertrain using Reinforcement Learning.",
      ro: "Optimizarea FOC pentru trenul de rulare Porsche Taycan folosind Reinforcement Learning."
    },
    extendedSummary: {
      en: "This Master's Thesis replaces classical PI controllers with DDPG/TD3 Reinforcement Learning agents to control a high-performance EV powertrain. The project involves a complete Simulink simulation including the Grid, Rectifier, DC-DC Boost Converter, Li-Ion Battery, and PMSM Motor. The RL agents showed superior dynamic response compared to static tuning.",
      ro: "Această teză de disertație înlocuiește regulatoarele PI clasice cu agenți de Reinforcement Learning (DDPG/TD3) pentru controlul trenului de rulare al unui EV de performanță. Proiectul implică o simulare completă în Simulink incluzând Rețeaua, Redresorul, Convertorul DC-DC Boost, Bateria Li-Ion și Motorul PMSM. Agenții RL au demonstrat un răspuns dinamic superior față de reglajele statice."
    },
    details: {
      en: ["Full Powertrain Simulation (Grid to Wheel).", "Reinforcement Learning (DDPG agents).", "CI/CD with Jenkins & GitHub Actions."],
      ro: ["Simulare Completă Tren de Rulare.", "Reinforcement Learning (Agenți DDPG).", "CI/CD cu Jenkins & GitHub Actions."]
    }
  },

  // --- ESP32 AIRSCOPE (PC INFO DISPLAY) ---
  {
    id: "esp32-airscope",
    categoryFilter: ["embedded-sw", "hardware"],
    title: "ESP32 AirScope — PC Telemetry Display",
    category: "Embedded Systems",
    tech: "ESP32-WROOM-32, FreeRTOS, U8g2, UDP, Python",
    image: "/images/esp32-airscope/cover.webp",
    gallery: [
      "/images/esp32-airscope/cover.webp",
      "/images/esp32-airscope/img1.webp",
      "/images/esp32-airscope/img2.webp",
      "/images/esp32-airscope/img3.webp",
      "/images/esp32-airscope/img4.webp",
      "/images/esp32-airscope/img5.webp",
      "/images/esp32-airscope/img6.webp"
    ],
    link: "https://github.com/RafaelMarian/ESP32WROOM_LCD_FreeRTOS_PC_INFO_DISPLAY",
    github: "https://github.com/RafaelMarian/ESP32WROOM_LCD_FreeRTOS_PC_INFO_DISPLAY",
    desc: {
      en: "Dual-core FreeRTOS monitor on ESP32-WROOM-32: live laptop CPU/RAM over UDP, drawn on a 128×64 graphic LCD.",
      ro: "Monitor FreeRTOS dual-core pe ESP32-WROOM-32: CPU/RAM live de pe laptop prin UDP, afișate pe un LCD grafic 128×64."
    },
    extendedSummary: {
      en: "ESP32-AirScope is a wireless telemetry display built around an ESP32-WROOM-32 and a 128×64 monochrome graphic LCD (Crystal Clear Technology G64128S23YBW00, ST7565/NT7534-compatible, 8-bit 6800 parallel bus). A host Python sender (airscope_sender.py) streams laptop CPU and RAM usage over UDP. Core 0 runs NetRxTask: it listens on UDP port 5005, checks the 0xA5 0x5A start-of-frame marker and CRC-16/CCITT, counts sequence gaps (LOSS) and checksum errors (CRCerr), then pushes samples into a FreeRTOS queue. Core 1 runs DisplayTask at about 20 FPS with U8g2, showing RSSI, RX/LOSS, CPU/RAM, a 116-sample scrolling CPU graph, IP/CRC status, and an inverted alert banner when CPU ≥ 85%. The laptop uses a 2.4 GHz Windows Mobile Hotspot so the ESP32 can join while the PC keeps its 5 GHz uplink. Hardware is a stacked prototype: ESP32 on a pin-header board, LCD with contrast pot and 8-bit data wiring, and a lower perfboard with the analog power section.",
      ro: "ESP32-AirScope este un display de telemetrie wireless construit în jurul unui ESP32-WROOM-32 și al unui LCD grafic monocrom 128×64 (Crystal Clear Technology G64128S23YBW00, compatibil ST7565/NT7534, magistrală paralelă 6800 pe 8 biți). Un sender Python pe host (airscope_sender.py) transmite utilizarea CPU și RAM a laptopului prin UDP. Core 0 rulează NetRxTask: ascultă pe portul UDP 5005, verifică markerul de start 0xA5 0x5A și CRC-16/CCITT, numără golurile de secvență (LOSS) și erorile de checksum (CRCerr), apoi pune eșantioanele într-o coadă FreeRTOS. Core 1 rulează DisplayTask la circa 20 FPS cu U8g2, afișând RSSI, RX/LOSS, CPU/RAM, un grafic CPU derulant de 116 eșantioane, status IP/CRC și un banner de alertă inversat când CPU ≥ 85%. Laptopul folosește un hotspot Windows pe 2.4 GHz, astfel încât ESP32 se poate conecta în timp ce PC-ul păstrează uplink-ul pe 5 GHz. Hardware-ul este un prototip stivuit: ESP32 pe o placă cu pini, LCD cu potențiometru de contrast și cablaj de date pe 8 biți, plus un perfboard inferior cu secțiunea analogică de alimentare."
    },
    details: {
      en: [
        "Dual-core FreeRTOS: NetRxTask on Core 0, DisplayTask on Core 1.",
        "10-byte little-endian UDP frames on port 5005 with CRC-16/CCITT.",
        "U8g2 UI at ~20 FPS: RSSI, RX/LOSS, CPU/RAM, 116-sample CPU graph.",
        "Inverted alert banner when CPU ≥ 85%; LOSS and CRCerr counters.",
        "128×64 LCD on 8-bit 6800 parallel: RES GPIO19, CS GPIO5, RS GPIO16, E GPIO17, D0–D7 on GPIO 13/14/27/26/25/33/32/23.",
        "Host sender in Python (psutil) over a 2.4 GHz laptop hotspot."
      ],
      ro: [
        "FreeRTOS dual-core: NetRxTask pe Core 0, DisplayTask pe Core 1.",
        "Cadre UDP little-endian de 10 octeți pe portul 5005, cu CRC-16/CCITT.",
        "UI U8g2 la ~20 FPS: RSSI, RX/LOSS, CPU/RAM, grafic CPU de 116 eșantioane.",
        "Banner de alertă inversat când CPU ≥ 85%; contoare LOSS și CRCerr.",
        "LCD 128×64 pe paralel 6800 pe 8 biți: RES GPIO19, CS GPIO5, RS GPIO16, E GPIO17, D0–D7 pe GPIO 13/14/27/26/25/33/32/23.",
        "Sender host în Python (psutil) prin hotspot-ul de 2.4 GHz al laptopului."
      ]
    }
  },

  // --- STM32 NUCLEO F401 BUSGUARD ---
  {
    id: "stm32-busguard",
    categoryFilter: ["embedded-sw", "hardware"],
    title: "STM32 F401 BusGuard",
    category: "Embedded Systems",
    tech: "STM32F401RE, C++, FreeRTOS, SPI2, I2C1, UART",
    image: "/images/stm32-busguard/cover.webp",
    gallery: [
      "/images/stm32-busguard/cover.webp",
      "/images/stm32-busguard/img1.webp",
      "/images/stm32-busguard/img2.webp",
      "/images/stm32-busguard/img3.webp",
      "/images/stm32-busguard/img4.webp"
    ],
    link: "https://github.com/RafaelMarian/STM32Nucleo_F401_BusGuard",
    github: "https://github.com/RafaelMarian/STM32Nucleo_F401_BusGuard",
    desc: {
      en: "Static FreeRTOS firmware on NUCLEO-F401RE: SPI/I2C bus recovery, lock-free UART buffering, and a host fault-injection replay harness.",
      ro: "Firmware FreeRTOS static pe NUCLEO-F401RE: recuperare magistrale SPI/I2C, buffer UART lock-free și harness host de injecție de defecte."
    },
    extendedSummary: {
      en: "F401-BusGuard is deterministic C++ firmware for the STM32F401RE (NUCLEO-F401RE) with FreeRTOS and 100% static allocation — no runtime heap. USART2 RX bytes enter a lock-free SPSC ring buffer (std::atomic acquire/release) and wake CliTask. A mutex-guarded FSM (Boot, Idle, Streaming, Backpressure, BusRecovery, FaultSafe) is timed with the Cortex-M4 DWT cycle counter at 84 MHz. BusEngineTask runs non-blocking SPI2 loopback (HAL_SPI_TransmitReceive_IT, CRC-16/CCITT) and I2C1 probes with HAL_I2C_DeInit/Init recovery on NACK. The UART link supports a text CLI and a 9-byte binary frame (SOF 0xA5 0x5A + CRC-16) with 80%/50% queue hysteresis and NACK QUEUE_FULL backpressure. HardFault and stack-overflow hooks store R0–R3, R12, LR, PC, PSR, CFSR and HFSR in a .noinit SRAM section that survives NVIC_SystemReset. Host tools send_replay.py and replay.csv inject normal, burst, CRC, I2C and fault cases over 115200 8N1.",
      ro: "F401-BusGuard este firmware C++ determinist pentru STM32F401RE (NUCLEO-F401RE), cu FreeRTOS și alocare 100% statică — fără heap la rulare. Octeții RX de pe USART2 intră într-un ring buffer SPSC lock-free (std::atomic acquire/release) și trezesc CliTask. Un FSM protejat cu mutex (Boot, Idle, Streaming, Backpressure, BusRecovery, FaultSafe) este cronometrat cu numărătorul DWT al Cortex-M4 la 84 MHz. BusEngineTask rulează loopback SPI2 non-blocant (HAL_SPI_TransmitReceive_IT, CRC-16/CCITT) și probe I2C1 cu recuperare HAL_I2C_DeInit/Init la NACK. Legătura UART suportă CLI text și un cadru binar de 9 octeți (SOF 0xA5 0x5A + CRC-16), cu histerezis de coadă 80%/50% și backpressure NACK QUEUE_FULL. Hook-urile HardFault și stack-overflow salvează R0–R3, R12, LR, PC, PSR, CFSR și HFSR într-o secțiune SRAM .noinit care supraviețuiește lui NVIC_SystemReset. Uneltele host send_replay.py și replay.csv injectează cazuri normale, burst, CRC, I2C și fault pe 115200 8N1."
    },
    details: {
      en: [
        "100% static FreeRTOS: tasks, queues and mutexes allocated at compile time.",
        "Lock-free SPSC ring buffer from USART2 ISR to CliTask.",
        "Guarded FSM timed with DWT->CYCCNT at 84 MHz.",
        "SPI2 loopback on PB15/PB14 with CRC-16; I2C1 probe and bus recovery on PB8/PB9.",
        "Binary 9-byte frames plus CLI; backpressure at 80% / 50% watermarks.",
        "Post-mortem crash dump in .noinit SRAM across hardware reset."
      ],
      ro: [
        "FreeRTOS 100% static: task-uri, cozi și mutex-uri alocate la compilare.",
        "Ring buffer SPSC lock-free de la ISR USART2 la CliTask.",
        "FSM cu gărzi, cronometrat cu DWT->CYCCNT la 84 MHz.",
        "Loopback SPI2 pe PB15/PB14 cu CRC-16; probă I2C1 și recuperare pe PB8/PB9.",
        "Cadre binare de 9 octeți plus CLI; backpressure la praguri 80% / 50%.",
        "Dump post-mortem în SRAM .noinit, păstrat după reset hardware."
      ]
    }
  },

  // --- PIC18F47Q10 SIGNAL THRESHOLD MONITOR ---
  {
    id: "pic18-signal-monitor",
    categoryFilter: ["embedded-sw", "hardware"],
    title: "PIC18 Signal Threshold Monitor & Logger",
    category: "Embedded Systems",
    tech: "PIC18F47Q10, C99, XC8, UART, ADCC, Octave",
    image: "/images/pic18-signal-monitor/cover.webp",
    gallery: [
      "/images/pic18-signal-monitor/cover.webp",
      "/images/pic18-signal-monitor/img1.webp",
      "/images/pic18-signal-monitor/img2.webp",
      "/images/pic18-signal-monitor/img3.webp",
      "/images/pic18-signal-monitor/img4.webp",
      "/images/pic18-signal-monitor/img5.webp",
      "/images/pic18-signal-monitor/img6.webp"
    ],
    link: "https://github.com/RafaelMarian/PIC18FSignalThresholdMonitorLogger",
    github: "https://github.com/RafaelMarian/PIC18FSignalThresholdMonitorLogger",
    desc: {
      en: "Bare-metal PIC18F47Q10 firmware: UART waveform capture, pot-set dual thresholds, noise injection, fixed-point filters, and CSV export.",
      ro: "Firmware bare-metal PIC18F47Q10: captură de forme de undă pe UART, praguri duale setate din potențiometru, injecție de zgomot, filtre în virgulă fixă și export CSV."
    },
    extendedSummary: {
      en: "Bare-metal C99 firmware for the PIC18F47Q10 on the Curiosity HPC (DM164136) board, clocked from the internal HFINTOSC at 16 MHz. Signed 16-bit samples arrive on UART1 at 9600 8N1 through an interrupt-driven 128-byte RX ring buffer (RC6 TX, RC7 RX). The on-board potentiometer on RA0 (10-bit ADCC) sets independent positive and negative thresholds (0..50 magnitude). Buttons S1 (RB4) and S2 (RC5) walk a state machine: IDLE → LOAD_SIGNAL → SET_PRAG → ADD_NOISE → FILTER_SIGNAL → RETRY_CHOICE / EXPORT_CSV, with a FAULT state cleared by CLR. Noise is an LFSR16 generator (seed 0xACE1) at OFF/LOW/MED/HIGH. Filters are fixed-point MOVING_AVG (4-sample rounded), EMA (diff >> 2) and MEDIAN_3. Samples strictly inside (prag_neg, prag_pos) pass through; values at or beyond either threshold are zeroed in the final stage. The MCU streams a CSV capture (clean, noisy, filtered, final, plus MAE) that GNU Octave plots with plot_semnale.m. Status LEDs on RA4/RA5 show state and fault blink codes. Sample buffers default to 125 points to fit device SRAM.",
      ro: "Firmware C99 bare-metal pentru PIC18F47Q10 pe placa Curiosity HPC (DM164136), tactat din HFINTOSC intern la 16 MHz. Eșantioanele signed pe 16 biți sosesc pe UART1 la 9600 8N1 printr-un ring buffer RX de 128 de octeți, condus de întreruperi (RC6 TX, RC7 RX). Potențiometrul de pe RA0 (ADCC pe 10 biți) setează praguri independente pozitiv și negativ (magnitudine 0..50). Butoanele S1 (RB4) și S2 (RC5) parcurg o mașină de stări: IDLE → LOAD_SIGNAL → SET_PRAG → ADD_NOISE → FILTER_SIGNAL → RETRY_CHOICE / EXPORT_CSV, cu o stare FAULT ștearsă prin CLR. Zgomotul este un generator LFSR16 (seed 0xACE1) pe nivelurile OFF/LOW/MED/HIGH. Filtrele sunt în virgulă fixă: MOVING_AVG (medie rotunjită pe 4 eșantioane), EMA (diff >> 2) și MEDIAN_3. Eșantioanele strict în interiorul intervalului (prag_neg, prag_pos) trec neschimbate; valorile la sau dincolo de oricare prag sunt puse pe 0 în etapa finală. MCU-ul transmite o captură CSV (clean, noisy, filtered, final, plus MAE) pe care GNU Octave o plotează cu plot_semnale.m. LED-urile de status de pe RA4/RA5 afișează coduri de blink pentru stare și fault. Bufferele de eșantioane au implicit 125 de puncte, ca să încapă în SRAM-ul dispozitivului."
    },
    details: {
      en: [
        "PIC18F47Q10 on Curiosity HPC; HFINTOSC 16 MHz; XC8 C99 in MPLAB X.",
        "UART1 9600 8N1 with a 128-byte interrupt RX ring buffer.",
        "RA0 potentiometer sets prag_pos and prag_neg (0..50).",
        "LFSR16 noise: OFF / LOW / MED / HIGH.",
        "Fixed-point MOVING_AVG, EMA and MEDIAN_3; dual-threshold windowing.",
        "CSV export over UART; Octave plots of clean / noisy / filtered / final."
      ],
      ro: [
        "PIC18F47Q10 pe Curiosity HPC; HFINTOSC 16 MHz; XC8 C99 în MPLAB X.",
        "UART1 9600 8N1 cu ring buffer RX de 128 de octeți, pe întreruperi.",
        "Potențiometrul de pe RA0 setează prag_pos și prag_neg (0..50).",
        "Zgomot LFSR16: OFF / LOW / MED / HIGH.",
        "MOVING_AVG, EMA și MEDIAN_3 în virgulă fixă; fereastră cu prag dual.",
        "Export CSV pe UART; ploturi Octave pentru clean / noisy / filtered / final."
      ]
    }
  },

  // --- RASPBERRY PI PICO NN ANOMALY DETECTION ---
  {
    id: "pico-nn-anomaly",
    categoryFilter: ["embedded-sw", "hardware"],
    title: "Neural Network — Edge AI / Anomaly Detection using Raspberry Pi Pico",
    category: "Edge AI & Embedded",
    tech: "Python, TensorFlow, C++17, Pico SDK, RP2040",
    image: "/images/pico-nn-anomaly/cover.webp",
    gallery: [
      "/images/pico-nn-anomaly/cover.webp",
      "/images/pico-nn-anomaly/img1.webp"
    ],
    link: "/docs/pico-anomaly-detection.pdf",
    github: "https://github.com/RafaelMarian/RaspberryPIPicoNNAnomalyDetection",
    desc: {
      en: "Autoencoder anomaly detector trained on the AI4I 2020 dataset and deployed on a Raspberry Pi Pico, with inference in about 40 µs per sample.",
      ro: "Detector de anomalii de tip autoencoder, antrenat pe setul de date AI4I 2020 și rulat pe un Raspberry Pi Pico, cu inferență de circa 40 µs pe eșantion."
    },
    extendedSummary: {
      en: "An autoencoder is trained in Python (pandas, NumPy, scikit-learn, TensorFlow) on normal samples from the real AI4I 2020 Predictive Maintenance dataset. The weights are then exported to C++ (model_weights.h) and run on a Raspberry Pi Pico (RP2040, dual-core Cortex-M0+, 264 KB SRAM) using the Pico SDK and CMake (C++17). The network is 5 → 8 → 4 → 8 → 5 with ReLU activations, trained for 40 epochs with Adam and MSE; the five inputs are air temperature, process temperature, rotational speed, torque, and tool wear. An anomaly is flagged when the mean absolute reconstruction error crosses a threshold. On-device inference takes about 40 microseconds per sample, with results reported over serial (pyserial).",
      ro: "Un autoencoder este antrenat în Python (pandas, NumPy, scikit-learn, TensorFlow) pe eșantioane normale din setul real AI4I 2020 Predictive Maintenance. Ponderile sunt apoi exportate în C++ (model_weights.h) și rulate pe un Raspberry Pi Pico (RP2040, dual-core Cortex-M0+, 264 KB SRAM) cu Pico SDK și CMake (C++17). Rețeaua este 5 → 8 → 4 → 8 → 5, cu activări ReLU, antrenată 40 de epoci cu Adam și MSE; cele cinci intrări sunt temperatura aerului, temperatura de proces, turația, cuplul și uzura sculei. O anomalie este semnalată când eroarea medie absolută de reconstrucție depășește un prag. Inferența pe dispozitiv durează circa 40 de microsecunde pe eșantion, iar rezultatele sunt transmise pe serial (pyserial)."
    },
    details: {
      en: [
        "Trained on normal AI4I 2020 data only (Python / TensorFlow).",
        "Weights exported to C++ (model_weights.h) and built with Pico SDK + CMake.",
        "Network 5 → 8 → 4 → 8 → 5, ReLU, Adam, MSE, 40 epochs.",
        "Anomaly score: mean absolute reconstruction error vs. a threshold.",
        "On-device inference ≈ 40 µs/sample; results over serial (pyserial).",
        '<a href="/docs/pico-anomaly-detection.pdf" target="_blank" rel="noreferrer">Project write-up (PDF)</a>',
        'Cover photo: Raspberry Pi Pico by Michael H. („Laserlicht”), <a href="https://commons.wikimedia.org/wiki/File:Raspberry_pi_pico_(cropped)_top.jpg" target="_blank" rel="noreferrer">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> (resized).'
      ],
      ro: [
        "Antrenat doar pe date normale AI4I 2020 (Python / TensorFlow).",
        "Ponderi exportate în C++ (model_weights.h) și compilate cu Pico SDK + CMake.",
        "Rețea 5 → 8 → 4 → 8 → 5, ReLU, Adam, MSE, 40 de epoci.",
        "Scor de anomalie: eroarea medie absolută de reconstrucție față de un prag.",
        "Inferență pe dispozitiv ≈ 40 µs/eșantion; rezultate pe serial (pyserial).",
        '<a href="/docs/pico-anomaly-detection.pdf" target="_blank" rel="noreferrer">Documentația proiectului (PDF)</a>',
        'Fotografie de copertă: Raspberry Pi Pico de Michael H. („Laserlicht”), <a href="https://commons.wikimedia.org/wiki/File:Raspberry_pi_pico_(cropped)_top.jpg" target="_blank" rel="noreferrer">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> (redimensionată).'
      ]
    }
  },

  // --- CUSTOM PIC24FJ256GB110 DEVELOPMENT BOARD ---
  {
    id: "pic24-custom-board",
    categoryFilter: ["embedded-sw", "hardware"],
    title: "Custom PIC24FJ256GB110 Development Board",
    category: "Embedded Systems",
    tech: "PIC24FJ256GB110, XC16, MPLAB X, PICkit 5",
    image: "/images/pic24-custom-board/cover.webp",
    gallery: [
      "/images/pic24-custom-board/cover.webp",
      "/images/pic24-custom-board/img1.webp",
      "/images/pic24-custom-board/img2.webp",
      "/images/pic24-custom-board/img3.webp"
    ],
    link: "/docs/pic24-custom-board-notes.pdf",
    desc: {
      en: "Hand-built PIC24FJ256GB110 development board with a 12 V-to-3.3 V regulator chain, USB power and bootloader, and PICkit 5 in-circuit programming — the base board used by the Stepper Motor Controller project.",
      ro: "Placă de dezvoltare PIC24FJ256GB110 construită manual, cu lanț de regulatoare 12 V–3.3 V, alimentare și bootloader USB și programare in-circuit cu PICkit 5 — placa de bază folosită de proiectul Stepper Motor Controller."
    },
    extendedSummary: {
      en: "A two-layer perfboard development board for a PIC24FJ256GB110, built on brass standoffs around a MAJ-STAR MS-DIP/QFP adapter. The power section steps 12 V down to 9 V, 5 V and 3.3 V with L7809, L7805 and L7803 regulators, with 0.1 µF and 100 µF decoupling, a 10 µF start capacitor, and USB as an alternate supply; the MCU runs at 3.3 V. An 8 MHz crystal and PLL provide a 32 MHz system clock. In-circuit programming uses a PICkit 5 on PGD, PGC and MCLR, with a 10 kΩ MCLR pull-up and a reset/boot button. A USB bootloader taken from Microchip / MPLAB examples keeps the board in boot mode when the boot button is held; otherwise it jumps to the application at 0x2000, with about 8 KB reserved for the bootloader. Firmware is built with XC16 in MPLAB X. This is the base board used by the Stepper Motor Controller project.",
      ro: "Placă de dezvoltare pe două nivele de perfboard pentru un PIC24FJ256GB110, construită pe stâlpi de alamă în jurul unui adaptor MAJ-STAR MS-DIP/QFP. Secțiunea de alimentare coboară 12 V la 9 V, 5 V și 3.3 V cu regulatoare L7809, L7805 și L7803, cu decuplare de 0.1 µF și 100 µF, un condensator de start de 10 µF și USB ca sursă alternativă; MCU-ul rulează la 3.3 V. Un cuarț de 8 MHz și PLL-ul asigură un ceas de sistem de 32 MHz. Programarea in-circuit folosește un PICkit 5 pe PGD, PGC și MCLR, cu pull-up de 10 kΩ pe MCLR și un buton de reset/boot. Un bootloader USB preluat din exemplele Microchip / MPLAB păstrează placa în modul boot când butonul de boot este ținut apăsat; altfel sare la aplicație la 0x2000, cu circa 8 KB rezervați pentru bootloader. Firmware-ul este construit cu XC16 în MPLAB X. Aceasta este placa de bază folosită de proiectul Stepper Motor Controller."
    },
    details: {
      en: [
        "PIC24FJ256GB110 on a MAJ-STAR MS-DIP/QFP adapter; two-layer perfboard on brass standoffs.",
        "Power: 12 V → 9 V → 5 V → 3.3 V (L7809 / L7805 / L7803), plus USB supply.",
        "8 MHz crystal with PLL to 32 MHz; VDD 3.3 V.",
        "PICkit 5 in-circuit programming (PGD / PGC / MCLR, 10 kΩ pull-up + button).",
        "USB bootloader from Microchip examples: boot button stays in boot mode, else app at 0x2000 (~8 KB reserved).",
        "Toolchain: MPLAB X / XC16.",
        "Base board used by the Stepper Motor Controller project.",
        '<a href="/docs/pic24-custom-board-notes.pdf" target="_blank" rel="noreferrer">Project notes (PDF)</a>'
      ],
      ro: [
        "PIC24FJ256GB110 pe adaptor MAJ-STAR MS-DIP/QFP; perfboard pe două nivele, pe stâlpi de alamă.",
        "Alimentare: 12 V → 9 V → 5 V → 3.3 V (L7809 / L7805 / L7803), plus USB.",
        "Cuarț 8 MHz cu PLL la 32 MHz; VDD 3.3 V.",
        "Programare in-circuit cu PICkit 5 (PGD / PGC / MCLR, pull-up 10 kΩ + buton).",
        "Bootloader USB din exemple Microchip: butonul de boot rămâne în modul boot, altfel aplicația la 0x2000 (circa 8 KB rezervați).",
        "Toolchain: MPLAB X / XC16.",
        "Placa de bază folosită de proiectul Stepper Motor Controller.",
        '<a href="/docs/pic24-custom-board-notes.pdf" target="_blank" rel="noreferrer">Notițe de proiect (PDF)</a>'
      ]
    }
  },

  // --- STEPPER MOTOR CONTROLLER (PIC24) ---
  {
    id: "stepper-pic24",
    categoryFilter: ["embedded-sw", "hardware"],
    title: "Stepper Motor Controller — PIC24",
    category: "Embedded Systems",
    tech: "PIC24FJ256GB110, DRV8825, XC16, NEMA-17",
    image: "/images/stepper-pic24/cover.webp",
    gallery: [
      "/images/stepper-pic24/cover.webp",
      "/images/stepper-pic24/img1.webp",
      "/images/stepper-pic24/img2.webp"
    ],
    link: "https://github.com/RafaelMarian/MotorControlPIC",
    github: "https://github.com/RafaelMarian/MotorControlPIC",
    desc: {
      en: "Bare-metal PIC24 controller for a NEMA-17 stepper: multiplexed 7-segment UI, ISR-driven STEP pulses, DRV8825 driver.",
      ro: "Controller bare-metal PIC24 pentru stepper NEMA-17: UI 7-segment multiplexat, impulsuri STEP din ISR, driver DRV8825."
    },
    extendedSummary: {
      en: "Embedded control system for a NEMA-17 stepper motor, built around a PIC24FJ256GB110 and a DRV8825 driver. The UI is a multiplexed 3-digit 7-segment display and two buttons: the shown value (000–100) sets motor speed in real time. Three status LEDs run a continuous chase. Stepping is generated with a Timer1 interrupt (STEP pulses), with direction and enable handled in firmware. The board is a custom prototype on perfboard with dense point-to-point wiring. The power section uses Manhattan-style construction on a copper ground plane (solid return path, short power loops, cleaner motor supply). Logic, MCU, display, buttons, and the DRV8825 sit on the perfboard above, programmed in-circuit with a PICkit 5. Motor power is 12 V on VM; coil current is set with AVREF/BVREF (not VM). The stepper uses paired coil wiring into AOUT/BOUT. Demonstrates bare-metal C on PIC24 (MPLAB X / XC16): GPIO, multiplexed display, debounced UI with hold-to-repeat, ISR-driven motion control, and speed mapping from a user setpoint — plus practical hardware skills in prototype layout, mixed Manhattan + wired assembly, and driver bring-up.",
      ro: "Sistem de control embedded pentru un motor pas cu pas NEMA-17, construit în jurul PIC24FJ256GB110 și al driverului DRV8825. UI-ul e un display 7-segment cu 3 digiți multiplexat și două butoane: valoarea afișată (000–100) setează viteza motorului în timp real. Trei LED-uri de status rulează un chase continuu. Pașii sunt generați cu Timer1 în interrupt (impulsuri STEP), iar direcția și enable sunt gestionate în firmware. Placa e un prototip custom pe perfboard cu cablaj punct-la-punct dens. Secțiunea de alimentare folosește construcție tip Manhattan pe plan de masă cupru (retur solid, bucle scurte, alimentare motor mai curată). Logica, MCU, display, butoane și DRV8825 stau pe perfboard deasupra, programate in-circuit cu PICkit 5. Alimentarea motorului e 12 V pe VM; curentul pe bobine se setează cu AVREF/BVREF (nu VM). Stepperul folosește cablare pe perechi de bobine în AOUT/BOUT. Demonstrează C bare-metal pe PIC24 (MPLAB X / XC16): GPIO, display multiplexat, UI cu debounce și hold-to-repeat, control mișcare din ISR și mapare viteză din setpoint — plus abilități practice de layout prototip, asamblare mixtă Manhattan + cablaj și bring-up driver."
    },
    details: {
      en: [
        "PIC24FJ256GB110 firmware in XC16 (MPLAB X).",
        "DRV8825 stepper driver: STEP from Timer1 ISR, DIR/EN in software.",
        "Multiplexed 3-digit 7-segment UI; speed setpoint 000–100.",
        "Debounced buttons with hold-to-repeat; LED chase status.",
        "12 V motor supply on VM; current set via AVREF/BVREF.",
        "Perfboard + Manhattan copper ground plane; PICkit 5 ISP."
      ],
      ro: [
        "Firmware PIC24FJ256GB110 în XC16 (MPLAB X).",
        "Driver stepper DRV8825: STEP din Timer1 ISR, DIR/EN în software.",
        "UI 7-segment 3 digiți multiplexat; setpoint viteză 000–100.",
        "Butoane cu debounce și hold-to-repeat; chase LED status.",
        "Alimentare motor 12 V pe VM; curent setat pe AVREF/BVREF.",
        "Perfboard + plan masă Manhattan; programare PICkit 5."
      ]
    }
  },

  // --- PIC FILTER ANALYZER ---
  {
    id: "pic-filter-analyzer",
    categoryFilter: ["embedded-sw", "hardware"],
    title: "PIC Filter Analyzer",
    category: "Embedded Systems",
    tech: "C, PIC24, MPLAB X, ADC, GPIO, character LCD",
    image: "/images/pic-filter-analyzer/cover.webp",
    gallery: [
      "/images/pic-filter-analyzer/cover.webp",
      "/images/pic-filter-analyzer/img1.webp",
      "/images/pic-filter-analyzer/img2.webp",
      "/images/pic-filter-analyzer/img3.webp"
    ],
    link: "https://github.com/RafaelMarian/PICProjectFilterAnalyzer",
    github: "https://github.com/RafaelMarian/PICProjectFilterAnalyzer",
    desc: {
      en: "Bare-metal PIC24 firmware: buttons, DIP switches, ADC pot, status LEDs, and a custom 20×4 LCD — hardware layer for an interactive filter / signal demo.",
      ro: "Firmware bare-metal PIC24: butoane, DIP switch, pot ADC, LED-uri status și LCD 20×4 custom — stratul hardware pentru un demo interactiv de filtru / semnal."
    },
    extendedSummary: {
      en: "Bare-metal C firmware for a PIC24FJ256GB110, built in MPLAB X. It wires up the board’s real I/O so the MCU can read user input, sample an analog signal, drive status LEDs, and show feedback on a character LCD — the hardware layer for an interactive filter / signal demo. The firmware configures GPIO for buttons and DIP switches, ADC for a potentiometer (with LED thresholds by range), and a custom 20×4 LCD driver in 4-bit mode (init, commands, cursor, text). Clock and pin setup are done through Microchip’s toolchain so the app stays close to the silicon. Prototype uses Manhattan-style construction on a copper ground plane with PICkit 5 in-circuit programming.",
      ro: "Firmware C bare-metal pentru PIC24FJ256GB110, construit în MPLAB X. Conectează I/O-ul real al plăcii astfel încât MCU-ul să citească input de la utilizator, să eșantioneze un semnal analogic, să comande LED-uri de status și să afișeze feedback pe un LCD caracter — stratul hardware pentru un demo interactiv de filtru / semnal. Firmware-ul configurează GPIO pentru butoane și DIP switch-uri, ADC pentru un potențiometru (cu praguri LED pe intervale) și un driver LCD 20×4 custom pe 4 biți (init, comenzi, cursor, text). Clock-ul și pinii sunt setați prin toolchain-ul Microchip, aproape de silicon. Prototipul folosește construcție tip Manhattan pe plan de masă cupru, cu programare in-circuit PICkit 5."
    },
    details: {
      en: [
        "<strong>LCD 20×4 (4-bit):</strong> RD14=RS, RD4=E, RD5=RW, RE4–RE7=D4–D7, RD15=backlight, RA14=reset.",
        "<strong>Buttons (active low, CN pull-ups):</strong> RB8–RB11 = Button 1–4 (CN26–CN29).",
        "<strong>DIP switches (active low):</strong> RA1, RB13, RB0, RB1 = Switch 1–4.",
        "<strong>ADC:</strong> RB5 / AN5 = potentiometer.",
        "<strong>LEDs by pot range:</strong> RB3 (≤337), RB4 (338–675), RC1 (&gt;675).",
        "Custom LCD driver + GPIO/ADC bring-up on PIC24FJ256GB110 (MPLAB X)."
      ],
      ro: [
        "<strong>LCD 20×4 (4 biți):</strong> RD14=RS, RD4=E, RD5=RW, RE4–RE7=D4–D7, RD15=backlight, RA14=reset.",
        "<strong>Butoane (active low, CN pull-up):</strong> RB8–RB11 = Buton 1–4 (CN26–CN29).",
        "<strong>DIP switch (active low):</strong> RA1, RB13, RB0, RB1 = Switch 1–4.",
        "<strong>ADC:</strong> RB5 / AN5 = potențiometru.",
        "<strong>LED-uri pe interval pot:</strong> RB3 (≤337), RB4 (338–675), RC1 (&gt;675).",
        "Driver LCD custom + bring-up GPIO/ADC pe PIC24FJ256GB110 (MPLAB X)."
      ]
    }
  },

  // --- ARDUINO + RPi SENSING & COOLING ---
  {
    id: "arduino-rpi-sensing",
    categoryFilter: ["embedded-sw", "hardware"],
    title: "Arduino + Raspberry Pi Sensing & Cooling",
    category: "Embedded Systems",
    tech: "Arduino Nano, Arduino Due, C, Raspberry Pi, Python",
    image: "/images/arduino-rpi-sensing/cover.webp",
    gallery: [
      "/images/arduino-rpi-sensing/cover.webp",
      "/images/arduino-rpi-sensing/img1.webp",
      "/images/arduino-rpi-sensing/img2.webp",
      "/images/arduino-rpi-sensing/img3.webp"
    ],
    desc: {
      en: "Dual-MCU system: Nano cooling for Raspberry Pi and Due multi-sensor front-end (temperature, pH, light/lux).",
      ro: "Sistem dual-MCU: răcire pe Nano pentru Raspberry Pi și front-end multi-senzor pe Due (temperatură, pH, lumină/lux)."
    },
    extendedSummary: {
      en: "An embedded hardware/software project linking Arduino boards with a Raspberry Pi 3. The Arduino Nano (ATmega328, 16 MHz, 5 V) handles thermal management: NTC thermistor sensing (Steinhart–Hart) and a cooling fan driven via a 2N2222 transistor. The Arduino Due (ARM Cortex-M3, 84 MHz, 3.3 V) acquires analog channels for temperature, pH, and light — including a photodiode path through a transimpedance amplifier (TIA), NTC divider, pH probe conditioning, and a 10k/10k reference. Potentiometers (PT1–PT3) allow simulation of Temp / pH / Lux during bring-up. Sensor data is monitored from the Pi (Python on Debian/Linux).",
      ro: "Proiect embedded hardware/software care leagă plăci Arduino de un Raspberry Pi 3. Arduino Nano (ATmega328, 16 MHz, 5 V) face management termic: senzor NTC (Steinhart–Hart) și ventilator comandat prin 2N2222. Arduino Due (ARM Cortex-M3, 84 MHz, 3.3 V) achiziționează canale analogice pentru temperatură, pH și lumină — inclusiv cale fotodiodă prin amplificator de transimpedanță (TIA), divizor NTC, condiționare sondă pH și referință 10k/10k. Potențiometrele (PT1–PT3) simulează Temp / pH / Lux la aducerea pe banc. Datele sunt monitorizate de pe Pi (Python pe Debian/Linux)."
    },
    details: {
      en: [
        "Arduino Nano cooling loop: NTC sensing + 2N2222 fan drive.",
        "Arduino Due analog front-end: Temp, pH, Lux (photodiode TIA).",
        "Steinhart–Hart temperature conversion; Nernst-based pH path.",
        "PT1–PT3 potentiometers for sensor simulation during testing.",
        "Raspberry Pi 3 host (Python / Debian) for cross-monitoring.",
        "Bench prototype with dual MCUs, fan, and sensor housing."
      ],
      ro: [
        "Buclă răcire pe Arduino Nano: NTC + ventilator 2N2222.",
        "Front-end analog Due: Temp, pH, Lux (fotodiodă + TIA).",
        "Conversie Steinhart–Hart; cale pH pe baza Nernst.",
        "Potențiometre PT1–PT3 pentru simulare senzori la test.",
        "Host Raspberry Pi 3 (Python / Debian) pentru monitorizare.",
        "Prototip pe banc cu dual MCU, ventilator și carcasă senzor."
      ]
    }
  },

  // --- 8051 MONITOR ---
  {
    id: "micro-8051",
    categoryFilter: "embedded-sw",
    title: "8051 Environment Monitor",
    category: "Embedded Systems",
    tech: "Assembly, Proteus",
    image: "/images/micro-8051/cover.webp",
    gallery: ["/images/micro-8051/img1.webp", "/images/micro-8051/img2.webp", "/images/micro-8051/img3.webp", "/images/micro-8051/img4.webp", "/images/micro-8051/img5.webp", "/images/micro-8051/img6.webp"],
    link: "https://github.com/RafaelMarian/8051-microcontrollers.-",
    github: "https://github.com/RafaelMarian/8051-microcontrollers.-",
    desc: {
      en: "Low-level Assembly programming for environmental sensor interfacing.",
      ro: "Programare low-level în Asamblare pentru interfațarea senzorilor de mediu."
    },
    extendedSummary: {
      en: "Demonstrates fundamental embedded skills by implementing I2C and ADC protocols from scratch in Assembly language. The system monitors temperature and humidity and displays data on an LCD, simulated entirely in Proteus.",
      ro: "Demonstrează abilități fundamentale embedded prin implementarea protocoalelor I2C și ADC de la zero în limbaj de Asamblare. Sistemul monitorizează temperatura și umiditatea și afișează datele pe un LCD, simulat complet în Proteus."
    },
    details: {
      en: ["Assembly Language.", "I2C & ADC Implementation.", "Proteus Simulation.", "LCD Interfacing."],
      ro: ["Limbaj de Asamblare.", "Implementare I2C & ADC.", "Simulare Proteus.", "Interfațare LCD."]
    }
  },

  // --- PCB ---
  {
    id: "pcb-design",
    categoryFilter: "hardware",
    title: "Multi-layer PCB Design",
    category: "Electronics",
    tech: "OrCad",
    image: "/images/pcb/cover.webp",
    gallery: ["/images/pcb/img1.webp", "/images/pcb/img2.webp", "/images/pcb/img3.webp", "/images/pcb/img4.webp", "/images/pcb/img5.webp", "/images/pcb/img6.webp"],
    link: "https://github.com/RafaelMarian/PCB-Design",
    github: "https://github.com/RafaelMarian/PCB-Design",
    desc: { 
      en: "Professional multi-layer PCB layouts with signal integrity considerations.", 
      ro: "Layout-uri PCB multi-strat profesionale cu considerații de integritate a semnalului." 
    },
    extendedSummary: { 
      en: "Executed the complete hardware design flow: Schematic Capture, Footprint Creation, and Layout Routing. Included Design Rule Checks (DRC) and specific routing strategies for ground planes and power distribution.", 
      ro: "Executarea fluxului complet de design hardware: Captură Schematică, Creare Amprente și Rutare Layout. A inclus Verificări DRC și strategii specifice de rutare pentru planuri de masă și distribuția puterii." 
    },
    details: { 
      en: ["OrCad Capture & Layout.", "Multi-layer Routing.", "DRC Validation."], 
      ro: ["OrCad Capture & Layout.", "Rutare Multi-strat.", "Validare DRC."] 
    }
  },

  // --- LIQUID CONTROL ---
  {
    id: "liquid-control",
    categoryFilter: "hardware",
    title: "Liquid Level Control",
    category: "Simulation",
    tech: "PSpice",
    image: "/images/liquid-control/cover.webp",
    gallery: ["/images/liquid-control/img1.webp", "/images/liquid-control/img2.webp", "/images/liquid-control/img3.webp", "/images/liquid-control/img4.webp", "/images/liquid-control/img5.webp", "/images/liquid-control/img6.webp"],
    link: "https://github.com/RafaelMarian/Liquid-level-control-system-",
    github: "https://github.com/RafaelMarian/Liquid-level-control-system-",
    desc: { 
      en: "Analog control loop simulation validated with Monte Carlo analysis.", 
      ro: "Simulare buclă de control analogic validată cu analiză Monte Carlo." 
    },
    extendedSummary: { 
      en: "Design of an automated control system using operational amplifiers and feedback loops. System stability and robustness were tested using PSpice simulations including Worst-Case and Monte Carlo scenarios.", 
      ro: "Proiectarea unui sistem de control automat folosind amplificatoare operaționale și bucle de reacție. Stabilitatea și robustețea sistemului au fost testate folosind simulări PSpice, inclusiv scenarii Worst-Case și Monte Carlo." 
    },
    details: { 
      en: ["Analog Circuit Design.", "Feedback Control Loops.", "Monte Carlo Analysis."], 
      ro: ["Design Circuit Analogic.", "Bucle de Control cu Reacție.", "Analiză Monte Carlo."] 
    }
  },

  // --- CLASS B ---
  {
    id: "class-b",
    categoryFilter: "hardware",
    title: "Class B Amplifier",
    category: "Electronics",
    tech: "Simulink",
    image: "/images/class-b/cover.webp",
    gallery: ["/images/class-b/img1.webp", "/images/class-b/img2.webp", "/images/class-b/img3.webp", "/images/class-b/img4.webp", "/images/class-b/img5.webp", "/images/class-b/img6.webp"],
    link: "https://github.com/RafaelMarian/Class-B-Amplifier-",
    github: "https://github.com/RafaelMarian/Class-B-Amplifier-",
    desc: { 
      en: "Efficiency and distortion analysis of Push-Pull topology.", 
      ro: "Analiza eficienței și distorsiunilor topologiei Push-Pull." 
    },
    extendedSummary: { 
      en: "Investigation of Class-B amplifier characteristics, specifically focusing on crossover distortion elimination and power efficiency compared to Class-A. Waveform analysis performed in Simulink.", 
      ro: "Investigarea caracteristicilor amplificatorului Clasa-B, concentrându-se specific pe eliminarea distorsiunilor de crossover și eficiența energetică comparativ cu Clasa-A. Analiza formelor de undă realizată în Simulink." 
    },
    details: { 
      en: ["Push-Pull Topology.", "Crossover Distortion.", "Power Efficiency Analysis."], 
      ro: ["Topologie Push-Pull.", "Distorsiuni de Crossover.", "Analiza Eficienței Energetice."] 
    }
  },

  // --- IMAGE PROCESSING ---
  {
    id: "laplace-img",
    categoryFilter: "software",
    title: "Image Filtering Algorithms",
    category: "Computer Vision",
    tech: "Python, OpenCV",
    image: "/images/laplace/cover.webp",
    gallery: ["/images/laplace/img1.webp", "/images/laplace/img2.webp", "/images/laplace/img3.webp", "/images/laplace/img4.webp", "/images/laplace/img5.webp", "/images/laplace/img6.webp"],
    link: "https://github.com/RafaelMarian/ImageProcessing-Laplacian.Gaussian",
    github: "https://github.com/RafaelMarian/ImageProcessing-Laplacian.Gaussian",
    desc: { 
      en: "Edge detection using second-order differential operators.", 
      ro: "Detecția marginilor folosind operatori diferențiali de ordinul doi." 
    },
    extendedSummary: { 
      en: "Algorithmic implementation of Laplacian and Gaussian filters for feature extraction. Focuses on the mathematical application of convolution masks in image processing.", 
      ro: "Implementarea algoritmică a filtrelor Laplacian și Gaussian pentru extragerea trăsăturilor. Se concentrează pe aplicația matematică a măștilor de convoluție în procesarea imaginilor." 
    },
    details: { 
      en: ["Computer Vision Algorithms.", "Convolution Masks.", "Python Implementation."], 
      ro: ["Algoritmi Computer Vision.", "Măști de Convoluție.", "Implementare Python."] 
    }
  },

  // --- FLUTTER APP ---
  {
    id: "flutter-fitness",
    categoryFilter: ["mobile", "software"],
    title: "NRStrength — Fitness Tracker",
    category: "Mobile App",
    tech: "Flutter, Dart, Android",
    image: "/images/flutter/cover.webp", 
    gallery: ["/images/flutter/img1.webp", "/images/flutter/img2.webp", "/images/flutter/img3.webp", "/images/flutter/img4.webp", "/images/flutter/img5.webp", "/images/flutter/img6.webp"],
    playStore: playStoreLinks.fitness,
    link: "/apps/nrstrength",
    github: "https://github.com/RafaelMarian",
    desc: {
      en: "Comprehensive fitness app with real-time syncing and analytics replacing traditional paper logs.",
      ro: "Aplicație completă de fitness cu sincronizare în timp real și analize, înlocuind jurnalul clasic."
    },
    extendedSummary: {
      en: "A cross-platform solution developed in Flutter to modernize workout tracking. It uses and AI coach to start a 3 months cycle but also RPG style gamification techniques. The app calculates 1RM, tracks volume history, and provides graphical insights into progress.",
      ro: "O soluție cross-platform dezvoltată în Flutter pentru modernizarea monitorizării antrenamentelor. Porneste un program pe 3 luni de antrenament folosind un Coach AI. Aplicația calculează 1RM, istoricul volumului și oferă grafice de progres pe langa multe altele."
    },
    details: {
      en: ["Cross-platform Architecture (Mobile/Web).", "State Management (Provider).", "Automated Netlify Deployment."],
      ro: ["Arhitectură Cross-platform (Mobil/Web).", "State Management (Provider).", "Deploy Automat pe Netlify."]
    }
  },

  // --- AI PURCHASE PREDICTION ---
  {
    id: "ai-purchase",
    categoryFilter: ["web", "software"],
    title: "Product Purchase AI Prediction",
    category: "Full Stack AI",
    tech: "Python, React, Docker, Flask",
    image: "/images/ai-purchase/cover.webp",
    gallery: ["/images/ai-purchase/img1.webp", "/images/ai-purchase/img2.webp", "/images/ai-purchase/img3.webp", "/images/ai-purchase/img4.webp", "/images/ai-purchase/img5.webp", "/images/ai-purchase/img6.webp"],
    link: "https://github.com/RafaelMarian/ai-insights",
    github: "https://github.com/RafaelMarian/ai-insights",
    desc: {
      en: "Full-stack web app predicting purchase trends using ML models served via Flask.",
      ro: "Aplicație web Full-stack ce prezice tendințele de cumpărare folosind modele ML servite prin Flask."
    },
    extendedSummary: {
      en: "Integrates Data Science with Modern Web Development. A Random Forest model trained on historical data is exposed via a Python Flask API. The frontend is a responsive React dashboard that visualizes prediction confidence. The entire stack is containerized using Docker for consistent deployment.",
      ro: "Integrează Data Science cu Dezvoltarea Web modernă. Un model Random Forest antrenat pe date istorice este expus printr-un API Python Flask. Frontend-ul este un dashboard React responsiv care vizualizează încrederea predicției. Întregul stack este containerizat folosind Docker pentru un deploy consistent."
    },
    details: {
      en: ["Flask API & Python ML.", "React Dashboard.", "Docker Containerization.", "REST API Architecture."],
      ro: ["API Flask & Python ML.", "Dashboard React.", "Containerizare Docker.", "Arhitectură REST API."]
    }
  },

  // --- NRSTRENGTH WEBSITE ---
  {
    id: "nrstrength-website",
    categoryFilter: "web",
    title: "NRStrength — Website",
    category: "Web Development",
    tech: "React, CSS3",
    image: "/images/nrstrength-web/cover.webp",
    gallery: ["/images/nrstrength-web/img1.webp", "/images/nrstrength-web/img2.webp", "/images/nrstrength-web/img3.webp", "/images/nrstrength-web/img4.webp", "/images/nrstrength-web/img5.webp", "/images/nrstrength-web/img6.webp"],
    link: "https://nrstrength.netlify.app/",
    github: "https://github.com/RafaelMarian",
    desc: {
      en: "Promotional landing page for the fitness application.",
      ro: "Landing page de prezentare pentru aplicația de fitness."
    },
    extendedSummary: {
      en: "A responsive presentation website designed to convert visitors into app users. Showcases features, screenshots, and download links for NRStrength.",
      ro: "Un site de prezentare responsiv conceput pentru a converti vizitatorii în utilizatori ai aplicației. Prezintă funcționalități, capturi de ecran și link-uri de descărcare pentru NRStrength."
    },
    details: {
      en: ["React SPA.", "Responsive Layout.", "Modern UI/UX."],
      ro: ["React SPA.", "Layout Responsiv.", "UI/UX Modern."]
    }
  },

  // --- PORTFOLIO SITE ---
  {
    id: "portfolio-site",
    categoryFilter: "web",
    title: "Personal Portfolio Website",
    category: "Web Development",
    tech: "React, Vite, CSS3",
    image: "/images/portfolio/cover.webp", 
    gallery: ["/images/portfolio/img1.webp", "/images/portfolio/img2.webp", "/images/portfolio/img3.webp", "/images/portfolio/img4.webp", "/images/portfolio/img5.webp", "/images/portfolio/img6.webp"],
    link: "#",
    github: "https://github.com/RafaelMarian/rafael-portfolio",
    desc: {
      en: "The modern React portfolio you are currently browsing.",
      ro: "Portofoliul modern React pe care îl navighezi chiar acum."
    },
    extendedSummary: {
      en: "A complete showcase of engineering skills built with React and Vite. Features advanced filtering, interactive galleries, glassmorphism UI, and dark mode support.",
      ro: "O prezentare completă a abilităților inginerești construită cu React și Vite. Include filtrare avansată, galerii interactive, UI glassmorphism și suport Dark Mode."
    },
    details: {
      en: ["React Hooks & State.", "Glassmorphism UI.", "Dark Mode Engine."],
      ro: ["React Hooks & State.", "UI Glassmorphism.", "Motor Dark Mode."]
    }
  },

  {
    id: "cns-website",
    categoryFilter: ["web"],
    title: "CNS Website",
    category: "Web Development",
    tech: "React, CSS, JavaScript",
    image: "/images/cns-website/cover.webp",
    gallery: ["/images/cns-website/img1.webp", "/images/cns-website/img2.webp", "/images/cns-website/img3.webp", "/images/cns-website/img4.webp", "/images/cns-website/img5.webp", "/images/cns-website/img6.webp"],
    link: "#",
    github: "#",
    desc: {
      en: "A modern website for my high school, Colegiul Național 'Silvania' Zalău.",
      ro: "Un site web modern pentru liceul meu, Colegiul Național 'Silvania' Zalău."
    },
    extendedSummary: {
      en: "A project to redesign and modernize the official high school website, focusing on a clean UI and better user experience for students, teachers, and parents.",
      ro: "Un proiect de redesign și modernizare a site-ului oficial al liceului, axat pe o interfață curată și o experiență de utilizare mai bună pentru elevi, profesori și părinți."
    },
    details: {
      en: ["React Components", "Responsive Design", "UI/UX Improvement"],
      ro: ["Componente React", "Design Responsiv", "Îmbunătățire UI/UX"]
    }
  },

  // --- APP LANDING PAGES (websites) ---
  {
    id: "bible-daily-prayer-web",
    categoryFilter: "web",
    title: "Bible: Daily Prayer — Website",
    category: "Web Development",
    tech: "React, Netlify",
    image: "/images/BibleDailyPrayerSite/cover.webp",
    gallery: [
      "/images/BibleDailyPrayerSite/img1.webp",
      "/images/BibleDailyPrayerSite/img2.webp",
      "/images/BibleDailyPrayerSite/img3.webp",
      "/images/BibleDailyPrayerSite/img4.webp",
      "/images/BibleDailyPrayerSite/img5.webp",
      "/images/BibleDailyPrayerSite/img6.webp"
    ],
    link: "https://bibledailyprayer.netlify.app/en",
    desc: {
      en: "Landing page for a Scripture and Orthodox devotion app with daily prayer content.",
      ro: "Landing page pentru o aplicație de Scriptură și devoțiune ortodoxă, cu conținut zilnic de rugăciune."
    },
    extendedSummary: {
      en: "A responsive presentation site for Bible: Daily Prayer. It introduces the app, highlights core features, and guides visitors to the live experience on web and mobile.",
      ro: "Un site de prezentare responsiv pentru Bible: Daily Prayer. Prezintă aplicația, evidențiază funcționalitățile principale și direcționează vizitatorii către experiența live pe web și mobil."
    },
    details: {
      en: ["React SPA.", "Responsive Layout.", "Netlify Deployment.", "Multilingual support (EN)."],
      ro: ["React SPA.", "Layout responsiv.", "Deploy pe Netlify.", "Suport multilingv (EN)."]
    }
  },
  {
    id: "time-means-money-web",
    categoryFilter: "web",
    title: "Time Means Money — Website",
    category: "Web Development",
    tech: "React, Netlify",
    image: "/images/TimeMeansMoneySite/cover.webp",
    gallery: [
      "/images/TimeMeansMoneySite/img1.webp",
      "/images/TimeMeansMoneySite/img2.webp",
      "/images/TimeMeansMoneySite/img3.webp",
      "/images/TimeMeansMoneySite/img4.webp",
      "/images/TimeMeansMoneySite/img5.webp",
      "/images/TimeMeansMoneySite/img6.webp"
    ],
    link: "https://timemeansmoney.netlify.app/",
    desc: {
      en: "Landing page for a productivity app that connects time tracking with financial awareness.",
      ro: "Landing page pentru o aplicație de productivitate care leagă urmărirea timpului de conștientizarea financiară."
    },
    extendedSummary: {
      en: "A clean, conversion-focused website for the Time Means Money app. It presents the product value proposition and links users to the live web experience.",
      ro: "Un site curat, orientat spre conversie, pentru aplicația Time Means Money. Prezintă propunerea de valoare și direcționează utilizatorii către experiența web live."
    },
    details: {
      en: ["React SPA.", "Responsive Layout.", "Netlify Deployment.", "Product-focused UI/UX."],
      ro: ["React SPA.", "Layout responsiv.", "Deploy pe Netlify.", "UI/UX orientat pe produs."]
    }
  },
  {
    id: "budget-app-web",
    categoryFilter: "web",
    title: "Budget Planner — MoneyTrack — Website",
    category: "Web Development",
    tech: "React, Netlify",
    image: "/images/BudgetPlannerSite/cover.webp",
    gallery: [
      "/images/BudgetPlannerSite/img1.webp",
      "/images/BudgetPlannerSite/img2.webp",
      "/images/BudgetPlannerSite/img3.webp",
      "/images/BudgetPlannerSite/img4.webp",
      "/images/BudgetPlannerSite/img5.webp",
      "/images/BudgetPlannerSite/img6.webp"
    ],
    link: "https://budgetappmoneytrack.netlify.app/",
    desc: {
      en: "Landing page for a personal budget and expense tracking application.",
      ro: "Landing page pentru o aplicație de buget personal și urmărire a cheltuielilor."
    },
    extendedSummary: {
      en: "A promotional website for the Budget Planner MoneyTrack app. It showcases budgeting features, expense tracking, and download paths for users who want to manage their finances.",
      ro: "Un site promoțional pentru aplicația Budget Planner MoneyTrack. Prezintă funcții de bugetare, urmărirea cheltuielilor și căile de acces pentru utilizatorii care își gestionează finanțele."
    },
    details: {
      en: ["React SPA.", "Responsive Layout.", "Netlify Deployment.", "Finance-focused presentation."],
      ro: ["React SPA.", "Layout responsiv.", "Deploy pe Netlify.", "Prezentare axată pe finanțe personale."]
    }
  },
  {
    id: "offlinebooks-web",
    categoryFilter: "web",
    title: "Accounting OfflineBooks — Website",
    category: "Web Development",
    tech: "React, Netlify",
    image: "/images/OfflineBooksSite/cover.webp",
    gallery: [
      "/images/OfflineBooksSite/img1.webp",
      "/images/OfflineBooksSite/img2.webp",
      "/images/OfflineBooksSite/img3.webp",
      "/images/OfflineBooksSite/img4.webp",
      "/images/OfflineBooksSite/img5.webp",
      "/images/OfflineBooksSite/img6.webp"
    ],
    link: "https://offlineaccountant.netlify.app/",
    desc: {
      en: "Landing page for an offline accounting and invoicing app for small businesses.",
      ro: "Landing page pentru o aplicație de contabilitate și facturare offline, pentru mici afaceri."
    },
    extendedSummary: {
      en: "A presentation website for Accounting OfflineBooks — simple accounting and invoicing that works without an internet connection. Highlights offline-first workflows and core business features.",
      ro: "Un site de prezentare pentru Accounting OfflineBooks — contabilitate și facturare simplă, funcțională fără conexiune la internet. Evidențiază fluxurile offline-first și funcționalitățile esențiale pentru afaceri."
    },
    details: {
      en: ["React SPA.", "Responsive Layout.", "Netlify Deployment.", "Offline-first product messaging."],
      ro: ["React SPA.", "Layout responsiv.", "Deploy pe Netlify.", "Mesajare produs offline-first."]
    }
  },
  {
    id: "focus-net-web",
    categoryFilter: "web",
    title: "Focus Net Timer — Website",
    category: "Web Development",
    tech: "React, Netlify",
    image: "/images/FocusNetSite/cover.webp",
    gallery: [
      "/images/FocusNetSite/img1.webp",
      "/images/FocusNetSite/img2.webp",
      "/images/FocusNetSite/img3.webp",
      "/images/FocusNetSite/img4.webp",
      "/images/FocusNetSite/img5.webp",
      "/images/FocusNetSite/img6.webp"
    ],
    link: "https://focusnet.netlify.app/",
    desc: {
      en: "Landing page for a productivity and deep-focus timer application.",
      ro: "Landing page pentru o aplicație de productivitate și timer pentru focus profund."
    },
    extendedSummary: {
      en: "A modern landing page for Focus Net Timer — a productivity tool built around timed focus sessions. The site presents features, benefits, and links to the live app experience.",
      ro: "Un landing page modern pentru Focus Net Timer — un instrument de productivitate construit în jurul sesiunilor de focus cronometrate. Site-ul prezintă funcții, beneficii și link către experiența live."
    },
    details: {
      en: ["React SPA.", "Responsive Layout.", "Netlify Deployment.", "Productivity-focused UI/UX."],
      ro: ["React SPA.", "Layout responsiv.", "Deploy pe Netlify.", "UI/UX orientat pe productivitate."]
    }
  },

  // --- MOBILE APPS (Android) — only entries with real screenshots ---
  {
    id: "harrowtide-survivor",
    categoryFilter: ["mobile", "software"],
    title: "Harrowtide Survivor",
    category: "Mobile Game",
    tech: "Android, Game Development",
    image: "/images/Harrowtide/cover.webp",
    gallery: [
      "/images/Harrowtide/img1.webp",
      "/images/Harrowtide/img2.webp",
      "/images/Harrowtide/img3.webp",
      "/images/Harrowtide/img4.webp",
      "/images/Harrowtide/img5.webp",
      "/images/Harrowtide/img6.webp"
    ],
    playStore: playStoreLinks.harrowtide,
    desc: {
      en: "A gothic roguelike survivor game in the Vampire Survivors / bullet-heaven style, playable fully offline.",
      ro: "Un joc gotic roguelike de tip survivor, în stilul Vampire Survivors / bullet-heaven, jucabil complet offline."
    },
    extendedSummary: {
      en: "Hold the line until dawn against endless undead, orc and vampire hordes. Weapons fire automatically while you move and dodge; every level-up adds or upgrades an ability, so each run builds a different hero.",
      ro: "Rezistă până în zori în fața hoardelor nesfârșite de strigoi, orci și vampiri. Armele atacă automat în timp ce te miști și te ferești; fiecare level-up adaugă sau îmbunătățește o abilitate, astfel încât fiecare rundă construiește alt erou."
    },
    details: {
      en: ["Auto-attack roguelike combat with one-thumb controls.", "20 champions, each with unique stats and a signature ability.", "3 gothic campaigns (Undead, Orcs, Vampires) with 21 stages and bosses.", "Permanent rank-up progression; plays fully offline.", "Published on Google Play by Vanra Systems."],
      ro: ["Luptă roguelike cu atac automat și control cu un deget.", "20 de campioni, fiecare cu statistici și abilitate proprie.", "3 campanii gotice (Strigoi, Orci, Vampiri) cu 21 de niveluri și boși.", "Progresie permanentă prin rank-up; funcționează complet offline.", "Publicat pe Google Play de Vanra Systems."]
    }
  },
  {
    id: "offlinebooks-app",
    categoryFilter: ["mobile", "software"],
    title: "Accounting OfflineBooks",
    category: "Mobile App",
    tech: "Flutter, Android",
    image: "/images/AccountingApp/img1.webp",
    gallery: [
      "/images/AccountingApp/img1.webp",
      "/images/AccountingApp/img2.webp",
      "/images/AccountingApp/img3.webp",
      "/images/AccountingApp/img4.webp",
      "/images/AccountingApp/img5.webp"
    ],
    playStore: playStoreLinks.accounting,
    link: "/apps/offlinebooks",
    desc: {
      en: "Offline accounting and invoicing app for freelancers and small businesses.",
      ro: "Aplicație de contabilitate și facturare offline pentru freelanceri și mici afaceri."
    },
    extendedSummary: {
      en: "Accounting OfflineBooks keeps invoices, clients, and basic accounting on-device — no internet required. Built for simple, reliable business bookkeeping on Android.",
      ro: "Accounting OfflineBooks păstrează facturi, clienți și contabilitate de bază pe dispozitiv — fără internet. Construită pentru evidență simplă și fiabilă pe Android."
    },
    details: {
      en: ["Invoicing & client management.", "Offline-first architecture.", "Simple accounting workflows.", "Published on Google Play."],
      ro: ["Facturare și gestiune clienți.", "Arhitectură offline-first.", "Fluxuri contabilitate simple.", "Publicat pe Google Play."]
    }
  },
  {
    id: "sound-measure-app",
    categoryFilter: ["mobile", "software"],
    title: "Sound Measure",
    category: "Mobile App",
    tech: "Flutter, Android",
    image: "/images/SoundMeasureApp/img1.webp",
    gallery: [
      "/images/SoundMeasureApp/img1.webp",
      "/images/SoundMeasureApp/img2.webp",
      "/images/SoundMeasureApp/img3.webp",
      "/images/SoundMeasureApp/img4.webp",
      "/images/SoundMeasureApp/img5.webp"
    ],
    desc: {
      en: "Decibel meter app for measuring ambient sound levels in real time.",
      ro: "Aplicație sonometru pentru măsurarea nivelului sonor ambiental în timp real."
    },
    extendedSummary: {
      en: "Uses the device microphone to display live dB readings, helping users check noise levels at home, work, or on the go.",
      ro: "Folosește microfonul dispozitivului pentru afișarea valorilor dB live, ajutând utilizatorii să verifice nivelul de zgomot acasă, la birou sau în deplasare."
    },
    details: {
      en: ["Real-time dB monitoring.", "Microphone-based sensing.", "Readable gauges & history.", "Lightweight Android app."],
      ro: ["Monitorizare dB în timp real.", "Senzor bazat pe microfon.", "Grafice și istoric lizibil.", "Aplicație Android ușoară."]
    }
  },
  {
    id: "client-crm-app",
    categoryFilter: ["mobile", "software"],
    title: "ClientBase: Offline CRM",
    category: "Mobile App",
    tech: "Flutter, Android",
    image: "/images/CRMAPP/img1.webp",
    gallery: [
      "/images/CRMAPP/img1.webp",
      "/images/CRMAPP/img2.webp",
      "/images/CRMAPP/img3.webp",
      "/images/CRMAPP/img4.webp",
      "/images/CRMAPP/img5.webp"
    ],
    playStore: playStoreLinks.clientcrm,
    link: "/apps/client-base-crm",
    desc: {
      en: "Offline CRM for managing clients, notes, and follow-ups without an internet connection.",
      ro: "CRM offline pentru gestionarea clienților, notelor și follow-up-urilor fără internet."
    },
    extendedSummary: {
      en: "ClientBase: Offline CRM keeps customer data on-device so freelancers and small teams can manage relationships reliably, even offline.",
      ro: "ClientBase: Offline CRM păstrează datele clienților pe dispozitiv, astfel încât freelancerii și echipele mici pot gestiona relațiile în mod fiabil, chiar și offline."
    },
    details: {
      en: ["Client profiles & notes.", "Offline-first storage.", "Follow-up tracking.", "Simple CRM workflows."],
      ro: ["Profiluri clienți și note.", "Stocare offline-first.", "Urmărire follow-up.", "Fluxuri CRM simple."]
    }
  },
  {
    id: "barometer-app",
    categoryFilter: ["mobile", "software"],
    title: "BaroScan: Altimeter Barometer",
    category: "Mobile App",
    tech: "Flutter, Android",
    image: "/images/BarometerApp/img1.webp",
    gallery: [
      "/images/BarometerApp/img1.webp",
      "/images/BarometerApp/img2.webp",
      "/images/BarometerApp/img3.webp",
      "/images/BarometerApp/img4.webp",
      "/images/BarometerApp/img5.webp"
    ],
    playStore: playStoreLinks.barometer,
    link: "/apps/baroscan",
    desc: {
      en: "Barometric pressure app for weather trends and altitude-related readings.",
      ro: "Aplicație de presiune barometrică pentru tendințe meteo și citiri legate de altitudine."
    },
    extendedSummary: {
      en: "Uses device pressure sensors to show atmospheric pressure changes — useful for weather awareness and outdoor activity planning.",
      ro: "Folosește senzorii de presiune ai dispozitivului pentru a afișa variațiile de presiune atmosferică — util pentru conștientizare meteo și planificarea activităților outdoor."
    },
    details: {
      en: ["Pressure sensor readings.", "Trend visualization.", "Weather awareness utility.", "Lightweight Android build."],
      ro: ["Citiri senzor presiune.", "Vizualizare tendințe.", "Utilitar conștientizare meteo.", "Build Android ușor."]
    }
  }
];
export const hobbies = [
  {
    id: "fitness",
    title: { en: "Fitness & Bodybuilding", ro: "Fitness & Culturism" },
    icon: "Dumbbell",
    color: "#ef4444",
    layout: "fitness-coach",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800",
    summary: {
      en: "A lifelong passion for physical and mental discipline through strength training.",
      ro: "O pasiune de-o viață pentru disciplina fizică și mentală prin antrenamentul de forță."
    },
    journey: [
      {
        title: { en: "The Spark (Age 10)", ro: "Scânteia (10 ani)" },
        description: { en: "A 6-month introduction to fitness that planted the seed for a lifelong passion.", ro: "Prima mea introducere în fitness, o călătorie de 6 luni care a plantat sămânța pentru o pasiune de o viață." }
      },
      {
        title: { en: "The Foundation (High School)", ro: "Fundația (Liceu)" },
        description: { en: "Two dedicated years during high school where I learned the fundamentals of training and discipline.", ro: "Doi ani dedicați în timpul liceului, unde am învățat fundamentele antrenamentului și disciplinei." }
      },
      {
        title: { en: "Mastering Bodyweight (University)", ro: "Stăpânirea Greutății Corporale (Facultate)" },
        description: { en: "A 2-year deep dive into calisthenics, exploring the limits of what can be achieved with bodyweight alone.", ro: "O explorare de 2 ani a calistenicii, descoperind limitele a ceea ce se poate realiza doar cu greutatea corporală." }
      },
      {
        title: { en: "The Pursuit of Strength (Present)", ro: "În Căutarea Forței (Prezent)" },
        description: { en: "For the last 3+ years, my focus has been on powerbuilding—a hybrid approach to getting stronger and building muscle.", ro: "În ultimii 3+ ani, focusul meu a fost pe powerbuilding—o abordare hibridă pentru a deveni mai puternic și a construi masă musculară." }
      }
    ],
    principles: [
      { title: { en: "Discipline", ro: "Disciplină" }, icon: "Zap" },
      { title: { en: "Consistency", ro: "Consecvență" }, icon: "Repeat" },
      { title: { en: "Patience", ro: "Răbdare" }, icon: "Hourglass" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1581009137052-c2b6b3588570?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: "hiking",
    title: { en: "Hiking & Nature", ro: "Drumeții & Natură" },
    icon: "Mountain",
    color: "#22c55e",
    layout: "hiking-nature",
    image: "/images/hiking/cover.jpg",
    summary: {
      en: "Exploring the Carpathian Mountains to recharge and reconnect with nature.",
      ro: "Explorarea Munților Carpați pentru a mă reîncărca și a mă reconecta cu natura."
    },
    journey: [
      {
        title: { en: "Discovering the Trails", ro: "Descoperirea Potecilor" },
        description: { en: "From short local trails to challenging mountain peaks, every hike is a new adventure.", ro: "De la trasee locale scurte la vârfuri montane provocatoare, fiecare drumeție este o nouă aventură." }
      }
    ],
    principles: [
      { title: { en: "Perseverance", ro: "Perseverență" }, icon: "Zap" },
      { title: { en: "Respect for Nature", ro: "Respect pentru Natură" }, icon: "Repeat" }
    ],
    gallery: [
      "/images/hiking/image-1.jpg",
      "/images/hiking/image-2.jpg",
      "/images/hiking/image-3.jpg",
      "/images/hiking/image-4.jpg",
      "/images/hiking/image-5.jpg",
      "/images/hiking/image-6.jpg",
      "/images/hiking/image-7.jpg",
      "/images/hiking/image-8.jpg",
      "/images/hiking/image-9.jpg",
      "/images/hiking/image-11.jpg"
    ]
  },
  {
    id: "traveling",
    title: { en: "Traveling the World", ro: "Călătorind prin Lume" },
    icon: "Plane",
    color: "#3b82f6",
    layout: "book",
    image: "/images/traveling/image-1.jpg",
    summary: {
      en: "Discovering new cultures, tasting different cuisines, and creating unforgettable memories around the globe.",
      ro: "Descoperind culturi noi, gustând bucătării diferite și creând amintiri de neuitat în jurul lumii."
    },
    journey: [
      {
        title: { en: "First Trip Abroad", ro: "Prima Călătorie în Străinătate" },
        description: { en: "The journey that ignited my passion for exploring the world.", ro: "Călătoria care mi-a aprins pasiunea pentru a explora lumea." }
      },
      {
        title: { en: "Backpacking through Europe", ro: "Cu rucsacul prin Europa" },
        description: { en: "An adventure of a lifetime, visiting 10 countries in 30 days.", ro: "O aventură de-o viață, vizitând 10 țări în 30 de zile." }
      }
    ],
    principles: [
      { title: { en: "Open Mind", ro: "Minte Deschisă" }, icon: "Zap" },
      { title: { en: "Adventure", ro: "Aventură" }, icon: "Repeat" }
    ],
    gallery: [
      "/images/traveling/image-2.jpg",
      "/images/traveling/image-3.jpg",
      "/images/traveling/image-4.jpg",
      "/images/traveling/image-5.jpg",
      "/images/traveling/image-6.jpg",
      "/images/traveling/image-7.jpg",
      "/images/traveling/image-8.jpg",
      "/images/traveling/image-9.jpg",
      "/images/traveling/image-10.jpg",
      "/images/traveling/image-11.jpg",
      "/images/traveling/image-12.jpg"
    ]
  },
  {
    id: "tech",
    title: { en: "Gaming & Tech Tinkering", ro: "Gaming & Gadget-uri" },
    icon: "Gamepad2",
    color: "#8b5cf6",
    layout: "gamer-page",
    image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&q=80&w=800",
    summary: {
      en: "From strategy games that challenge my logic to dismantling and fixing old electronics.",
      ro: "De la jocuri de strategie care îmi provoacă logica, până la demontarea și repararea electronicelor vechi."
    },
    journey: [
       {
        title: { en: "Problem-Solving Through Play", ro: "Rezolvarea Problemelor prin Joc" },
        description: { en: "Strategy games have always been a passion, teaching me to think ahead and adapt.", ro: "Jocurile de strategie au fost mereu o pasiune, învățându-mă să gândesc în avans și să mă adaptez." }
      },
      {
        title: { en: "Hardware Curiosity", ro: "Curiozitate Hardware" },
        description: { en: "I enjoy taking apart old electronics to understand how they work, from microcontrollers to classic consoles.", ro: "Îmi place să demontez electronice vechi pentru a înțelege cum funcționează, de la microcontrolere la console clasice." }
      }
    ],
    principles: [
      { title: { en: "Strategic Thinking", ro: "Gândire Strategică" }, icon: "Zap" },
      { title: { en: "Curiosity", ro: "Curiozitate" }, icon: "Repeat" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1593305842219-928d3a82d073?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1550745165-9bc0b252726a?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1582287132239-2b8135da0752?auto=format&fit=crop&q=80&w=800"
    ]
  }
];


export const certificates = [
  { title: "Advanced C Data Structure And Pointers", path: "/Certificate/AdvancedCDataStructureAndPointers.pdf", category: "embed_hw" },
  { title: "Battery and Charging", path: "/Certificate/BatteryandCharging.pdf", category: "embed_hw" },
  { title: "Calculation Methods", path: "/Certificate/CalculationMethods.pdf", category: "embed_hw" },
  { title: "CAN Analyser Basic", path: "/Certificate/CANAnalyserBasic.pdf", category: "embed_hw" },
  { title: "C Best Practices for Developers", path: "/Certificate/CertificateOfCompletion_C Best Practices for Developers.pdf", category: "embed_hw" },
  { title: "C Essential Training", path: "/Certificate/CertificateOfCompletion_C Essential Training.pdf", category: "embed_hw" },
  { title: "C Programming for Embedded Applications", path: "/Certificate/CertificateOfCompletion_C Programming for Embedded Applications.pdf", category: "embed_hw" },
  { title: "Complete Guide to C Programming Foundations", path: "/Certificate/CertificateOfCompletion_Complete Guide to C Programming Foundations.pdf", category: "embed_hw" },
  { title: "Git Essential Training", path: "/Certificate/CertificateOfCompletion_Git Essential Training.pdf", category: "soft_dev" },
  { title: "Learning C", path: "/Certificate/CertificateOfCompletion_Learning C.pdf", category: "embed_hw" },
  { title: "Software Architecture Foundations", path: "/Certificate/CertificateOfCompletion_Software Architecture Foundations.pdf", category: "soft_dev" },
  { title: "Training Neural Networks in C", path: "/Certificate/CertificateOfCompletion_Training Neural Networks in C.pdf", category: "ai_ml" },
  { title: "Cyber Security Essentials", path: "/Certificate/CyberSecurityEssentials.pdf", category: "cybersec" },
  { title: "Electrification Program 2 Module 1 Electrical Machines Advanced", path: "/Certificate/ElectrificationProgram2Module1ElectricalMachinesAdvanced.pdf", category: "embed_hw" },
  { title: "Electrification Program 2 Module 2 Power Electronics Advanced", path: "/Certificate/ElectrificationProgram2Module2PowerElectronicsAdvanced.pdf", category: "embed_hw" },
  { title: "Electrification Program 2 Module 3 Energy Storage And Charging Advanced", path: "/Certificate/ElectrificationProgram2Module3EnergyStorageAndChargingAdvanced.pdf", category: "embed_hw" },
  { title: "Electrification Program 2 Module 4 Electrical Control Advanced", path: "/Certificate/ElectrificationProgram2Module4ElectricalControlAdvanced.pdf", category: "embed_hw" },
  { title: "Electrification Program 2 Module 5 System Electrical Vehicles Advanced", path: "/Certificate/ElectrificationProgram2Module5SystemElectricalVehiclesAdvanced.pdf", category: "embed_hw" },
  { title: "Electrification Program 2 Module 6 Autonomous Driving Advanced", path: "/Certificate/ElectrificationProgram2Module6AutonomousDrivingAdvanced.pdf", category: "embed_hw" },
  { title: "Electrification Program Module 1 Physical Basic", path: "/Certificate/ElectrificationProgramModule1PhysicalBasic.pdf", category: "embed_hw" },
  { title: "Electrification Program Module 2 Electric Machines", path: "/Certificate/ElectrificationProgramModule2ElectricMachines.pdf", category: "embed_hw" },
  { title: "Electrification Program Module 3 Power Electronics", path: "/Certificate/ElectrificationProgramModule3PowerElectronics.pdf", category: "embed_hw" },
  { title: "Electrification Program Module 4 Energy Storage And Charging", path: "/Certificate/ElectrificationProgramModule4EnergyStorageAndCharging.pdf", category: "embed_hw" },
  { title: "Electrification Program Module 5 System Electrical Vehicles", path: "/Certificate/ElectrificationProgramModule5SystemElectricalVehicles.pdf", category: "embed_hw" },
  { title: "Electrification Program Module 6 EMC High Voltage", path: "/Certificate/ElectrificationProgramModule6EMCHighVoltage.pdf", category: "embed_hw" },
  { title: "Electrification Program Module 7 Electrical Control", path: "/Certificate/ElectrificationProgramModule7ElectricalControl.pdf", category: "embed_hw" },
  { title: "Field Oriented Control (FOC) and PWM Advanced", path: "/Certificate/FiledOrientedControl(FOC)andPWM-methodofelectricalmachines(PSM)Advanced.pdf", category: "embed_hw" },
  { title: "Field Oriented Control (FOC) and PWM Basic", path: "/Certificate/FiledOrientedControl(FOC)andPWM-methodofelectricalmachines(PSM)Basic.pdf", category: "embed_hw" },
  { title: "German A1.1", path: "/Certificate/GermanA1.1.pdf", category: "prof_skills" },
  { title: "GitHub and CICD", path: "/Certificate/GitHubandCICD.pdf", category: "soft_dev" },
  { title: "Introduction to Motor Control Mathworks", path: "/Certificate/Introduction to Motor Control Mathworks.pdf", category: "embed_hw" },
  { title: "IT Project Management", path: "/Certificate/ITProjectManagement.pdf", category: "prof_skills" },
  { title: "IT Project Management Basic Knowledge", path: "/Certificate/ITPROJECTManagementBasicKnowledge.pdf", category: "prof_skills" },
  { title: "IT Project Management Intro", path: "/Certificate/ITProjectManagementIntro.pdf", category: "prof_skills" },
  { title: "Matlab Simulink Basics", path: "/Certificate/MatlabSimulinkBasics.pdf", category: "embed_hw" },
  { title: "Multi-Core Software Architecture", path: "/Certificate/MultiCoreSoftwareArhitecture.pdf", category: "soft_dev" },
  { title: "OMS Polarion Onboarding", path: "/Certificate/OMSPolarionOnboarding.pdf", category: "soft_dev" },
  { title: "PCB Technology & Basics of Printed Circuits Boards", path: "/Certificate/PCBTechnology&BasicsofPrintedCircuitsBoards.pdf", category: "embed_hw" },
  { title: "Physical Basics", path: "/Certificate/PhysicalBasics.pdf", category: "embed_hw" },
  { title: "Power Electronics", path: "/Certificate/PowerElectronics.pdf", category: "embed_hw" },
  { title: "Product Security", path: "/Certificate/ProductSecurity.pdf", category: "cybersec" },
  { title: "Prototipe Protection", path: "/Certificate/PrototipeProtection.pdf", category: "cybersec" },
  { title: "Rafael-Marian Vanca Certificate EP II", path: "/Certificate/Rafael-Marian Vanca_Certificate EP II.pdf", category: "embed_hw" },
  { title: "SAP Time Management", path: "/Certificate/SAPTimeManagement.pdf", category: "prof_skills" },
  { title: "Software Architecture Design", path: "/Certificate/SoftwareArhitectureDesign.pdf", category: "soft_dev" },
  { title: "Software Configuration Management", path: "/Certificate/SoftwareConfigurationManagement.pdf", category: "soft_dev" },
  { title: "Software Construction Methods", path: "/Certificate/SoftwareConstructionMethods.pdf", category: "soft_dev" },
  { title: "Software Development Guideline", path: "/Certificate/SoftwareDevelopmentGuidline.pdf", category: "soft_dev" },
  { title: "Software Quality Assurance", path: "/Certificate/SoftwareQualityAssurance.pdf", category: "soft_dev" },
  { title: "Software Release And Prototypes", path: "/Certificate/SoftwareReleaseAndPrototypes.pdf", category: "soft_dev" },
  { title: "Algorithm Training and Essentials", path: "/Certificate/NewCerficicates/AlgoritmTrainingAndEssentials.pdf", category: "soft_dev" },
  { title: "Becoming Indestructible", path: "/Certificate/NewCerficicates/BecomingIndestructible.pdf", category: "prof_skills" },
  { title: "Career Essentials in Cybersecurity by Microsoft and LinkedIn", path: "/Certificate/NewCerficicates/CertificateOfCompletion_Career_Essentials_in_Cybersecurity_by_Microsoft_and_LinkedIn.pdf", category: "cybersec" },
  { title: "Career Essentials in Generative AI by Microsoft and LinkedIn", path: "/Certificate/NewCerficicates/CertificateOfCompletion_Career_Essentials_in_Generative_AI_by_Microsoft_and_LinkedIn.pdf", category: "ai_ml" },
  { title: "Complete Guide To C Programming", path: "/Certificate/NewCerficicates/CompleteGuideToCProgramming.pdf", category: "embed_hw" },
  { title: "C++ Best Practice For Developing", path: "/Certificate/NewCerficicates/CPlusPlusBestPracticeForDeveloping.pdf", category: "embed_hw" },
  { title: "C++ Essential Training", path: "/Certificate/NewCerficicates/CPlusPlusEssentialTraining.pdf", category: "embed_hw" },
  { title: "C Programming For Embedded Applications", path: "/Certificate/NewCerficicates/CProgrammingForEmbeddedApplications.pdf", category: "embed_hw" },
  { title: "Critical Thinking And Problem Solving", path: "/Certificate/NewCerficicates/CriticalThinkingAndProblemSolving.pdf", category: "prof_skills" },
  { title: "Cybersecurity Awareness", path: "/Certificate/NewCerficicates/CyberSecurityAwerness.pdf", category: "cybersec" },
  { title: "Cybersecurity Foundation", path: "/Certificate/NewCerficicates/CyberSecurityFundation.pdf", category: "cybersec" },
  { title: "Flutter Basics", path: "/Certificate/NewCerficicates/FlutterBasics.pdf", category: "soft_dev" },
  { title: "Generative AI", path: "/Certificate/NewCerficicates/GenerativeAI.pdf", category: "ai_ml" },
  { title: "GitHub", path: "/Certificate/NewCerficicates/GitHub.pdf", category: "soft_dev" },
  { title: "Github Certificate", path: "/Certificate/NewCerficicates/GithubCertificate.pdf", category: "soft_dev" },
  { title: "Improve Your Listening Skills", path: "/Certificate/NewCerficicates/ImprovmentYourListeningSkils.pdf", category: "prof_skills" },
  { title: "Introduction To Ai Governance", path: "/Certificate/NewCerficicates/IntroductionToAiGovernance.pdf", category: "ai_ml" },
  { title: "Introduction To Artificial Intelligence", path: "/Certificate/NewCerficicates/IntroductionToArtificialIntelligence.pdf", category: "ai_ml" },
  { title: "Introduction to Career Skills in Software", path: "/Certificate/NewCerficicates/IntroductionToCarrerSkilsInSoftware.pdf", category: "soft_dev" },
  { title: "Introduction To Dart", path: "/Certificate/NewCerficicates/IntroductionToDart.pdf", category: "soft_dev" },
  { title: "Involving Your Listening Skills", path: "/Certificate/NewCerficicates/InvolvingYourListeningSkills.pdf", category: "prof_skills" },
  { title: "Learn Microsoft Copilot", path: "/Certificate/NewCerficicates/LearMicrosoftCopilot.pdf", category: "ai_ml" },
  { title: "Learning C++", path: "/Certificate/NewCerficicates/LearningCPlusPlus.pdf", category: "embed_hw" },
  { title: "Learning Jenkins", path: "/Certificate/NewCerficicates/LearningJenkins.pdf", category: "soft_dev" },
  { title: "Microsoft Copilot For Security", path: "/Certificate/NewCerficicates/MicrosoftCopilotForSecurity.pdf", category: "cybersec" },
  { title: "Navigating Ambiguity", path: "/Certificate/NewCerficicates/NavigathingAmbiguity.pdf", category: "prof_skills" },
  { title: "Practical Github", path: "/Certificate/NewCerficicates/PracticalGithub.pdf", category: "soft_dev" },
  { title: "Practical Github Actions", path: "/Certificate/NewCerficicates/PracticalGithubActions.pdf", category: "soft_dev" },
  { title: "Practical Github Copilot", path: "/Certificate/NewCerficicates/PracticalGithubCopilot.pdf", category: "ai_ml" },
  { title: "Practical Github Management And Projects", path: "/Certificate/NewCerficicates/PracticalGithubManagementAndProjects.pdf", category: "soft_dev" },
  { title: "Problem-Solving Techniques", path: "/Certificate/NewCerficicates/ProblemSolvingTehnique.pdf", category: "prof_skills" },
  { title: "Rise And Shine", path: "/Certificate/NewCerficicates/RiseAndShine.pdf", category: "prof_skills" },
  { title: "Software Application Foundations", path: "/Certificate/NewCerficicates/SoftwareApplicationFundations.pdf", category: "soft_dev" },
  { title: "Streamlining Your Work With Microsoft Copilot", path: "/Certificate/NewCerficicates/StreamliningYourWorkWithMicrosoftCopilot.pdf", category: "ai_ml" },
  { title: "The Cybersecurity Threat", path: "/Certificate/NewCerficicates/TheCybersecurityThreat.pdf", category: "cybersec" },
  { title: "The Master Key to Overcome Procrastination", path: "/Certificate/NewCerficicates/TheMasterKeytoOvercomeProcastination.pdf", category: "prof_skills" },
  { title: "Training NN In C++", path: "/Certificate/NewCerficicates/TrainingNNInCPlusPlus.pdf", category: "ai_ml" },
  { title: "Training Your Mind And Focus", path: "/Certificate/NewCerficicates/TrainingYourMindAndFocus.pdf", category: "prof_skills" },
  { title: "What Is Generative AI", path: "/Certificate/NewCerficicates/WhatIsGenerativeAI.pdf", category: "ai_ml" }
];
