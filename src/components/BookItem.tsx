import { type Book } from "../type/Book"

type Props = {
    book: Book
    del: (_id?: string) => void;
    update: (id: string, newStatus: Book) => void;
};

const BookItem = ({ book, del, update }: Props) => {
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

                <button onClick={() => {
                    if(book._id !== undefined)
                        update(book._id, {...book, status: 'Lido'})
                }}> Marcar como Lido</button>
            </>
        </>
    )
}

export default BookItem