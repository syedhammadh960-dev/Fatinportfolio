const { connectToDatabase } = require('./db');

module.exports = async (req, res) => {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    try {
        const db = await connectToDatabase();
        const PersonalInfo = db.models.PersonalInfo;

        if (req.method === 'GET') {
            const personalInfo = await PersonalInfo.findOne().sort({ updated_at: -1 });

            if (!personalInfo) {
                // Return default data if no data in database
                return res.status(200).json({
                    name: "Hadia Fatima",
                    title: "Full Stack Developer & Software Engineer",
                    email: "hadiafatima471@gmail.com",
                    phone: "+92 300 0000000",
                    location: "Lahore, Pakistan",
                    linkedin: "linkedin.com/in/hadiafatima",
                    github: "github.com/hadiafatima",
                    portfolio: "hadiafatima.com",
                    summary: "Innovative and results-driven Computer Science student with 2+ years of professional experience in full-stack development. Proven expertise in building scalable web and mobile applications using modern technologies including MERN stack, Flutter, React Native, and .NET MAUI.",
                    hero_stats: [
                        { label: "Projects Completed", value: "15+", icon: "fas fa-briefcase" },
                        { label: "Technologies", value: "12+", icon: "fas fa-code" },
                        { label: "Years Experience", value: "2+", icon: "fas fa-calendar-alt" }
                    ]
                });
            }

            res.status(200).json(personalInfo);
        } else if (req.method === 'POST') {
            // For admin updates - requires authentication in production
            const data = req.body;
            const newPersonalInfo = new PersonalInfo(data);
            await newPersonalInfo.save();
            res.status(201).json({ message: 'Personal info updated successfully' });
        } else {
            res.status(405).json({ error: 'Method not allowed' });
        }
    } catch (error) {
        console.error('Error in personal-info API:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};