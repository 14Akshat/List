import React from "react";

function ListItem({ name, description }) {
  return (
    <div className="list-item">
      <h4 className="item-title">{name}</h4>
      <p className="item-description">{description}</p>
    </div>
  );
}

export default ListItem;
