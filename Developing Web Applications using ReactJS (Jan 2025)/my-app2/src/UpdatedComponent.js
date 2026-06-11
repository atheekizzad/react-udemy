import React, { Component } from "react";

function UpdatedComponent(OriginalComponent) {
  class NewComponent extends Component {
    constructor(props) {
      super(props);
      this.state = { count: 0 };
    }
    Incount = () => {
      this.setState((Prevstate) => {
        return { count: Prevstate.count + 1 };
      });
    };
    render() {
      return (
        <OriginalComponent
          count={this.state.count}
          Incount={this.Incount}
        ></OriginalComponent>
      );
    }
  }
  return NewComponent;
}

export default UpdatedComponent;
