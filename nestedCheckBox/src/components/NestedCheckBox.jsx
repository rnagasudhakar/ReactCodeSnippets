import React from "react";

const CheckBoxItem = ({
  checkBoxData,
  toggleParentValues,
  toggleChildrenValues,
}) => (
  <div className="checkBoxParentContainer">
    <input
      type="checkbox"
      checked={checkBoxData.checked}
      onChange={() => {
        checkBoxData.children
          ? toggleParentValues(checkBoxData.id)
          : toggleChildrenValues(checkBoxData.id);
      }}
    />
    <span>{checkBoxData.label}</span>
    {checkBoxData.children &&
      checkBoxData.children.map((child) => (
        <CheckBoxItem
          key={child.id}
          checkBoxData={child}
          toggleParentValues={toggleParentValues}
          toggleChildrenValues={toggleChildrenValues}
        />
      ))}
  </div>
);

export const NestedCheckBox = ({ checkBoxData }) => {
  const [updatedCheckBoxData, setUpdatedCheckBoxData] =
    React.useState(checkBoxData);

  // Toggle a single checkbox and update parent state based on children
  const toggleChildrenValues = (id) => {
    const toggleCheckBox = (items) =>
      items.map((item) => {
        if (item.id === id) {
          return { ...item, checked: !item.checked };
        }
        if (item.children) {
          return { ...item, children: toggleCheckBox(item.children) };
        }
        return item;
      });

    // Recursively update parent checked state based on children
    const updateParentChecked = (items) =>
      items.map((item) => {
        if (item.children) {
          const updatedChildren = updateParentChecked(item.children);
          const allChecked = updatedChildren.every((child) => child.checked);
          return { ...item, children: updatedChildren, checked: allChecked };
        }
        return item;
      });

    const toggled = toggleCheckBox(updatedCheckBoxData);
    const updated = updateParentChecked(toggled);
    setUpdatedCheckBoxData(updated);
  };

  // Toggle a parent and all its children
  const toggleParentValues = (id) => {
    const toggleAllChildren = (children, checked) =>
      children.map((child) => ({
        ...child,
        checked,
        children: child.children
          ? toggleAllChildren(child.children, checked)
          : undefined,
      }));

    const toggleCheckBox = (items) =>
      items.map((item) => {
        if (item.id === id) {
          const checked = !item.checked;
          return {
            ...item,
            checked,
            children: item.children
              ? toggleAllChildren(item.children, checked)
              : undefined,
          };
        }
        if (item.children) {
          return { ...item, children: toggleCheckBox(item.children) };
        }
        return item;
      });

    setUpdatedCheckBoxData(toggleCheckBox(updatedCheckBoxData));
  };

  return (
    <div className="nestedCheckBoxContainer">
      {updatedCheckBoxData.map((checkbox) => (
        <CheckBoxItem
          key={checkbox.id}
          checkBoxData={checkbox}
          toggleParentValues={toggleParentValues}
          toggleChildrenValues={toggleChildrenValues}
        />
      ))}
    </div>
  );
};
