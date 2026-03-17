const express = require('express');
const fs = require('fs');
const cors = require('cors');
const bcrypt = require('bcrypt');

const app = express();
app.use(express.json());
app.use(cors());

const file = "users.json";
const SALT_ROUNDS = 10;

// قراءة المستخدمين
function getUsers() {
    try {
        if(!fs.existsSync(file)) fs.writeFileSync(file, "[]");
        return JSON.parse(fs.readFileSync(file));
    } catch(err) {
        console.error("Error reading users.json:", err);
        return [];
    }
}

// حفظ المستخدمين
function saveUsers(users) {
    try {
        fs.writeFileSync(file, JSON.stringify(users, null, 2));
    } catch(err) {
        console.error("Error writing users.json:", err);
    }
}

// =========================
// Register
// =========================
app.post('/register', async (req, res) => {
    const { email, password } = req.body;
    if(!email || !password){
        return res.status(400).json({ message: "Email and password required" });
    }

    let users = getUsers();
    const exists = users.find(u => u.email === email);
    if(exists) return res.status(409).json({ message: "User already exists" });

    try {
        const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
        users.push({ email, password: hashedPassword });
        saveUsers(users);
        res.status(201).json({ message: "Registered Successfully" });
    } catch(err) {
        console.error(err);
        res.status(500).json({ message: "Server error during registration" });
    }
});

// =========================
// Login
// =========================
app.post('/login', async (req, res) => {
    const { email, password } = req.body;
    if(!email || !password){
        return res.status(400).json({ message: "Email and password required" });
    }

    const users = getUsers();
    const user = users.find(u => u.email === email);

    if(!user) return res.status(401).json({ message: "Wrong Email or Password" });

    try {
        const match = await bcrypt.compare(password, user.password);
        if(match){
            res.status(200).json({ message: "Login Success", email: user.email });
        } else {
            res.status(401).json({ message: "Wrong Email or Password" });
        }
    } catch(err) {
        console.error(err);
        res.status(500).json({ message: "Server error during login" });
    }
});

// =========================
// Start Server
// =========================
app.listen(3000, () => console.log("Server running on http://localhost:3000"));