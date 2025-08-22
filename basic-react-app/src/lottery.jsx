    import {useState} from "react";
    import Ticket from "./ticket";


    function sum(arr)
    {
        return arr.reduce((sum,curr) => sum+ curr,0 );
    }

    function generateNumber(n){
        let arr = new Array(n);
        for(let i = 0 ; i < n ; i++)  
        {
            arr[i] = Math.floor(Math.random()*10);

        }
        return arr;
            
    }
    export default function lottery({n,winningSum}){
        let [num,setNum] = useState(generateNumber(n));
        let isWinning = sum(num) === winningSum;
       function Buy(){
        setNum(generateNumber(n));
       }

    return(
        <>
            <h1>Lottery Ticket</h1>
        <Ticket ticket={num} />
        <br></br>
        <div>
            <button onClick={Buy}>Ticket</button>
        </div>
        <h2>{isWinning && "congratulation you win"}</h2>
        </>
    )
    }