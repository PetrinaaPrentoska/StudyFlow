const { searchBooks } = require("../services/openLibraryService");

const getBooks = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q || !q.trim()) {
      return res.status(400).json({
        message: "Внесете наслов или автор за пребарување.",
      });
    }

    const books = await searchBooks(q);

    res.status(200).json({
      message: "Книгите се успешно преземени.",
      total: books.length,
      books,
    });
  } catch (error) {
    res.status(502).json({
      message: "Неуспешна комуникација со Open Library.",
      error: error.message,
    });
  }
};

module.exports = { getBooks };
