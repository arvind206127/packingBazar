import pool from '../config/db.js';
import bcrypt from 'bcrypt';

const ragistrationController = async (req, res) => {
    try {
        const {
            businessName, businessType, gstNumber, yearEstablished,
            ownerName, email, phone, password, city, state, address,
            filmTypes, 
            monthlyCapacity, priceRange, description
        } = req.body;

        console.log("Received registration data:", req.body);

        // 1. Password Hashing
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        
        const filmTypesString = (Array.isArray(filmTypes) && filmTypes.length > 0)
            ? filmTypes.join(',')
            : null;

        const [result] = await pool.query(
            `INSERT INTO sellers 
            (businessName, businessType, gstNumber, yearEstablished, ownerName, email, phone, password, city, state, address, filmTypes, monthlyCapacity, priceRange, description) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                businessName, businessType, gstNumber, yearEstablished,
                ownerName, email, phone, hashedPassword, city, state,
                address, filmTypesString, monthlyCapacity, priceRange, description
            ]
        );

        res.status(201).json({
            message: "Seller registered successfully",
            sellerId: result.insertId
        });

    } catch (error) {
        console.error("Error registering seller:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}

export default ragistrationController;