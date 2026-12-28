export type Language = "en" | "de";

export const translations = {
  en: {
    /*
     * RBTX ist der igus-Marktplatz, ueber den MotionA-Spark verkauft
     * wird. Die Adressen stehen je Sprache, weil rbtx.com/de-DE auf
     * rbtx.de umleitet — ein deutscher Besucher soll weder auf einer
     * englischen Shopseite landen noch ueber eine Weiterleitung laufen.
     *
     * Der Preis steht bewusst nur dort und nicht hier: Er wird auf RBTX
     * gepflegt und waere in dieser Datei beim naechsten Mal falsch.
     */
    rbtx: {
      produkt:
        "https://rbtx.com/en-US/components/control-system/motion-a-spark",
      partner: "https://rbtx.com/en-US/partners/duebon-engineering",
    },
    /*
     * Systemplaner: eigener Konfigurator und Shop fuer Achssysteme
     * (Portale, Messtische, Roboter). Er ist nur deutschsprachig — die
     * englische Beschriftung sagt das, damit niemand ueberrascht wird.
     */
    systemplaner: {
      url: "https://systems.duebon-engineering.de/",
      label: "System Planner",
      hinweis: "System Planner (German)",
      // Textlinks auf einzelne Seiten: Google bewertet jede Seite für sich
      links: {
        start: {
          text: "Go straight to (German):",
          ziele: [
            { pfad: "konfigurator", label: "Linear axis configurator" },
            {
              pfad: "linearachse-mit-motor-und-steuerung",
              label: "Linear axis with motor and controller",
            },
            { pfad: "anwendungen", label: "Machine designs at a glance" },
          ],
        },
        bauformen: {
          text: "Plan the matching mechanics in the System Planner (German):",
          ziele: [
            { pfad: "anwendungen/linienportal", label: "Line gantry" },
            { pfad: "anwendungen/flaechenportal", label: "Area gantry" },
            { pfad: "anwendungen/raumportal", label: "3-axis gantry" },
            { pfad: "anwendungen/kreuztisch", label: "XY table" },
            { pfad: "anwendungen/roboter", label: "Robots" },
          ],
        },
        cnc: {
          text: "Still need the mechanics? In the System Planner (German):",
          ziele: [
            { pfad: "anwendungen/raumportal", label: "3-axis gantry" },
            {
              pfad: "vergleich/kreuztisch-oder-flaechenportal",
              label: "XY table or area gantry?",
            },
            {
              pfad: "steuerungssoftware",
              label: "Control software for gantries",
            },
          ],
        },
        beispiele: {
          text: "The mechanics to go with it, in the System Planner (German):",
          ziele: [
            {
              pfad: "anwendungen/pick-and-place-portal",
              label: "Pick-and-place gantry",
            },
            {
              pfad: "vergleich/portal-oder-roboter",
              label: "Gantry or robot?",
            },
          ],
        },
      },
    },
    // Header
    header: {
      features: "Features",
      products: "Products",
      contact: "Contact",
      documentation: "Documentation",
      dubon: "DÜBON ENGINEERING",
      advancedMotionControl: "Advanced Motion Control",
      services: "Services",
    },
    // Hero Section
    // Einstiegskarten unter der Förderleiste
    einstieg: {
      motionaMarke: "Flagship controller",
      motionaTitel: "Kinetakt – the motion controller",
      motionaLink: "Go to Kinetakt",
      planerTitel: "System Planner – configure axes, motors and controller",
      planerLink: "Open the System Planner (German)",
    },
    hero: {
      motionaCta: "Discover Kinetakt",
      systemplanerCta: "Open the System Planner",
      label: "Kinetakt motion control",
      title: "One controller. Many machines.",
      description:
        "Kinetakt is the alternative to the classic PLC: hard real time where motion needs it, and the freedom of your own software everywhere else.",
      // Je Zeile ein Ballast der klassischen SPS und was Kinetakt stattdessen
      // tut. Bewusst ohne Zahlen: Für Zeit- oder Kostenersparnis gibt es
      // keinen Beleg, deshalb steht der Ablauf da und nicht die Ersparnis.
      ballastLabel: "What you leave behind",
      ballast: [
        {
          titel: "Closed ecosystem",
          text: "No vendor lock-in. You choose drives and components freely.",
        },
        {
          titel: "Expensive special hardware",
          text: "Standard hardware from microcontroller to industrial PC, suited to price-sensitive series.",
        },
        {
          titel: "Costly changes",
          text: "Describe what should happen, check it in the simulator, deploy it to the machine. You change the sequence in Python; the controller stays the same.",
        },
        {
          titel: "Lack of openness",
          text: "An open system: install whatever your application needs. Kinetakt provides the real time around it.",
        },
        {
          titel: "Puzzling stoppages",
          text: "Every run is recorded and can be played back cycle by cycle.",
        },
      ],
      exploreSolutions: "Explore Solutions",
      watchDemo: "Kinetakt in 4 minutes",
      shopBadge: "Online shop",
      shopSubtitle: "Plan and request axis systems (German).",
    },
    // Supporters / Funding Strip
    supporters: {
      label: "SUPPORTED & FUNDED BY",
      partners: [
        { name: "Covision", logo: "/images/covision-logo.jpg" },
        { name: "MFG", logo: "/images/mfg-logo.png" },
        { name: "BSFZ", logo: "/images/bsfz-logo.png" },
      ],
    },
    // Versatility Section
    versatility: {
      label: "VERSATILITY",
      title: "From Gantries to Six-Axis Robots",
      description:
        "Whether you choose the software core or the integrated hardware, Kinetakt provides a robust foundation for a wide spectrum of robotic applications.",
      robots: [
        {
          title: "Gantry Systems",
          description:
            "Multi-axis linear systems for large workspaces, dispensing and milling.",
        },
        {
          title: "SCARA Robots",
          description: "Swing-arm robots for assembly and pick-and-place.",
        },
        {
          title: "Delta Robots",
          description: "Fast parallel kinematics for packaging and assembly.",
        },
        {
          title: "Six-Axis Robots and Cobots",
          description:
            "Articulated robots for machine tending and for working alongside people.",
        },
        {
          title: "Custom Machines",
          description:
            "Tailored solutions, from special-purpose machines to simple automation.",
        },
      ],
    },
    // Engineering Expertise Section
    expertise: {
      label: "ENGINEERING EXPERTISE",
      title: "Beyond Motion Control",
      description:
        "As Dübon Engineering GmbH, we bring deep embedded and industrial engineering expertise to your project — from regulatory compliance to standardized hardware management.",
      areas: [
        {
          tag: "EU REGULATION",
          title: "Cyber Resilience Act (CRA)",
          description:
            "We make connected products CRA-ready: Software Bill of Materials (SBOM), secure boot, signed updates, coordinated vulnerability handling, and the technical documentation required for CE marking under the EU Cyber Resilience Act.",
        },
        {
          tag: "DMTF STANDARD",
          title: "Redfish Management",
          description:
            "Standardized, RESTful hardware management with the DMTF Redfish API: out-of-band/BMC integration, schema implementation on embedded Linux, and remote monitoring and control for your devices.",
        },
        {
          title: "Embedded Linux & FPGA",
          description:
            "Board bring-up, kernel and driver development, and Linux on Xilinx ZYNQ SoCs — bridging custom FPGA fabric with application software.",
        },
        {
          title: "Real-Time Control",
          description:
            "Deterministic control from bare-metal microcontrollers to RT-patched Linux, engineered for hard real-time requirements.",
        },
        {
          title: "Industrial Fieldbus",
          description:
            "Native EtherCAT and CANopen integration to connect your control system to drives, sensors, and the wider plant.",
        },
        {
          title: "Connectivity & IoT",
          description:
            "Remote monitoring and long-range connectivity via LoRaWAN, SNMP, and browser-based real-time dashboards.",
        },
      ],
    },
    // Products Hub Section
    productsHub: {
      label: "PRODUCTS",
      title: "Products from our development",
      description:
        "Explore examples of our work. Contact us to discuss our full range of standard products and custom services.",
      categories: {
        motionControl: "Motion Control",
        iotConnectivity: "IoT & Connectivity",
        fpgaSolutions: "FPGA Solutions",
        services: "Services",
      },
      products: [
        {
          id: "komi-monitor",
          name: "Komi Temperature & Humidity Monitor",
          category: "IoT & Connectivity",
          description:
            "Real-time environmental monitoring with network connectivity.",
        },
        {
          id: "zynq-pcie",
          name: "ZYNQ PCIe Board",
          category: "FPGA Solutions",
          description:
            "High-performance FPGA board for advanced computing applications.",
        },
        {
          id: "lorawan-gateway",
          name: "LoRaWAN Gateway",
          category: "IoT & Connectivity",
          description: "Long-range wireless connectivity for IoT applications.",
        },
      ],
      learnMore: "Learn More",
    },
    // Contact Section
    contact: {
      label: "GET IN TOUCH",
      title: "Let's Discuss Your Requirements",
      description:
        "Whether Kinetakt, the System Planner or embedded development: write to us or give us a call.",
      address: {
        title: "Address",
        street: "Teichäcker 4",
        city: "72127 Kusterdingen",
        country: "Germany",
      },
      phone: {
        title: "Phone",
        number: "07071/1384161",
      },
      email: {
        title: "Email",
        address: "mail@duebon-engineering.de",
      },
      funding:
        "Kinetakt received research funding from the BSFZ due to its innovative nature.",
    },
    // Footer
    footer: {
      company: "Company",
      tagline: "Advanced motion control solutions for modern robotics.",
      productLinks: {
        spark: "MotionA-Spark",
      },
      resources: "Resources",
      resourceLinks: {
        youtube: "App Notes on YouTube",
        article: "Feature Article",
      },
      copyright: "© 2026 Dübon Engineering GmbH. All rights reserved.",
      footerAddress: "Teichäcker 4, 72127 Kusterdingen, Germany",
      imprint: "Imprint",
    },
    // Imprint Page
    imprint: {
      title: "Imprint",
      companyDetails: "Company Details",
      legalInformation: "Legal Information",
      contact: "Contact",
      companyName: "Dübon Engineering GmbH",
      address: "Teichäcker 4",
      city: "72127 Kusterdingen",
      country: "Germany",
      registerCourt: "Register Court",
      registerCourtValue: "Amtsgericht Stuttgart, HRB 760981",
      managingDirector: "Managing Director",
      managingDirectorValue: "Matthias Dübon",
      vatId: "VAT ID",
      vatIdValue: "DE311221880",
      phone: "Phone",
      phoneValue: "+49 (0)7071/1384161",
      email: "Email",
      emailValue: "mail@duebon-engineering.de",
      website: "Website",
      websiteValue: "www.duebon-engineering.de",
    },
    // Cookie Consent
    videos: {
      title: "Videos",
      kernsatz:
        "The control logic in these recordings is real — the same logic that runs on the real machine. Some show real drives, the others the simulation: the same controller, just without motors connected.",
      intro: "Videos load from YouTube only after you click.",
      gesamt: "total running time",
      kategorien: {
        einstieg: "Kinetakt in four minutes",
        cnc: "Kinetakt CNC",
        produkt: "Products",
        anwendung: "Applications",
        art: "Explorations",
      },
      eintraege: [
        {
          kategorie: "einstieg",
          titel: "One controller for robots, gantries and milling machines",
          text: [
            "Kinetakt is a complete controller for robots, gantries and milling machines, and at the same time the platform for operation, monitoring and connectivity. In a minute and a half the video shows what it consists of: fanless industrial computers in two performance classes, set up from a PC with a single line.",
            "Machines can be moved in 3D before they are built. In operation the controller monitors every drive and records the minutes before a fault; the operator interface runs directly on it, without an additional industrial PC. At the end the same program runs on a real delta robot.",
          ],
          varianten: [{ id: "k7Y2iDkFLis", label: "" }],
        },
        {
          kategorie: "einstieg",
          titel: "From the System Planner to a running machine",
          text: [
            "What the System Planner does: axes from HSB and LTK matched to stroke, speed and load, the FCU1501, the FCU3501 or your own industrial PC as controller, plus system package, SDK and simulation.",
            "Then the path to a running system: send the request, one click on “View in Playground” in your customer account, and the planner's data lands in a project in VS Code in the browser. The machine moves in 3D with simulated motors before it is built.",
          ],
          varianten: [{ id: "PurwlwlTsOU", label: "" }],
        },
        {
          kategorie: "einstieg",
          titel: "The controller's tools",
          text: [
            "The controller's start page, tile by tile: PC setup, ready-made examples with 3D view, system headroom, network, EtherCAT bus with device descriptions, drive parameters and homing, all of it also right inside VS Code with the Kinetakt IDE.",
            "During commissioning you move each axis on its own, by hand and with test runs; scope, diagnostics and self-test complete the set, for CANopen as well. Shown on a real controller with EtherCAT drives.",
          ],
          varianten: [{ id: "iQQRIiFinoU", label: "" }],
        },
        {
          kategorie: "anwendung",
          titel: "Picking parts off a moving belt — delta, SCARA or cobot",
          text: [
            "On the left the Python script, on the right the simulation: a robot picks parts off a running conveyor and drops them into a bin. The camera reports where it sees a part. From then on the controller knows in every cycle where the part currently is on the belt: for Kinetakt it is a moving target. The robot catches up, travels with it, grips while moving and drops it — all in real time, without the script stepping in.",
            "Only the sequence is described for each part: catch up, travel with it, grip, drop. Switch the machine above — delta, SCARA or cobot: only the machine file and the drop position change, the sequence stays the same.",
          ],
          varianten: [
            { id: "jy2JHnxqBMk", label: "Delta" },
            { id: "_FT1h6zr-58", label: "SCARA" },
            { id: "P_YaWyQ40ng", label: "Cobot" },
          ],
        },
        {
          kategorie: "anwendung",
          titel:
            "Kinetakt App Note — coupling stamping axes to an externally driven carousel",
          text: [
            "On the left the machine file and the Python script, on the right a simulated stamping station: four linear axes stamp parts on a carousel. The carousel is not part of the station — a foreign drive moves it unevenly and at times backwards. Kinetakt does not control that drive, it only reads its position and velocity; in the machine file the carousel is a reference frame, and so are the six parts riding on it.",
            "In the script a single step couples each stamp to the parts passing by, much like an electronic cam: lower, touch at the working point, lift — even when the carousel changes speed or reverses. With every touch the plan reports to the script through a signal; the script counts along and stops the station after twelve stampings, lifting the stamps while the carousel keeps running.",
          ],
          varianten: [{ id: "dkIKtRiM0uQ", label: "" }],
        },
        {
          kategorie: "anwendung",
          titel:
            "Kinetakt App Note — setting smoothness via maximum acceleration",
          text: [
            "On the left the Python script, on the right a simulated pipettor filling a plate column by column. How smoothly the pipette moves depends on the maximum permitted acceleration, and in the plan each column gets its own acceleration limit — first 3 m/s², then 0.3 m/s², then 3 m/s² again.",
            "Kinetakt re-plans the path under the new constraints each time; maximum velocity and maximum jerk stay as they were. At 0.3 m/s² the pipette starts visibly more gently and brakes more softly, but needs roughly twice as long for the column. That is how the trade-off between smooth running and cycle time gets set — without reprogramming the motion sequence itself.",
          ],
          varianten: [{ id: "e_F5ZE4q62g", label: "" }],
        },
        {
          kategorie: "anwendung",
          titel:
            "One prompt, three machines — a gantry, a SCARA and a delta draw a heart",
          text: [
            "One prompt — “Construct a heart and draw an arrow” — and three machines draw the result at the same time: an XY gantry, a SCARA and a linear delta. The heart is drawn by construction, from straight lines and circular arcs at constant speed; the arrow freehand.",
            "The same motion commands run on all three kinematics; only the machine description differs. The axes are simulated, and the prompt entry on the left is illustrative.",
          ],
          varianten: [{ id: "RgzSc_ilglc", label: "" }],
        },
        {
          kategorie: "art",
          titel:
            "From text to machine motion — AI-generated movement drives a SCARA and a cobot",
          text: [
            "Type a sentence, get motion. An open-source neural network (MoMask) generates human movement from a text prompt. Kinetakt describes the relationships between the skeleton’s points with a few simple rules and runs the skeleton and the machines as one control program. The prompt in this clip, in German: “Mache einen langsamen Hampelmann” (do a slow jumping jack).",
            "The SCARA on the left and the cobot on the right are simulated, but Kinetakt uses the same control logic it would use for physical machines: it solves their inverse kinematics and calculates a trajectory for each axis, respecting joint limits and limits on velocity, acceleration and jerk. The remaining skeleton points are virtual and have no mechanical constraints — both run in a single program. The wait for motion generation has been cut.",
          ],
          varianten: [{ id: "QQZd5wQ8_tQ", label: "" }],
        },
        {
          kategorie: "produkt",
          titel: "From profile to motion cell — the concept in two minutes",
          text: [
            "Linear units, servo motors and drives from a manufacturer’s catalogue, plus peripherals of any make, become a complete test cell. You choose a template, the Kinetakt controller and whether the application runs in simulation or on the real machine, and describe the process in plain language, in Python or through other interfaces. From that, the bill of materials, the EtherCAT configuration, a readable program and the simulation are generated.",
            "On the left the program, on the right the simulated cell measuring a workpiece while it is being moved — three lines of code, because the measuring points are attached to the workpiece. The simulator is the controller with a different hardware connection, so switching to the real machine leaves the program unchanged. The studio shown is a concept study.",
          ],
          varianten: [{ id: "4b69MoPO7Z0", label: "" }],
        },
        {
          kategorie: "produkt",
          titel:
            "Kinetakt Measure — adaptive measuring, first simulated then real",
          text: [
            "Kinetakt Measure inspects parts without contact, on site at the customer — a rentable system built from aluminium profiles, a measuring head and the MotionController, described and operated with Kinetakt. The measuring sequence is built entirely in simulation first; later the real components are connected and nothing about the sequence changes.",
            "Instead of fixed programmed positions, Kinetakt keeps track of how everything relates while it measures: the part, the reference body, the individual measuring fields. Each result becomes the starting point for the next — in the video the beam stays on the reference sphere while the table brings the next field into place, with nothing reprogrammed for it. The system can also react to its own results, tracking the sensor when a surface leaves the measuring range or re-measuring specific areas.",
          ],
          varianten: [{ id: "Qjs5bP1fkxQ", label: "" }],
        },
      ],
    },
    about: {
      title: "About",
      intro:
        "Dübon Engineering GmbH develops embedded real-time and AI systems in Kusterdingen near Tübingen. Owner-managed, a GmbH since 2017.",
      werH: "What we do",
      wer: [
        "We build control technology for industrial customers — devices that go into series production and have to run in the field for years without anyone standing next to them.",
        "Kinetakt is our own product: a control system that carries a model of space with it. Sequences are described in Python, with targets relative to the things in the space, and executed in real time.",
      ],
      foerderH: "Supported and funded by",
      foerderText:
        "Development work on Kinetakt is recognised as research and development under the German research allowance (BSFZ) and is supported by Covision and MFG Baden-Württemberg.",
      vertriebH: "Where to get it",
      vertriebText:
        "MotionA-Spark, the integrated controller, is sold through RBTX, the igus marketplace. Specifications and current pricing are listed there.",
      vertriebLink: "Dübon Engineering on RBTX",
      kontaktH: "Contact",
      firma: "Dübon Engineering GmbH",
      strasse: "Teichäcker 4",
      ort: "72127 Kusterdingen",
      land: "Germany",
      telefonLabel: "Phone",
      telefon: "07071/1384161",
      mailLabel: "Email",
      mail: "mail@duebon-engineering.de",
      registerH: "Register",
      register: "Commercial register HRB 760981 · VAT ID DE311221880",
      impressumHinweis: "Full legal notice",
    },
    // Cyber Resilience Act: eigene Seite /cyber-resilience-act und Band auf
    // der Startseite. Fristen aus der Verordnung (EU) 2024/2847, Art. 71.
    // Angebot nur, was wir liefern: Umsetzung beim Hersteller und
    // Kinetakt mit SBOM (im Systemplaner das "CRA-Paket").
    cra: {
      nav: "CRA",
      label: "Regulation (EU) 2024/2847",
      title: "Cyber Resilience Act",
      intro:
        "Anyone who places products with digital elements on the EU market — devices with software and a data connection — must meet the cybersecurity requirements of the CRA. Reporting obligations have applied since 11 September 2026; all obligations apply from 11 December 2027.",
      kontaktKnopf: "Talk to us",
      angebotKnopf: "What we deliver",
      bandText:
        "Reporting obligations have applied since 11 September 2026, all obligations from 11 December 2027. We implement SBOM, secure boot, signed updates and the documentation — for your product and for your Kinetakt controller.",
      bandKnopf: "CRA in detail",
      fristenLabel: "TIMELINE",
      fristenH: "What applies when",
      fristen: [
        {
          datum: "10 Dec 2024",
          status: "In force",
          text: "The regulation entered into force. The transition periods started.",
        },
        {
          datum: "11 Sep 2026",
          status: "Applies",
          text: "Reporting obligations: actively exploited vulnerabilities and severe security incidents must be reported — an early warning within 24 hours.",
        },
        {
          datum: "11 Dec 2027",
          status: "All obligations",
          text: "Products placed on the market from this date must meet all requirements, with conformity assessment and CE marking.",
        },
      ],
      pflichtenLabel: "REQUIREMENTS",
      pflichtenH: "What the CRA requires of manufacturers",
      pflichten: [
        {
          titel: "Security by design",
          text: "Cybersecurity is considered from the design stage. At release, the product has no known exploitable vulnerabilities and ships with a secure default configuration.",
        },
        {
          titel: "Software bill of materials",
          text: "A machine-readable SBOM lists the software components in the product. It is the basis for finding out quickly whether a newly published vulnerability affects you.",
        },
        {
          titel: "Vulnerabilities and updates",
          text: "Vulnerabilities are handled in a defined process and fixed with security updates throughout the support period.",
        },
        {
          titel: "Documentation and CE",
          text: "Technical documentation, conformity assessment and EU declaration of conformity. Without them, no CE marking — and no placing on the market.",
        },
      ],
      angebotLabel: "OUR CONTRIBUTION",
      angebotH: "What we deliver",
      produktH: "For your own product",
      produktText:
        "For manufacturers of connected devices, we implement the technical requirements on the embedded side:",
      produkt: [
        "Software bill of materials (SBOM), generated from the build",
        "Secure boot and signed updates",
        "Coordinated vulnerability handling",
        "Technical documentation for the conformity assessment and CE marking",
      ],
      kinetaktH: "For Kinetakt controllers",
      kinetaktText:
        "Kinetakt runs on an open system. That is exactly why every component belongs in the inventory:",
      kinetakt: [
        "Kinetakt images come with a software bill of materials (SBOM)",
        "Complete recording of all inputs and outputs as a basis for analysis and evidence",
        "We support you in integrating Kinetakt into your cybersecurity concept",
        "And with your CRA requirements at system level",
      ],
      kinetaktLink: "Selectable in the System Planner as the CRA package",
      rolle:
        "Responsibility as manufacturer remains with you. We are neither a notified body nor a law firm; we deliver the technology and the documentation that the conformity assessment needs.",
      kontaktLabel: "CONTACT",
      kontaktH: "How far along is your product?",
      kontaktText:
        "Tell us what your product is and what software runs on it. We will tell you what is missing by December 2027 and what we can take on.",
    },

    playground: {
      title: "Playground",
      kernsatz:
        "Try Kinetakt in your browser: an editor, the examples and the simulator with a 3D view — nothing to install.",
      intro:
        "Each visitor gets a session of their own. We send the access link by email.",
      wasH: "What you get",
      was: [
        "VS Code in the browser, set up for Kinetakt: sequences in Python, executed in real time.",
        "Ready-to-run Kinetakt examples in Python to read, change and run.",
        "The simulator with a 3D view. The simulator is the controller itself, connected to simulated instead of real drives — simulation and real machine use the same control logic.",
        "No installation and no account. A current browser is enough.",
      ],
      dauerH: "How long a session lasts",
      dauer:
        "A session ends 30 minutes after the last browser window with it has been closed, and after 2 hours at the latest. It is then deleted together with everything in it. Save anything you want to keep before then.",
      zugangH: "Request access",
      zugang:
        "Enter your email address. You will receive a one-time link that opens your session.",
      emailLabel: "Email address",
      consent:
        "I agree that my email address is processed for the access link and for the duration of my session, and is reported to the operator when the session starts and ends.",
      doku: "Examples, concepts and the Python API are described in the",
      dokuLink: "documentation",
      datenschutzLink: "Playground privacy notice",
      senden: "Send access link",
    },
    /*
     * Kinetakt-Landingpage (/motiona). Doku und API sind bewusst Platzhalter
     * ohne Links: Die Doku kommt spaeter als Release-Paket aus dem
     * ActionGraph-Repo, die API-Referenz erst mit der neuen API-Version.
     */
    motiona: {
      title: "Kinetakt",
      tagline: "Python · Real time · Simulator",
      // Unterleiste des Kinetakt-Bereichs (KinetaktLeiste.tsx)
      bereich: "Kinetakt section",
      uebersicht: "Overview",
      heroSatz:
        "Describe motion in Python, run it in real time, on the machine and in the simulator.",
      kernsatz:
        "What is described is not a fixed, programmed path but a relationship between objects — and the motion follows from it.",
      intro:
        "Kinetakt is the motion control system of Dübon Engineering GmbH for robots, gantries and machines. You build the mechanics, we set them in motion: control, spatial model, simulation and commissioning come from us, and we coordinate with your machine builder if you like.",
      playgroundKnopf: "Try it in the Playground",
      demosKnopf: "Watch demos",
      folgt: "coming soon",
      // Zwei Kacheln: Einstieg in CNC oder Automation
      wahlLabel: "Getting started",
      wahlH: "What should your machine do?",
      wahlText:
        "Both run on the same controller and can be combined in one system.",
      wahlCnc: {
        satz: "I have G-code.",
        text: "Milling, engraving, gluing along a path. With an operator page in the browser.",
        link: "Go to CNC",
        alt: "Operator page of Kinetakt CNC with G-code, tool path and axis positions.",
      },
      wahlAutomation: {
        satz: "I want to move parts.",
        text: "Gripping, placing, loading machines. The sequence is written in Python, without G-code.",
        link: "Go to Automation",
        alt: "Gantry with gripper between a magazine of orange parts and a milling machine.",
      },
      programmLabel: "Python",
      programmH: "What a program looks like",
      programmIntro:
        "You write your sequences in Python. A pick-and-place looks like this:",
      programmCode: `cycle = Seq(
    Wait(station.part_present),                       # until a part is there
    Move(tool, to=part.point(0, 0, 0.12)),            # above the part
    Move(tool, to=part.point(0, 0, 0), narrow=near),  # slowly down
    Emit(gripper.close), Wait(gripper.closed),        # grip
    Move(tool, to=part.point(0, 0, 0.12)),            # up again
    Move(tool, to=tray.point(0, 0, 0.12)),            # to the tray
    Move(tool, to=tray.point(0, 0, 0), narrow=near),  # slowly down
    Emit(gripper.close, high=False), Wait(gripper.opened),
    Move(tool, to=tray.point(0, 0, 0.12)),            # up again
)
await cell.run(cycle)`,
      programmNachsatz:
        "The plan names places and signals, not terminals or joint angles. It goes to the controller as a whole and runs there in real time, not line by line. The same program runs on a gantry, a SCARA or a delta, on the machine and in the simulator.",
      wasH: "How Kinetakt works",
      // Das Beispiel direkt neben dem Kernsatz, damit er nicht abstrakt
      // bleibt. Aus dem Video RgzSc_ilglc; die Szene ist simuliert und wird
      // so genannt.
      beispielLabel: "Example",
      beispielMaschinen: "XY gantry · SCARA · delta",
      beispiel:
        "“Construct a heart and draw an arrow” — described once, drawn by three machines at the same time. The same motion commands run on all three kinematics; only the machine description differs. The axes are simulated, with the same control logic that runs on a real machine.",
      was: [
        {
          titel: "Python plans, the real-time core executes.",
          text: "Axes, valves and sensors run in the same cycle. Your program assembles plans; they are executed entirely in real time, even if the connection to the program drops.",
        },
        {
          titel: "A spatial model.",
          text: "The controller knows where every object is and how the objects relate to each other.",
        },
        {
          titel: "Targets relative to things.",
          text: "Above the part, on the moving belt, where the camera found it: you describe what belongs together, the controller computes the path.",
        },
        {
          titel: "Checked before anything moves.",
          text: "Every plan is fully checked before the start. An error names the step, not a line number.",
        },
        {
          titel: "Simulation and machine use the same controller.",
          text: "The simulator is the controller itself, connected to simulated drives instead of real ones.",
        },
      ],
      replayLabel: "Replay",
      replayH: "Every run can be played back",
      replayText:
        "Kinetakt computes each cycle only from the previous state and the inputs. The same inputs give the same motion, cycle by cycle. And Kinetakt records everything that flows between controller and machine: every setpoint, every sensor, every valve.",
      replay: [
        {
          titel: "Trace faults",
          text: "Play back in the simulator what happened before a stoppage, cycle by cycle, with the real control logic.",
        },
        {
          titel: "Run it again",
          text: "The recorded run passes through the same control logic once more and shows every internal state, including the ones nobody watched on the machine.",
        },
        {
          titel: "Live twin",
          text: "The 3D view shows the running machine from the same data.",
        },
        {
          titel: "A log at no extra effort",
          text: "The recording is the log, for quality assurance and evidence.",
        },
      ],
      demosH: "Demos",
      demosIntro:
        "Three short videos as a sequence: what Kinetakt is, how you get to a system, how you work with it.",
      alleVideos: "All videos",
      playgroundH: "Playground",
      playgroundText:
        "VS Code in the browser with Kinetakt examples in Python and the simulator with a 3D view. No installation; the access link comes by email.",
      platzhalter: "Placeholder",
      dokuH: "Documentation",
      doku: [
        {
          titel: "Getting started",
          text: "Placeholder: installation, first project, first motion in the simulator. Source: public release package from the ActionGraph docs folder.",
        },
        {
          titel: "Concepts",
          text: "Placeholder: spatial model, relationships between objects, ActionGraph, simulation and real hardware. Source: release package (explanation).",
        },
        {
          titel: "Examples",
          text: "Placeholder: the examples from the Playground, each with a short description and the matching video. Source: release package (examples).",
        },
      ],
      apiH: "API",
      api: {
        titel: "API reference",
        text: "Placeholder: reference of the new API version, generated from the code. Comes with the new version; until then this area stays empty.",
      },
      bezugH: "Where to get it",
      bezugText:
        "MotionA-Spark, the integrated controller, is sold through RBTX, the igus marketplace. Complete axis systems with controller can be planned and requested in the System Planner.",
      bezugRbtx: "MotionA-Spark on RBTX",
      foerderH: "Supported and funded by",
      kontakt: "Questions about a project?",
      kontaktLink: "Contact",
      // Von der Startseite hierher gezogen und zusammengefasst: früher fünf
      // Anwendungsfälle und fünf Kernfunktionen, die sich gegenseitig
      // wiederholten.
      passtLabel: "Use cases",
      passtH: "When Kinetakt fits",
      passt: [
        {
          titel: "An alternative to the PLC",
          text: "Sequences in Python instead of a PLC step sequence, in hard real time: motion and I/O in the same cycle, without low-level programming.",
        },
        {
          titel: "Free choice of hardware",
          text: "Runs on microcontrollers, embedded PCs (x86, ARM), on Linux with RT patch and on Windows. The real-time properties have to come from the operating system. You choose the hardware that suits the application, without being tied to one vendor.",
        },
        {
          titel: "New and existing machines",
          text: "The architecture is adaptable: Kinetakt fits into new and existing robot systems, from prototype to series. AI functions can be part of the motion task.",
        },
      ],
      weiterlesenLabel: "Read more",
      weiterlesenH: "Article, app notes, documentation",
      artikel: {
        titel: "Feature article",
        untertitel: "Motion Control neu gedacht",
        text: "An in-depth perspective in the magazine Industrielle Automation.",
      },
      appNote: {
        titel: "App note",
        untertitel: "Coordinated motion with Nanotec drives",
        text: "From the first pick-and-place to picking from a moving belt, step by step in Python.",
      },
      dokumentation: {
        titel: "Documentation",
        untertitel: "Concepts, examples, Python API",
        text: "Concepts, examples for gantry, SCARA, delta and six-axis arm, and the complete Python API.",
      },
      appNotes: {
        titel: "App notes",
        untertitel: "YouTube playlist",
        text: "Short, practical notes — one task each, with the script that describes it and the machine running it.",
      },
    },
    // Kinetakt Automation (/kinetakt/automation). Die Anlagen kommen aus
    // t.beispiele, die Aussagen aus t.motiona und t.beispiele.
    automation: {
      title: "Kinetakt Automation",
      kurz: "Automation",
      tagline: "Without G-code · Python · Simulator",
      heroSatz:
        "For machines that move parts: gripping, placing, picking from a conveyor, loading machines.",
      intro:
        "You describe what should happen to the parts, the controller computes the path. You build the mechanics, we set them in motion: control, spatial model, simulation and commissioning come from us.",
      kontaktKnopf: "Request",
      anlagenLabel: "Machines",
      anlagenH: "Four tasks to start with",
      anlagenText:
        "Each links to its example in the quickstart, with the sequence in Python.",
      wieLabel: "How it works",
      wieH: "From the sequence to the motion",
      wieText:
        "Gripper, conveyor, camera and axes are in one sequence and run in the same real-time cycle.",
      wie: [
        {
          titel: "Targets relative to the part",
          text: "Above the part, in the vise, where the camera found it. If a place moves, you change its coordinates; the sequence stays the same.",
        },
        {
          titel: "Waiting for feedback",
          text: "The gantry only moves on once the gripper reports that it is closed. If a signal does not come, the machine stops and says what is missing.",
        },
        {
          titel: "Checked before anything moves",
          text: "Every plan is fully checked before the start. An error names the step, not a line number.",
        },
        {
          titel: "First in the simulator",
          text: "The simulator runs the same controller as the machine. You see the complete sequence in 3D before the machine is built.",
        },
      ],
      kombiH: "Do you also have G-code?",
      kombiText:
        "Milling, engraving or gluing along a path runs in the same system. The G-code program is then one step in the sequence, between gripping and placing.",
      kombiLink: "Go to Kinetakt CNC",
      videosH: "Kinetakt Automation in three short videos",
      videosText:
        "All three show the simulated machine. They load from YouTube only after you click.",
      videos: [
        {
          id: "jy2JHnxqBMk",
          titel: "Picking from a moving conveyor",
          text: "The camera reports a part. The robot catches up with it, travels along and grips in motion.",
        },
        {
          id: "dkIKtRiM0uQ",
          titel: "Stamping on a turning carousel",
          text: "Four axes follow the parts on a carousel that another drive moves unevenly.",
        },
        {
          id: "e_F5ZE4q62g",
          titel: "Filling a plate, smoothly or quickly",
          text: "A pipettor fills a plate column by column, each with its own acceleration limit.",
        },
      ],
      kontakt: "Questions about Kinetakt Automation?",
      kontaktLink: "Contact",
    },
    cnc: {
      title: "Kinetakt CNC",
      kurz: "CNC",
      tagline: "G-code · Operator page · Simulator",
      heroSatz:
        "The operator page for machines that run G-code: load a job, start it, hold it, and read in plain words what the machine is doing.",
      intro:
        "Kinetakt CNC is the base package for simple CNC machines: G-code on three axes or on a gantry with four motors, 24 V inputs and outputs, and an operator page. The page runs in the browser of the touch panel on the machine, in the office and in the Kinetakt development environment, in the look of the machine builder. You build the mechanics, we set them in motion.",
      kontaktKnopf: "Get in touch",
      ausprobierenKnopf: "Try it in the browser",
      zugangH: "Try Kinetakt CNC",
      zugang:
        "Enter your email address. You will receive a one-time link that opens the operator page on a simulated machine.",
      // Dieselben Befehle wie im Hinweis unter „G-Code laden" in der Demo;
      // anpassen, sobald das G-Code-Modul mehr kann (Spindel: MotionA, Issue 10)
      zugangHinweis:
        "To try your own files: the online demo does not support spindle (M3, M4, M5, S), coolant (M7 to M9), tool change (M6, T, H) or zero point selection (G54 to G59) yet and rejects files that contain these commands. Please remove them first. The file must end with M2 or M30.",
      gui: "Operator page · simulated machine",
      guiAlt:
        "Operator page of Kinetakt CNC in the Program area: G-code with the running line highlighted, tool path with the tool position, axis positions, jog keys, and Start, Hold and Stop.",
      gcodeLabel: "G-code",
      gcodeH: "G-code and Kinetakt",
      gcodeText:
        "In CNC, the path is given: the CAM system produces it as G-code, and the machine follows it as programmed. Kinetakt CNC does not change that. It brings the platform Kinetakt runs on: a G-code path generator in the real-time core runs the program, in the same cycle as the drives, inputs and outputs. Work offsets and probing fix where the program lies on the workpiece.",
      was: [
        {
          titel: "Program",
          text: "Load G-code, follow the running line and the path preview, read the positions. Jog in steps of 0.1, 1 and 10 mm, enter single blocks (MDI), feed override, start, hold and stop.",
        },
        {
          titel: "Work offsets and probing",
          text: "Six work offsets, G54 to G59. The surface in Z and the edges in X and Y are found with a probe plate or against a hard stop, each with a limited travel.",
        },
        {
          titel: "Workpiece model",
          text: "A job can carry the workpiece model as a STEP file. The page shows it in place of the path preview, turned by mouse or finger. It is converted in the browser; the controller needs no software for it.",
        },
        {
          titel: "Diagnostics",
          text: "Drives, controller real time and the EtherCAT bus on one page. Stops and refusals are reported in plain words, not as error numbers.",
        },
      ],
      staerkenLabel: "Strengths",
      staerkenH: "G-code as part of the whole machine",
      staerkenText:
        "In Kinetakt CNC, G-code does not drive the axes directly. It describes the path of the tool, and the controller decides which mechanism follows it.",
      staerken: [
        {
          titel: "Several programs at once",
          text: "Several G-code programs run independently of each other in one controller. Two spindles can work on the front and the back of a plate at the same time, each with its own program.",
        },
        {
          titel: "Machining in motion",
          text: "The program runs in the coordinate system of the part. If the part travels on a conveyor, the program travels with it. The G-code is written as if the part lay still.",
        },
        {
          titel: "One controller for the whole cell",
          text: "Gantry, conveyor, camera, robot, inputs and outputs are described in one sequence and run in the same cycle. The G-code program is one step in it.",
        },
        {
          titel: "The whole machine as a digital twin",
          text: "The twin runs the same controller as the machine, just without motors connected. Gantry, conveyor and sensors move along in 3D. You see the complete sequence before the machine is built.",
        },
        {
          titel: "Drives over EtherCAT or CANopen",
          text: "Kinetakt connects drives over the fieldbus, following the cross-vendor standard CiA 402. You choose the drive to suit the axis and the budget. The G-code program stays the same.",
        },
      ],
      staerkenStand:
        "The twin gantry and the gantry over a conveyor run in the simulator today, with the controller's G-code module.",
      videosLabel: "Videos",
      videosH: "Kinetakt CNC in five short videos",
      videosText:
        "All five show the simulated machine, with German narration. They load from YouTube only after you click.",
      videos: [
        {
          id: "yX1iSU-V9sQ",
          titel: "From G-code to the finished part",
          text: "Load the G-code, check the tool path, set the zero point, start. The milling is shortened.",
        },
        {
          id: "Cb18PE7kFi0",
          titel: "Checking the program against the CAD part",
          text: "The simulation removes material by your G-code and compares the plate with the CAD part. Collisions with clamps are marked.",
        },
        {
          id: "u_1xxdGA3bo",
          titel: "Probing the workpiece",
          text: "The machine touches the surface and two edges. The values for X, Y and Z are then in the table of work offsets.",
        },
        {
          id: "uMA68yjpLqI",
          titel: "Twin mill: both sides in one pass",
          text: "Two spindles work on the front and the back of a standing plate, each with its own program. One start runs both.",
        },
        {
          id: "KK9tTZfN_yA",
          titel: "Gluing on the moving conveyor",
          text: "A light sensor reports each part. The glue head travels with it and lays the bead in motion.",
        },
      ],
      grundlageLabel: "Simulator",
      grundlageH: "First in the simulator, then on the machine",
      grundlageText:
        "The operator page works with a simulated machine just as with the real one. So a program can be walked through before anything moves on the machine. The Playground shows how Kinetakt works in the simulator.",
      playgroundLink: "Go to the Playground",
      voraussetzung: "The machine needs drives with EtherCAT or CANopen.",
      kontakt: "Questions about Kinetakt CNC?",
      kontaktLink: "Contact",
      kombiText:
        "Does the machine also grip, place or load parts? Both run in one system:",
      kombiLink: "Kinetakt Automation",
    },
    // Anleitung für Benutzer mit G-Code (/kinetakt/cnc/anleitung). Die
    // Beschriftungen der Bedienseite sind deutsch und stehen in
    // Anführungszeichen; G-Code-Ausschnitt aus dem Beispiel im Bild.
    cncAnleitung: {
      kurz: "Quickstart CNC",
      title: "Your G-code on your machine",
      heroSatz:
        "You have a G-code program and want it to run on your machine. This page shows which machines there are and how to get from the file to the finished part.",
      intro:
        "You do not write a program for this. The machine is set up once: axes, motors, travel. We do that together with your machine builder. After that you load G-code and press Start.",
      maschinenKnopf: "Which machine do I have?",
      schritteKnopf: "The five steps",
      bildProgramm:
        "The operator page while a program runs: G-code on the left, the tool path in the middle, the position on the right.",
      simulation: "Simulation",
      maschinenLabel: "Machines",
      maschinenH: "Which machine do you have?",
      maschinenText:
        "The G-code is the same everywhere. The machines differ in how many tools work at once and whether the part lies still.",
      maschinen: [
        {
          titel: "Gantry",
          wann: "One tool, the part lies still.",
          text: "The gantry moves the spindle in X, Y and Z over the clamped workpiece. You load one program and set one zero point. The simplest way to start.",
          bild: "A milling gantry engraves a frame into a clamped plate.",
        },
        {
          titel: "Twin gantry",
          wann: "Two tools work on one part at the same time.",
          text: "Two spindles mill the front and the back of a standing plate at once. Each has its own G-code program and its own position. One Start runs both.",
          bild: "Two spindles work on a standing plate from both sides.",
        },
        {
          titel: "Gantry over a conveyor",
          wann: "The part moves while it is being worked on.",
          text: "A light sensor on the belt reports each part. From then on the machine knows where the part is, and the program travels with it. You write the G-code as if the part lay still.",
          bild: "A gantry lays a bead of glue on parts on a moving belt.",
        },
      ],
      schritteLabel: "Step by step",
      schritteH: "From the file to the finished part",
      schritteText:
        "The operator page opens in the browser, on the touch panel at the machine or on your PC. The pictures show the gantry in the simulator.",
      beispielFrage: "No file of your own?",
      beispielLink: "Download example file",
      beispielInfo: "A frame of 40 × 30 mm, 1 mm deep, for the online demo. The file does not switch on a spindle, so do not use it to mill on a real machine.",
      schritte: [
        {
          titel: "Load the G-code",
          text: "Under “Programm”, choose “G-Code laden” and pick the file from your CAM system: .nc, .ngc, .gcode, .tap or .txt. The program then appears as a job in the list. If you like, add the workpiece as a STEP file with “Modell laden”.",
        },
        {
          titel: "Check the path",
          text: "The preview shows the path the tool will take: solid lines for cutting, dashed lines for rapid moves. This is where you notice a wrong file or a wrong scale before anything moves.",
        },
        {
          titel: "Set the zero point",
          text: "The zero point tells the machine where the workpiece lies. Move the tool to the spot that is X0 Y0 Z0 in your CAM system and set the axes to 0 under “Nullpunkte”. Under “Antasten” the machine finds the surface and the edges itself.",
        },
        {
          titel: "Start",
          text: "At the top you see whether the drives are ready, the axes are homed and the emergency stop is released. If all three are green, press “Start”. If something is missing, the page says what.",
        },
        {
          titel: "Watch and step in",
          text: "While the program runs, a dot shows the tool on the path. “Stopp” ends the job, and the axes stay where they are. If something goes wrong, the message is in plain words, not an error number.",
        },
      ],
      bildNullpunkte: "Zero points G54 to G59, set to the current position with one press.",
      bildAntasten: "Probing: the surface in Z, the edges in X and Y.",
      gcodeLabel: "G-code",
      gcodeH: "What is in the file?",
      gcodeText:
        "You do not need to be able to read G-code, your CAM system writes it. But a few lines are quickly explained. These come from the program in the picture above.",
      gcode: [
        ["G21 G90", "Dimensions in millimetres, positions measured from the zero point"],
        ["G1 Z-1 F300", "Cut 1 mm deep, at 300 mm per minute"],
        ["G1 X150 Y10 F900", "Cut in a straight line to this point, at 900 mm per minute"],
        ["G1 Z5 F300", "Lift the tool 5 mm above the workpiece"],
        ["G0 X40 Y25", "Rapid move to the next spot, without cutting"],
      ],
      seiteLabel: "One operator page",
      seiteH: "The page adapts to the machine",
      seiteText:
        "Every machine tells the page what it consists of and what it can do. The page shows exactly that. On the twin gantry, a switch for the left and right spindle appears at the top. If you know one machine, you can operate the next one.",
      bildZwilling:
        "The same page on the twin gantry: the switch at the top right selects the spindle.",
      probierenH: "Try it without a machine",
      probierenText:
        "The operator page works with a simulated machine just as with the real one. You can walk through the steps in the browser.",
      probierenKnopf: "Try it in the browser",
      cncLink: "About Kinetakt CNC",
      verweis: "Quickstart CNC: your G-code on your machine",
    },
    // Example page for programmers, see the note in the German part.
    beispiele: {
      kurz: "Quickstart Automation",
      beispiel: "Example",
      title: "Quickstart Automation",
      tagline: "Python · Simulator",
      intro: "Short programs to read and change. Each shows a machine, its sequence in Python and one place where you can change something.",
      gekuerzt: "The code is shortened to the sequence. The pictures show the machine as a 3D model.",
      meter: "All dimensions are in metres: 0.02 is 2 cm, and you write 150 mm as 0.15.",
      bildtext: "3D model",
      passiert: "What happens here?",
      aendern: "Change this",
      liste: [
        {
          id: "greifen-und-ablegen",
          titel: "Pick and place",
          satz: "An XYZ gantry picks up a part and puts it down at another place.",
          code: `plan = Seq(
    Move(portal, to=pick.point(0, 0, 0.02)),            # above the part
    Move(portal, to=pick.point(0, 0, 0), narrow=near),  # slowly down
    Emit(gripper.close), Wait(gripper.closed),          # grip
    Move(portal, to=pick.point(0, 0, 0.02)),            # up again
    Move(portal, to=put.point(0, 0, 0.02)),             # to the put place
    Move(portal, to=put.point(0, 0, 0), narrow=near),   # slowly down
    Emit(gripper.close, high=False), Wait(gripper.opened),
    Move(portal, to=put.point(0, 0, 0.02)),             # up again
)
await cell.run(plan)`,
          passiert: "The whole sequence goes to the controller as one plan and runs there in real time. The gantry only sets off once the gripper reports that it is closed.",
          aendern: "Move the put place. You only change its coordinates, the sequence stays the same.",
          aendernCode: `put = Frame(at=(0.15, 0.12, 0.01))  # before
put = Frame(at=(0.22, 0.06, 0.01))  # after`,
          alt: "Gantry with gripper: it holds an orange part between two fixtures on a slotted table.",
        },
        {
          id: "foerderband-mit-kamera",
          titel: "Conveyor with camera",
          satz: "A belt brings parts, a camera reports where they are, the gantry puts them into the slots of a tray.",
          code: `fetch = Seq(Emit(belt.run), Wait(belt.seen), Emit(belt.run, high=False))
pick = Seq(
    Move(portal, to=belt.found.point(0, 0, 0.03)),            # above the part
    Move(portal, to=belt.found.point(0, 0, 0), narrow=near),  # slowly down
    Emit(gripper.close), Wait(gripper.closed),                # grip
    Move(portal, to=belt.found.point(0, 0, 0.03)),            # up again
)
# put: put down as in example 1, the target is a slot
await cell.run(Seq(pick, Par(put, fetch)))`,
          passiert: "The belt runs until the camera sees a part. The gantry grips where the camera found it, even if it arrives slightly off-centre on the belt. While the gantry puts the part down, the belt already fetches the next one.",
          aendern: "Move the tray. Its three slots are attached to it and move along.",
          aendernCode: `tray = Frame(at=(0.2, 0.14, 0.01))  # before
tray = Frame(at=(0.2, 0.11, 0.01))  # after`,
          alt: "Gantry with gripper next to a conveyor belt with orange parts under a camera, beside it a tray with three slots.",
        },
        {
          id: "maschine-beladen",
          titel: "Load a machine",
          satz: "The gantry takes parts from a magazine, puts them into a milling machine and returns them to their place.",
          code: `plan = Seq(
    Par(at(magazine, x, y, grip(True)), door(True)),  # fetch the part, open the door
    at(in_vise, 0, 0, vise(True), grip(False)),       # clamp, then let go
    machining(),                                      # door shut, machine, open
    at(in_vise, 0, 0, grip(True), vise(False)),       # grip, then release
    at(magazine, x, y, grip(False)),                  # back to its place
)
await cell.run(plan)`,
          passiert: "You state where the parts lie, the controller works out the path. Gripper, vise and door each report back before the sequence goes on. If a report stays away, the gantry stops, holds the part and says what is missing, for example that the vise did not clamp.",
          aendern: "Enlarge the magazine. The places are a grid of columns, rows and pitch, the sequence stays the same.",
          aendernCode: `COLUMNS, ROWS, PITCH = 2, 2, 0.04  # before: four parts
COLUMNS, ROWS, PITCH = 3, 2, 0.04  # after: six parts`,
          alt: "Gantry with gripper: on the left a magazine with orange parts, on the right a milling machine with its door open and a vise inside.",
        },
        {
          id: "nagelbrett",
          titel: "Nail a board and detect errors",
          satz: "The gantry sets six nails into a board, notices when one is missing and carries on with the others.",
          code: `def nail(x, y):
    return Seq(
        Move(portal, to=board.point(x, y, CLEAR)),            # above the place
        Move(portal, to=board.point(x, y, ON), narrow=NEAR),  # slowly down
        Emit(nailer.fire),                                    # fire
        Expect(nailer.nail_set, timeout=1.0,                  # max. 1 s wait
               otherwise="the nailer reported no nail"),
        Emit(nailer.fire, high=False),
        Move(portal, to=board.point(x, y, CLEAR)),            # up again
    )

for number, (x, y) in enumerate(NAILS, start=1):
    try:
        await cell.run(nail(x, y))
    except PlanFailed as failed:
        if not isinstance(failed.step, Expect):
            raise                                             # otherwise stop
        missing.append(number)                                # note the place
        await cell.run(withdraw(x, y))                        # lift off`,
          passiert: "After each shot the sequence waits for the report that the nail is set. If it stays away, the gantry notes the place, lifts off and sets the remaining nails. At the end it stops and names the missing ones. It does not fire twice at the same place, because a nail may already be there.",
          aendern: "Set only the four corners. You change the list of places, error detection stays the same.",
          aendernCode: `NAILS = [(0.02, 0.02), (0.08, 0.02), (0.14, 0.02),
         (0.14, 0.08), (0.08, 0.08), (0.02, 0.08)]  # before
NAILS = [(0.02, 0.02), (0.14, 0.02),
         (0.14, 0.08), (0.02, 0.08)]                # after`,
          alt: "Gantry with nailer above a wooden board: five nails are set, the third at the front right is missing.",
        },
      ],
      schlussH: "Write Kinetakt programs yourself",
      schluss: "In the Playground you write and simulate Kinetakt programs in the browser, without installation. You receive the access link by email.",
      playgroundKnopf: "To the Playground",
    },
    cookieConsent: {
      title: "Cookie Settings",
      description:
        'We use cookies to enhance your browsing experience and analyze our traffic. By clicking "Accept", you consent to our use of cookies.',
      accept: "Accept",
      decline: "Decline",
      learnMore: "Learn more in our Privacy Policy",
    },
  },
  de: {
    /*
     * RBTX ist der igus-Marktplatz, ueber den MotionA-Spark verkauft
     * wird. Die Adressen stehen je Sprache, weil rbtx.com/de-DE auf
     * rbtx.de umleitet — ein deutscher Besucher soll weder auf einer
     * englischen Shopseite landen noch ueber eine Weiterleitung laufen.
     *
     * Der Preis steht bewusst nur dort und nicht hier: Er wird auf RBTX
     * gepflegt und waere in dieser Datei beim naechsten Mal falsch.
     */
    rbtx: {
      produkt: "https://rbtx.de/de-DE/components/control-system/motion-a-spark",
      partner: "https://rbtx.de/de-DE/partners/duebon-engineering",
    },
    systemplaner: {
      url: "https://systems.duebon-engineering.de/",
      label: "Systemplaner",
      hinweis: "Systemplaner",
      links: {
        start: {
          text: "Direkt zu:",
          ziele: [
            { pfad: "konfigurator", label: "Linearachsen-Konfigurator" },
            {
              pfad: "linearachse-mit-motor-und-steuerung",
              label: "Linearachse mit Motor und Steuerung",
            },
            { pfad: "anwendungen", label: "Bauformen im Überblick" },
          ],
        },
        bauformen: {
          text: "Die passende Mechanik im Systemplaner planen:",
          ziele: [
            { pfad: "anwendungen/linienportal", label: "Linienportal" },
            { pfad: "anwendungen/flaechenportal", label: "Flächenportal" },
            { pfad: "anwendungen/raumportal", label: "Raumportal" },
            { pfad: "anwendungen/kreuztisch", label: "Kreuztisch" },
            { pfad: "anwendungen/roboter", label: "Roboter" },
          ],
        },
        cnc: {
          text: "Die Mechanik fehlt noch? Im Systemplaner:",
          ziele: [
            {
              pfad: "anwendungen/raumportal",
              label: "Raumportal mit drei Achsen",
            },
            {
              pfad: "vergleich/kreuztisch-oder-flaechenportal",
              label: "Kreuztisch oder Flächenportal?",
            },
            {
              pfad: "steuerungssoftware",
              label: "Steuerungssoftware für Portale",
            },
          ],
        },
        beispiele: {
          text: "Die Mechanik dazu im Systemplaner:",
          ziele: [
            {
              pfad: "anwendungen/pick-and-place-portal",
              label: "Pick-and-Place-Portal",
            },
            {
              pfad: "vergleich/portal-oder-roboter",
              label: "Portal oder Roboter?",
            },
          ],
        },
      },
    },
    // Header
    header: {
      features: "Funktionen",
      products: "Produkte",
      contact: "Kontakt",
      documentation: "Dokumentation",
      dubon: "DÜBON ENGINEERING",
      advancedMotionControl: "Advanced Motion Control",
      services: "Leistungen",
    },
    // Hero Section
    // Einstiegskarten unter der Förderleiste
    einstieg: {
      motionaMarke: "Flaggschiff-Steuerung",
      motionaTitel: "Kinetakt – die Bewegungssteuerung",
      motionaLink: "Zur Kinetakt-Seite",
      planerTitel: "Systemplaner – Achsen, Motoren und Steuerung konfigurieren",
      planerLink: "Systemplaner öffnen",
    },
    hero: {
      motionaCta: "Kinetakt entdecken",
      systemplanerCta: "Zum Systemplaner",
      label: "Bewegungssteuerung Kinetakt",
      title: "Eine Steuerung. Viele Maschinen.",
      description:
        "Kinetakt ist die Alternative zur klassischen SPS: harte Echtzeit dort, wo die Bewegung sie braucht, und sonst die Freiheit Ihrer eigenen Software.",
      // Je Zeile ein Ballast der klassischen SPS und was Kinetakt stattdessen
      // tut. Bewusst ohne Zahlen: Für Zeit- oder Kostenersparnis gibt es
      // keinen Beleg, deshalb steht der Ablauf da und nicht die Ersparnis.
      ballastLabel: "Was Sie hinter sich lassen",
      ballast: [
        {
          titel: "Geschlossenes Ökosystem",
          text: "Kein Hersteller-Lock-in. Antriebe und Komponenten wählen Sie frei.",
        },
        {
          titel: "Teure Spezialhardware",
          text: "Standard-Hardware vom Mikrocontroller bis zum Industrie-PC, passend für preissensible Serien.",
        },
        {
          titel: "Aufwendige Änderungen",
          text: "Beschreiben, was passieren soll, im Simulator prüfen, auf die Anlage spielen. Sie ändern den Ablauf in Python, die Steuerung bleibt dieselbe.",
        },
        {
          titel: "Fehlende Offenheit",
          text: "Ein offenes System: Installieren Sie, was Ihre Anwendung braucht. Kinetakt sorgt für die Echtzeit drumherum.",
        },
        {
          titel: "Rätselhafte Stillstände",
          text: "Jeder Lauf ist aufgezeichnet und lässt sich Takt für Takt wieder abspielen.",
        },
      ],
      exploreSolutions: "Lösungen entdecken",
      watchDemo: "Kinetakt in 4 Minuten",
      shopBadge: "Online-Shop",
      shopSubtitle: "Achssysteme planen und anfragen.",
    },
    // Supporters / Funding Strip
    supporters: {
      label: "UNTERSTÜTZT & GEFÖRDERT DURCH",
      partners: [
        { name: "Covision", logo: "/images/covision-logo.jpg" },
        { name: "MFG", logo: "/images/mfg-logo.png" },
        { name: "BSFZ", logo: "/images/bsfz-logo.png" },
      ],
    },
    // Versatility Section
    versatility: {
      label: "VIELSEITIGKEIT",
      title: "Von Portalen bis zu Sechsachs-Robotern",
      description:
        "Egal ob Sie sich für den Software-Kern oder die integrierte Hardware entscheiden – Kinetakt bietet das Fundament für ein breites Spektrum an Anwendungen.",
      robots: [
        {
          title: "Portalsysteme",
          description:
            "Mehrachsige Linearsysteme für große Arbeitsbereiche, Dosieren und Fräsen.",
        },
        {
          title: "SCARA-Roboter",
          description: "Schwenkarm-Roboter für Montage und Pick-and-Place.",
        },
        {
          title: "Delta-Roboter",
          description:
            "Schnelle Parallelkinematiken für Verpackung und Montage.",
        },
        {
          title: "Sechsachs-Roboter und Cobots",
          description:
            "Knickarm-Roboter für Maschinenbeschickung und die Zusammenarbeit mit dem Menschen.",
        },
        {
          title: "Sondermaschinen",
          description:
            "Maßgeschneiderte Lösungen, von der Spezialmaschine bis zur einfachen Automatisierung.",
        },
      ],
    },
    // Engineering Expertise Section
    expertise: {
      label: "ENGINEERING-KOMPETENZ",
      title: "Mehr als Motion Control",
      description:
        "Als Dübon Engineering GmbH bringen wir tiefes Embedded- und Industrie-Know-how in Ihr Projekt ein – von regulatorischer Compliance bis zum standardisierten Hardware-Management.",
      areas: [
        {
          tag: "EU-VERORDNUNG",
          title: "Cyber Resilience Act (CRA)",
          description:
            "Wir machen vernetzte Produkte CRA-fähig: Software Bill of Materials (SBOM), Secure Boot, signierte Updates, koordiniertes Schwachstellen-Management und die technische Dokumentation für die CE-Kennzeichnung nach dem EU Cyber Resilience Act.",
        },
        {
          tag: "DMTF-STANDARD",
          title: "Redfish-Management",
          description:
            "Standardisiertes, RESTful Hardware-Management mit der DMTF-Redfish-API: Out-of-Band-/BMC-Integration, Schema-Implementierung auf Embedded Linux sowie Fernüberwachung und -steuerung Ihrer Geräte.",
        },
        {
          title: "Embedded Linux & FPGA",
          description:
            "Board-Bring-up, Kernel- und Treiberentwicklung sowie Linux auf Xilinx-ZYNQ-SoCs – die Brücke zwischen kundenspezifischer FPGA-Logik und Anwendungssoftware.",
        },
        {
          title: "Echtzeit-Steuerung",
          description:
            "Deterministische Steuerung von Bare-Metal-Mikrocontrollern bis zu RT-gepatchtem Linux – ausgelegt für harte Echtzeitanforderungen.",
        },
        {
          title: "Industrieller Feldbus",
          description:
            "Native EtherCAT- und CANopen-Integration zur Anbindung Ihres Steuerungssystems an Antriebe, Sensoren und die gesamte Anlage.",
        },
        {
          title: "Konnektivität & IoT",
          description:
            "Fernüberwachung und Langstrecken-Konnektivität über LoRaWAN, SNMP und browserbasierte Echtzeit-Dashboards.",
        },
      ],
    },
    // Products Hub Section
    productsHub: {
      label: "PRODUKTE",
      title: "Produkte aus unserer Entwicklung",
      description:
        "Entdecken Sie Beispiele unserer Arbeit. Kontaktieren Sie uns, um unser vollständiges Angebot an Standardprodukten und kundenspezifischen Dienstleistungen zu besprechen.",
      categories: {
        motionControl: "Motion Control",
        iotConnectivity: "IoT & Konnektivität",
        fpgaSolutions: "FPGA-Lösungen",
        services: "Services",
      },
      products: [
        {
          id: "komi-monitor",
          name: "Komi Temperatur- & Feuchtigkeitsmonitor",
          category: "IoT & Konnektivität",
          description: "Echtzeit-Umgebungsüberwachung mit Netzwerkanbindung.",
        },
        {
          id: "zynq-pcie",
          name: "ZYNQ PCIe Board",
          category: "FPGA-Lösungen",
          description:
            "Hochleistungs-FPGA-Karte für anspruchsvolle Rechenanwendungen.",
        },
        {
          id: "lorawan-gateway",
          name: "LoRaWAN Gateway",
          category: "IoT & Konnektivität",
          description:
            "Drahtlose Konnektivität mit hoher Reichweite für IoT-Anwendungen.",
        },
      ],
      learnMore: "Mehr erfahren",
    },
    // Contact Section
    contact: {
      label: "KONTAKT",
      title: "Sprechen wir über Ihre Anforderungen",
      description:
        "Ob Kinetakt, Systemplaner oder Embedded-Entwicklung: Schreiben Sie uns oder rufen Sie an.",
      address: {
        title: "Anschrift",
        street: "Teichäcker 4",
        city: "72127 Kusterdingen",
        country: "Deutschland",
      },
      phone: {
        title: "Telefon",
        number: "07071/1384161",
      },
      email: {
        title: "E-Mail",
        address: "mail@duebon-engineering.de",
      },
      funding:
        "Kinetakt wird aufgrund seiner innovativen Natur durch das BSFZ gefördert.",
    },
    // Footer
    footer: {
      company: "Unternehmen",
      tagline: "Fortschrittliche Motion-Control-Lösungen für moderne Robotik.",
      productLinks: {
        spark: "MotionA-Spark",
      },
      resources: "Ressourcen",
      resourceLinks: {
        youtube: "App Notes auf YouTube",
        article: "Feature-Artikel",
      },
      copyright: "© 2026 Dübon Engineering GmbH. Alle Rechte vorbehalten.",
      footerAddress: "Teichäcker 4, 72127 Kusterdingen, Deutschland",
      imprint: "Impressum",
    },
    // Imprint Page
    imprint: {
      title: "Impressum",
      companyDetails: "Firmenangaben",
      legalInformation: "Rechtliche Informationen",
      contact: "Kontakt",
      companyName: "Dübon Engineering GmbH",
      address: "Teichäcker 4",
      city: "72127 Kusterdingen",
      country: "Deutschland",
      registerCourt: "Registerbereich",
      registerCourtValue: "Amtsgericht Stuttgart, HRB 760981",
      managingDirector: "Geschäftsführer",
      managingDirectorValue: "Matthias Dübon",
      vatId: "USt-IdNr.",
      vatIdValue: "DE311221880",
      phone: "Telefon",
      phoneValue: "+49 (0)7071/1384161",
      email: "E-Mail",
      emailValue: "mail@duebon-engineering.de",
      website: "Website",
      websiteValue: "www.duebon-engineering.de",
    },
    // Cookie Consent
    videos: {
      title: "Videos",
      kernsatz:
        "Die Steuerungslogik in diesen Aufnahmen ist echt — dieselbe, die auf der realen Anlage läuft. Ein Teil zeigt echte Antriebe, der Rest die Simulation: dieselbe Steuerung, nur ohne angeschlossene Motoren.",
      intro: "Videos werden erst nach einem Klick von YouTube geladen.",
      gesamt: "Gesamtdauer",
      kategorien: {
        einstieg: "Kinetakt in vier Minuten",
        cnc: "Kinetakt CNC",
        produkt: "Produkte",
        anwendung: "Anwendungen",
        art: "Freie Arbeiten",
      },
      eintraege: [
        {
          kategorie: "einstieg",
          titel: "Die eine Steuerung für Roboter, Portale und Fräsen",
          text: [
            "Kinetakt ist eine komplette Steuerung für Roboter, Portale und Fräsen und zugleich die Plattform für Bedienung, Überwachung und Anbindung. Das Video zeigt in anderthalb Minuten, woraus sie besteht: lüfterlose Industrierechner in zwei Leistungsklassen, eingerichtet vom PC aus mit einer Zeile.",
            "Maschinen lassen sich in 3D fahren, bevor sie stehen. Im Betrieb überwacht die Steuerung jeden Antrieb und zeichnet die Minuten vor einem Fehler auf; die Bedienoberfläche läuft direkt auf ihr, ohne zusätzlichen Industrie-PC. Zum Schluss läuft dasselbe Programm auf einem echten Delta-Roboter.",
          ],
          varianten: [{ id: "Hk_K_enJzls", label: "" }],
        },
        {
          kategorie: "einstieg",
          titel: "Vom Systemplaner zur laufenden Anlage",
          text: [
            "Was der Systemplaner kann: Achsen von HSB und LTK passend zu Hub, Geschwindigkeit und Last, als Steuerung die FCU1501, die FCU3501 oder ein eigener Industrie-PC, dazu Systempaket, SDK und Simulation.",
            "Danach der Weg zum laufenden System: Anfrage senden, im Kundenkonto ein Klick auf „Im Playground anschauen“, und die Daten aus dem Planer stehen im Projekt in VS Code im Browser. Die Anlage fährt mit simulierten Motoren in 3D, bevor sie steht.",
          ],
          varianten: [{ id: "E4fx9pZHRq4", label: "" }],
        },
        {
          kategorie: "einstieg",
          titel: "Die Werkzeuge der Steuerung",
          text: [
            "Die Startseite der Steuerung, Kachel für Kachel: Einrichtung des PCs, fertige Beispiele mit 3D-Ansicht, Systemreserve, Netzwerk, EtherCAT-Bus mit Gerätebeschreibung, Antriebsparameter und Referenzfahrt, alles auch direkt in VS Code mit der Kinetakt IDE.",
            "Bei der Inbetriebnahme fahren Sie jede Achse einzeln, von Hand und mit Testfahrten; dazu kommen Scope, Diagnose und Selbsttest, auch für CANopen. Gezeigt auf einer echten Steuerung mit EtherCAT-Antrieben.",
          ],
          varianten: [{ id: "QphS0DzJuM4", label: "" }],
        },
        {
          kategorie: "anwendung",
          titel: "Teile vom laufenden Band greifen — Delta, SCARA oder Cobot",
          text: [
            "Links das Python-Skript, rechts die Simulation: Ein Roboter greift Teile von einem laufenden Förderband und legt sie im Behälter ab. Die Kamera meldet, wo sie ein Teil sieht. Ab da weiß die Steuerung in jedem Takt, wo das Teil auf dem Band gerade ist: Für Kinetakt ist es ein bewegtes Ziel. Der Roboter holt es ein, fährt mit, greift in der Bewegung und legt es ab, alles in Echtzeit, ohne dass das Skript eingreift.",
            "Beschrieben wird je Teil nur der Ablauf: einholen, mitfahren, greifen, ablegen. Wechseln Sie oben die Maschine — Delta, SCARA oder Cobot: Es ändern sich nur die Maschinendatei und die Ablageposition, der Ablauf bleibt derselbe.",
          ],
          varianten: [
            { id: "jy2JHnxqBMk", label: "Delta" },
            { id: "_FT1h6zr-58", label: "SCARA" },
            { id: "P_YaWyQ40ng", label: "Cobot" },
          ],
        },
        {
          kategorie: "anwendung",
          titel:
            "Kinetakt App Note — Stempelachsen an ein fremd angetriebenes Karussell koppeln",
          text: [
            "Links die Maschinendatei und das Python-Skript, rechts die Simulation einer Stanzstation: Vier Linearachsen stempeln Teile auf einem Karussell. Das Karussell gehört nicht zur Station — ein fremder Antrieb bewegt es ungleichmäßig und zeitweise rückwärts. Kinetakt steuert diesen Antrieb nicht, sondern liest nur Position und Geschwindigkeit mit; in der Maschinendatei ist das Karussell ein Bezugssystem, die sechs Teile darauf ebenso.",
            "Im Skript koppelt ein einziger Schritt jeden Stempel an die vorbeilaufenden Teile, ähnlich einer elektronischen Kurvenscheibe: absenken, am Arbeitspunkt berühren, abheben — auch wenn das Karussell seine Geschwindigkeit ändert oder die Richtung wechselt. Jede Berührung meldet der Plan über ein Signal an das Skript; das zählt mit und hält die Station nach zwölf Stempelvorgängen an — die Stempel fahren hoch, während das Karussell weiterläuft.",
          ],
          varianten: [{ id: "dkIKtRiM0uQ", label: "" }],
        },
        {
          kategorie: "anwendung",
          titel:
            "Kinetakt App Note — Laufruhe über die maximale Beschleunigung einstellen",
          text: [
            "Links das Python-Skript, rechts die Simulation eines Pipettierers, der eine Platte Spalte für Spalte füllt. Wie ruhig sich die Pipette bewegt, hängt an der maximal erlaubten Beschleunigung — und jede Spalte bekommt im Plan ihre eigene Beschleunigungsgrenze: erst 3 m/s², dann 0,3 m/s², dann wieder 3 m/s².",
            "Kinetakt plant die Bahn jeweils unter den neuen Randbedingungen neu; maximale Geschwindigkeit und maximaler Ruck bleiben unverändert. Bei 0,3 m/s² fährt die Pipette sichtbar sanfter an und bremst weicher ab, braucht für die Spalte aber ungefähr doppelt so lange. So lässt sich der Kompromiss zwischen Laufruhe und Taktzeit einstellen, ohne den Bewegungsablauf neu zu programmieren.",
          ],
          varianten: [{ id: "e_F5ZE4q62g", label: "" }],
        },
        {
          kategorie: "anwendung",
          titel:
            "Ein Prompt, drei Maschinen — Portal, SCARA und Delta zeichnen ein Herz",
          text: [
            "Ein Prompt — „Construct a heart and draw an arrow“ — und drei Maschinen zeichnen das Ergebnis gleichzeitig: ein XY-Portal, ein SCARA und ein Lineardelta. Das Herz entsteht konstruiert, aus Geraden und Kreisbögen mit konstanter Geschwindigkeit, der Pfeil freihand.",
            "Auf allen drei Kinematiken laufen dieselben Bewegungsbefehle; nur die Maschinenbeschreibung unterscheidet sich. Die Achsen sind simuliert, und die Prompt-Eingabe links ist nachgestellt.",
          ],
          varianten: [{ id: "RgzSc_ilglc", label: "" }],
        },
        {
          kategorie: "art",
          titel:
            "Von Text zu Maschinenbewegung — KI-erzeugte Bewegung treibt SCARA und Cobot",
          text: [
            "Ein Satz Text, daraus eine Bewegung: Ein quelloffenes neuronales Netz (MoMask) erzeugt menschliche Bewegung aus einem Prompt. Kinetakt beschreibt mit wenigen einfachen Regeln, wie die Punkte des Skeletts zueinander stehen, und führt Skelett und Maschinen als ein einziges Steuerungsprogramm aus. Der Prompt in diesem Ausschnitt lautete „Mache einen langsamen Hampelmann“.",
            "SCARA links und Cobot rechts sind simuliert, die Steuerungslogik ist dieselbe wie für echte Maschinen: Kinetakt löst ihre inverse Kinematik und rechnet für jede Achse eine Bahn, die Gelenkgrenzen sowie Grenzen für Geschwindigkeit, Beschleunigung und Ruck einhält. Die übrigen Skelettpunkte sind virtuell und haben keine mechanischen Grenzen — beides läuft in einem Programm. Die Wartezeit auf die Bewegungserzeugung ist herausgeschnitten.",
          ],
          varianten: [{ id: "QQZd5wQ8_tQ", label: "" }],
        },
        {
          kategorie: "produkt",
          titel: "Vom Profil zur Bewegungszelle — das Konzept in zwei Minuten",
          text: [
            "Lineareinheiten, Servomotoren und Regler aus dem Katalog eines Herstellers und Peripherie beliebiger Hersteller werden zu einer kompletten Prüfzelle. Sie wählen eine Vorlage, die Steuerung Kinetakt und ob die Anwendung in der Simulation oder auf der echten Anlage läuft, und beschreiben den Ablauf in eigenen Worten, in Python oder über andere Schnittstellen. Daraus entstehen Stückliste, EtherCAT-Konfiguration, ein lesbares Programm und die Simulation.",
            "Links das Programm, rechts die simulierte Zelle, die ein Werkstück misst, während es verschoben wird — mit drei Zeilen Code, weil die Messpunkte am Werkstück hängen. Der Simulator ist die Steuerung mit anderer Hardware-Anbindung; beim Wechsel auf die echte Anlage bleibt das Programm dasselbe. Das gezeigte Studio ist eine Konzeptstudie, das Video ist englisch.",
          ],
          varianten: [{ id: "4b69MoPO7Z0", label: "" }],
        },
        {
          kategorie: "produkt",
          titel:
            "Kinetakt Measure — adaptive Messsysteme, erst simuliert, dann real",
          text: [
            "Kinetakt Measure misst Bauteile berührungslos beim Kunden vor Ort — eine mietbare Anlage aus Aluprofilen, Messkopf und MotionController, beschrieben und betrieben mit Kinetakt. Der Messablauf entsteht zuerst vollständig in der Simulation; später werden die echten Komponenten angeschlossen, am Ablauf selbst ändert sich nichts.",
            "Statt fest programmierter Positionen führt Kinetakt während der Messung mit, wie alles zusammenhängt: Bauteil, Referenzkörper, die einzelnen Messfelder. Das Ergebnis einer Messung ist der Ausgangspunkt der nächsten — im Video bleibt der Messstrahl auf der Referenzkugel, während der Tisch das nächste Feld heranfährt, ohne dass dafür etwas nachprogrammiert wird. Die Anlage kann zudem auf ihre eigenen Ergebnisse reagieren: den Sensor nachführen, wenn eine Fläche aus dem Messbereich läuft, oder Bereiche gezielt nachmessen.",
          ],
          varianten: [{ id: "Qjs5bP1fkxQ", label: "" }],
        },
      ],
    },
    about: {
      title: "Über uns",
      intro:
        "Die Dübon Engineering GmbH entwickelt eingebettete Echtzeit- und KI-Systeme in Kusterdingen bei Tübingen. Inhabergeführt, seit 2017 eine GmbH.",
      werH: "Was wir machen",
      wer: [
        "Wir bauen Steuerungstechnik für Industriekunden — Geräte, die in Serie gehen und über Jahre im Feld laufen müssen, ohne dass jemand danebensteht.",
        "Kinetakt ist unser eigenes Produkt: eine Steuerung, die ein Modell des Raums mitführt. Abläufe werden in Python beschrieben, mit Zielen relativ zu den Dingen im Raum, und in Echtzeit ausgeführt.",
      ],
      foerderH: "Unterstützt und gefördert durch",
      foerderText:
        "Die Entwicklung an Kinetakt ist im Rahmen der Forschungszulage als Forschung und Entwicklung anerkannt (BSFZ) und wird von Covision und der MFG Baden-Württemberg unterstützt.",
      vertriebH: "Woher Sie es bekommen",
      vertriebText:
        "MotionA-Spark, die integrierte Steuerung, wird über RBTX vertrieben, den Marktplatz von igus. Datenblatt und aktueller Preis stehen dort.",
      vertriebLink: "Dübon Engineering auf RBTX",
      kontaktH: "Kontakt",
      firma: "Dübon Engineering GmbH",
      strasse: "Teichäcker 4",
      ort: "72127 Kusterdingen",
      land: "Deutschland",
      telefonLabel: "Telefon",
      telefon: "07071/1384161",
      mailLabel: "E-Mail",
      mail: "mail@duebon-engineering.de",
      registerH: "Register",
      register: "Handelsregister HRB 760981 · USt-IdNr. DE311221880",
      impressumHinweis: "Vollständiges Impressum",
    },
    // Cyber Resilience Act: eigene Seite /cyber-resilience-act und Band auf
    // der Startseite. Fristen aus der Verordnung (EU) 2024/2847, Art. 71.
    // Angebot nur, was wir liefern: Umsetzung beim Hersteller und
    // Kinetakt mit SBOM (im Systemplaner das "CRA-Paket").
    cra: {
      nav: "CRA",
      label: "Verordnung (EU) 2024/2847",
      title: "Cyber Resilience Act",
      intro:
        "Wer Produkte mit digitalen Elementen in der EU in Verkehr bringt — Geräte mit Software und Datenverbindung —, muss die Cybersicherheitsanforderungen des CRA erfüllen. Die Meldepflichten gelten seit dem 11. September 2026, alle Pflichten ab dem 11. Dezember 2027.",
      kontaktKnopf: "Mit uns sprechen",
      angebotKnopf: "Was wir liefern",
      bandText:
        "Meldepflichten seit 11. September 2026, alle Pflichten ab 11. Dezember 2027. Wir setzen SBOM, Secure Boot, signierte Updates und die Dokumentation um — für Ihr Produkt und für Ihre Kinetakt-Steuerung.",
      bandKnopf: "Zum CRA",
      fristenLabel: "FRISTEN",
      fristenH: "Was wann gilt",
      fristen: [
        {
          datum: "10.12.2024",
          status: "In Kraft",
          text: "Die Verordnung ist in Kraft getreten. Die Übergangsfristen laufen seitdem.",
        },
        {
          datum: "11.09.2026",
          status: "Gilt",
          text: "Meldepflichten: Aktiv ausgenutzte Schwachstellen und schwere Sicherheitsvorfälle sind zu melden, eine Frühwarnung binnen 24 Stunden.",
        },
        {
          datum: "11.12.2027",
          status: "Alle Pflichten",
          text: "Produkte, die ab diesem Tag in Verkehr kommen, müssen alle Anforderungen erfüllen, mit Konformitätsbewertung und CE-Kennzeichnung.",
        },
      ],
      pflichtenLabel: "ANFORDERUNGEN",
      pflichtenH: "Was der CRA von Herstellern verlangt",
      pflichten: [
        {
          titel: "Sicherheit ab dem Entwurf",
          text: "Cybersicherheit wird ab der Konzeption berücksichtigt. Bei Auslieferung hat das Produkt keine bekannten ausnutzbaren Schwachstellen und kommt mit einer sicheren Grundeinstellung.",
        },
        {
          titel: "Software-Stückliste",
          text: "Eine maschinenlesbare SBOM listet die Softwarekomponenten im Produkt. Sie ist die Grundlage, um schnell zu prüfen, ob eine neu bekannte Schwachstelle Sie betrifft.",
        },
        {
          titel: "Schwachstellen und Updates",
          text: "Schwachstellen werden in einem festgelegten Prozess behandelt und über den gesamten Unterstützungszeitraum mit Sicherheitsupdates behoben.",
        },
        {
          titel: "Dokumentation und CE",
          text: "Technische Dokumentation, Konformitätsbewertung und EU-Konformitätserklärung. Ohne sie keine CE-Kennzeichnung und kein Inverkehrbringen.",
        },
      ],
      angebotLabel: "UNSER BEITRAG",
      angebotH: "Was wir liefern",
      produktH: "Für Ihr eigenes Produkt",
      produktText:
        "Für Hersteller vernetzter Geräte setzen wir die technischen Anforderungen auf der Embedded-Seite um:",
      produkt: [
        "Software-Stückliste (SBOM), erzeugt aus dem Build",
        "Secure Boot und signierte Updates",
        "Koordiniertes Schwachstellen-Management",
        "Technische Dokumentation für Konformitätsbewertung und CE-Kennzeichnung",
      ],
      kinetaktH: "Für Kinetakt-Steuerungen",
      kinetaktText:
        "Kinetakt läuft auf einem offenen System. Gerade deshalb gehört jede Komponente in die Stückliste:",
      kinetakt: [
        "Kinetakt-Images kommen mit Software-Stückliste (SBOM)",
        "Lückenlose Aufzeichnung aller Ein- und Ausgänge als Grundlage für Analyse und Nachweise",
        "Wir unterstützen Sie bei der Integration von Kinetakt in Ihr Cybersecurity-Konzept",
        "und bei Ihren CRA-Anforderungen auf Systemebene",
      ],
      kinetaktLink: "Im Systemplaner als CRA-Paket wählbar",
      rolle:
        "Die Verantwortung als Hersteller bleibt bei Ihnen. Wir sind weder benannte Stelle noch Kanzlei; wir liefern die Technik und die Unterlagen, die die Konformitätsbewertung braucht.",
      kontaktLabel: "KONTAKT",
      kontaktH: "Wie weit ist Ihr Produkt?",
      kontaktText:
        "Sagen Sie uns, was Ihr Produkt ist und welche Software darauf läuft. Wir sagen Ihnen, was bis Dezember 2027 fehlt und was wir davon übernehmen können.",
    },

    playground: {
      title: "Playground",
      kernsatz:
        "Kinetakt im Browser ausprobieren: Editor, Beispiele und der Simulator mit 3D-Ansicht — ohne Installation.",
      intro:
        "Jeder Besucher bekommt eine eigene Sitzung. Den Zugangslink schicken wir per E-Mail.",
      wasH: "Was Sie bekommen",
      was: [
        "VS Code im Browser, eingerichtet für Kinetakt: Abläufe in Python, ausgeführt in Echtzeit.",
        "Lauffähige Kinetakt-Beispiele in Python zum Lesen, Ändern und Ausführen.",
        "Den Simulator mit 3D-Ansicht. Der Simulator ist die Steuerung selbst, nur an simulierte statt an reale Antriebe angebunden — Simulation und reale Anlage nutzen dieselbe Steuerungslogik.",
        "Keine Installation und kein Konto. Ein aktueller Browser genügt.",
      ],
      dauerH: "Wie lange eine Sitzung läuft",
      dauer:
        "Eine Sitzung endet 30 Minuten, nachdem das letzte Browserfenster mit ihr geschlossen wurde, spätestens nach 2 Stunden. Danach wird sie mit allem, was darin liegt, gelöscht. Was Sie behalten möchten, sichern Sie vorher.",
      zugangH: "Zugang anfordern",
      zugang:
        "Geben Sie Ihre E-Mail-Adresse an. Sie erhalten einen einmalig gültigen Link, der Ihre Sitzung öffnet.",
      emailLabel: "E-Mail-Adresse",
      consent:
        "Ich bin einverstanden, dass meine E-Mail-Adresse für den Zugangslink und die Dauer meiner Sitzung verarbeitet und mit Beginn und Ende der Sitzung an den Betreiber gemeldet wird.",
      doku: "Beispiele, Konzepte und die Python-API beschreibt die",
      dokuLink: "Dokumentation",
      datenschutzLink: "Datenschutzhinweise des Playgrounds",
      senden: "Zugangslink anfordern",
    },
    motiona: {
      title: "Kinetakt",
      tagline: "Python · Echtzeit · Simulator",
      // Unterleiste des Kinetakt-Bereichs (KinetaktLeiste.tsx)
      bereich: "Kinetakt-Bereich",
      uebersicht: "Übersicht",
      heroSatz:
        "Bewegung in Python beschreiben, in Echtzeit ausführen, an der Maschine und im Simulator.",
      kernsatz:
        "Beschrieben wird nicht ein fest programmierter Weg, sondern eine Beziehung zwischen Objekten — und daraus ergibt sich die Bewegung.",
      intro:
        "Kinetakt ist die Bewegungssteuerung der Dübon Engineering GmbH für Roboter, Portale und Maschinen. Sie bauen die Mechanik, wir bringen sie in Bewegung: Steuerung, räumliches Modell, Simulation und Inbetriebnahme kommen von uns, und wir stimmen uns auf Wunsch mit Ihrem Maschinenbauer ab.",
      playgroundKnopf: "Im Playground ausprobieren",
      demosKnopf: "Demos ansehen",
      // Platzhalter für Links, deren Ziel noch nicht online ist (Doku,
      // Nanotec App Note): Karte ohne Link, mit diesem Vermerk.
      folgt: "folgt",
      wahlLabel: "Einstieg",
      wahlH: "Was soll Ihre Maschine tun?",
      wahlText:
        "Beides läuft auf derselben Steuerung und lässt sich in einer Anlage kombinieren.",
      wahlCnc: {
        satz: "Ich habe G-Code.",
        text: "Fräsen, Gravieren, Kleben nach Bahn. Mit einer Bedienseite im Browser.",
        link: "Zu CNC",
        alt: "Bedienseite von Kinetakt CNC mit G-Code, Werkzeugbahn und Achspositionen.",
      },
      wahlAutomation: {
        satz: "Ich will Teile bewegen.",
        text: "Greifen, Bestücken, Maschinen beladen. Der Ablauf steht in Python, ohne G-Code.",
        link: "Zu Automation",
        alt: "Portal mit Greifer zwischen einem Magazin mit orangen Teilen und einer Fräsmaschine.",
      },
      programmLabel: "Python",
      programmH: "So sieht ein Programm aus",
      programmIntro:
        "Sie schreiben Ihre Abläufe in Python. Ein Pick-and-Place sieht so aus:",
      // Pick-and-Place-Ablauf des Showrooms, gekürzt. Nur die Kommentare
      // werden übersetzt.
      programmCode: `cycle = Seq(
    Wait(station.part_present),                       # bis ein Teil da ist
    Move(tool, to=part.point(0, 0, 0.12)),            # über das Teil
    Move(tool, to=part.point(0, 0, 0), narrow=near),  # langsam hinunter
    Emit(gripper.close), Wait(gripper.closed),        # greifen
    Move(tool, to=part.point(0, 0, 0.12)),            # wieder hoch
    Move(tool, to=tray.point(0, 0, 0.12)),            # zur Ablage
    Move(tool, to=tray.point(0, 0, 0), narrow=near),  # langsam hinunter
    Emit(gripper.close, high=False), Wait(gripper.opened),
    Move(tool, to=tray.point(0, 0, 0.12)),            # wieder hoch
)
await cell.run(cycle)`,
      programmNachsatz:
        "Der Plan nennt Orte und Signale, keine Klemmen und keine Achswinkel. Er geht als Ganzes an die Steuerung und läuft dort in Echtzeit, nicht Zeile für Zeile. Dasselbe Programm läuft auf einem Portal, einem SCARA oder einem Delta, an der Maschine und im Simulator.",
      wasH: "So funktioniert Kinetakt",
      // Das Beispiel direkt neben dem Kernsatz, damit er nicht abstrakt
      // bleibt. Aus dem Video RgzSc_ilglc; die Szene ist simuliert und wird
      // so genannt.
      beispielLabel: "Beispiel",
      beispielMaschinen: "XY-Portal · SCARA · Delta",
      beispiel:
        "„Construct a heart and draw an arrow“ — einmal beschrieben, von drei Maschinen gleichzeitig gezeichnet. Auf allen drei Kinematiken laufen dieselben Bewegungsbefehle, nur die Maschinenbeschreibung unterscheidet sich. Die Achsen sind simuliert, mit derselben Steuerungslogik wie auf der realen Anlage.",
      was: [
        {
          titel: "Python plant, der Echtzeitkern führt aus.",
          text: "Achsen, Ventile und Sensoren laufen im selben Takt. Ihr Programm stellt Pläne zusammen; ausgeführt werden sie vollständig in Echtzeit, auch wenn die Verbindung zum Programm abreißt.",
        },
        {
          titel: "Ein räumliches Modell.",
          text: "Die Steuerung weiß, wo jedes Objekt steht und wie die Objekte zueinander stehen.",
        },
        {
          titel: "Ziele relativ zu Dingen.",
          text: "Über dem Teil, auf dem laufenden Band, dort, wo die Kamera es gefunden hat: Sie beschreiben, was zusammengehört, die Bahn rechnet die Steuerung.",
        },
        {
          titel: "Geprüft, bevor sich etwas bewegt.",
          text: "Jeder Plan wird vor dem Start vollständig geprüft. Ein Fehler nennt den Schritt, nicht eine Zeilennummer.",
        },
        {
          titel: "Simulation und Anlage nutzen dieselbe Steuerung.",
          text: "Der Simulator ist die Steuerung selbst, nur an simulierte statt an reale Antriebe angebunden.",
        },
      ],
      replayLabel: "Replay",
      replayH: "Jeder Lauf lässt sich wieder abspielen",
      replayText:
        "Kinetakt rechnet jeden Takt nur aus dem vorigen Zustand und den Eingängen. Gleiche Eingänge ergeben dieselbe Bewegung, Takt für Takt. Und Kinetakt zeichnet alles auf, was zwischen Steuerung und Anlage fließt: jeden Sollwert, jeden Sensor, jedes Ventil.",
      replay: [
        {
          titel: "Fehler nachvollziehen",
          text: "Was vor einem Stillstand passiert ist, spielen Sie im Simulator ab, Takt für Takt, mit der echten Steuerungslogik.",
        },
        {
          titel: "Erneut ausführen",
          text: "Der aufgezeichnete Lauf läuft noch einmal durch dieselbe Steuerungslogik und zeigt jeden inneren Zustand, auch den, den an der Anlage niemand beobachtet hat.",
        },
        {
          titel: "Live-Zwilling",
          text: "Die 3D-Ansicht zeigt die laufende Anlage aus denselben Daten.",
        },
        {
          titel: "Protokoll ohne Zusatzaufwand",
          text: "Die Aufzeichnung ist das Protokoll, für Qualitätssicherung und Nachweise.",
        },
      ],
      demosH: "Demos",
      demosIntro:
        "Drei kurze Videos als Folge: was Kinetakt ist, wie Sie zu einer Anlage kommen, wie Sie damit arbeiten.",
      alleVideos: "Alle Videos",
      playgroundH: "Playground",
      playgroundText:
        "VS Code im Browser mit Kinetakt-Beispielen in Python und dem Simulator mit 3D-Ansicht. Ohne Installation, den Zugangslink gibt es per E-Mail.",
      platzhalter: "Platzhalter",
      dokuH: "Dokumentation",
      doku: [
        {
          titel: "Erste Schritte",
          text: "Platzhalter: Installation, erstes Projekt, erste Bewegung im Simulator. Quelle: öffentliches Release-Paket aus dem Doku-Ordner des ActionGraph-Repos.",
        },
        {
          titel: "Konzepte",
          text: "Platzhalter: räumliches Modell, Beziehungen zwischen Objekten, ActionGraph, Simulation und reale Hardware. Quelle: Release-Paket (Erklärungen).",
        },
        {
          titel: "Beispiele",
          text: "Platzhalter: die Beispiele aus dem Playground, je mit kurzer Beschreibung und passendem Video. Quelle: Release-Paket (Beispiele).",
        },
      ],
      apiH: "API",
      api: {
        titel: "API-Referenz",
        text: "Platzhalter: Referenz der neuen API-Version, aus dem Code erzeugt. Kommt mit der neuen Version, bis dahin bleibt dieser Bereich leer.",
      },
      bezugH: "Woher Sie es bekommen",
      bezugText:
        "MotionA-Spark, die integrierte Steuerung, wird über RBTX vertrieben, den Marktplatz von igus. Komplette Achssysteme mit Steuerung planen und fragen Sie im Systemplaner an.",
      bezugRbtx: "MotionA-Spark auf RBTX",
      foerderH: "Unterstützt und gefördert durch",
      kontakt: "Fragen zu einem Projekt?",
      kontaktLink: "Kontakt",
      // Von der Startseite hierher gezogen und zusammengefasst: früher fünf
      // Anwendungsfälle und fünf Kernfunktionen, die sich gegenseitig
      // wiederholten.
      passtLabel: "Anwendungsfälle",
      passtH: "Wann Kinetakt passt",
      passt: [
        {
          titel: "Alternative zur SPS",
          text: "Abläufe in Python statt als SPS-Schrittkette, in harter Echtzeit: Bewegung und I/O im selben Takt, ohne Low-Level-Programmierung.",
        },
        {
          titel: "Freie Wahl der Hardware",
          text: "Läuft auf Mikrocontrollern, Embedded-PCs (x86, ARM), unter Linux mit RT-Patch und unter Windows. Die Echtzeiteigenschaften muss das Betriebssystem mitbringen. Sie wählen die Hardware, die zur Anwendung passt, ohne an einen Hersteller gebunden zu sein.",
        },
        {
          titel: "Neue und bestehende Anlagen",
          text: "Die Architektur ist anpassbar: Kinetakt lässt sich in neue und bestehende Robotersysteme einbinden, vom Prototyp bis zur Serie. KI-Funktionen können Teil der Bewegungsaufgabe sein.",
        },
      ],
      weiterlesenLabel: "Weiterlesen",
      weiterlesenH: "Artikel, App Notes, Dokumentation",
      artikel: {
        titel: "Feature-Artikel",
        untertitel: "Motion Control neu gedacht",
        text: "Ausführlich im Magazin Industrielle Automation.",
      },
      appNote: {
        titel: "App Note",
        untertitel: "Koordinierte Bewegung mit Nanotec-Antrieben",
        text: "Vom ersten Pick-and-Place bis zum Greifen vom laufenden Band, Schritt für Schritt in Python.",
      },
      dokumentation: {
        titel: "Dokumentation",
        untertitel: "Konzepte, Beispiele, Python-API",
        text: "Konzepte, Beispiele für Portal, SCARA, Delta und Sechsachser, und die vollständige Python-API.",
      },
      appNotes: {
        titel: "App Notes",
        untertitel: "YouTube-Playlist",
        text: "Kurze Praxisnotizen — je eine Aufgabe, das Skript, das sie beschreibt, und die Maschine, die sie ausführt.",
      },
    },
    automation: {
      title: "Kinetakt Automation",
      kurz: "Automation",
      tagline: "Ohne G-Code · Python · Simulator",
      heroSatz:
        "Für Anlagen, die Teile bewegen: greifen, bestücken, vom Förderband nehmen, Maschinen beladen.",
      intro:
        "Sie beschreiben, was mit den Teilen geschehen soll, die Bahn rechnet die Steuerung. Sie bauen die Mechanik, wir bringen sie in Bewegung: Steuerung, räumliches Modell, Simulation und Inbetriebnahme kommen von uns.",
      kontaktKnopf: "Anfragen",
      anlagenLabel: "Anlagen",
      anlagenH: "Vier Aufgaben für den Anfang",
      anlagenText:
        "Jede führt zu ihrem Beispiel im Quickstart, mit dem Ablauf in Python.",
      wieLabel: "Arbeitsweise",
      wieH: "Vom Ablauf zur Bewegung",
      wieText:
        "Greifer, Förderband, Kamera und Achsen stehen in einem Ablauf und laufen im selben Echtzeittakt.",
      wie: [
        {
          titel: "Ziele relativ zum Teil",
          text: "Über dem Teil, im Schraubstock, dort, wo die Kamera es gefunden hat. Wandert ein Platz, ändern Sie seine Koordinaten, der Ablauf bleibt gleich.",
        },
        {
          titel: "Warten auf die Rückmeldung",
          text: "Das Portal fährt erst weiter, wenn der Greifer meldet, dass er zu ist. Bleibt eine Meldung aus, hält die Anlage an und sagt, was fehlt.",
        },
        {
          titel: "Geprüft, bevor sich etwas bewegt",
          text: "Jeder Plan wird vor dem Start vollständig geprüft. Ein Fehler nennt den Schritt, nicht eine Zeilennummer.",
        },
        {
          titel: "Erst im Simulator",
          text: "Im Simulator läuft dieselbe Steuerung wie an der Anlage. So sehen Sie den kompletten Ablauf in 3D, bevor die Anlage steht.",
        },
      ],
      kombiH: "Sie haben auch G-Code?",
      kombiText:
        "Fräsen, Gravieren oder Kleben nach Bahn läuft in derselben Anlage. Das G-Code-Programm ist dann ein Schritt im Ablauf, zwischen Greifen und Ablegen.",
      kombiLink: "Zu Kinetakt CNC",
      videosH: "Kinetakt Automation in drei kurzen Videos",
      videosText:
        "Alle drei zeigen die simulierte Anlage. Sie werden erst nach einem Klick von YouTube geladen.",
      videos: [
        {
          id: "jy2JHnxqBMk",
          titel: "Teile vom laufenden Band greifen",
          text: "Die Kamera meldet ein Teil. Der Roboter holt es ein, fährt mit und greift in der Bewegung.",
        },
        {
          id: "dkIKtRiM0uQ",
          titel: "Stempeln am drehenden Karussell",
          text: "Vier Achsen folgen den Teilen auf einem Karussell, das ein fremder Antrieb ungleichmäßig bewegt.",
        },
        {
          id: "e_F5ZE4q62g",
          titel: "Platte füllen, sanft oder schnell",
          text: "Ein Pipettierer füllt eine Platte Spalte für Spalte, jede mit ihrer eigenen Beschleunigungsgrenze.",
        },
      ],
      kontakt: "Fragen zu Kinetakt Automation?",
      kontaktLink: "Kontakt",
    },
    // Kinetakt CNC: Grundpaket für einfache CNC-Maschinen mit Bedienseite.
    // Quelle der Aussagen: MotionA, Branch claude/dold-hmi-224081,
    // ideas_and_thoughts/2026.12.21_machine_operator_hmi.md. Die Bedienseite
    // ist dort gegen die simulierte Maschine gebaut; was auf der realen
    // Steuerung noch fehlt, steht unter „Open work“. Vor dem Deploy abgleichen.
    cnc: {
      title: "Kinetakt CNC",
      kurz: "CNC",
      tagline: "G-Code · Bedienseite · Simulator",
      heroSatz:
        "Die Bedienseite für Maschinen, die G-Code abarbeiten: Auftrag laden, starten, anhalten und in Klartext sehen, was die Maschine tut.",
      intro:
        "Kinetakt CNC ist das Grundpaket für einfache CNC-Maschinen: G-Code auf drei Achsen oder auf einem Portal mit vier Motoren, 24-V-Ein- und -Ausgänge und eine Bedienseite. Die Seite läuft im Browser des Touchpanels an der Maschine, im Büro und in der Kinetakt-Entwicklungsumgebung, im Erscheinungsbild des Maschinenherstellers. Sie bauen die Mechanik, wir bringen sie in Bewegung.",
      kontaktKnopf: "Anfragen",
      ausprobierenKnopf: "Im Browser ausprobieren",
      zugangH: "Kinetakt CNC ausprobieren",
      zugang:
        "Geben Sie Ihre E-Mail-Adresse an. Sie erhalten einen einmalig gültigen Link, der die Bedienseite an einer simulierten Maschine öffnet.",
      // Dieselben Befehle wie im Hinweis unter „G-Code laden" in der Demo;
      // anpassen, sobald das G-Code-Modul mehr kann (Spindel: MotionA, Issue 10)
      zugangHinweis:
        "Für eigene Dateien: Spindel (M3, M4, M5, S), Kühlmittel (M7 bis M9), Werkzeugwechsel (M6, T, H) und Nullpunktwahl (G54 bis G59) unterstützt die Online-Demo noch nicht und lehnt Dateien mit diesen Befehlen ab. Bitte entfernen Sie sie vorher. Am Ende der Datei muss M2 oder M30 stehen.",
      gui: "Bedienseite · simulierte Maschine",
      guiAlt:
        "Bedienseite von Kinetakt CNC im Bereich Programm: G-Code mit markierter laufender Zeile, Werkzeugbahn mit Werkzeugposition, Achspositionen, Handbetrieb sowie Start, Halt und Stopp.",
      gcodeLabel: "G-Code",
      gcodeH: "G-Code und Kinetakt",
      // Der Kernsatz gilt hier nicht: Bei G-Code ist der Weg fest
      // programmiert. Der Text sagt das offen und nennt, was Kinetakt
      // stattdessen beiträgt.
      gcodeText:
        "Bei CNC ist der Weg vorgegeben: Das CAM-System erzeugt ihn als G-Code, die Maschine fährt ihn so ab, wie er programmiert ist. Kinetakt CNC ändert daran nichts. Es bringt die Plattform mit, auf der auch Kinetakt läuft: Ein G-Code-Bahngenerator im Echtzeitkern führt das Programm aus, im selben Takt wie Antriebe, Ein- und Ausgänge. Wo das Programm auf dem Werkstück liegt, legen Nullpunkte und Antasten fest.",
      was: [
        {
          titel: "Programm",
          text: "G-Code laden, die laufende Zeile und die Bahnvorschau sehen, Positionen ablesen. Tippbetrieb in Schritten von 0,1, 1 und 10 mm, Eingabe einzelner Sätze (MDI), Vorschub-Override, Start, Halt und Stopp.",
        },
        {
          titel: "Nullpunkte und Antasten",
          text: "Sechs Werkstücknullpunkte G54 bis G59. Die Oberfläche in Z und die Kanten in X und Y werden über eine Tastplatte oder auf Festanschlag ermittelt, jeweils mit begrenztem Verfahrweg.",
        },
        {
          titel: "Werkstückmodell",
          text: "Zum Auftrag gehört auf Wunsch das Modell des Werkstücks als STEP-Datei. Die Seite zeigt es statt der Bahnvorschau, drehbar mit Maus oder Finger. Umgerechnet wird im Browser, auf der Steuerung ist dafür keine Software nötig.",
        },
        {
          titel: "Diagnose",
          text: "Antriebe, Echtzeit der Steuerung und EtherCAT-Bus auf einer Seite. Stillstände und Ablehnungen werden in Klartext gemeldet, nicht als Fehlernummer.",
        },
      ],
      staerkenLabel: "Stärken",
      staerkenH: "G-Code als Teil der ganzen Anlage",
      staerkenText:
        "Bei Kinetakt CNC fährt der G-Code die Achsen nicht direkt. Er beschreibt den Weg des Werkzeugs, und die Steuerung entscheidet, welche Mechanik ihm folgt.",
      staerken: [
        {
          titel: "Mehrere Programme gleichzeitig",
          text: "In einer Steuerung laufen mehrere G-Code-Programme unabhängig voneinander. So bearbeiten zwei Spindeln Vorder- und Rückseite einer Platte zur selben Zeit, jede mit ihrem eigenen Programm.",
        },
        {
          titel: "Bearbeiten in Bewegung",
          text: "Das Programm läuft im Koordinatensystem des Teils. Fährt das Teil auf einem Förderband, fährt das Programm mit. Der G-Code wird so geschrieben, als läge das Teil still.",
        },
        {
          titel: "Eine Steuerung für die ganze Zelle",
          text: "Portal, Förderband, Kamera, Roboter, Ein- und Ausgänge stehen in einem Ablauf und laufen im selben Takt. Das G-Code-Programm ist ein Schritt darin.",
        },
        {
          titel: "Die ganze Anlage im digitalen Zwilling",
          text: "Im Zwilling läuft dieselbe Steuerung wie an der Maschine, nur ohne angeschlossene Motoren. Portal, Förderband und Sensoren bewegen sich in 3D mit. So sehen Sie den kompletten Ablauf, bevor die Anlage steht.",
        },
        {
          titel: "Antriebe über EtherCAT oder CANopen",
          text: "Kinetakt bindet Antriebe über den Feldbus an, nach dem herstellerübergreifenden Standard CiA 402. Sie wählen den Antrieb passend zu Achse und Budget. Das G-Code-Programm bleibt dasselbe.",
        },
      ],
      staerkenStand:
        "Zwillingsportal und Portal mit Förderband laufen heute im Simulator, mit dem G-Code-Modul der Steuerung.",
      videosLabel: "Videos",
      videosH: "Kinetakt CNC in fünf kurzen Videos",
      videosText:
        "Alle fünf zeigen die simulierte Maschine. Sie werden erst nach einem Klick von YouTube geladen.",
      videos: [
        {
          id: "yX1iSU-V9sQ",
          titel: "Vom G-Code zum fertigen Teil",
          text: "G-Code laden, Werkzeugbahn ansehen, Nullpunkt setzen, starten. Das Fräsen ist gekürzt.",
        },
        {
          id: "Cb18PE7kFi0",
          titel: "Programm prüfen und mit dem CAD-Teil vergleichen",
          text: "Die Simulation trägt das Material nach Ihrem G-Code ab und vergleicht die Platte mit dem CAD-Teil. Kollisionen mit Spannpratzen werden markiert.",
        },
        {
          id: "u_1xxdGA3bo",
          titel: "Werkstück antasten",
          text: "Die Maschine tastet die Oberfläche und zwei Kanten an. Danach stehen die Werte für X, Y und Z in der Nullpunkt-Tabelle.",
        },
        {
          id: "uMA68yjpLqI",
          titel: "Zwillingsfräse: beide Seiten in einem Durchgang",
          text: "Zwei Spindeln bearbeiten Vorder- und Rückseite einer stehenden Platte, jede mit ihrem eigenen Programm. Ein Start fährt beide.",
        },
        {
          id: "KK9tTZfN_yA",
          titel: "Kleben am laufenden Band",
          text: "Ein Lichtsensor meldet jedes Teil. Der Klebekopf fährt mit und legt die Naht in der Bewegung.",
        },
      ],
      grundlageLabel: "Simulator",
      grundlageH: "Erst im Simulator, dann an der Maschine",
      grundlageText:
        "Die Bedienseite arbeitet mit einer simulierten Maschine genauso wie mit der realen. So lässt sich ein Programm durchgehen, bevor sich an der Maschine etwas bewegt. Wie Kinetakt im Simulator arbeitet, zeigt der Playground.",
      playgroundLink: "Zum Playground",
      voraussetzung:
        "Voraussetzung an der Maschine sind Antriebe mit EtherCAT oder CANopen.",
      kontakt: "Fragen zu Kinetakt CNC?",
      kontaktLink: "Kontakt",
      kombiText:
        "Soll die Anlage auch Teile greifen, bestücken oder Maschinen beladen? Beides läuft in einer Anlage:",
      kombiLink: "Kinetakt Automation",
    },
    cncAnleitung: {
      kurz: "Quickstart CNC",
      title: "Ihr G-Code auf Ihrer Anlage",
      heroSatz:
        "Sie haben ein G-Code-Programm und wollen es auf Ihrer Anlage fahren. Hier sehen Sie, welche Anlagen es gibt und wie Sie von der Datei zum fertigen Teil kommen.",
      intro:
        "Programmieren müssen Sie dafür nichts. Die Anlage wird einmal eingerichtet: Achsen, Motoren, Verfahrwege. Das machen wir zusammen mit Ihrem Maschinenbauer. Danach laden Sie G-Code und drücken Start.",
      maschinenKnopf: "Welche Anlage habe ich?",
      schritteKnopf: "Die fünf Schritte",
      bildProgramm:
        "Die Bedienseite, während ein Programm läuft: links der G-Code, in der Mitte die Werkzeugbahn, rechts die Position.",
      simulation: "Simulation",
      maschinenLabel: "Anlagen",
      maschinenH: "Welche Anlage haben Sie?",
      maschinenText:
        "Der G-Code ist überall derselbe. Die Anlagen unterscheiden sich darin, wie viele Werkzeuge gleichzeitig arbeiten und ob das Teil still liegt.",
      maschinen: [
        {
          titel: "Portal",
          wann: "Ein Werkzeug, das Teil liegt still.",
          text: "Das Portal bewegt die Spindel in X, Y und Z über das eingespannte Werkstück. Sie laden ein Programm und setzen einen Nullpunkt. Der einfachste Einstieg.",
          bild: "Ein Fräsportal graviert einen Rahmen in eine eingespannte Platte.",
        },
        {
          titel: "Zwillingsportal",
          wann: "Zwei Werkzeuge arbeiten gleichzeitig an einem Teil.",
          text: "Zwei Fräsen bearbeiten Vorder- und Rückseite einer stehenden Platte zur selben Zeit. Jede hat ihr eigenes G-Code-Programm und ihre eigene Position. Ein Start fährt beide.",
          bild: "Zwei Fräsen arbeiten von beiden Seiten an einer stehenden Platte.",
        },
        {
          titel: "Portal mit Förderband",
          wann: "Das Teil bewegt sich, während es bearbeitet wird.",
          text: "Ein Lichtsensor am Band meldet jedes Teil. Ab da weiß die Anlage, wo das Teil ist, und das Programm fährt mit ihm mit. Sie schreiben den G-Code so, als läge das Teil still.",
          bild: "Ein Portal trägt auf Teile auf einem laufenden Band eine Kleberaupe auf.",
        },
      ],
      schritteLabel: "Schritt für Schritt",
      schritteH: "Von der Datei zum fertigen Teil",
      schritteText:
        "Die Bedienseite öffnet sich im Browser, auf dem Touchpanel an der Maschine oder an Ihrem PC. Die Bilder zeigen das Portal im Simulator.",
      beispielFrage: "Keine eigene Datei?",
      beispielLink: "Beispieldatei herunterladen",
      beispielInfo: "Ein Rahmen von 40 × 30 mm, 1 mm tief, für die Online-Demo. Die Datei schaltet keine Spindel ein, fräsen Sie damit nicht an einer echten Maschine.",
      schritte: [
        {
          titel: "G-Code laden",
          text: "Unter „Programm“ wählen Sie „G-Code laden“ und die Datei aus Ihrem CAM-System: .nc, .ngc, .gcode, .tap oder .txt. Das Programm steht danach als Auftrag in der Liste. Auf Wunsch laden Sie das Werkstück als STEP-Datei mit „Modell laden“ dazu.",
        },
        {
          titel: "Bahn ansehen",
          text: "Die Vorschau zeigt den Weg, den das Werkzeug fährt: durchgezogen beim Fräsen, gestrichelt im Eilgang. Eine falsche Datei oder ein falscher Maßstab fällt hier auf, bevor sich etwas bewegt.",
        },
        {
          titel: "Nullpunkt setzen",
          text: "Der Nullpunkt sagt der Anlage, wo das Werkstück liegt. Fahren Sie das Werkzeug an die Stelle, die in Ihrem CAM-System X0 Y0 Z0 ist, und setzen Sie die Achsen unter „Nullpunkte“ auf 0. Unter „Antasten“ sucht die Anlage Oberfläche und Kanten selbst.",
        },
        {
          titel: "Starten",
          text: "Oben sehen Sie, ob die Antriebe bereit sind, die Achsen referenziert sind und der Not-Halt frei ist. Ist alles grün, drücken Sie „Start“. Fehlt etwas, sagt die Seite, was.",
        },
        {
          titel: "Zusehen und eingreifen",
          text: "Während das Programm läuft, zeigt ein Punkt das Werkzeug auf der Bahn. „Stopp“ beendet den Auftrag, die Achsen bleiben stehen, wo sie sind. Geht etwas schief, steht die Meldung in Klartext da, nicht als Fehlernummer.",
        },
      ],
      bildNullpunkte: "Nullpunkte G54 bis G59, mit einem Druck auf die aktuelle Position gesetzt.",
      bildAntasten: "Antasten: die Oberfläche in Z, die Kanten in X und Y.",
      gcodeLabel: "G-Code",
      gcodeH: "Was steht in der Datei?",
      gcodeText:
        "Lesen können müssen Sie G-Code nicht, Ihr CAM-System schreibt ihn. Ein paar Zeilen sind aber schnell erklärt. Diese stammen aus dem Programm im Bild oben.",
      gcode: [
        ["G21 G90", "Maße in Millimetern, Positionen ab dem Nullpunkt"],
        ["G1 Z-1 F300", "1 mm tief eintauchen, mit 300 mm pro Minute"],
        ["G1 X150 Y10 F900", "Gerade zu diesem Punkt fräsen, mit 900 mm pro Minute"],
        ["G1 Z5 F300", "Werkzeug 5 mm über das Werkstück heben"],
        ["G0 X40 Y25", "Im Eilgang zur nächsten Stelle, ohne zu fräsen"],
      ],
      seiteLabel: "Eine Bedienseite",
      seiteH: "Die Seite richtet sich nach der Anlage",
      seiteText:
        "Jede Anlage teilt der Seite mit, woraus sie besteht und was sie kann. Genau das zeigt die Seite. Beim Zwillingsportal erscheint oben ein Umschalter für die linke und die rechte Fräse. Wer eine Anlage kennt, kann auch die nächste bedienen.",
      bildZwilling:
        "Dieselbe Seite am Zwillingsportal: Der Umschalter oben rechts wählt die Fräse.",
      probierenH: "Ohne Anlage ausprobieren",
      probierenText:
        "Die Bedienseite arbeitet mit einer simulierten Maschine genauso wie mit der realen. Sie können die Schritte im Browser durchgehen.",
      probierenKnopf: "Im Browser ausprobieren",
      cncLink: "Mehr zu Kinetakt CNC",
      verweis: "Quickstart CNC: Ihr G-Code auf Ihrer Anlage",
    },
    // Beispielseite für Programmierer (/kinetakt/beispiele). Der Code ist
    // gekürzt aus MotionA, applications/kinetakt_quickstart
    // (pick_and_place.py, pick_and_place_conveyor.py, load_machine.py,
    // nail_board.py). Nur die Kommentare
    // werden übersetzt. Bilder: gerenderte 3D-Modelle, keine
    // Aufnahmen aus dem Simulator.
    beispiele: {
      kurz: "Quickstart Automation",
      beispiel: "Beispiel",
      title: "Quickstart Automation",
      tagline: "Python · Simulator",
      intro: "Kurze Programme zum Lesen und Verändern. Jedes zeigt eine Maschine, den Ablauf in Python und eine Stelle, an der Sie etwas ändern können.",
      gekuerzt: "Der Code ist auf den Ablauf gekürzt. Die Bilder zeigen die Anlage als 3D-Modell.",
      meter: "Alle Maße sind in Metern: 0.02 sind 2 cm, und 150 mm schreiben Sie als 0.15.",
      bildtext: "3D-Modell",
      passiert: "Was passiert hier?",
      aendern: "Ändern Sie das",
      liste: [
        {
          id: "greifen-und-ablegen",
          titel: "Greifen und Ablegen",
          satz: "Ein XYZ-Portal holt ein Teil und legt es an einem anderen Platz ab.",
          code: `plan = Seq(
    Move(portal, to=pick.point(0, 0, 0.02)),            # über das Teil
    Move(portal, to=pick.point(0, 0, 0), narrow=near),  # langsam hinunter
    Emit(gripper.close), Wait(gripper.closed),          # greifen
    Move(portal, to=pick.point(0, 0, 0.02)),            # wieder hoch
    Move(portal, to=put.point(0, 0, 0.02)),             # zum Ablageplatz
    Move(portal, to=put.point(0, 0, 0), narrow=near),   # langsam hinunter
    Emit(gripper.close, high=False), Wait(gripper.opened),
    Move(portal, to=put.point(0, 0, 0.02)),             # wieder hoch
)
await cell.run(plan)`,
          passiert: "Der ganze Ablauf geht als ein Plan an die Steuerung und läuft dort in Echtzeit. Das Portal fährt erst los, wenn der Greifer meldet, dass er zu ist.",
          aendern: "Verschieben Sie den Ablageplatz. Sie ändern nur seine Koordinaten, der Ablauf bleibt gleich.",
          aendernCode: `put = Frame(at=(0.15, 0.12, 0.01))  # vorher
put = Frame(at=(0.22, 0.06, 0.01))  # nachher`,
          alt: "Portal mit Greifer: Er hält ein oranges Teil zwischen zwei Aufnahmen auf einem Nutentisch.",
        },
        {
          id: "foerderband-mit-kamera",
          titel: "Förderband mit Kamera",
          satz: "Ein Band bringt Teile, eine Kamera meldet ihre Lage, das Portal setzt sie in die Fächer einer Ablage.",
          code: `fetch = Seq(Emit(belt.run), Wait(belt.seen), Emit(belt.run, high=False))
pick = Seq(
    Move(portal, to=belt.found.point(0, 0, 0.03)),            # über das Teil
    Move(portal, to=belt.found.point(0, 0, 0), narrow=near),  # langsam hinunter
    Emit(gripper.close), Wait(gripper.closed),                # greifen
    Move(portal, to=belt.found.point(0, 0, 0.03)),            # wieder hoch
)
# put: ablegen wie in Beispiel 1, Ziel ist ein Fach
await cell.run(Seq(pick, Par(put, fetch)))`,
          passiert: "Das Band läuft, bis die Kamera ein Teil sieht. Das Portal greift dort, wo die Kamera es gefunden hat, auch wenn es nicht genau in der Bandmitte ankommt. Während das Portal ablegt, holt das Band schon das nächste Teil.",
          aendern: "Verschieben Sie die Ablage. Die drei Fächer hängen an ihr und wandern mit.",
          aendernCode: `tray = Frame(at=(0.2, 0.14, 0.01))  # vorher
tray = Frame(at=(0.2, 0.11, 0.01))  # nachher`,
          alt: "Portal mit Greifer neben einem Förderband mit orangen Teilen unter einer Kamera, daneben eine Ablage mit drei Fächern.",
        },
        {
          id: "maschine-beladen",
          titel: "Maschine beladen",
          satz: "Das Portal holt Teile aus einem Magazin, legt sie in eine Fräsmaschine ein und bringt sie an ihren Platz zurück.",
          code: `plan = Seq(
    Par(at(magazine, x, y, grip(True)), door(True)),  # Teil holen, Tür öffnen
    at(in_vise, 0, 0, vise(True), grip(False)),       # spannen, dann loslassen
    machining(),                                      # Tür zu, bearbeiten, Tür auf
    at(in_vise, 0, 0, grip(True), vise(False)),       # greifen, dann lösen
    at(magazine, x, y, grip(False)),                  # zurück auf seinen Platz
)
await cell.run(plan)`,
          passiert: "Sie geben vor, wo die Teile liegen, die Bahn rechnet die Steuerung. Greifer, Schraubstock und Tür melden sich jeweils zurück, bevor es weitergeht. Bleibt eine Meldung aus, hält das Portal an, hält das Teil fest und sagt, was fehlt, zum Beispiel dass der Schraubstock nicht gespannt hat.",
          aendern: "Vergrößern Sie das Magazin. Die Plätze sind ein Raster aus Spalten, Reihen und Abstand, der Ablauf bleibt gleich.",
          aendernCode: `COLUMNS, ROWS, PITCH = 2, 2, 0.04  # vorher: vier Teile
COLUMNS, ROWS, PITCH = 3, 2, 0.04  # nachher: sechs Teile`,
          alt: "Portal mit Greifer: links ein Magazin mit orangen Teilen, rechts eine Fräsmaschine mit offener Tür und Schraubstock.",
        },
        {
          id: "nagelbrett",
          titel: "Brett nageln und Fehler erkennen",
          satz: "Das Portal setzt sechs Nägel in ein Brett, bemerkt, wenn einer fehlt, und arbeitet mit den übrigen weiter.",
          code: `def nail(x, y):
    return Seq(
        Move(portal, to=board.point(x, y, CLEAR)),            # über die Stelle
        Move(portal, to=board.point(x, y, ON), narrow=NEAR),  # langsam aufsetzen
        Emit(nailer.fire),                                    # auslösen
        Expect(nailer.nail_set, timeout=1.0,                  # max. 1 s warten
               otherwise="the nailer reported no nail"),
        Emit(nailer.fire, high=False),
        Move(portal, to=board.point(x, y, CLEAR)),            # wieder hoch
    )

for number, (x, y) in enumerate(NAILS, start=1):
    try:
        await cell.run(nail(x, y))
    except PlanFailed as failed:
        if not isinstance(failed.step, Expect):
            raise                                             # sonst abbrechen
        missing.append(number)                                # Stelle merken
        await cell.run(withdraw(x, y))                        # abheben`,
          passiert: "Nach jedem Schuss wartet der Ablauf auf die Meldung, dass der Nagel sitzt. Bleibt sie aus, merkt sich das Portal die Stelle, hebt ab und setzt die übrigen Nägel. Am Ende hält es an und nennt die fehlenden. Auf dieselbe Stelle schießt es nicht noch einmal, denn dort könnte schon ein Nagel stecken.",
          aendern: "Setzen Sie nur die vier Ecken. Sie ändern die Liste der Stellen, die Fehlererkennung bleibt gleich.",
          aendernCode: `NAILS = [(0.02, 0.02), (0.08, 0.02), (0.14, 0.02),
         (0.14, 0.08), (0.08, 0.08), (0.02, 0.08)]  # vorher
NAILS = [(0.02, 0.02), (0.14, 0.02),
         (0.14, 0.08), (0.02, 0.08)]                # nachher`,
          alt: "Portal mit Nagelmaschine über einem Holzbrett: Fünf Nägel sitzen, der dritte vorn rechts fehlt.",
        },
      ],
      schlussH: "Selbst Kinetakt-Programme schreiben",
      schluss: "Im Playground schreiben und simulieren Sie Kinetakt-Programme im Browser, ohne Installation. Den Zugangslink erhalten Sie per E-Mail.",
      playgroundKnopf: "Zum Playground",
    },
    cookieConsent: {
      title: "Cookie-Einstellungen",
      description:
        'Wir verwenden Cookies, um Ihr Browsing-Erlebnis zu verbessern und unseren Traffic zu analysieren. Durch Klicken auf "Akzeptieren" stimmen Sie der Verwendung von Cookies zu.',
      accept: "Akzeptieren",
      decline: "Ablehnen",
      learnMore: "Mehr erfahren in unserer Datenschutzerklärung",
    },
  },
};
