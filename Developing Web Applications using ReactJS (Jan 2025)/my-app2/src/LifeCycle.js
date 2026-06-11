import React, { Component } from "react";
class LifeCycle extends Component {
  constructor(props) {
    super(props);
    this.state = { hello: "" };
    console.log("constructor");
  }
  static getDerivedStateFromProps(props, state) {
    console.log("Get Derived");
    if (!state.hello && props.favcol) {
      return { hello: props.favcol };
    }
    return null; // No state update
  }

  render() {
    return (
      <div>
        <h1>{this.state.hello}</h1>
      </div>
    );
  }
  componentDidMount() {
    console.log("Did Mount");
    setTimeout(() => {
      this.setState({ hello: "Did Mount" });
    }, 1000);
  }
  shouldComponentUpdate(props, state) {
    console.log("updated");
    return true;
  }
}

export default LifeCycle;
