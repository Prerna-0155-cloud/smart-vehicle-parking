const express = require('express');
const app = express();
const port = 8080;
const mongoose = require('mongoose');
const ejsMate = require('ejs-mate');
const path = require('path');

// Connect to database
async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/Parking');
}
main()
  .then(() => console.log('Connected to database'))
  .catch(err => console.log(err));

// Set views and view engine
app.engine('ejs', ejsMate);
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.get('/', (req, res) => {
  res.render('index'); // no layout needed
});

app.get('/slots',(req,res)=>{
res.render('slots');
});
app.get('/booking',(req,res)=>{
  res.render('booking');
});
app.get('/login',(req,res)=>{
  res.render('login');
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
