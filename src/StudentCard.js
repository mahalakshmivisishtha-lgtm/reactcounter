import React from "react"; 
function StudentCard(props) { 
  return ( 
    <div> 
      <h3>Student Information</h3> 
      <p>Name : {props.studentName}</p> 
      <p>Branch : {props.studentBranch}</p> 
      <p>Roll Number : {props.studentRoll}</p> 
    </div> 
  ); 
} 
 
export default StudentCard;