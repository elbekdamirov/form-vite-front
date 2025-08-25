import React, { useEffect, useState } from "react";
import "./Form.scss";

const Form = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [age, setAge] = useState("");
  const [job, setJob] = useState("");
  const [email, setEmail] = useState("");
  const [info, setInfo] = useState("");
  const [users, setUsers] = useState(
    JSON.parse(localStorage.getItem("users")) || []
  );

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  const handleSubmit = (e) => {
    e.preventDefault();
    let user = {
      id: Date.now(),
      firstName,
      lastName,
      age,
      job,
      email,
      info,
    };
    setUsers((prev) => [...prev, user]);
    setFirstName("");
    setLastName("");
    setAge("");
    setJob("");
    setEmail("");
    setInfo("");
  };

  const handleDelete = (id) => {
    setUsers((prev) => prev.filter((i) => i.id !== id));
  };

  const getFirstLetters = (fname, lname) => {
    return `${fname[0]?.toUpperCase() || ""}${lname[0]?.toUpperCase() || ""}`;
  };

  return (
    <div className="wrapper">
      <div className="sidebar">
        <h2>Form</h2>
        <form onSubmit={handleSubmit}>
          <input
            required
            type="text"
            placeholder="First Name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
          <input
            required
            type="text"
            placeholder="Last Name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
          <input
            required
            type="number"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
          <input
            required
            type="text"
            placeholder="Job"
            value={job}
            onChange={(e) => setJob(e.target.value)}
          />
          <input
            required
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            required
            type="text"
            placeholder="Info"
            value={info}
            onChange={(e) => setInfo(e.target.value)}
          />
          <button type="submit">Submit</button>
        </form>
      </div>

      <div className="content">
        {users.length === 0 ? (
          <h2>No users yet</h2>
        ) : (
          users.map((user) => (
            <div key={user.id} className="card">
              <div className="avatar">
                {getFirstLetters(user.firstName, user.lastName)}
              </div>
              <h3>
                {user.firstName} {user.lastName}
              </h3>
              <p>
                <strong>Age:</strong> {user.age}
              </p>
              <p>
                <strong>Job:</strong> {user.job}
              </p>
              <p>
                <strong>Email:</strong> {user.email}
              </p>
              <p>
                <strong>Info:</strong> {user.info}
              </p>
              <button onClick={() => handleDelete(user.id)}>Delete</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Form;
