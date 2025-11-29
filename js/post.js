const BASE_URL = "http://localhost:4040/books";

const createdBook = async (newBook) => {
  try {
    const response = await fetch(`${BASE_URL}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newBook),
    });

    if (!response.ok) {
      console.error("Ошибка ответа:", response); // Логируем весь ответ
      throw new Error(
        `ошибка по адресу ${response.url}, статус ответа ${response.status}, статус ошибки ${response.statusText}}`
      );
    }

    return await response.json();
  } catch (error) {
    console.error(`Ошибка добавления книги: ${error.message}`);
    throw error; // Пробрасываем ошибку, чтобы обработать ее в addBookAndUpdateUI
  }
};

export default createdBook;
