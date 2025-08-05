export default function Jumbotron({ title, text, cta, image }) {


  console.log(image);



  return (
    <div className="p-5 mb-4 bg-light rounded-0">
      <div className="container-fluid py-5">

        <div className="row">

          <div className="col">
            <h1 className="display-5 fw-bold">{title}</h1>
            <p className="col-md-8 fs-4">
              {text}
            </p>
            <button className="btn btn-primary btn-lg" type="button">
              {cta}
            </button>
          </div>

          { image &&

            <div className="col-4">
              <img height={600} className="" src={import.meta.env.VITE_BACKEND_API_SERVER + image} alt="" />
            </div>

          }

        </div>



      </div>
    </div>
  )
}