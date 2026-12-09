const mongoose = require('mongoose');

// book schema
// title, author, qty, desc

const bookSchema = new mongoose.Schema({
    title:{
        type:String,
        require:true
    },
    author:{
        type:String,
        require:true
    },
    qty:{
        type:Number,
        require:true
    },
    desc:{
        type:String,
    }
});

const Book = mongoose.model('books',bookSchema)

module.exports = Book;