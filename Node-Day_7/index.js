import express from 'express';
import bodyParser from 'body-parser';


import userRoutes from './routes/users.js';
const PORT = 8081;

const app = express();
app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({ extended: true }));


app.use((req, res, next) => {
    const timeString = new Date().toLocaleTimeString();
    console.log(`\x1b[36m[${timeString}] 🚦 ${req.method} request to ${req.url}\x1b[0m`);
    next(); 
});


app.use('/', userRoutes); 

app.listen(PORT, () => {
    console.log(`🚀 Day 7 Server running! Architecture is modular and clean. http://localhost:${PORT}`);
});