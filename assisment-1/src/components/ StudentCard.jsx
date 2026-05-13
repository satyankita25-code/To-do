
import React from 'react'

function  StudentCard({ student}){
    
  return (
    <div>
        <div className='container'>
           <h3>{student.name}</h3>
           <p>Course: {student.Course}</p>
           <p>Roll Number: {student.RollNo}</p>
       </div>
    </div>
  )
}

export default  StudentCard