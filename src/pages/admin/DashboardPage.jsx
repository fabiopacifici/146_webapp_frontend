import { Link } from "react-router-dom";

export default function DashboardPage() {


  return (
    <>

      <div className="container-fluid">
        <div className="row">
          <div className="col-3">

            <div className="list-group">
              <a href="#" className="list-group-item list-group-item-action active">
                Active item
              </a>
              <a href="#" className="list-group-item list-group-item-action">Item</a>
              <a href="#" className="list-group-item list-group-item-action disabled">
                Disabled item</a>
            </div>

          </div>
          <div className="col">


            <div className="d-flex justify-content-between align-items-center mb-4">
              <h1 className="mb-4">Dashboard</h1>
              <Link to="/admin/books/create" className="btn btn-primary">Add New</Link>
            </div>


            <p>Welcome to the admin dashboard. Here you can manage your application.</p>


            <div
              className="table-responsive-md"
            >
              <table
                className="table table-striped table-hover table-borderless table-light align-middle"
              >
                <thead className="table-light">

                  <tr>
                    <th>Column 1</th>
                    <th>Column 2</th>
                    <th>Column 3</th>
                  </tr>
                </thead>
                <tbody className="table-group-divider">
                  <tr
                    className="table-light"
                  >
                    <td scope="row">Item</td>
                    <td>Item</td>
                    <td>Item</td>
                  </tr>
                  <tr
                    className="table-light"
                  >
                    <td scope="row">Item</td>
                    <td>Item</td>
                    <td>Item</td>
                  </tr>
                </tbody>

              </table>
            </div>



          </div>
        </div>
      </div>

    </>
  )
}