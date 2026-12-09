import React from 'react'

const StudentDetails = ({name,email,age,course}) => {
  return (
    <div>
      <p>name</p>
      <p>email</p>
      <p>"age":{age}</p>
      <p>"course":{course}</p>
    </div>
  )
}

export default StudentDetails