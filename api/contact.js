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
        const Contact = db.models.Contact;

        if (req.method === 'GET') {
            const contactData = await Contact.findOne().sort({ updated_at: -1 });

            if (!contactData) {
                // Default contact data
                return res.status(200).json({
                    intro: "I'm currently available for freelance projects and full-time opportunities. Let's discuss how I can contribute to your next project.",
                    contact_items: [
                        {
                            title: "Email",
                            value: "hadiafatima471@gmail.com",
                            description: "Response within 24 hours",
                            icon: "fas fa-envelope"
                        },
                        {
                            title: "Location",
                            value: "Lahore, Pakistan",
                            description: "Available for remote work worldwide",
                            icon: "fas fa-map-marker-alt"
                        },
                        {
                            title: "Education",
                            value: "BSCS at Qarshi University",
                            description: "5th Semester, Computer Science",
                            icon: "fas fa-graduation-cap"
                        }
                    ],
                    availability: [
                        "Full Stack Development",
                        "Mobile App Development",
                        "Web Applications",
                        "UI/UX Design",
                        "Software Consulting"
                    ],
                    social_links: [
                        { platform: "linkedin", url: "#", icon: "fab fa-linkedin" },
                        { platform: "github", url: "#", icon: "fab fa-github" },
                        { platform: "twitter", url: "#", icon: "fab fa-twitter" },
                        { platform: "instagram", url: "#", icon: "fab fa-instagram" }
                    ],
                    form_action: "https://formspree.io/f/mpqaabzo"
                });
            }

            res.status(200).json(contactData);
        } else {
            res.status(405).json({ error: 'Method not allowed' });
        }
    } catch (error) {
        console.error('Error in contact API:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};