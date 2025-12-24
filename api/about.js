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
        const About = db.models.About;

        if (req.method === 'GET') {
            const aboutData = await About.findOne().sort({ updated_at: -1 });

            if (!aboutData) {
                // Default data
                return res.status(200).json({
                    intro: "I am a dedicated Computer Science student at Qarshi University with professional experience in full-stack development.",
                    paragraphs: [
                        "I am a dedicated Computer Science student at Qarshi University with professional experience in full-stack development. My journey combines academic excellence with real-world software house experience, giving me a unique perspective on creating practical, efficient solutions.",
                        "I specialize in transforming complex problems into elegant digital solutions, with expertise spanning from mobile applications using Flutter and React Native to robust web platforms with MERN and .NET stacks."
                    ],
                    education: [
                        {
                            degree: "BSCS - Computer Science",
                            institution: "Qarshi University, Lahore",
                            duration: "Currently in 5th Semester | 2022 - Present",
                            details: "Specializing in Software Engineering, Data Structures, and Algorithms",
                            icon: "fas fa-university"
                        },
                        {
                            degree: "FSc Engineering",
                            institution: "Punjab College",
                            duration: "2020 - 2022",
                            details: "Mathematics, Physics, Chemistry | 95% Aggregate",
                            icon: "fas fa-school"
                        },
                        {
                            degree: "Matriculation (Science)",
                            institution: "Khayaban Public School",
                            duration: "2018 - 2020",
                            details: "Computer Science, Mathematics, Physics | 98% Aggregate",
                            icon: "fas fa-school"
                        }
                    ],
                    experience_card: {
                        title: "Professional Experience",
                        position: "Software House Developer",
                        role: "Website Development Specialist",
                        duration: "After 4th Semester - Present",
                        points: [
                            "Full-stack web development",
                            "Client project delivery",
                            "Team collaboration"
                        ],
                        icon: "fas fa-briefcase"
                    },
                    achievements_card: {
                        title: "Achievements & Certifications",
                        subtitle: "Technical Excellence",
                        points: [
                            "Multiple Complex Projects Delivered",
                            "Full Stack Development Expertise",
                            "Mobile App Development",
                            "Database Management Systems"
                        ],
                        icon: "fas fa-trophy"
                    }
                });
            }

            res.status(200).json(aboutData);
        } else {
            res.status(405).json({ error: 'Method not allowed' });
        }
    } catch (error) {
        console.error('Error in about API:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};