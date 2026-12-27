import React, { useState } from 'react'

const Login = ({handleLogin}) => {


  const [email, setemail] = useState('')
  const [password, setpassword] = useState('')
 const submitHandler = (e) => {
    e.preventDefault();
    console.log('Submitting login:', email, password);
    // Call the handleLogin function from props
    handleLogin(email, password);
    // Don't clear the form on submit to avoid issues if login fails
  }


  return (
    <div className='flex h-screen w-screen items-center justify-center'>
      <div className=' rounded-xl border-2 border-emerald-600 p-20'>
        <form 
        onSubmit={(e)=>
        {
          submitHandler(e);
        }}

        className='flex flex-col items-center justify-center'>
          <input
          value={email}
          onChange={(e)=>
          {
            setemail(e.target.value)
          }}
          required
            className='outline-none bg-transparent placeholder:text-grey-400 border-2 border-emerald-600 rounded-full py-3 px-5 text-xl' type='email' placeholder='Enter your mail'/>
          <input 
          value={password}
             onChange={(e)=>
             {
               setpassword(e.target.value)
             }}

          required 
          className='  outline-none bg-transparent mt-3 placeholder:text-grey-400 border-2 border-emerald-600 rounded-full py-3 px-5 text-xl' type='password' placeholder='Enter password'/>
          <button className='mt-5 text-white border-none  outline-none  placeholder:text-white  bg-emerald-600 rounded-full py-3 px-5 text-xl'>Log in</button>
        </form>
      </div>
    </div>
  )
}

export default Login

