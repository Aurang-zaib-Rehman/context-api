import React from 'react'
import userContext from '../context/userContext'
import { useState, useContext } from 'react'

function Login() {
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');

    const {setUser} = useContext(userContext);

    const handleSubmit = (e)=>{
        e.preventDefault()
        setUser({name, password})
    } 

  return (
    <>
      <div>
            <h1>Login Page</h1>
            <input type="text" placeholder='Enter Name ....' value={name} onChange={(e)=> setName(e.target.value)} />
            <input type="password" placeholder='Enter Password ....' value={password} onChange={(e)=> setPassword(e.target.value)} />
            <button onClick={handleSubmit}>Submit</button>    
        </div>
    </>
  )
}

export default Login
