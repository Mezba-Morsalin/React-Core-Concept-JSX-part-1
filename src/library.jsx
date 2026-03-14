import Books from "./book"

export default function Library ({books}) {
    return (
        <div>
            <h2>List of Books In the Library</h2>
            <p>Books Collection : {books.length}</p>
            <ul>
                {
                    books.map(book => <Books key={book.id} book={book.name} price={book.price}></Books>)
                }
            </ul>
        </div>
    )
}