import { type Book } from "../type/Book"
import BookItem from "./BookItem";

type Props = {
    books: Book[];
    del: (_id?: string) => void;
    update: (id: string, newStatus: Book) => void;
};

const BookList = ({ books, del, update }: Props) => {
    if (books.length === 0)
        return <p>Nenhum livro adicionado!</p>
    return (
        <>
            {
                books.map(item => (
                    <BookItem key={item._id} book={item} 
                        del={del} update={update}
                    />
                ))
            }
        </>
    )
}

export default BookList