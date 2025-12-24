// seed-database.js
// Complete database seeding script for Portfolio Website
const mongoose = require('mongoose');
require('dotenv').config();

// MongoDB connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio_db';

// Sample data matching your portfolio exactly
const sampleData = {
    // ===== PERSONAL INFO =====
    personalInfo: {
        name: "Hadia Fatima",
        title: "Full Stack Developer & Software Engineer",
        email: "hadiafatima471@gmail.com",
        phone: "+92 300 0000000",
        location: "Lahore, Pakistan",
        linkedin: "linkedin.com/in/hadiafatima",
        github: "github.com/hadiafatima",
        portfolio: "hadiafatima.com",
        summary: "Innovative and results-driven Computer Science student with 2+ years of professional experience in full-stack development. Proven expertise in building scalable web and mobile applications using modern technologies including MERN stack, Flutter, React Native, and .NET MAUI. Strong foundation in data structures, algorithms, and software engineering principles. Successfully delivered 15+ projects ranging from commercial Android applications to enterprise web solutions. Passionate about creating efficient, user-centric solutions that solve real-world problems.",
        hero_stats: [
            { label: "Projects Completed", value: "15+", icon: "fas fa-briefcase" },
            { label: "Technologies", value: "12+", icon: "fas fa-code" },
            { label: "Years Experience", value: "2+", icon: "fas fa-calendar-alt" }
        ],
        updated_at: new Date()
    },

    // ===== ABOUT SECTION =====
    about: {
        intro: "Driven by Innovation, Powered by Precision",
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
        },
        updated_at: new Date()
    },

    // ===== SKILLS SECTION =====
    skills: {
        categories: [
            {
                title: "Programming Languages",
                icon: "fas fa-code",
                skills: [
                    { name: "Java", icon: "fab fa-java" },
                    { name: "JavaScript (ES6+)", icon: "fab fa-js" },
                    { name: "C#", icon: "fas fa-c" },
                    { name: "Python", icon: "fab fa-python" },
                    { name: "C++", icon: "fas fa-c" },
                    { name: "PHP", icon: "fab fa-php" },
                    { name: "Dart", icon: "fas fa-d" },
                    { name: "Kotlin", icon: "fab fa-android" },
                    { name: "SQL", icon: null }
                ]
            },
            {
                title: "Web Development",
                icon: "fas fa-globe",
                skills: [
                    { name: "HTML5", icon: "fab fa-html5" },
                    { name: "CSS3", icon: "fab fa-css3-alt" },
                    { name: "React.js", icon: "fab fa-react" },
                    { name: "Node.js", icon: "fab fa-node-js" },
                    { name: "Express.js", icon: null },
                    { name: "Bootstrap", icon: "fab fa-bootstrap" },
                    { name: "jQuery", icon: null },
                    { name: "AJAX", icon: null }
                ]
            },
            {
                title: "Mobile Development",
                icon: "fas fa-mobile-alt",
                skills: [
                    { name: "Flutter", icon: "fas fa-mobile" },
                    { name: "React Native", icon: "fab fa-react" },
                    { name: ".NET MAUI", icon: "fab fa-windows" },
                    { name: "Android SDK", icon: "fab fa-android" },
                    { name: "Kotlin", icon: "fab fa-android" }
                ]
            },
            {
                title: "Databases",
                icon: "fas fa-database",
                skills: [
                    { name: "MySQL", icon: "fas fa-database" },
                    { name: "MongoDB", icon: "fas fa-database" },
                    { name: "SQLite", icon: null },
                    { name: "Firebase", icon: "fas fa-fire" },
                    { name: "Oracle SQL", icon: null }
                ]
            },
            {
                title: "Tools & Technologies",
                icon: "fas fa-tools",
                skills: [
                    { name: "Git/GitHub", icon: "fab fa-git-alt" },
                    { name: "VS Code", icon: "fas fa-code" },
                    { name: "Postman", icon: null },
                    { name: "npm/yarn", icon: null },
                    { name: "Maven", icon: null },
                    { name: "Android Studio", icon: "fab fa-android" },
                    { name: "Figma", icon: "fab fa-figma" }
                ]
            },
            {
                title: "Additional Skills",
                icon: "fas fa-plus-circle",
                skills: [
                    { name: "REST API Development", icon: "fas fa-exchange-alt" },
                    { name: "UI/UX Design", icon: "fas fa-palette" },
                    { name: "Software Testing", icon: "fas fa-bug" },
                    { name: "Agile/Scrum", icon: "fas fa-users" },
                    { name: "Technical Writing", icon: "fas fa-file-alt" },
                    { name: "Socket Programming", icon: "fas fa-network-wired" }
                ]
            }
        ],
        updated_at: new Date()
    },

    // ===== PROJECTS SECTION =====
    projects: {
        projects: [
            {
                name: "Ruhaniyat App",
                category: "mobile commercial",
                description: "Commercial Android application featuring religious content including naats, historical Islamic moments, complete Quran with translation, and authenticated Hadith collections. Integrated Firebase for real-time data synchronization and cloud storage.",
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
                description: ".NET MAUI mobile application with comprehensive recipe database, meal planning features, and culinary exploration tools. Integrated multiple food APIs for trending recipes and nutritional information.",
                technologies: [".NET MAUI", "C#", "API", "Mobile"],
                image_bg: "linear-gradient(135deg, #FF416C 0%, #FF4B2B 100%)",
                icon: "fas fa-utensils",
                project_type: "Group Project",
                type_icon: "fas fa-users",
                featured: true,
                order: 2
            },
            {
                name: "IT Manager System",
                category: "web",
                description: "Maven-based Java web application enabling real-time file transfer, editing, and collaboration among connected clients in a networked environment. Features include version control, user management, and secure file operations.",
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
                description: "Comprehensive C# desktop application leveraging Object-Oriented Programming concepts for complete library operations including book cataloging, member management, and circulation tracking.",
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
                name: "Gift Delivery Platform",
                category: "web",
                description: "Full-featured e-commerce platform for gift delivery services using jQuery, JavaScript, and MongoDB Atlas. Features include product catalog, shopping cart, order management, and payment gateway integration.",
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
        filters: ["all", "mobile", "web", "desktop", "commercial"],
        updated_at: new Date()
    },

    // ===== EXPERIENCE SECTION =====
    experience: {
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
        ],
        updated_at: new Date()
    },

    // ===== CONTACT SECTION =====
    contact: {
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
        form_action: "https://formspree.io/f/mpqaabzo",
        updated_at: new Date()
    }
};

// Database seeding function
async function seedDatabase() {
    console.log('🌱 Starting Database Seeding...');
    console.log('==================================');

    try {
        // Connect to MongoDB
        console.log('🔌 Connecting to MongoDB...');
        await mongoose.connect(MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('✅ Connected to MongoDB successfully!');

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
            hero_stats: Array,
            updated_at: Date
        });

        const aboutSchema = new mongoose.Schema({
            intro: String,
            paragraphs: Array,
            education: Array,
            experience_card: Object,
            achievements_card: Object,
            updated_at: Date
        });

        const skillsSchema = new mongoose.Schema({
            categories: Array,
            updated_at: Date
        });

        const projectsSchema = new mongoose.Schema({
            projects: Array,
            filters: Array,
            updated_at: Date
        });

        const experienceSchema = new mongoose.Schema({
            timeline: Array,
            updated_at: Date
        });

        const contactSchema = new mongoose.Schema({
            intro: String,
            contact_items: Array,
            availability: Array,
            social_links: Array,
            form_action: String,
            updated_at: Date
        });

        // Create models
        const PersonalInfo = mongoose.model('PersonalInfo', personalInfoSchema);
        const About = mongoose.model('About', aboutSchema);
        const Skills = mongoose.model('Skills', skillsSchema);
        const Projects = mongoose.model('Projects', projectsSchema);
        const Experience = mongoose.model('Experience', experienceSchema);
        const Contact = mongoose.model('Contact', contactSchema);

        // Clear existing data
        console.log('🧹 Clearing existing data...');
        await Promise.all([
            PersonalInfo.deleteMany({}),
            About.deleteMany({}),
            Skills.deleteMany({}),
            Projects.deleteMany({}),
            Experience.deleteMany({}),
            Contact.deleteMany({})
        ]);
        console.log('✅ Old data cleared');

        // Insert new data
        console.log('\n📥 Inserting new data...');
        console.log('==================================');

        // Personal Info
        console.log('📋 1. Inserting Personal Info...');
        const personalInfoDoc = new PersonalInfo(sampleData.personalInfo);
        await personalInfoDoc.save();
        console.log('   ✅ Personal Info inserted');

        // About
        console.log('👤 2. Inserting About Section...');
        const aboutDoc = new About(sampleData.about);
        await aboutDoc.save();
        console.log('   ✅ About section inserted');

        // Skills
        console.log('💻 3. Inserting Skills...');
        const skillsDoc = new Skills(sampleData.skills);
        await skillsDoc.save();
        console.log('   ✅ Skills inserted');

        // Projects
        console.log('🚀 4. Inserting Projects...');
        const projectsDoc = new Projects(sampleData.projects);
        await projectsDoc.save();
        console.log('   ✅ Projects inserted');

        // Experience
        console.log('📈 5. Inserting Experience...');
        const experienceDoc = new Experience(sampleData.experience);
        await experienceDoc.save();
        console.log('   ✅ Experience inserted');

        // Contact
        console.log('📞 6. Inserting Contact Info...');
        const contactDoc = new Contact(sampleData.contact);
        await contactDoc.save();
        console.log('   ✅ Contact info inserted');

        console.log('\n==================================');
        console.log('🎉 DATABASE SEEDING COMPLETE!');
        console.log('==================================');
        console.log('\n✅ All collections have been populated:');
        console.log('   1. personal_info');
        console.log('   2. about');
        console.log('   3. skills');
        console.log('   4. projects');
        console.log('   5. experience');
        console.log('   6. contact');
        console.log('\n🌐 Your portfolio is now ready with dynamic data!');
        console.log('\n📊 Data Summary:');
        console.log(`   • ${sampleData.projects.projects.length} Projects`);
        console.log(`   • ${sampleData.skills.categories.length} Skill Categories`);
        console.log(`   • ${sampleData.skills.categories.reduce((acc, cat) => acc + cat.skills.length, 0)} Total Skills`);
        console.log(`   • ${sampleData.experience.timeline.length} Experience Items`);
        console.log('\n🔧 Next Steps:');
        console.log('   1. Restart your API server');
        console.log('   2. Refresh your portfolio website');
        console.log('   3. All data should now be loaded from the database');
        console.log('\n💡 Tip: You can run this script anytime to reset to default data');
        console.log('   Command: node seed-database.js');

    } catch (error) {
        console.error('❌ Error seeding database:', error);
        console.log('\n⚠️  Possible issues:');
        console.log('   1. Check MongoDB connection string in .env file');
        console.log('   2. Make sure MongoDB Atlas cluster is running');
        console.log('   3. Check if IP is whitelisted in MongoDB Atlas');
    } finally {
        // Close connection
        if (mongoose.connection.readyState === 1) {
            await mongoose.connection.close();
            console.log('\n🔌 MongoDB connection closed');
        }
        process.exit(0);
    }
}

// Run the seeding function
seedDatabase();