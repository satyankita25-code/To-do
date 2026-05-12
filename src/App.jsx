import React from 'react'
import { useEffect, useState } from 'react'
import User from './components/User';

function App() {

  const [users, setUsers] = useState([]);
  const [Login, setLogin] = useState(true);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {

    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      });

  }, []);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className='card'>

      <h1>Search App</h1>

      <span>
        {Login ? "Welcome User" : "Please Login"}
      </span>

      <br />
      <br />

      <input
        type="text"
        placeholder='Search anything'
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading ? (

        <h2>Loading....</h2>

      ) : (

        <div>

          {filteredUsers.map((user) => (
            <User key={user.id} user={user} />
          ))}

        </div>

      )}

    </div>
  )
}

export default App