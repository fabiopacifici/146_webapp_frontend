import { useState, useEffect } from 'react'
import Jumbotron from "../components/Jumbotron"
import BooksList from '../components/BooksList'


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


      <BooksList books={books} />


    </>
  )
}