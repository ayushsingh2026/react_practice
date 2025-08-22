import {useState} from 'react';

export default function Form(){

    let [formData,setFormData] = useState({
        fullname:"",
        username: ""
    })

    let changeInput = (event)=>{
        let fieldName = event.target.name;
        let newArr = event.target.value;
        console.log(fieldName)
        console.log(newArr)
        
        setFormData((currData)=>{
            currData[fieldName] = newArr;
            return{...currData,
                [fieldName] : newArr
            }
        });
    };
    let handlesubmit = (event)=>{
       event.preventDefault();
    };


    return(
        <>
        <form onSubmit={handlesubmit}>
        <label htmlFor='fullname'>FullName:</label>
        <input placeholder="enter your name" name="fullname" value={formData.fullname} onChange={changeInput} />
        <br/>
        <label>Username:</label>
        <input placeholder="enter username" name="username" value={formData.username} onChange={changeInput} />
        <br/>
        <button>Submit</button>

        </form>
        </>
    )
}