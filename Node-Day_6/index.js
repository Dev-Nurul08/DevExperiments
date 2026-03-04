import express from 'express';
import bodyParser from 'body-parser';

const app = express();
const PORT = 3001;
app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({ extended: true }));

// Our manual databases
const appUsers = [{ username: "Alice_Dev", role: "Admin" }];
const appLogs = []; // 🌟 NEW: Array to store our server logs!

// 🌟 DAY 6: CUSTOM TRAFFIC LOGGER MIDDLEWARE 🌟
app.use((req, res, next) => {
    const timeString = new Date().toLocaleTimeString();
    const logEntry = `[${timeString}] 🚦 ${req.method} request to ${req.url}`;

    // 1. Log to the terminal (for you, the developer)
    console.log(`\x1b[36m${logEntry}\x1b[0m`);

    // 2. Add to our array (for the UI dashboard). .unshift() puts it at the top!
    appLogs.unshift(logEntry);
    
    // Keep only the last 5 logs so the UI doesn't get too long
    if (appLogs.length > 5) appLogs.pop();

    next(); 
});

// GET Route
app.get('/', (req, res) => {
    // We now pass 'logs' to the frontend too!
    res.render('index', { users: appUsers, logs: appLogs, error: null });
});

// POST Route
app.post('/add-user', (req, res) => {
    const newUsername = req.body.username?.trim(); 
    const newRole = req.body.role;

    if (!newUsername || newUsername.length < 3) {
        return res.render('index', { users: appUsers, logs: appLogs, error: "Invalid Username." });
    }

    appUsers.push({ username: newUsername, role: newRole });
    res.redirect('/');
});

app.listen(PORT, () => {
    console.log(`🚀 Day 6 Server running! at http://localhost:${PORT}`);
});