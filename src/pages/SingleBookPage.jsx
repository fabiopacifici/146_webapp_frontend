import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'

import Jumbotron from '../components/Jumbotron'

export default function SingleBookPage() {

  const { id } = useParams()
  const [book, setBook] = useState({})
  const navigate = useNavigate()
  
  const api_server_url = `${import.meta.env.VITE_BACKEND_API_SERVER + import.meta.env.VITE_BACKEND_BOOKS_ENDPOINT}/${id}`
  console.log(api_server_url);


  console.log(id);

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



  return (
    <>


      <Jumbotron title={book?.title} text={book?.plot} cta={`View ${book?.title}`} image={book?.cover_image} />


      <section>
        <div className="container">

          <h4 className='text-muted mt-4 mb-2'>Community Reviews</h4>


          {
            book?.reviews?.map(review => {
              return (
                <div className='card mb-2' key={review.id}>

                  <div className="card-body">

                    <h5>Summary: {review.summary}</h5>
                    <div>Vote: {review.vote.toFixed(1)}</div>
                    <p>
                      {review.content}
                    </p>
                  </div>


                  {
                    review.nickname && (
                      <div className="card-footer">
                        <span>Author: {review?.nickname}</span>
                      </div>
                    )
                  }



                </div>
              )
            })
          }


        </div>
      </section>


      <section>
        <div className="container">
          <h4 className="text-muted">Add a review</h4>
          <form className="card p-2 ">
            <div className="mb-3">
              <label htmlFor="nickname" className="form-label">Nickname</label>
              <input
                type="text"
                className="form-control"
                name="nickname"
                id="nickname"
                aria-describedby="helpId"
                placeholder="Type a nickname for your review"
              />
              <small id="helpId" className="form-text text-muted">Help text</small>
            </div>

            <div className="mb-3">
              <label htmlFor="summary" className="form-label">Summary</label>
              <input
                type="text"
                className="form-control"
                name="summary"
                id="summary"
                aria-describedby="helpId"
                placeholder="Type your review summary"
              />
              <small id="helpId" className="form-text text-muted">Help text</small>
            </div>

            <div className="mb-3">
              <label htmlFor="content" className="form-label">Content</label>
              <textarea className="form-control" name="content" id="content" rows="4"></textarea>
            </div>


            <button
              type="submit"
              className="btn btn-primary"
            >
              <i className="bi bi-floppy"></i>  Save
            </button>



          </form>

        </div>
      </section>

    </>


  )
}