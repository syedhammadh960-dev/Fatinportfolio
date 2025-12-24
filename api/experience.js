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
        const Experience = db.models.Experience;

        if (req.method === 'GET') {
            const experienceData = await Experience.findOne().sort({ updated_at: -1 });

            if (!experienceData) {
                // Default experience data
                return res.status(200).json({
                    timeline: [
                        {
                            title: "Software House Developer",
                            badge: "Professional",
                            company: "Website Development Specialist",
                            date: "After 4th Semester - Present",
                            description: "Gained hands-on experience in website development, working on real client projects and contributing to production-level code.",
                            points: [
                                "Specialized in full-stack web development",
                                "Worked with modern frameworks and technologies",
                                "Collaborated with professional development teams",
                                "Delivered client projects on time"
                            ],
                            icon: "fas fa-laptop-code",
                            order: 1
                        },
                        {
                            title: "Academic Excellence",
                            badge: "Education",
                            company: "Qarshi University, Lahore",
                            date: "2022 - Present (5th Semester BSCS)",
                            description: "Consistently maintaining strong academic performance while building an impressive portfolio of technical projects.",
                            points: [
                                "Complex project development alongside studies",
                                "Mastery of multiple programming paradigms",
                                "Balancing academic and professional growth",
                                "Active participation in technical coursework"
                            ],
                            icon: "fas fa-graduation-cap",
                            order: 2
                        }
                    ]
                });
            }

            res.status(200).json(experienceData);
        } else {
            res.status(405).json({ error: 'Method not allowed' });
        }
    } catch (error) {
        console.error('Error in experience API:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};