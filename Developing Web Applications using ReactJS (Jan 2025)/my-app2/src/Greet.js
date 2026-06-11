import React from "react";

class Greet extends React.Component {
  constructor(props) {
    super(props);
  }
  render() {
    return (
      <div>
        <h1>This is a class Component {this.props.name}</h1>
      </div>
    );
  }
}

export default Greet;
