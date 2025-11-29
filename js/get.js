const BASE_URL = 'http://localhost:4040/books';

const getAllBooks = async () => {
  try {
    const response = await fetch(BASE_URL);
    if (!response.ok) {
      throw new Error(
        `Ошибка по адресу ${response.url}. Статус: ${response.status} ${response.statusText}`
      );
    }
    return await response.json(); // <-- возвращаем при успешном ответе
  } catch (error) {
    console.error('Не удалось получить книги:', error);
    return null; // или [] — как удобнее обрабатывать
  }
};

export default getAllBooks;
