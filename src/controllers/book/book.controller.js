const Book = require('../../models/book/book.model');
const rejectResponse = require('../../utils/response.service');

const createBookController = async (req, res) => {

    try {

        console.log("Book Creation API");

        const data = req.body;

        if (data.title == "") {
            return rejectResponse(res, 400, "Title Required", false, null)
        }

        if (data.author == "") {
            return rejectResponse(res, 400, "Author Required", false, null)
        }

        if (data.qty == "") {
            return rejectResponse(res, 400, "Qty Required", false, null)
        }

        const record = await Book.create(data);

        return res.status(201).json({ message: 'Book added', status: true, data: record });


    } catch (error) {
        return rejectResponse(res, 500, `Server Error ${error}`, false, null)
    }

}

const retrieveBooksController = async (req, res) => {
    try {

        console.log("Book Retrieval API");

        const books = await Book.find();

        return res.status(200).json({ message: "Data Retrieved", status: true, data: books })

    } catch (error) {
        return rejectResponse(res, 500, `Server Error:- ${error}`, false, null)
    }
}

const deleteBookController = async (req, res) => {

    try {

        const { id } = req.params;

        console.log(`Book Deletion API`);

        let bookExist = await Book.findById(id);

        if (!bookExist) {
            return rejectResponse(res, 404, `Invalid ID or Record is already been deleted!`, false, null)
        }

        const record = await Book.findByIdAndDelete(id);

        return res.status(200).json({ message: 'Book data deleted!', status: true, data: record });


    } catch (error) {
        return rejectResponse(res, 500, `Server Error:- ${error}`)
    }

};



// using findOneAndReplace method so entire object have to be passed
// for updating a perticular field findOneAndUpdate or findByIdAndUpdate is used
// in current code sending whole object rather then signle field

const updateBookController = async (req, res) => {

    try {

        console.log(`Book Update API`);

        const { id } = req.query;
        const data = req.body;

        let bookExist = await Book.findById(id);

        if (!bookExist) {
            return rejectResponse(res, 404, `Book not found or has been deleted`, false, null)
        }

        const record = await Book.findOneAndReplace({ _id: id }, data, { returnDocument: true, runValidators: true });

        return res.status(200).json({ message: 'Book data updated', status: true, data: record });


    } catch (error) {
        return rejectResponse(res, 500, `Internal Server Error: ${error}`, false, null);
    }

}

module.exports = { createBookController, retrieveBooksController, deleteBookController, updateBookController };