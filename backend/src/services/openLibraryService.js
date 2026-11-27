const searchBooks = async (searchTerm) => {
  try {
    if (!searchTerm || !searchTerm.trim()) {
      throw new Error("Потребен е збор за пребарување.");
    }

    const url = new URL("https://openlibrary.org/search.json");

    url.searchParams.set("q", searchTerm.trim());
    url.searchParams.set("limit", "10");

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Open Library API моментално не е достапен.");
    }

    const data = await response.json();

    return data.docs.map((book) => ({
      title: book.title || "Непознат наслов",
      author: book.author_name?.[0] || "Непознат автор",
      firstPublished: book.first_publish_year || null,
      cover: book.cover_i
        ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
        : null,
      openLibraryId: book.key,
    }));
  } catch (error) {
    throw new Error(error.message);
  }
};

module.exports = { searchBooks };
