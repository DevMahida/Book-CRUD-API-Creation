const mongoose = require('mongoose');

const db = () => {
    mongoose.connect('mongodb://localhost:27017/learn-backend')
        .then(() => console.log('DB Connected!'))
        .catch((err)=> console.log(`DB error:- ${err}`));
}


module.exports = db;