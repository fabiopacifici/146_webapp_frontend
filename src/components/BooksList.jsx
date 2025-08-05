import BookCard from "./BookCard"


export default function BooksList({ books }) {


  return (

    <section>
      <div className="container">

        <div className="row row-cols-1 row-cols-md-3 g-3">


          {
            books.map(book => {
              return (

                <BookCard book={book} key={book.id} />

              )
            })
          }

        </div>
      </div>
    </section>
  )
}