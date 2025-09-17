const express = require("express");
const bookController = require("../controllers/bookController");

const bookRoutes = express.Router();

bookRoutes.post('/',bookController.addBook);
bookRoutes.delete('/:id',bookController.deleteBook);
bookRoutes.get('/userBooks',bookController.getUserbooks);
bookRoutes.get('/',bookController.getAllbooks);

module.exports = bookRoutes;