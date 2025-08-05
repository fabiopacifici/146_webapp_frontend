export default function ReviewCard({review}){


  return (

    <div className='card mb-2'>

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
}