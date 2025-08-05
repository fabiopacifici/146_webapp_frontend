import Jumbotron from "../components/Jumbotron"
import BookCard from "../components/BookCard"
import { useState, useEffect } from 'react'

export default function BooksPage() {

  const api_server_url = import.meta.env.VITE_BACKEND_API_SERVER + import.meta.env.VITE_BACKEND_BOOKS_ENDPOINT
  const [books, setBooks] = useState([])

  console.log(api_server_url);
  

  useEffect(() => {


    fetch(api_server_url)
      .then(res => res.json())
      .then(data => {
        console.log(data);
        setBooks(data)
      })

  }, [])



  return (

    <>

      <Jumbotron title='Explore Our Books' text='Discover our curated collection of books across all genres. From bestsellers to hidden gems, find your next great read here.' cta='Browse Collection' />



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




    </>
  )
}