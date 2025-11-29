import getAllBooks from "./get.js"; // важно: относительный путь и расширение
import createdBook from "./post.js";
import remove from "./delete.js";
import updateBookByID from "./patch.js";

const newBook = {
  title: "VUE2025",
  author: "Я",
  genre: ["VUE"],
  rating: 100,
};

async function getBooks() {
  const books = await getAllBooks();

  if (Array.isArray(books) && books.length > 0) {
    console.log("Список книг:", books);
  } else if (Array.isArray(books) && books.length === 0) {
    console.log("Список книг пуст.");
  } else {
    console.log("Не удалось получить список книг.");
  }
}

async function addBookAndUpdateUI() {
  try {
    const book = await createdBook(newBook);
    console.log("Добавленная книга:", book);
  } catch (error) {
    console.error("Ошибка при обновлении UI:", error.message);
  }
}

async function removeBookById(id) {
  try {
    const ok = await remove(id);

    return ok;
  } catch (e) {
    return false;
  }
}

async function updateBook(update, id) {
  try {
    const response = await updateBookByID(update, id);
    console.log("updated book");
  } catch (e) {
    return false;
  }
}

// updateBook({ title: "react" }, "1");

// addBookAndUpdateUI();

// getBooks();

// removeBookById("");
