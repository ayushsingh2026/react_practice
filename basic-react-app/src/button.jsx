import {useState} from "react";
import Product from './product'
export default function Like(){
   
    let [isLike,setIsLike] = useState(false);
    let liked = ()=>{
        setIsLike(!isLike);
      
    }
     let  likeStyle = {color:"red"}

    return(
        <div>
            <p onClick ={liked}>
                Like
                { isLike ? (<i className="fa-solid fa-heart"  style = {likeStyle}></i>)
                :( <i className="fa-regular fa-heart"></i>)}
            </p>
        </div>
    )


}


