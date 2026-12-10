const mongoose = require('mongoose');

// book schema
// title, author, qty, desc

const bookSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    author:{
        type:String,
        required:true
    },
    qty:{
        type:Number,
        required:true
    },
    desc:{
        type:String,
        required:true
    }
});

const Book = mongoose.model('books',bookSchema)

module.exports = Book;