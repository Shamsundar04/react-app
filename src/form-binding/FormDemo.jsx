import { useState } from "react";

export function FormDemo() {
  const [user, setUser] = useState("");

  const [mobile, setMobile] = useState("");

  function handleUserChange(e) {
    setUser(e.target.value);
  }

  function handleMobileChange(e) {
    setMobile(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();

    console.log(`UserName=${user}\nMobile=${mobile}`);
  }

  return (
    <div className="container-fluid">
      <h2>Register User</h2>

      <form onSubmit={handleSubmit}>
        <dl>
          <dt>User Name</dt>

          <dd>
            <input type="text" onChange={handleUserChange} name="UserName" />
          </dd>

          <dt>Mobile</dt>

          <dd>
            <input type="text" onChange={handleMobileChange} name="Mobile" />
          </dd>
        </dl>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
