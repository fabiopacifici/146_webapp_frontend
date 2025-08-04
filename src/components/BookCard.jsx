import {Link} from 'react-router-dom'

export default function BookCard({ book }) {

  return (
    <div className="col">
      <div className="card">
        <img className="card-img-top" src={book.cover_image} alt="" />

        <div className="card-body">
          <h3>{book.title}</h3>
          <p>{book.plot}</p>

          <Link to={ `/books/${book.id}` }>View</Link>
        </div>

      </div>
    </div>
  )
}