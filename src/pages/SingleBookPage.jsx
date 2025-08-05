import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'

import Jumbotron from '../components/Jumbotron'
import ReviewList from '../components/ReviewList'
import AddReviewForm from '../components/AddReviewForm'

export default function SingleBookPage() {

  const [book, setBook] = useState({})

  /*   const [formData, setFormData] = useState({
      nickname: '',
      summary: '',
      vote: 1,
      content: ''
    }) */

  const navigate = useNavigate()
  const { id } = useParams()

  const api_server_url = `${import.meta.env.VITE_BACKEND_API_SERVER + import.meta.env.VITE_BACKEND_BOOKS_ENDPOINT}/${id}`
  console.log(api_server_url);



  useEffect(() => {

    fetch(api_server_url)
      .then(res => res.json())
      .then(data => {
        console.log(data);
        //setBook(data)

        // handle the error
        if (data.error) {
          // navigate the user to ta not found route
          if (data.message === 'Not found') {
            return navigate('/not-found')
          }

        }
        setBook(data)

      })
  }, [])



  /*   function handleSubmit(e) {
      e.preventDefault()
  
      // get the from data
      console.log(formData);
  
  
      // perform the fetch request to store the review
      fetch(`${api_server_url}/reviews`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })
        .then(res => res.json())
        .then(data => {
          console.log(data);
  
          // handle the response
          if (data.error) {
            // show an error message
            console.error(data.message);
  
            return
          }
  
          // update the book state with the new review
          setBook(prevState => ({
            ...prevState,
            reviews: [...prevState.reviews, data.review]
          }))
  
          // reset the form
          setFormData({
            nickname: '',
            summary: '',
            vote: 1,
            content: ''
          })
        })
    } */


  return (
    <>


      <Jumbotron title={book?.title} text={book?.plot} cta={`View ${book?.title}`} image={book?.cover_image} />

      <ReviewList book={book} />

      {/* /Book */}
      {/* /Book review Form */}
      <AddReviewForm setBook={setBook} book_id={id} />

    </>


  )
}