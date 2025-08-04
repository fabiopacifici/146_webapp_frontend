import { Link, Links } from "react-router-dom"

export default function Footer(){


  return (

    <footer className="bg-dark text-white py-5">

      <div className="container-fluid">
        <div className="row row-cols-1 row-cols-md-3">
          <div className="col">
            <h3>Books Reviews</h3>
            <div>
             <span className="me-1">Social</span>
              <a href="" className="me-1"><i className="bi bi-twitter"></i></a>
              <a href="" className="me-1"><i className="bi bi-youtube"></i></a>
              <a href="" className="me-1"><i className="bi bi-cup-hot"></i></a>
            </div>
          </div>
          <div className="col">
            <h3>Quick Links</h3>
            <ul className="list-unstyled">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/books">Books</Link>
              </li>
              <li>
                <Link to="/contacts">Contacts</Link>
              </li>
            </ul>
          </div>
          <div className="col">
            <h3>Legal</h3>
            <ul className="list-unstyled">
              <li>
                <a href="">Privacy policy</a>
              </li>
              <li>
                <a href="">Terems of service</a>
              </li>
              <li>
                <a href="">Cookies policy</a>
              </li>
            </ul>
          </div>
        </div>
      </div>


    </footer>
  )
}