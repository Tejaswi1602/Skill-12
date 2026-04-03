import { useState } from "react";
import axios from "axios";

function AddStudent({ refresh }) {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: ""
  });

  const handleSubmit = () => {
    axios.post("http://localhost:8080/students", student)
      .then(() => {
        refresh();
        setStudent({ name: "", email: "", course: "" });
      });
  };

  return (
    <div>
      <h2>Add Student</h2>
      <input placeholder="Name" onChange={e => setStudent({...student, name: e.target.value})}/>
      <input placeholder="Email" onChange={e => setStudent({...student, email: e.target.value})}/>
      <input placeholder="Course" onChange={e => setStudent({...student, course: e.target.value})}/>
      <button onClick={handleSubmit}>Add</button>
    </div>
  );
}

export default AddStudent;