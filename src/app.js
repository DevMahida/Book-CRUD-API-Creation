const express = require('express');
const routes = require('./routes/route');
const db = require('./config/db.config');
const bodyParser = require('body-parser');

const app = express();

// db connection
db();

app.get('/',(req,res)=>{
    res.status(200).json({messgae:'Welcome to Express Server'});
});

// understand json
app.use(express.json());

// understand body
app.use(bodyParser.urlencoded());

// api routes
app.use('/api',routes)


module.exports = app