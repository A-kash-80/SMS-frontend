import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { loginAPI, registerAPI } from '../api/allAPI'

function Auth({mode,onLogin}) {
  const isRegister=mode==='register'
  const [form,setForm]=useState({username:'',email:'',password:'',confirmPassword:''})
  const [error,setError]=useState('')
  const [loading,setLoading]=useState(false)
  if(sessionStorage.getItem('token')) return <Navigate to="/" replace />

  const updateField=(event)=>setForm({...form,[event.target.name]:event.target.value})
  const submit=async(event)=>{
    event.preventDefault()
    setError('')
    if(isRegister && form.password!==form.confirmPassword){
      setError('Passwords do not match.')
      return
    }
    setLoading(true)
    const res=isRegister
      ? await registerAPI({username:form.username,email:form.email,password:form.password})
      : await loginAPI({email:form.email,password:form.password})
    setLoading(false)
    if(res?.data?.success && res.data.data?.token){
      onLogin(res.data.data)
    }else{
      setError(res?.response?.data?.message || 'Unable to complete your request. Please try again.')
    }
  }

  return (
    <section className="container py-5">
      <div className="row justify-content-center">
        <div className="col-sm-10 col-md-7 col-lg-5">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4 p-md-5">
              <p className="text-primary fw-semibold mb-2">STUDENT MANAGEMENT</p>
              <h1 className="h2 mb-2">{isRegister?'Create your account':'Welcome back'}</h1>
              <p className="text-secondary mb-4">{isRegister?'Register to manage student records.':'Log in to continue to your student records.'}</p>
              {error && <div className="alert alert-danger" role="alert">{error}</div>}
              <form onSubmit={submit}>
                {isRegister && <div className="mb-3">
                  <label className="form-label" htmlFor="username">Your name</label>
                  <input autoComplete="name" className="form-control" id="username" name="username" value={form.username} onChange={updateField} required />
                </div>}
                <div className="mb-3">
                  <label className="form-label" htmlFor="email">Email</label>
                  <input autoComplete="email" className="form-control" type="email" id="email" name="email" value={form.email} onChange={updateField} required />
                </div>
                <div className="mb-3">
                  <label className="form-label" htmlFor="password">Password</label>
                  <input autoComplete={isRegister?'new-password':'current-password'} className="form-control" type="password" id="password" name="password" minLength="8" value={form.password} onChange={updateField} required />
                  {isRegister && <div className="form-text">Use at least 8 characters.</div>}
                </div>
                {isRegister && <div className="mb-3">
                  <label className="form-label" htmlFor="confirmPassword">Confirm password</label>
                  <input autoComplete="new-password" className="form-control" type="password" id="confirmPassword" name="confirmPassword" value={form.confirmPassword} onChange={updateField} required />
                </div>}
                <button type="submit" className="btn btn-primary w-100 mt-2" disabled={loading}>{loading?'Please wait…':isRegister?'Create account':'Log in'}</button>
              </form>
              <p className="text-center text-secondary mt-4 mb-0">
                {isRegister?'Already have an account?':'New here?'}{' '}
                <Link to={isRegister?'/login':'/register'}>{isRegister?'Log in':'Create an account'}</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Auth
