import dotenv from 'dotenv';
import app from './app.js'; 
import connectDB from './db/db.js';
dotenv.config({ path: '../.env' });
// console.log("JWT secret loaded:", !!process.env.JWT_SECRET);
// console.log("JWT secret length:", process.env.JWT_SECRET?.length);
connectDB()
.then(() => {
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, "0.0.0.0", () => {
        console.log(`Server is running on port ${PORT}`);
    });
}).catch((error) => {
    console.log("Failed to connect to the database:", error);
});

