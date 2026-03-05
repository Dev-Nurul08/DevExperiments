import express from 'express';

const router = express.Router();


const appUsers = [{ username: "Alice_Dev", role: "Admin" }];
const appLogs = []; 

router.get('/', (req, res) => {
    res.render('index', { users: appUsers, logs: appLogs, error: null });
});

router.post('/add-user', (req, res) => {
    const newUsername = req.body.username?.trim(); 
    const newRole = req.body.role;

    const timeString = new Date().toLocaleTimeString();
    appLogs.unshift(`[${timeString}] 🚦 POST attempt by ${newUsername || "Unknown"}`);
    if (appLogs.length > 5) appLogs.pop();

    if (!newUsername || newUsername.length < 3) {
        return res.render('index', { users: appUsers, logs: appLogs, error: "Invalid Username." });
    }


    appUsers.push({ username: newUsername, role: newRole });
    res.redirect('/');
});


export default router;