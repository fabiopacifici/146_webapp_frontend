import { Link } from "react-router-dom"

export default function NotFound({ books = [] }) {
  return (
    <div className="container py-5 text-center">
      <h1 className="display-4 mb-3">404 - Page Not Found</h1>
      <p className="lead mb-4">
        Oops! The page you are looking for does not exist.<br />
        You can return to the <Link to="/" className="btn btn-primary mx-2">Homepage</Link>
        or explore some of our books below.
      </p>
      {books.length > 0 && (
        <div>
          <h4 className="mb-3">Popular Books</h4>
          <div className="row row-cols-1 row-cols-md-3 g-3 justify-content-center">
            {books.slice(0, 3).map(book => (
              <div className="col" key={book.id}>
                <div className="card h-100">
                  <img
                    className="card-img-top"
                    src={import.meta.env.VITE_BACKEND_API_SERVER + book.cover_image}
                    alt={book.title}
                    style={{ objectFit: "cover", height: "220px" }}
                  />
                  <div className="card-body">
                    <h5 className="card-title">{book.title}</h5>
                    <p className="card-text text-truncate">{book.plot}</p>
                    <Link to={`/books/${book.id}`} className="btn btn-outline-primary btn-sm">
                      View Book
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}