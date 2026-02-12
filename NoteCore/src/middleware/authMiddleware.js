import jwt from 'jsonwebtoken'; 
import dotenv from 'dotenv';

dotenv.config();

function authMiddleware(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];    // Extract the token part from the "Bearer tokenString"

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(401).json({ message: 'Invalid token' });
        }
        req.userId = decoded.id;
        next(); // pass control to the next route handler(to the todo routes)
    });
}

export default authMiddleware;