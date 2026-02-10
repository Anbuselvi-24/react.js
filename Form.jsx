import { useState } from "react";
const Form = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [dob, setDOB] = useState("");
  const [registeredStudent, setRegisteredStudent] = useState(null);
const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Name: ${name}, Age: ${age}, Email: ${email}, Password: ${password}, DOB: ${dob}`);
    setRegisteredStudent({ name, age });
  };
 return (
    <div className="form-container">
      <h2>Student Registration Form</h2>
<form onSubmit={handleSubmit}>
        <label className="form-label">Name</label>
        <input
          type="text"  className="form-input"  value={name}  placeholder="Enter Your Name"  onChange={(e) => setName(e.target.value)}  required/>
        <br />
<label className="form-label">Age</label>
        <input
          type="number" className="form-input" value={age} placeholder="Enter Your Age" onChange={(e) => setAge(e.target.value)} required/>       
          <br />
<label className="form-label">Email</label>
        <input type="email" className="form-input" value={email} placeholder="Enter Your Email" onChange={(e) => setEmail(e.target.value)} required/>
        <br />
 <label className="form-label">Password</label>
        <input type="password" className="form-input" value={password} placeholder="Enter Your Password" onChange={(e) => setPassword(e.target.value)}required/>
        <br />
        <label className="form-label">Date of Birth</label>
        <input type="date" className="form-input" value={dob} onChange={(e) => setDOB(e.target.value)} required
        />
        <br/><button type="submit">Submit</button>
        <button type="reset">Reset</button>
      </form>
{registeredStudent && (
        <h3>
          Student Registered: {registeredStudent.name} - {registeredStudent.age} years old
        </h3>
      )}
    </div>
  );
};
export default Form;
