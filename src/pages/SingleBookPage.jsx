import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'

import Jumbotron from '../components/Jumbotron'

export default function SingleBookPage() {

  const [book, setBook] = useState({})

  const [formData, setFormData] = useState({
    nickname: '',
    summary: '',
    vote: 1,
    content: ''
  })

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



  function handleSubmit(e) {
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
  }


  return (
    <>


      <Jumbotron title={book?.title} text={book?.plot} cta={`View ${book?.title}`} image={book?.cover_image} />


      <section>
        <div className="container">

          <h4 className='text-muted mt-4 mb-2'>Community Reviews</h4>


          {
            book?.reviews?.map(review => {
              return (
                <div className='card mb-2' key={review?.id}>

                  <div className="card-body">

                    <h5>Summary: {review?.summary}</h5>
                    <div>Vote: {review?.vote?.toFixed(1)}</div>
                    <p>
                      {review?.content}
                    </p>
                  </div>


                  {
                    review?.nickname && (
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
      {/* /Book */}

      <section>
        <div className="container">
          <h4 className="text-muted">Add a review</h4>


          <form className="card p-2" onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="nickname" className="form-label">Nickname</label>
              <input
                type="text"
                className="form-control"
                name="nickname"
                id="nickname"
                aria-describedby="helpId"
                placeholder="Type a nickname for your review"
                value={formData.nickname}
                onChange={(e) => setFormData({ ...formData, nickname: e.target.value })}

              />
              <small id="helpId" className="form-text text-muted">Help text</small>
            </div>
            {/* /Nickname */}

            <div className="mb-3">
              <label htmlFor="summary" className="form-label">Summary</label>
              <input
                type="text"
                className="form-control"
                name="summary"
                id="summary"
                aria-describedby="helpId"
                placeholder="Type your review summary"
                value={formData.summary}
                onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
              />
              <small id="helpId" className="form-text text-muted">Help text</small>
            </div>
            {/* /Summary */}

            <div className="mb-3">
              <label htmlFor="vote" className="form-label">vote</label>
              <input
                type="number"
                step="1"
                min="1"
                max="5"
                className="form-control"
                name="vote"
                id="vote"
                aria-describedby="helpId"
                placeholder="Type your review vote"
                value={formData.vote}
                onChange={(e) => setFormData({ ...formData, vote: e.target.value })}
              />
              <small id="helpId" className="form-text text-muted">Help text</small>
            </div>
            {/* /Vote */}


            <div className="mb-3">
              <label htmlFor="content" className="form-label">Content</label>
              <textarea
                className="form-control"
                name="content"
                id="content"
                rows="4"
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              ></textarea>
            </div>
            {/* /Content */}

            <button
              type="submit"
              className="btn btn-primary"
            >
              <i className="bi bi-floppy"></i>  Save
            </button>


          </form>

        </div>
      </section>
      {/* /Book review Form */}

    </>


  )
}