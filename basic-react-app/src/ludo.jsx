import {useState} from "react";

export default function ludo(){
    let [moves,setMoves] = useState({blue : 0,red: 0, yellow : 0, green : 0});
    let [arr,setArr] = useState(["no moves"]);

    let updateBlue = () =>{
      console.log(`blue move = ${moves.blue}`);
      setMoves((preMoves)=>{
        return {...preMoves,blue : preMoves.blue +1};
      });
      
         setArr((preArr) =>{
           return[...preArr," Blue move"]
         });
    }
      let updateRed = () =>{
      console.log(`Red move = ${moves.red}`);
      setMoves((preMoves)=>{
        return{...moves,red : moves.red +1}
      });
        setArr((preArr) =>{
           return[...preArr," Red move"]
         });
    }
      let updateGreen = () =>{
      console.log(`Green move = ${moves.green}`);
      setMoves((preMoves)=>{
        return{...moves,green : moves.green +1}
      }
    );
       setArr((preArr) =>{
           return[...preArr," Green move"]
         });
    }
      let updateYellow = () =>{
      console.log(`Yellow move = ${moves.yellow}`);
      setMoves((preMoves)=>{
        return{...moves,yellow : moves.yellow +1}
      });
       setArr((preArr) =>{
           return[...preArr," Yellow move"]
         });
    }


    return(
        <div>
          <p>{arr}</p>
            <h3>Blue</h3>
            <button style = {{backgroundColor:"blue"}} onClick ={updateBlue}>+1</button>
             <h3>Red</h3>
            <button style = {{backgroundColor:"red"}} onClick ={updateRed}>+1</button>
             <h3>Green</h3>
            <button style = {{backgroundColor:"green"}} onClick ={updateGreen}>+1</button>
             <h3>yellow</h3>
            <button style = {{backgroundColor:"yellow"}} onClick ={updateYellow}>+1</button>
        </div>
    )
}