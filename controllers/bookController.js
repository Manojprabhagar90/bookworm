const book = require("../models/Book");


const bookController = {
        addBook : async(req,res)=>{
            const {title,caption,rating} = req.body;

            if(!title || !caption || !rating){
                return res.status(400).json({message : "Please enter all fields..."});
            }

            const newBook = new book({title,caption,rating});
            await newBook.save();
            res.status(201).json({message : "Book added successfully..."});
        },
        deleteBook : async(req,res)=>{
            const id  =  req.params.id;
            const unibook = book.findById(id);
            if(!unibook) return res.status(404).json({message : "Book not found..."});

            await unibook.deleteOne();
            res.status(200).json({message : "Book deleted successfully..."});
        },
        getUserbooks : async(req,res)=>{
            const books = await book.find({user:req.user_id}).sort({createdAt : -1});
            res.json(books);
        },
        getAllbooks : async(req,res)=>{
            const page = req.query.page || 1;
            const limit = req.query.limit || 2;
            const skip = (page - 1) * limit;

            const books = await book.find()
                                    .sort({createdAt : -1})
                                    .skip(skip)
                                    .limit(limit)
                                    .populate(username);

            const bookCount = book.countDocuments();
            const totalpages = Math.ceil(bookCount / limit);

            res.json({books,bookCount,totalpages,currentPage : page})
        }
}

module.exports = bookController;