import { type Book } from "../type/Book"

type Props = {
    book: Book
    del: (_id?: string) => void;
};

const BookItem = ({ book, del }: Props) => {
    return (
        <>
            <>
                <h3>{book.title}</h3>
                <strong>Escrito por: {book.author}</strong>
            </>
            <>
                <p>Status do livro: {book.status}</p>
            </>
            <>
                <button onClick={() => {
                    if (book._id !== undefined)
                        del(book._id)
                }}>Deletar livro</button>
            </>
        </>
    )
}

export default BookItem