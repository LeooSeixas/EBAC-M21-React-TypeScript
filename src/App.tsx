import Header from "./components/Header"
import BookForm from "./components/BookForm"
import { useEffect, useState } from "react";
import { type Book } from "./type/Book"
import BookList from "./components/BookList";
import axios from "axios";

const API_URL = "https://crudcrud.com/api/12bfa09391f14d24b7e8a5f799a6d2c1/livros"

function App() {

  const [books, setBooks] = useState<Book[]>([]);

  useEffect(() => {
    axios
      .get<Book[]>(API_URL)
      .then(resp => setBooks(resp.data));
  }, [])

  const addBook = (data: Book) => {
    axios
      .post<Book>(API_URL, data)
      .then(resp => setBooks(prev => [...prev, resp.data]))
  }

  const delBook = (_id?: string) => {
    axios
      .delete<Book>(`${API_URL}/${_id}`)
      .then(() => setBooks(prev => prev.filter(item => item._id !== _id)))
      .catch(() => console.log('Erro'))
  }

  return (
    <>
      <Header text='Lista de Livros' />
      <BookList del={delBook} books={books} />
      <BookForm onSend={addBook} />
    </>
  )
}

export default App