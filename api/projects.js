const { connectToDatabase } = require('./db');

module.exports = async (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    try {
        const db = await connectToDatabase();
        const Projects = db.models.Projects;

        if (req.method === 'GET') {
            const projectsData = await Projects.findOne().sort({ updated_at: -1 });

            if (!projectsData) {
                // Default projects data
                return res.status(200).json({
                    projects: [
                        {
                            name: "Ruhaniyat App",
                            category: "mobile commercial",
                            description: "Commercial Android application featuring religious content including naats, historical moments, Surah, and Hadith powered by Kotlin and Firebase.",
                            technologies: ["Kotlin", "Firebase", "Android", "Commercial"],
                            image_bg: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
                            icon: "fas fa-mosque",
                            project_type: "Commercial Project",
                            type_icon: "fas fa-store",
                            featured: true,
                            order: 1
                        },
                        {
                            name: "FoodieO Recipe App",
                            category: "mobile",
                            description: ".NET MAUI mobile application with API integration for trending recipes, meal planning, and culinary exploration.",
                            technologies: [".NET MAUI", "C#", "API", "Mobile"],
                            image_bg: "linear-gradient(135deg, #FF416C 0%, #FF4B2B 100%)",
                            icon: "fas fa-utensils",
                            project_type: "Group Project",
                            type_icon: "fas fa-users",
                            featured: true,
                            order: 2
                        },
                        {
                            name: "IT Manager",
                            category: "web",
                            description: "Maven-based Java web application enabling file transfer and editing among connected clients in a networked environment.",
                            technologies: ["Java", "Maven", "Web", "Networking"],
                            image_bg: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)",
                            icon: "fas fa-network-wired",
                            project_type: "Group Project",
                            type_icon: "fas fa-users",
                            featured: true,
                            order: 3
                        },
                        {
                            name: "Library Management System",
                            category: "desktop",
                            description: "C# UI-based application leveraging OOP concepts for comprehensive library operations management.",
                            technologies: ["C#", ".NET", "OOP", "Desktop"],
                            image_bg: "linear-gradient(135deg, #654ea3 0%, #da98b4 100%)",
                            icon: "fas fa-book",
                            project_type: "Group Project",
                            type_icon: "fas fa-users",
                            featured: true,
                            order: 4
                        },
                        {
                            name: "Macro Assistant App",
                            category: "mobile",
                            description: "Fitness-oriented Android app with nutrient tracking, real-time search, and reminders using Kotlin and Firebase.",
                            technologies: ["Kotlin", "Firebase", "Android", "Fitness"],
                            image_bg: "linear-gradient(135deg, #FC466B 0%, #3F5EFB 100%)",
                            icon: "fas fa-dumbbell",
                            project_type: "Solo Project",
                            type_icon: "fas fa-user",
                            featured: true,
                            order: 5
                        },
                        {
                            name: "Plant Assistant App",
                            category: "mobile",
                            description: "Android application with SQLite and Firebase, offering plant care reminders and API-driven plant information.",
                            technologies: ["Kotlin", "SQLite", "Firebase", "API"],
                            image_bg: "linear-gradient(135deg, #56ab2f 0%, #a8e063 100%)",
                            icon: "fas fa-leaf",
                            project_type: "Solo Project",
                            type_icon: "fas fa-user",
                            featured: true,
                            order: 6
                        },
                        {
                            name: "Gift Delivery App",
                            category: "web",
                            description: "Hybrid application using jQuery, JavaScript, and MongoDB Atlas for seamless gift delivery operations.",
                            technologies: ["JavaScript", "jQuery", "MongoDB", "Web"],
                            image_bg: "linear-gradient(135deg, #f46b45 0%, #eea849 100%)",
                            icon: "fas fa-gift",
                            project_type: "Client Project",
                            type_icon: "fas fa-handshake",
                            featured: true,
                            order: 7
                        },
                        {
                            name: "University Management System",
                            category: "desktop",
                            description: "Console-based Java application demonstrating complex data structures and algorithms for academic management.",
                            technologies: ["Java", "DSA", "Console", "Desktop"],
                            image_bg: "linear-gradient(135deg, #0575E6 0%, #021B79 100%)",
                            icon: "fas fa-university",
                            project_type: "Solo Project",
                            type_icon: "fas fa-user",
                            featured: true,
                            order: 8
                        },
                        {
                            name: ".NET Food Website",
                            category: "web",
                            description: "Web application built with .NET and C# providing food-related functionalities including recipes, restaurants, and food delivery.",
                            technologies: [".NET", "C#", "Web", "Database"],
                            image_bg: "linear-gradient(135deg, #FF512F 0%, #F09819 100%)",
                            icon: "fas fa-utensils",
                            project_type: "Group Project",
                            type_icon: "fas fa-users",
                            featured: true,
                            order: 9
                        },
                        {
                            name: "Socket-Based Calculator",
                            category: "desktop",
                            description: "A Java UI-based calculator using socket programming for real-time computation and communication between client and server.",
                            technologies: ["Java", "Socket Programming", "UI", "Networking"],
                            image_bg: "linear-gradient(135deg, #8A2387 0%, #E94057 50%, #F27121 100%)",
                            icon: "fas fa-calculator",
                            project_type: "Group Project",
                            type_icon: "fas fa-users",
                            featured: true,
                            order: 10
                        },
                        {
                            name: "Animals App",
                            category: "mobile",
                            description: "A feature-rich .NET MAUI mobile app with API integration for animal-related information, facts, and conservation awareness.",
                            technologies: [".NET MAUI", "C#", "API", "Mobile"],
                            image_bg: "linear-gradient(135deg, #00b09b 0%, #96c93d 100%)",
                            icon: "fas fa-paw",
                            project_type: "Group Project",
                            type_icon: "fas fa-users",
                            featured: true,
                            order: 11
                        }
                    ],
                    filters: ["all", "mobile", "web", "desktop", "commercial"]
                });
            }

            res.status(200).json(projectsData);
        } else {
            res.status(405).json({ error: 'Method not allowed' });
        }
    } catch (error) {
        console.error('Error in projects API:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};