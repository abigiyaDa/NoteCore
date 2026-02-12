import db from '../db/db.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

export function register(req, res) {
    const {username, password} = req.body;
    // check if the username or password is missing
    if (!username || !password) {
        return res.status(400).json({error: 'Username and password are required'});
    }
    // encrypt the password using bcrypt
    const hashedPassword = bcrypt.hashSync(password, 10);
    // insert the user and hashed password into the database
    try {
        const insertUser = db.prepare('INSERT INTO users (username, password) VALUES (?, ?)');
        const result = insertUser.run(username, hashedPassword);

        // for new users add a default note 
        const defaultNote = 'Hello, this is your first note!';
        const title = 'Welcome Note';
        const insertNote = db.prepare('INSERT INTO notes (user_id, title, content) VALUES (?, ?, ?)');
        insertNote.run(result.lastInsertRowid, title, defaultNote);

        // generate a JWT token for the user
        const token = jwt.sign({id: result.lastInsertRowid}, process.env.JWT_SECRET, {expiresIn: '24h'});
        res.json({token});

    }catch(err){
        console.log(err.message);
        res.sendStatus(503);
    }
}   

export function login(req, res) {
    const {username, password} = req.body;
    // check if the username or password is missing
    if (!username || !password) {
        return res.status(400).json({error: 'Username and password are required'});
    }
    // check if the user exists in the database
    try {
        const getUser = db.prepare('SELECT * FROM users WHERE username = ?');
        const user = getUser.get(username); // get the user from the database 
        if(!user){
            return res.status(404).json({message: 'User not found'});
        }
        // compare the password with the hashed password in the database
        const isPasswordValid = bcrypt.compareSync(password, user.password);
        if(!isPasswordValid){
            return res.status(401).json({message: 'Invalid password'});
        }
        // generate a JWT token for the user
        const token = jwt.sign({id: user.id}, process.env.JWT_SECRET, {expiresIn: '24h'});
        res.json({token});

    }catch(err){
        console.log(err.message);
        res.sendStatus(503);
    }
}

