import './ticket.css';
import Ticketnum from './ticketnum';

export default function choose({ticket}){
    return(
        <>
        <div>
            {ticket.map((val,idx)=>(
                <Ticketnum num={val} key={idx} />
            ))}

        </div>
        </>
    )
}