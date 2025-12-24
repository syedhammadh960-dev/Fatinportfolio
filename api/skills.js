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
        const Skills = db.models.Skills;

        if (req.method === 'GET') {
            const skillsData = await Skills.findOne().sort({ updated_at: -1 });

            if (!skillsData) {
                // Default skills data
                return res.status(200).json({
                    categories: [
                        {
                            title: "Programming Languages",
                            icon: "fas fa-code",
                            skills: [
                                { name: "Java", icon: "fab fa-java", level: 95 },
                                { name: "JavaScript", icon: "fab fa-js", level: 90 },
                                { name: "C#", icon: "fas fa-c", level: 85 },
                                { name: "Python", icon: "fab fa-python", level: 80 },
                                { name: "C++", icon: "fas fa-c", level: 80 },
                                { name: "PHP", icon: "fab fa-php", level: 75 },
                                { name: "Dart", icon: "fas fa-d", level: 85 },
                                { name: "Kotlin", icon: "fab fa-android", level: 80 },
                                { name: "SQL", icon: null, level: 90 }
                            ]
                        },
                        {
                            title: "Web Development",
                            icon: "fas fa-globe",
                            skills: [
                                { name: "HTML5", icon: "fab fa-html5", level: 95 },
                                { name: "CSS3", icon: "fab fa-css3-alt", level: 95 },
                                { name: "React", icon: "fab fa-react", level: 90 },
                                { name: "Node.js", icon: "fab fa-node-js", level: 85 },
                                { name: "Express.js", icon: null, level: 85 },
                                { name: "MongoDB", icon: "fas fa-database", level: 85 },
                                { name: "Bootstrap", icon: "fab fa-bootstrap", level: 90 },
                                { name: "jQuery", icon: null, level: 85 },
                                { name: "AJAX", icon: null, level: 80 }
                            ]
                        },
                        {
                            title: "Mobile Development",
                            icon: "fas fa-mobile-alt",
                            skills: [
                                { name: "Flutter", icon: "fas fa-mobile", level: 90 },
                                { name: "React Native", icon: "fab fa-react", level: 85 },
                                { name: ".NET MAUI", icon: "fab fa-windows", level: 80 },
                                { name: "Android", icon: "fab fa-android", level: 85 }
                            ]
                        },
                        {
                            title: "Databases",
                            icon: "fas fa-database",
                            skills: [
                                { name: "MySQL", icon: "fas fa-database", level: 90 },
                                { name: "MongoDB", icon: "fas fa-database", level: 85 },
                                { name: "SQLite", icon: null, level: 85 },
                                { name: "Oracle SQL", icon: null, level: 75 },
                                { name: "Firebase", icon: "fas fa-fire", level: 90 }
                            ]
                        },
                        {
                            title: "Additional Expertise",
                            icon: "fas fa-tools",
                            skills: [
                                { name: "UI/UX Design", icon: "fas fa-palette", level: 85 },
                                { name: "Technical Writing", icon: "fas fa-file-alt", level: 80 },
                                { name: "Software Testing", icon: "fas fa-bug", level: 85 },
                                { name: "API Integration", icon: "fas fa-exchange-alt", level: 90 },
                                { name: "Git", icon: "fab fa-git-alt", level: 95 },
                                { name: "Socket Programming", icon: "fas fa-network-wired", level: 80 }
                            ]
                        }
                    ]
                });
            }

            res.status(200).json(skillsData);
        } else {
            res.status(405).json({ error: 'Method not allowed' });
        }
    } catch (error) {
        console.error('Error in skills API:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};