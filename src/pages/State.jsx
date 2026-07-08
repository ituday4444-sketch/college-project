
/*import React, { Component } from 'react'

export class State extends Component {
  constructor() {
    super()
    this.state = {
      count: 0,
      iscount: "yes"
    }
  }

  render() {
    const { count, iscount } = this.state
    return (
      <div>
        this is State component
        <h1>count: {count}</h1>
        <p>iscount: {iscount}</p>
      </div>
    )
  }
}

export default State
*/

/*

import React, { useState } from "react";

function State() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Count: {count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <button onClick={() => setCount(count - 1)}>
        Decrement
      </button>
    </div>
  );
}

export default State;




*/


/*
import React, { Component } from "react";

export default class State extends Component {
  constructor() {
    super();
    this.state = {
      count: 0,
    };
  }

  handleDecrement = () => {
    this.setState({
      count: this.state.count - 1,
    });
  };

  render() {
    const { count } = this.state;

    return (
      <div>
        <h2>This is Stateful Component</h2>
        <h3>Count: {count}</h3>

        <button onClick={() => this.setState({ count: count + 1 })}>
          Increment
        </button>

        <button onClick={this.handleDecrement}>
          Decrement
        </button>
      </div>
    );
  }
}

*/

/*

import React, { Component } from "react";

export default class State extends Component {
  constructor() {
    super();

    this.state = {
      count: 0,
    };

    // Binding the method
    this.handleDecrement = this.handleDecrement.bind(this);
    this.handleIncrement = this.handleIncrement.bind(this);
  }

  handleIncrement() {
    this.setState({
      count: this.state.count + 1,
    });
  }

  handleDecrement() {
    this.setState({
      count: this.state.count - 1,
    });
  }

  render() {
    const { count } = this.state;

    return (
      <div>
        <h2>This is Stateful Component</h2>
        <h3>Count: {count}</h3>

        <button onClick={this.handleIncrement}>Increment</button>
        <button onClick={this.handleDecrement}>Decrement</button>
      </div>
    );
  }
}


*/

/*
import React, { Component } from "react";

export default class State extends Component {
  constructor() {
    super();

    this.state = {
      count: 0,
    };

    // Constructor binding
    this.handleIncrement = this.handleIncrement.bind(this);
    this.handleDecrement = this.handleDecrement.bind(this);
  }

  handleIncrement() {
    this.setState({
      count: this.state.count + 1,
    });
  }

  handleDecrement() {
    this.setState({
      count: this.state.count - 1,
    });
  }

  render() {
    const { count } = this.state;

    return (
      <div>
        <h2>This is Stateful Component</h2>
        <h3>Count: {count}</h3>

        <button onClick={this.handleIncrement}>
          Increment
        </button>

        <button onClick={this.handleDecrement}>
          Decrement
        </button>
      </div>
    );
  }
}
  */

/*
export default class Login extends Component {
  constructor() {
    super();

    this.state = {
      username: "",
      password: "",
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  handleChange(event) {
    this.setState({
      [event.target.name]: event.target.value,
    });
  }

  handleSubmit(event) {
    event.preventDefault();

    alert(
      `Username: ${this.state.username}\nPassword: ${this.state.password}`
    );

    // Clear the form
    this.setState({
      username: "",
      password: "",
    });
  }

  render() {
    return (
      <div>
        <h2>Login Form</h2>

        <form onSubmit={this.handleSubmit}>
          <label>Username:</label>
          <br />
          <input
            type="text"
            name="username"
            value={this.state.username}
            onChange={this.handleChange}
            placeholder="Enter Username"
          />
          <br />
          <br />

          <label>Password:</label>
          <br />
          <input
            type="password"
            name="password"
            value={this.state.password}
            onChange={this.handleChange}
            placeholder="Enter Password"
          />
          <br />
          <br />

          <button type="submit">Login</button>
        </form>
      </div>
    );
  }
}

*/

import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function State() {
  // State for counter
  const [count, setCount] = useState(0);

  // State for form fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Function to display toast message
  const notify = () => toast.success("Login Successful!");

  // Handle form submission
  function handleSubmit(e) {
    e.preventDefault();

    // Store data in localStorage
    localStorage.setItem(
      "user",
      JSON.stringify({
        email,
        password,
      })
    );

    // Retrieve data from localStorage
    const data = localStorage.getItem("user");
    const json = JSON.parse(data);

    // Display data in console
    console.log(json);

    // Show success toast
    notify();
  }

  // Increment counter
  const handleIncrement = () => {
    setCount(count + 1);
  };

  // Decrement counter
  const handleDecrement = () => {
    setCount(count - 1);
  };

  return (
    <>
      <div style={{ padding: "20px" }}>
        <h2>Functional Component using useState</h2>

        {/* Counter Section */}
        <h3>Counter: {count}</h3>

        <button onClick={handleIncrement}>
          Increment
        </button>

        <button
          onClick={handleDecrement}
          style={{ marginLeft: "10px" }}
        >
          Decrement
        </button>

        <hr />

        {/* Login Form */}
        <h2>Login Form</h2>

        <form onSubmit={handleSubmit}>
          <label>Email:</label>
          <br />

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <br />
          <br />

          <label>Password:</label>
          <br />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <br />
          <br />

          <button type="submit">
            Login
          </button>
        </form>

        <hr />

        {/* Display Entered Details */}
        <h3>Entered Details</h3>

        <p>Email: {email}</p>
        <p>Password: {password}</p>

        {/* User Details Card */}
        <div
          className="card"
          style={{
            width: "18rem",
            border: "1px solid #ccc",
            padding: "15px",
          }}
        >
          <div className="card-body">
            <h5 className="card-title">
              User Details
            </h5>

            <p className="card-text">
              Email: {email}
            </p>

            <p className="card-text">
              Password: {password}
            </p>
          </div>
        </div>
      </div>

      {/* Toast Notification Container */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="colored"
      />
    </>
  );
}

export default State;