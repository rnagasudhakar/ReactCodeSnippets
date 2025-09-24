import { FaChevronUp, FaChevronDown } from "react-icons/fa";
import React from "react";

const Item = ({ item, index, isExpanded, setExpanded }) => {
  return (
    <div className="itemContainer">
      <div className="itemTitle">
        <span style={{ fontWeight: 600, color: "black", fontSize: 24 }}>
          {item.title}
        </span>
        <div
          onClick={(e) => {
            setExpanded((prev) => {
              return { [index]: !prev[index] };
            });
          }}
        >
          {!isExpanded ? (
            <FaChevronDown></FaChevronDown>
          ) : (
            <FaChevronUp></FaChevronUp>
          )}
        </div>
      </div>
      {isExpanded && <div className="itemContentContainer">{item.content}</div>}
    </div>
  );
};

export const Accordion = ({ items }) => {
  const [expanded, setExpanded] = React.useState({});

  if (items.length === 0) {
    return <div>No items Available</div>;
  }
  console.log(expanded);
  return (
    <div className="itemsContainer">
      {items.map((item, index) => {
        return (
          <Item
            item={item}
            key={index}
            index={index}
            isExpanded={expanded?.[index]}
            setExpanded={setExpanded}
          ></Item>
        );
      })}
    </div>
  );
};
