const BASE_URL = "http://localhost:4040/books";

async function remove(id) {
  if (!id) {
    throw new Error("Нужно передать id книги"); // без id работать нельзя
  }

  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error(`Не удалось удалить книгу (статус: ${response.status})`);
  }

  // json-server обычно возвращает {} на DELETE — нам это не важно
  return true; // сообщаем, что всё ок
}

export default remove;
