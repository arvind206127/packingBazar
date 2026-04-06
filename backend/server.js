import express from 'express';
import cors from 'cors';
import productRoutes from './routes/productRoutes.js'; // .js extension lagana mat bhoolna
import registrationRoutes from './routes/ragistrationRoutes.js';
import categoriesRoutes from './routes/catagories.js';

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', productRoutes);
app.use('/api/sellers', registrationRoutes); // Seller registration route
app.use('/api', categoriesRoutes); // Category routes

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));