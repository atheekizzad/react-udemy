import React from "react";

function List() {
  const menuItems = [1, 2, 3, 4, 5];
  const updateList = menuItems.map((menuItem, index) => {
    return <li key={index}>{menuItem}</li>;
  });
  return <ul>{updateList}</ul>;
}

export default List;
