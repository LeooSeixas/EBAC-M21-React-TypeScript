import React, { useState } from "react";
import { type Book } from "../type/Book"

type BookFormProps = {
    onSend: (book: Book) => void;
};

const BookForm = ({ onSend }: BookFormProps) => {

    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [status, setStatus] = useState<'Lido' | 'Não lido'>('Não lido');

    const send = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!title || !author) return alert('Um ou mais campos invalidos');
        onSend({ title, author, status });
        setTitle('');
        setAuthor('');
        setStatus('Não lido');
    }

    return (
        <>
            <form onSubmit={send}>
                <h2>Adicionar um novo livro</h2>
                <input
                    type="text"
                    placeholder="Digite o título do livro"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="Digite o nome do autor"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                />
                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as 'Lido' | 'Não lido')}
                >
                    <option value={'Lido'}>Lido</option>
                    <option value={'Não lido'}>Não Lido</option>
                </select>
                <button type="submit">Cadastrar</button>
            </form>
        </>
    )
}

export default BookForm