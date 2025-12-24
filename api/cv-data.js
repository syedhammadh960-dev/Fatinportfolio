import { getConnection } from './db';

export default async function handler(req, res) {
    if (req.method !== 'GET') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const db = await getConnection();
        
        // Get personal info
        const [personalInfo] = await db.query('SELECT * FROM personal_info WHERE id = 1');
        
        // Get education
        const [education] = await db.query('SELECT * FROM education ORDER BY display_order');
        
        // Get experience with details
        const [experience] = await db.query('SELECT * FROM experience ORDER BY display_order');
        for (let exp of experience) {
            const [resp] = await db.query(
                'SELECT responsibility FROM experience_responsibilities WHERE experience_id = ? ORDER BY display_order',
                [exp.id]
            );
            exp.responsibilities = resp.map(r => r.responsibility);
            
            const [tech] = await db.query(
                'SELECT technology FROM experience_technologies WHERE experience_id = ?',
                [exp.id]
            );
            exp.technologies = tech.map(t => t.technology);
            
            const [ach] = await db.query(
                'SELECT achievement FROM experience_achievements WHERE experience_id = ? ORDER BY display_order',
                [exp.id]
            );
            exp.achievements = ach.map(a => a.achievement);
        }
        
        // Get skills by category
        const [skillCategories] = await db.query(
            'SELECT * FROM skill_categories WHERE is_active = TRUE ORDER BY display_order'
        );
        const skillsByCategory = {};
        for (let category of skillCategories) {
            const [skills] = await db.query(
                'SELECT skill_name FROM skills WHERE category_id = ? ORDER BY display_order',
                [category.id]
            );
            skillsByCategory[category.category_name] = skills.map(s => s.skill_name);
        }
        
        // Get featured projects
        const [projects] = await db.query(
            'SELECT * FROM projects WHERE is_featured = TRUE AND is_active = TRUE ORDER BY display_order LIMIT 5'
        );
        for (let project of projects) {
            const [tech] = await db.query(
                'SELECT technology FROM project_technologies WHERE project_id = ?',
                [project.id]
            );
            project.technologies = tech.map(t => t.technology);
        }
        
        // Get languages
        const [languages] = await db.query('SELECT * FROM languages ORDER BY display_order');
        
        // Get achievements
        const [achievements] = await db.query(
            'SELECT achievement FROM achievements WHERE is_active = TRUE ORDER BY display_order'
        );
        
        // Get certifications
        const [certifications] = await db.query(
            'SELECT * FROM certifications ORDER BY display_order'
        );
        
        // Get references
        const [references] = await db.query(
            'SELECT * FROM references WHERE is_active = TRUE ORDER BY display_order'
        );
        
        const cvData = {
            personalInfo: personalInfo[0],
            education,
            experience,
            skills: skillsByCategory,
            projects,
            languages,
            achievements: achievements.map(a => a.achievement),
            certifications,
            references
        };
        
        res.status(200).json({ success: true, data: cvData });
    } catch (error) {
        console.error('Database error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}