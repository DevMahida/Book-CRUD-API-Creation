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

const RetrieveBooksController = async (req, res) => {
    try {

        console.log("Book Retrieval API");

        const books = await Book.find();

        return res.status(200).json({ message: "Data Retrieved", status: true, data: books })

    } catch (error) {
        return rejectResponse(res, 500, `Server Error:- ${error}`, false, null)
    }
}

module.exports = { createBookController, RetrieveBooksController }