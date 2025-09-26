const express = require('express');
const app = express()

app.get('/', (req, res) => {
    res.render('home.ejs')
})
app.get('/about', (req, res) => {
    res.render('about.ejs')
})
app.get('/skills', (req, res) => {
    res.render('skills.ejs')
})
app.get('/contact', (req, res) => {
    res.render('contact.ejs')
})

const PORT = 5000;
const HOST = '127.0.0.1';
app.listen(PORT,HOST,()=>{
    console.log(`http://${HOST}:${PORT}`);
})