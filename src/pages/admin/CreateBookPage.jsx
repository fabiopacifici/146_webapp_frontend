import { useState } from 'react';

export default function CreateBookPage() {

  const [formData, setFormData] = useState({
    title: '',
    plot: '',
    cover_image: null,
  });

  const api_server_url = import.meta.env.VITE_BACKEND_API_SERVER + import.meta.env.VITE_BACKEND_BOOKS_ENDPOINT

  function handleSubmit(event) {
    event.preventDefault();
    // Handle form submission logic here

    // perform a fetch request to the endpoint to create a new book 
    const formDataToSend = new FormData();
    formDataToSend.set('title', formData.title);
    formDataToSend.set('plot', formData.plot);
    formDataToSend.set('cover_image', formData.cover_image);

    console.log('Submitting form data:', formDataToSend.values());

    


    fetch(api_server_url, {
      method: 'POST',
      body: formDataToSend,
    })
      .then(response => response.json())
      .then(data => {
        console.log('Success:', data);
        // Optionally, redirect or show a success message
      })
      .catch((error) => {
        console.error('Error:', error);
      });
  }



  return (
    <div>

      <div className="container">
        <h1 className="text-muted h5">Create Book Page</h1>

        {/* Content for the create book page will go here */}


        <form action="" encType="multipart/form-data" className="card p-2" onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="title" className="form-label">Title</label>
            <input
              type="text"
              className="form-control"
              name="title"
              id="title"
              aria-describedby="helpId"
              placeholder="type a new book title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
            <small id="helpId" className="form-text text-muted">Help text</small>
          </div>
          <div className="mb-3">
            <label htmlFor="plot" className="form-label">Plot</label>
            <textarea className="form-control" name="plot" id="plot" rows="3"
              value={formData.plot}
              onChange={(e) => setFormData({ ...formData, plot: e.target.value })}></textarea>
          </div>
          <div className="mb-3">
            <label htmlFor="cover_image" className="form-label">Cover Image</label>
            <input
              type="file"
              className="form-control"
              name="cover_image"
              id="cover_image"
              aria-describedby="coverImageHelp"
              accept="image/*"

              onChange={(e) => setFormData({ ...formData, cover_image: e.target.files[0] })}
            />
            <small id="coverImageHelp" className="form-text text-muted">Upload a cover image for the book</small>
          </div>
          <button type="submit" className="btn btn-primary">Create Book</button>
        </form>
      </div>






    </div>
  )
}