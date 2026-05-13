//Use the same component multiple times with different student data.


import React from 'react'
import StudentCard from './components/ StudentCard'
import Counter from './components/Counter'

function App() {

  
 
  const studentDetails = [
    {
      name: 'Satya Singh',
      Course: 'BCA',
      RollNo: 36,
      
    },
    {
     
      name: 'Megha Sharma',
      Course: 'BSc',
      RollNo: 22,
     
    },
    {
      name: 'Rohan Verma',
      Course: 'BA',
      RollNo: 15,
      
    }
  ]

  return (
   <div>

        <div>
      <h1>Welcome to the Student Card App</h1>
      {studentDetails.map((student, index) => (
        <StudentCard key={index} student={student} />
      ))}
    </div>
   

    <div>
    
        <Counter />
      
    </div>
   </div>


  )
}

export default App 
        