import React, { Component } from "react";
import UpdatedComponent from "./UpdatedComponent";

class ClickCounter extends Component {
  render() {
    return (
      <button onClick={this.props.Incount}>{this.props.count} :Count</button>
    );
  }
}

export default UpdatedComponent(ClickCounter);
