import {Link} from 'react-router-dom'

export default function BookCard({ book }) {

  return (
    <div className="col">
      <div className="card h-100">
        <img className="card-img-top" src={import.meta.env.VITE_BACKEND_API_SERVER + book.cover_image} alt="" />

        <div className="card-body">
          <h3>{book.title}</h3>
          <p>{book.plot}</p>

          <Link to={ `/books/${book.id}` }>View</Link>
        </div>

      </div>
    </div>
  )
}