import React, { useState } from 'react';

const FormControl = () => {

    const[password,setPassword]=useState('')
    const[error,setError]=useState('')

    const handleFormData=(e)=>{
    e.preventDefault();
    console.log('Submitted');
    if(password.length<6){
        setError('Insufficient number of Character')
    }
    else{
        setError('')
    }
    }
    const handlePasswordChange=(e)=>{
        console.log(e.target.value);
        setPassword(e.target.value);   

    //  if(password.length < 6)
    //  {
    //    setError('Insufficient length of password')
    //  }
    //       else{
    //     setError('')
    //  }

    }




    return (
        <div>
     <form onSubmit={handleFormData}>
     <input type="text" name="name" id="" placeholder='Your name ' required/>
     <br />
     <input type="email" name="email" id="" placeholder='Your Email' required/>
     <br />
     <input onChange={handlePasswordChange}  type="password" name="Password" id="" placeholder='Password' required/>
     <br />

     <input type="submit" value="Submit" />
     </form>
     <p style={{color:'red'}}>
        <small>{error}</small>
     </p>



        </div>
    );
};

export default FormControl;