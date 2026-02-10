export const companies = [
    {
        id: 1,
        name: "Amazon",
        logo: "https://ui-avatars.com/api/?name=Amazon&background=FF9900&color=fff",
        description: "Amazon.com, Inc. is an American multinational technology company which focuses on e-commerce, cloud computing, digital streaming, and artificial intelligence.",
        process: [
            { step: 1, name: "Online Assessment", desc: "Debugging, Coding (2 questions), Aptitude, and Work Style Assessment." },
            { step: 2, name: "Technical Interview 1", desc: "Data Structures & Algorithms (Arrays, Trees, Graphs)." },
            { step: 3, name: "Technical Interview 2", desc: "Advanced DSA and System Design basics." },
            { step: 4, name: "Bar Raiser / Managerial", desc: "Leadership Principles and Behavioral questions." }
        ],
        syllabus: {
            aptitude: ["Time & Work", "Probability", "Permutation & Combination"],
            technical: ["Arrays", "Linked Lists", "Trees", "Graphs", "DP", "Greedy"],
        },
        eligibility: "B.Tech/M.Tech (CS/IT/ECE) with 60% or 6.5 CGPA throughout academics."
    },
    {
        id: 2,
        name: "TCS",
        logo: "https://ui-avatars.com/api/?name=TCS&background=0066CC&color=fff",
        description: "Tata Consultancy Services is an Indian multinational information technology services and consulting company.",
        process: [
            { step: 1, name: "TCS NQT", desc: "National Qualifier Test: Verbal, Aptitude, Programming Logic, Coding." },
            { step: 2, name: "Technical Interview", desc: "Questions on Project, Resume content, Basic Coding." },
            { step: 3, name: "HR / Managerial", desc: "Communication skills, Relocation, Bond agreement." }
        ],
        syllabus: {
            aptitude: ["Number System", "Geometry", "Statistics", "Averages"],
            technical: ["C/C++/Java Basics", "OOPs", "DBMS", "OS"],
        },
        eligibility: "B.E/B.Tech/M.E/M.Tech/MCA/M.Sc with 60% or 6 CGPA throughout."
    },
    {
        id: 3,
        name: "Accenture",
        logo: "https://ui-avatars.com/api/?name=Accenture&background=A100FF&color=fff",
        description: "Accenture plc is an Irish-American professional services company based in Dublin, specializing in information technology services and consulting.",
        process: [
            { step: 1, name: "Cognitive & Technical", desc: "Abstract Reasoning, English, Pseudocode, Common Applications." },
            { step: 2, name: "Coding Round", desc: "2 Coding questions (Easy/Medium difficulty)." },
            { step: 3, name: "Communication Assessment", desc: "Listening, Speaking, Reading test (Automated)." },
            { step: 4, name: "Interview", desc: "Technical + HR mixed interview." }
        ],
        syllabus: {
            aptitude: ["Critical Reasoning", "Algebra", "Series"],
            technical: ["Pseudocode", "Fundamentals of Networking", "Cloud Basics"],
        },
        eligibility: "All streams of B.E/B.Tech/M.E/M.Tech/MCA/M.Sc with no active backlogs."
    }
];
