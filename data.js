/* Everything the page shows. Change the text between the quotes and save.
   Anything written here can be read by anyone who opens the site.

   Every line below comes from Aswin's own record: his repositories, his
   Devpost and Unstop confirmations, and his college details. Nothing here is
   written to sound bigger than it is. */

window.PROFILE = {
  name: "Aswin Udhaya Sivam",
  place: "Chennai, India",

  /* The line under the name. Two sentences at most. */
  lede: "Second-year B.Tech Computer Science student at Madras Institute of Technology, Chennai. I build and ship full-stack and AI projects.",

  /* The line under that one: what he is open to right now. */
  available: "Open to internships and part-time work.",

  email: "aswin.udhaya.sivam@gmail.com",
  github: "aswinudhayasivam-create",      /* your GitHub user name */
  linkedin: "https://www.linkedin.com/in/aswin-udhaya-2465ab3b8/",
  resume: "Aswin-Udhaya-Resume.pdf",   /* the PDF beside index.html */
  photo: "",                              /* for example "photo.jpg", after you put photo.jpg beside index.html */

  /* Selected work. The order here is the order on the page.
     Each one: title, text (one plain sentence on what it does), tech, and links. */
  work: [
    {
      title: "Salt Line",
      text: "A borewell salinity calculator for coastal Chennai. You enter the ground level and the water level after the monsoon and in the dry season; it estimates where the fresh water ends, how far the level can fall before salt reaches the pump, and how far to trust that answer.",
      shot: "shot-salt-line.jpg",
      built: "Built with AI assistance.",
      tech: "HTML, CSS, JavaScript",
      links: [
        { label: "Code", href: "https://github.com/aswinudhayasivam-create/saltline" },
        { label: "Project page", href: "https://devpost.com/software/salt-line-coastal-borewell-salinity-calculator" }
      ]
    },
    {
      title: "MedBridge",
      text: "A medicine donation platform: donors post surplus medicine, verified NGOs ask for it, and an administrator reviews each listing before it moves. It was hosted for a review period in November; it is not deployed now, so there is no live demo - the links go to the code.",
      shot: "shot-medbridge.jpg",
      built: "Built with AI assistance.",
      tech: "React, Spring Boot, MySQL",
      links: [
        { label: "Code", href: "https://github.com/aswinudhayasivam-create/MedBridge" },
        { label: "Full build", href: "https://github.com/aswinudhayasivam-create/MedBridge/tree/feature/tidb-hosted-review" }
      ]
    },
    {
      title: "Witness",
      text: "Photograph a student's handwritten working and Witness circles the lines that do not follow from the one above it, then shows the step that should be there.",
      shot: "shot-witness.jpg",
      built: "Built with AI assistance.",
      tech: "JavaScript, Node.js, Gemini",
      links: [
        { label: "Live", href: "https://witness-aswinudhayasivam-create.vercel.app" },
        { label: "Code", href: "https://github.com/aswinudhayasivam-create/witness" }
      ]
    },
    {
      title: "Bill Rights",
      text: "Reads an itemised Indian hospital bill in the browser and audits it: charges repeated at the same amount, lines that do not multiply out, items billed inside a package rate, and charges above the NPPA ceiling. Then it drafts the dispute letter.",
      shot: "shot-bill-rights.jpg",
      built: "Built with AI assistance.",
      tech: "JavaScript, tesseract.js",
      links: [
        { label: "Live", href: "https://billrights-rho.vercel.app" },
        { label: "Code", href: "https://github.com/aswinudhayasivam-create/bill-rights" }
      ]
    },
    {
      title: "Trace X",
      text: "Reads a transaction graph and finds rings: circles of accounts that pass money around until it returns to where it started. Eight written checks score each ring, every account gets a role, and a takedown plan is built for a supervisor to sign off. It runs on synthetic data, not real accounts.",
      shot: "shot-trace-x.jpg",
      built: "Built with a team and AI assistance.",
      tech: "Python, FastAPI, NetworkX",
      links: [
        { label: "Live", href: "https://tracex-radar.onrender.com" },
        { label: "Code", href: "https://github.com/aswinudhayasivam-create/tracex" }
      ]
    }
  ],

  /* One line under the project list. Leave it empty to hide the line. */
  more: {
    text: "Also on GitHub: PacketGuard, a local question-packet builder for study material you are allowed to use, and Forkcase, a competition-rule rehearsal tool.",
    href: "https://github.com/aswinudhayasivam-create?tab=repositories",
    linkText: "All repositories"
  },

  /* Prizes and placings, newest first. Each one is from the organiser. */
  record: [
    {
      when: "December 2026",
      title: "Best Environmental Innovation",
      where: "Innovate for Impact, for Salt Line"
    },
    {
      when: "November 2026",
      title: "Tin Computer Growth Plan prize",
      where: "DSH Hacks V2, for MedBridge"
    },
    {
      when: "November 2026",
      title: "Round 3 finalist, top 50 of 1,000+ teams",
      where: "CodeTitans India 2026, for Affiant"
    }
  ],

  /* The two lines under the record cards. */
  recordNote: "22 hackathon entries filed in 2026, across Devpost, Unstop and StudentChakra.",
  certificates: "",

  education: [
    { k: "Degree", v: "B.Tech Computer Science and Engineering" },
    { k: "Years", v: "2025 to 2029" },
    { k: "College", v: "Madras Institute of Technology, Anna University" },
    { k: "Now", v: "Second year, Semester IV" },
    { k: "Department", v: "Computer Technology" }
  ],

  /* One short line under the skills, in his own words. */
  skillsNote: "I'm still learning these tools, and I build with AI help.",

  skills: [
    { k: "Languages", v: "C, C++, Java, Python, JavaScript, HTML, CSS" },
    { k: "Tools", v: "React, Node.js, Express, FastAPI, Tailwind CSS, MySQL, PostgreSQL, Git, GitHub, Vercel, Render" }
  ]
};
