import React from "react";
import styled from "styled-components";

const Title = styled.h2`
  padding: 10px 0;
  border-bottom: 1px solid lightGrey;
`;
const ListWrap = styled.ul`
  list-style: none;
  text-align: left;
  padding: 0;
`;
const Listitem = styled.li`
  display: flex;
  justify-content: space-between;
`;

function List(props) {
  const items = props.items;

  return (
    <div>
      <Title>{props.title}</Title>
      <ListWrap>
        {items.map((item, index) => (
          <Listitem key={index}>
            <strong>{item.label}</strong>:{item.value}
          </Listitem>
        ))}
      </ListWrap>
    </div>
  );
}

export default List;
