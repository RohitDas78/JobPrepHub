export const preparationTopics = [
    { id: 'aptitude', title: 'Aptitude', description: 'Quantitative, Logical, Verbal' },
    { id: 'technical', title: 'Technical', description: 'OS, DBMS, CN, OOPs' },
    { id: 'hr', title: 'HR Interview', description: 'Behavioral Questions, Resume Tips' },
];

export const aptitudeTopics = [
    {
        id: 1,
        title: "Quantitative Aptitude",
        topics: [
            { name: "Percentages", questions: 50 },
            { name: "Profit & Loss", questions: 45 },
            { name: "Time & Work", questions: 40 },
            { name: "Probability", questions: 30 }
        ]
    },
    {
        id: 2,
        title: "Logical Reasoning",
        topics: [
            { name: "Blood Relations", questions: 35 },
            { name: "Coding-Decoding", questions: 50 },
            { name: "Seating Arrangement", questions: 25 },
            { name: "Direction Sense", questions: 20 }
        ]
    },
    {
        id: 3,
        title: "Verbal Ability",
        topics: [
            { name: "Reading Comprehension", questions: 20 },
            { name: "Sentence Correction", questions: 40 },
            { name: "Synonyms & Antonyms", questions: 60 }
        ]
    }
];

export const technicalTopics = [
    {
        category: "Core CS",
        items: [
            { title: "Operating Systems", desc: "Process, Threads, Deadlock, Memory Management" },
            { title: "DBMS", desc: "SQL, Normalization, ACID Properties, Indexing" },
            { title: "Computer Networks", desc: "OSI Model, TCP/IP, Protocols, IP Addressing" }
        ]
    },
    {
        category: "Languages",
        items: [
            { title: "Java", desc: "OOPs, Collections, Multithreading, Exception Handling" },
            { title: "C++", desc: "Pointers, STL, Memory Management, OOPs" },
            { title: "JavaScript", desc: "Hoisting, Closures, Promises, Event Loop" }
        ]
    }
];

export const hrQuestions = [
    {
        question: "Tell me about yourself.",
        tip: "Keep it professional. Focus on your journey, skills, and why you are here."
    },
    {
        question: "What are your strengths and weaknesses?",
        tip: "Be honest. Show self-awareness and how you work on your weaknesses."
    },
    {
        question: "Why do you want to join our company?",
        tip: "Research the company values and projects. Align your goals with theirs."
    },
    {
        question: "Where do you see yourself in 5 years?",
        tip: "Show ambition but stay grounded. Mention learning and contributing."
    }
];
