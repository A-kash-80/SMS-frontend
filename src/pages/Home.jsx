import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { allStudentAPI } from '../api/allAPI'

function Home() {
  const [studentCount,setStudentCount]=useState(0)

  useEffect(()=>{
    const getStudents=async()=>{
      const res=await allStudentAPI()
      if(res?.status===201){
        setStudentCount(res.data.data?.length ?? 0)
      }
    }
    getStudents()
  },[])

  return (
    <section className="container py-5">
      <div className="row align-items-center g-4 py-4">
        <div className="col-lg-7">
          <p className="text-primary fw-semibold mb-2">STUDENT MANAGEMENT</p>
          <h1 className="display-5 fw-bold">Keep student records organized.</h1>
          <p className="lead text-secondary mt-3">Manage student profiles, departments and academic performance in one place.</p>
          <Link to="/manage" className="btn btn-primary btn-lg mt-2">Open student records</Link>
        </div>
        <div className="col-lg-5">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4">
              <p className="text-secondary mb-2">Students on record</p>
              <p className="display-4 fw-bold text-primary mb-0">{studentCount}</p>
              <Link to="/manage" className="small text-decoration-none">View and manage students →</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Home
