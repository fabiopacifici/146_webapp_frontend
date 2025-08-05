import { useState, useEffect } from 'react'
import Jumbotron from '../components/Jumbotron'
import BooksList from '../components/BooksList'

function HomePage() {
  const [lastThreeBooks, setLastThreeBooks] = useState([])

  useEffect(() => {
    fetch(`${import.meta.env.VITE_BACKEND_API_SERVER}${import.meta.env.VITE_BACKEND_BOOKS_ENDPOINT}?_sort=id&_order=desc&_limit=3`)
      .then(res => res.json())
      .then(data => {


        console.log('Fetched last three books:', data);

        setLastThreeBooks(data.splice(0, 3))

      })
  }, [])

  return (
    <>
      <Jumbotron title='Books Reviews Community' text='Join our vibrant community of book lovers! Discover new reads, share your thoughts, and connect with fellow readers. Your next favorite book is just a click away.' cta='Start Exploring' />
      
      <BooksList books={lastThreeBooks} />
    </>
  )
}

export default HomePage