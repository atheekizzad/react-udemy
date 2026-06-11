import React from "react";
import styled from "styled-components";
import logo from "/1.png";
const HeadWrap = styled.div`
  background-color: #282c34;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  font-size: calc(10px + 2vmin);
  color: white;
  padding: 50px;
`;
const Logo = styled.img`
    height:64px
    pointerEvents: "none"`;
function Header(props) {
  return (
    <HeadWrap>
      <Logo src={props.image} alt="Logo"></Logo>
      <h1>My GitHub Portfolio</h1>
    </HeadWrap>
  );
}

export default Header;
