import { Lightbulb, BookOpen, Download, Library } from "lucide-react";

export const FEATURES = [
    {
        title: "AI-powered Writing",
        description: "Overcome writer's block with our smart assistant that helps you generate ideas, outlines, and content.",
        icon: Lightbulb,
        gradient: "from-violet-500 to-purple-500"
    },
    {
        title: "Immersive Reader",
        description: "Preview your ebook in a clean, read-only format. Adjust fonr sizes for a comfortable reading experience before you export.",
        icon: BookOpen,
        gradient: "from-blue-500 to-cyan-500"
    },
    {
        title: "One-Click Export",
        description: "Export your ebook to PDF, and DOCX formats instantly, ready for publishing",
        icon: Download,
        gradient: "from-green-500 to-emerald-500"
    },
    {
        title: "EBook Management",
        description: "Organize all your ebook projects in a personal dashboard. easily track progress, edit drafts, and manage your library",
        icon: Library,
        gradient: "from-pink-500 to-rose-500"
    },
];

export const TESTIMONIALS = [
    {
        quote: "This platform made it so easy to write and publish my first ebook. The AI assistant is a game-changer!",
        author: "Jane Doe",
        title: "Bestselling Author",
        avatar: "",
        rating: 5,
    },
    {
        quote: "I love the customizable templates. I was able to create a beautiful ebook that matches my brand perfectly.",
        author: "John Smith",
        title: "Marking Expert",
        avatar: "",
        rating: 5,
    },
    {
        quote: "The one-click export feature saved me so much time. I was able to publish my ebook on multiple platforms in minutes.",
        author: "Peter Jones",
        title: "Indie Publisher",
        avatar: "",
        rating: 5,
    },
]