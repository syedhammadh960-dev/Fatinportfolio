// MongoDB connection configuration
const mongoose = require('mongoose');

// MongoDB Atlas connection string
// Replace with your actual MongoDB Atlas connection string
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://syedhammadh960_db_user:JpMbXXpcyUiGVx06@portfoliowebsite.o1q9lli.mongodb.net/hadiaportfoliodb?retryWrites=true&w=majority&appName=PortfolioWebsite';

let cachedDb = null;

async function connectToDatabase() {
    if (cachedDb) {
        return cachedDb;
    }

    try {
        await mongoose.connect(MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
            serverSelectionTimeoutMS: 5000,
        });

        console.log('Connected to MongoDB Atlas');
        cachedDb = mongoose.connection;

        // Define schemas
        const personalInfoSchema = new mongoose.Schema({
            name: String,
            title: String,
            email: String,
            phone: String,
            location: String,
            linkedin: String,
            github: String,
            portfolio: String,
            summary: String,
            hero_stats: [{
                label: String,
                value: String,
                icon: String
            }],
            updated_at: { type: Date, default: Date.now }
        });

        const aboutSchema = new mongoose.Schema({
            intro: String,
            paragraphs: [String],
            education: [{
                degree: String,
                institution: String,
                duration: String,
                details: String,
                icon: String
            }],
            experience_card: {
                title: String,
                position: String,
                role: String,
                duration: String,
                points: [String],
                icon: String
            },
            achievements_card: {
                title: String,
                subtitle: String,
                points: [String],
                icon: String
            },
            updated_at: { type: Date, default: Date.now }
        });

        const skillsSchema = new mongoose.Schema({
            categories: [{
                title: String,
                icon: String,
                skills: [{
                    name: String,
                    icon: String,
                    level: Number
                }]
            }],
            updated_at: { type: Date, default: Date.now }
        });

        const projectsSchema = new mongoose.Schema({
            projects: [{
                name: String,
                category: String,
                description: String,
                technologies: [String],
                image_bg: String,
                icon: String,
                project_type: String,
                type_icon: String,
                featured: Boolean,
                order: Number
            }],
            filters: [String],
            updated_at: { type: Date, default: Date.now }
        });

        const experienceSchema = new mongoose.Schema({
            timeline: [{
                title: String,
                badge: String,
                company: String,
                date: String,
                description: String,
                points: [String],
                icon: String,
                order: Number
            }],
            updated_at: { type: Date, default: Date.now }
        });

        const contactSchema = new mongoose.Schema({
            intro: String,
            contact_items: [{
                title: String,
                value: String,
                description: String,
                icon: String
            }],
            availability: [String],
            social_links: [{
                platform: String,
                url: String,
                icon: String
            }],
            form_action: String,
            updated_at: { type: Date, default: Date.now }
        });

        // Create models
        cachedDb.models = {
            PersonalInfo: mongoose.models.PersonalInfo || mongoose.model('PersonalInfo', personalInfoSchema),
            About: mongoose.models.About || mongoose.model('About', aboutSchema),
            Skills: mongoose.models.Skills || mongoose.model('Skills', skillsSchema),
            Projects: mongoose.models.Projects || mongoose.model('Projects', projectsSchema),
            Experience: mongoose.models.Experience || mongoose.model('Experience', experienceSchema),
            Contact: mongoose.models.Contact || mongoose.model('Contact', contactSchema)
        };

        return cachedDb;
    } catch (error) {
        console.error('MongoDB connection error:', error);
        throw error;
    }
}

module.exports = { connectToDatabase };