import React from "react";
import styled from "styled-components";
const Innerlink = styled.a`
  color: #61dafb;
`;
function Link(props) {
  return (
    <Innerlink href={props.url} target="_blank" rel="refer">
      {props.title}
    </Innerlink>
  );
}

export default Link;
