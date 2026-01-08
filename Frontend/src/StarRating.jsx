
function StarRating({rating}){
 


    return(

        <div style={{fontSize:'24px',color:'gold'}} >

{[1,2,3,4,5].map((star)=>(
    <span key={star} >
           {star<=rating ? '★' : '☆'}
    </span>
))}

        </div>
    )
}
export default StarRating;