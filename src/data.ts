import {Experience, Profile, Project} from "@/types";

export const experiences: Experience[] = [
    {
        role: "Software Developer",
        company: "Electric Mind",
        logo: "/electricmind-logo.png",
        duration: "Nov 2025 - Present",
        description: [
            "Building an AI-powered internal relationship assistant for use by partners and directors.",
            "Developing a regulatory controls mapping AI application for a large fintech.",
            "Creating the wiki for the largest Canadian wealth platform rebuild.",
            "Leading the hiring for engineering associates.",
        ],
        images: [],
    },
    {
        role: "Software Developer Intern",
        company: "Royal Bank of Canada (Amplify)",
        logo: "https://cdn.worldvectorlogo.com/logos/rbc-shield.svg",
        duration: "May 2024 - Aug 2024",
        description: [
            "Invented two patent-pending solutions for RBC Capital Markets.",
            "Built a multi-agent LLM digital twin simulating the sales process and client interactions.",
            "Built a modular rules engine that parses, calculates and outputs document requirements for clients.",
        ],
        link: "https://www.linkedin.com/feed/update/urn:li:activity:7239290677065342976/",
        links: [
            { label: "US20260057331A1", url: "https://patents.google.com/patent/US20260057331A1/en" },
            { label: "US20260057441A1", url: "https://patents.google.com/patent/US20260057441A1/en" },
        ],
        images: [],
    },
    {
        role: "Software Developer Intern",
        company: "Royal Bank of Canada",
        logo: "https://cdn.worldvectorlogo.com/logos/rbc-shield.svg",
        duration: "Jan 2024 - Apr 2024",
        description: [
            "Built frontend online banking features for projects including International Money Transfer and Bill Payment.",
        ],
        link: "https://www.linkedin.com/feed/update/urn:li:activity:7239290677065342976/",
        images: [],
    },

]

const socials = [
    {
        name: "Github",
        link: "https://github.com/HishamLadha",
        icon: "github"
    },
    {
        name: "LinkedIn",
        link: "https://www.linkedin.com/in/HishamLadha",
        icon: "linkedin"
    }
]

export const profile: Profile = {
    name: "Hisham Ladha",
    title: "Software Developer at Electric Mind",
    about: "",
    contactUrl: "https://cal.com/hisham-ladha",
    socials: socials
}

export const projects: Project[] = [
    {
        title: "Scoper.fyi",
        description: "A simplified version of levels.fyi for Canadian internships.",
        tech: ["TypeScript", "Next.js", "Python", "FastAPI"],
        link: "https://github.com/HishamLadha/Canadian-Internship-Salaries",
        logo: "/scoper-logo.svg",
    },
    {
        title: "Phoenix",
        description: "Automated penetration testing tool that scans a network, performs enumeration and simultaneously runs exploits.",
        tech: ["React.js", "Python", "Nmap", "Metasploit"],
        link: "https://devpost.com/software/phoenix-ub8lzo",
        logo: "/pheonix.png",
    },
    {
        title: "Moodle Vulnerability Scanner",
        description: "A program that scans for public instances vulnerable to any moodle exploit (found 50+ instances vulnerable to CVE-2025-26529)",
        tech: ["Python", "Web Scraping"],
        link: "#",
        logo: "/moodle_logo.png",
    },
    {
        title: "Low level PCAP Parser",
        description: "A tool for raw PCAP analysis, extracting metrics and identifying scanning patterns.",
        tech: ["Python"],
        link: "#",
        logo: "https://fileinfo.com/img/icons/files/256/pcap-1265.png",
    },
]


export const skills = ["TS/JS", "Python", "Java", "C++", "Next.js", "LLMs", "RAG", "MCP", "Git"]
