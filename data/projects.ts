export type Project = {
    id: number;
    slug: string;
    title: string;
    category: string;
    description: string;
    technologies: string[];

    image?: string;
    github?: string;
    demo?: string;

    role?: string;
    status?: string;
    overview?: string;
    problem?: string;
    solution?: string;
    features?: string[];
    gallery?: string[];
};

export const projects: Project[] = [
    {
        id: 1,
        slug: "smartdocs-ai",
        title: "SmartDocs.ai",
        category: "Personal Project",

        description:
            "AI-powered knowledge management and semantic search.",

        technologies: [
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "Supabase",
            "OpenAI"
        ],

        image: "/projects/smartdocs.png",
        github: "https://github.com/LeticiaRDomingues/smart-docs-ai",
        demo: "https://smart-docs-ai-kappa.vercel.app/",

        role: "Full-stack Developer",
        status: "Functional",

        overview:
            "SmartDocs.ai is a personal knowledge management application that combines artificial intelligence with semantic search to help users organize and retrieve information.",

        problem:
            "Traditional note-taking applications often rely on manual organization and keyword-based searches, making it difficult to retrieve relevant information from large collections of notes.",

        solution:
            "SmartDocs.ai combines vector embeddings, semantic search and contextual AI conversations to make personal knowledge more accessible.",

        features: [
            "User authentication",
            "Personal knowledge management",
            "Vector embeddings",
            "Semantic search",
            "Context-aware AI conversations"
        ]
    },

    {
        id: 2,
        slug: "autoflash",
        title: "Autoflash",
        category: "Academic Project",

        description:
            "AI-powered flashcard generation and spaced repetition.",

        technologies: [
            "Python",
            "Gemini AI",
            "Next.js",
            "JavaScript",
            "CSS"
        ],

        image: "/projects/autoflash.png",

        role: "Frontend Developer",
        status: "Completed",

        overview:
            "Autoflash is an academic project designed to improve learning and memorization through automatically generated flashcards and spaced repetition.",

        problem:
            "Creating flashcards manually can be time-consuming, reducing the time students have available for active learning and revision.",

        solution:
            "Autoflash uses artificial intelligence to transform academic texts into flashcards and organizes reviews through a spaced repetition system inspired by Anki.",

        features: [
            "Automatic flashcard generation",
            "Gemini AI integration",
            "Spaced repetition system",
            "User-friendly learning interface"
        ]
    }
];
