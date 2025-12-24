import { getConnection } from './db';

export default async function handler(req, res) {
    if (req.method !== 'GET') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const db = await getConnection();
        const [rows] = await db.query(
            'SELECT * FROM hero_stats WHERE is_active = TRUE ORDER BY display_order'
        );
        
        res.status(200).json({ success: true, data: rows });
    } catch (error) {
        console.error('Database error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}