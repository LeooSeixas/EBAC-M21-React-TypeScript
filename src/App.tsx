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
      .then(resp => setBooks(resp.data))
      .catch((error) => console.log(error));
  }, [])

  const addBook = (data: Book) => {
    axios
      .post<Book>(API_URL, data)
      .then(resp => setBooks(prev => [...prev, resp.data]))
      .catch((error) => console.log(error));
  }

  const delBook = (_id?: string) => {
    axios
      .delete<Book>(`${API_URL}/${_id}`)
      .then(() => setBooks(prev => prev.filter(item => item._id !== _id)))
      .catch((error) => console.log(error));
  }

  const updateBook = ( _id: string, newStatus : Book ) => {
    const {_id: _removed, ...bodyData} = newStatus
    axios
      .put<Book>(`${API_URL}/${_id}`, bodyData)
      .then(() => {
        setBooks(prev => 
          prev.map(book => 
            book._id === _id ? {...book, ...newStatus } : book
          )
        )
      })
      .catch((error) => console.log(error));
  }

  return (
    <>
      <Header text='Lista de Livros' />
      <BookList del={delBook} books={books} update={updateBook} />
      <BookForm onSend={addBook} />
    </>
  )
}

export default App