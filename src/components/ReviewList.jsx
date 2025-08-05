import ReviewCard from "./ReviewCard"

export default function ReviewList({book}){


  return (
    <section>
      <div className="container">

        <h4 className='text-muted mt-4 mb-2'>Community Reviews</h4>


        {
          book?.reviews?.map(review => {
            return (
              <ReviewCard review={review} key={review?.id} />
            )
          })
        }


      </div>
    </section>
  )
}