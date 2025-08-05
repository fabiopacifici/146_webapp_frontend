import { useState } from 'react'


export default function AddReviewForm({ setBook, book_id }) {
  const api_server_url = `${import.meta.env.VITE_BACKEND_API_SERVER + import.meta.env.VITE_BACKEND_BOOKS_ENDPOINT}/${book_id}`
  console.log(api_server_url);

  const [formData, setFormData] = useState({
    nickname: '',
    summary: '',
    vote: 1,
    content: ''
  })


  // get the from data
  //console.log(formData);

  function handleSubmit(e) {
    e.preventDefault()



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

  )
}