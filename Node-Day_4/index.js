import express from 'express';

const app = express();
const PORT = 8081;
app.set('view engine', 'ejs');

app.use(express.urlencoded({ extended: true }));

const appUsers = [
    { username: "Alice_Dev", role: "Admin" },
    { username: "Bob_Coder", role: "User" }
];

app.get('/', (req, res) => {
    res.render('index', {
        day: 4,
        topic: "Handling POST Requests & Form Data",
        users: appUsers
    });
});

app.post('/add-user', (req, res) => {

    const newUsername = req.body.username;
    const newRole = req.body.role;

    appUsers.push({
        username: newUsername,
        role: newRole
    });

    res.redirect('/');
});


app.listen(PORT, (err) => {
    if (err) {
        console.log(err);
    }
    console.log(`🚀 Day 4 Server running at http://localhost:${PORT}`);
}); 