import React, { Component } from "react";

class StateExample extends Component {
  constructor(props) {
    super(props);
    this.state = { message: "Hi its me" };
  }
  changeMessage() {
    this.setState({ message: "Changed" });
  }
  render() {
    return (
      <div>
        <h1>{this.state.message}</h1>
        <button
          onClick={() => {
            this.changeMessage();
          }}
        >
          Click here
        </button>
      </div>
    );
  }
}

export default StateExample;
