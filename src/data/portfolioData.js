/**
 * Synchronized Portfolio Data for React Native Expo Mobile App
 * Matches shared/portfolioData.js exactly
 */

export const profile = {
  name: "Subhanshu Sinha",
  headline: "Computer Science Undergrad & Software Crafter",
  tagline: "Java DSA · React Native (Expo) · Full-Stack Learner",
  shortBio: "B.Tech Computer Science student specializing in Java Data Structures & Algorithms and modern React Native (Expo) mobile development.",
  bio: "Specializing in Java DSA and cross-platform mobile engineering with React Native (Expo). Passionate about architecting scalable systems, intuitive interfaces, and high-impact digital solutions.",
  location: "India",
  status: "Open to internships & collabs",
  statusBadge: "Available for Roles",
  email: "subshanshushinah83@gmail.com",
  phone: "+91 9644098250",
  linkedin: "https://linkedin.com/in/SUBHANSHU-SINHA",
  linkedinDisplay: "SUBHANSHU-SINHA",
  github: "https://github.com/Subhanshu-Sinha",
  stats: [
    { label: "B.Tech CS", value: "RGPV Univ", subtext: "Sep'24 – Jun'28" },
    { label: "CGPA", value: "7.64 / 10", subtext: "Consistent Record" },
    { label: "Core Focus", value: "Java DSA", subtext: "Algorithms" },
    { label: "Mobile Dev", value: "Expo / RN", subtext: "Cross-Platform" }
  ],
  education: [
    {
      id: "btech",
      institution: "Jai Narain College of Technology (RGPV University)",
      degree: "B.Tech in Computer Science",
      period: "Sep'24 – Jun'28",
      cgpa: "7.64 / 10",
      description: "Focusing on Algorithm Analysis, Data Structures, and Mobile Systems Architecture."
    },
    {
      id: "schooling",
      institution: "Kendriya Vidyalaya Sangathan",
      degree: "AISSCE (Class XII)",
      period: "Apr'23 – Mar'24",
      cgpa: "Distinction",
      description: "Senior Secondary with Science stream. Appointed Discipline Captain."
    }
  ]
};

export const skills = {
  categories: [
    {
      id: "languages",
      title: "Languages",
      icon: "code",
      items: [
        { name: "Java (DSA)", level: "Proficient", highlight: true },
        { name: "C++", level: "Familiar", highlight: false },
        { name: "Python", level: "Familiar", highlight: false },
        { name: "JavaScript", level: "Familiar", highlight: true }
      ]
    },
    {
      id: "mobile",
      title: "Mobile Development",
      icon: "phone-portrait",
      items: [
        { name: "React Native", level: "Proficient", highlight: true },
        { name: "Expo SDK", level: "Proficient", highlight: true },
        { name: "FAB Navigation", level: "Specialized", highlight: true },
        { name: "Cross-Platform UI", level: "Proficient", highlight: false }
      ]
    },
    {
      id: "web",
      title: "Web Engineering",
      icon: "globe",
      items: [
        { name: "HTML5", level: "Familiar", highlight: false },
        { name: "CSS3 / Modern Glass", level: "Proficient", highlight: true },
        { name: "React", level: "Familiar", highlight: true },
        { name: "Responsive Design", level: "Proficient", highlight: false }
      ]
    },
    {
      id: "database-tools",
      title: "Database & Tools",
      icon: "layers",
      items: [
        { name: "MySQL", level: "Familiar", highlight: false },
        { name: "Git & GitHub", level: "Proficient", highlight: true },
        { name: "System Design", level: "Foundational", highlight: true },
        { name: "VS Code / DevTools", level: "Proficient", highlight: false }
      ]
    }
  ]
};

export const projects = [
  {
    id: "byron",
    title: "Byron",
    tagline: "Digital Evidence Analysis System",
    shortDesc: "Software for law enforcement to analyze digital evidence rapidly with forensic integrity.",
    longDesc: "High-performance evidentiary analysis platform tailored for police departments and forensic examiners to rapidly process digital trails, parse volatile file records, and generate auditable case reports.",
    futureScope: "Blockchain for immutable chain-of-custody data integrity + Reinforcement Learning for predictive suspect profiling.",
    tech: ["Java", "Forensics", "Security", "Blockchain Ready", "Reinforcement Learning"],
    category: "Forensics & Security",
    icon: "shield-checkmark",
    stats: "Forensics Ready"
  },
  {
    id: "nisarg",
    title: "Nisarg",
    tagline: "Smart Waste Management Dashboard",
    shortDesc: "Centralized platform for municipalities to manage waste, visualize metrics, and apply handling tech.",
    longDesc: "A data-driven municipal operations command center enabling real-time waste tracking, city-wide telemetry visualization, route scheduling, and modern sanitation optimization.",
    futureScope: "IoT bin telematics integration and automated disposal scheduling with sensor heatmaps.",
    tech: ["React", "Analytics", "Municipal Tech", "Data Viz", "Smart City"],
    category: "Civic Tech / Smart City",
    icon: "leaf",
    stats: "City-Wide Telemetry"
  },
  {
    id: "erp-portal",
    title: "ERP Portal",
    tagline: "Automated Attendance & Management System",
    shortDesc: "Multi-industry ERP with voice/shortcut attendance, auto roll-number sorting, and DB sync.",
    longDesc: "A multi-organization enterprise portal streamlining routine record management. Features voice-triggered command shortcuts and an automated sorting algorithm for instant roll-number reconciliation.",
    futureScope: "Automated biometric facial reconciliation pipeline and cloud accounting integration.",
    tech: ["Java", "Full-Stack", "Voice Shortcuts", "MySQL", "Automation"],
    category: "Enterprise Software",
    icon: "grid",
    stats: "Sub-Second Sync"
  },
  {
    id: "freshy-homezz",
    title: "Freshy Homezz",
    tagline: "Restaurant Delivery & Pre-Booking Platform",
    shortDesc: "Enables restaurant deliveries and pre-booking for high-demand dining spots to reduce wait times.",
    longDesc: "Comprehensive food-tech application bringing together ultra-fast restaurant delivery dispatch and ahead-of-time table pre-reservations to virtually eliminate customer wait times at peak hours.",
    futureScope: "Predictive kitchen throughput balancing and dynamic table waitlist queues.",
    tech: ["React Native", "Expo", "Mobile Commerce", "Pre-Booking", "UI/UX"],
    category: "Mobile App & Commerce",
    icon: "restaurant",
    stats: "Zero Wait-Time"
  }
];

export const hackathons = [
  {
    id: "sih-internal",
    title: "Smart India Hackathon (Internal)",
    role: "Shortlisted Team · Web Developer & Team Representative",
    organization: "Ministry of Education / Selection",
    year: "2024",
    badge: "Shortlisted",
    description: "Built a civic governance platform under timed hackathon conditions. Pitched system architecture directly to jury panels."
  },
  {
    id: "tech-hunt",
    title: "Tech Hunt Hackathon",
    role: "Team Leader · Lead Developer & Designer",
    organization: "Technical Innovation Council",
    year: "2024",
    badge: "Team Lead",
    description: "Spearheaded technical development and end-to-end UX for a high-intensity hackathon sprint, delivering a working prototype."
  }
];

export const certifications = [
  {
    title: "Bharatiya Antariksh Hackathon 2025",
    issuer: "Space Tech & Geospatial Innovation",
    year: "2025",
    badge: "Space Tech",
    icon: "planet"
  },
  {
    title: "Cybersecurity Analyst",
    issuer: "Tata",
    year: "Certified",
    badge: "Tata Cyber",
    icon: "shield"
  },
  {
    title: "Cybersecurity",
    issuer: "Deloitte Australia",
    year: "Certified",
    badge: "Deloitte Virtual",
    icon: "lock-closed"
  }
];

export const leadership = [
  {
    title: "Discipline Captain",
    organization: "Kendriya Vidyalaya Sangathan",
    period: "Apr'23 – Mar'24",
    description: "Led student body, coordinated major school events, maintained institutional protocol, and mentored junior students."
  }
];

export const contactInfo = {
  email: "subshanshushinah83@gmail.com",
  phone: "+91 9644098250",
  linkedin: "https://linkedin.com/in/SUBHANSHU-SINHA",
  linkedinDisplay: "SUBHANSHU-SINHA",
  github: "https://github.com/Subhanshu-Sinha",
  githubDisplay: "Subhanshu-Sinha"
};
