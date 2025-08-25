import { useState } from "react";
import Form from "./components/form/Form";

function App() {
  const [users, setUsers] = useState([]);

  const addUser = (user) => {
    setUsers([...users, user]);
  };

  return <Form />;
}

export default App;
