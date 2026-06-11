import React, { Fragment } from "react";
import Styles from "./Style.css";
import Styless from "./style.module.css";
import stylesL from "styled-components";

function Style() {
  const Title = stylesL.p`
    color: red;
    font-size: 60px;
  `;
  return (
    <Fragment>
      <h1 className="primary">CSS stylesheet import styling</h1>
      <h1 style={{ color: "blue" }}>Inline CSS Styles</h1>
      <h1 className={Styless.Module}>This is Module CSS Styling</h1>
      <Title>Yeah it is styled compoent</Title>
    </Fragment>
  );
}

export default Style;
