import pool from "../config/db.js";

const getAllCategories = async (req, res) => {
    try {
        const [categories] = await pool.query('SELECT * FROM categories');
        res.json(categories);
    } catch (error) {
        console.error(error);
    }
}

export default getAllCategories;