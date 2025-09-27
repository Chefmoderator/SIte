import React from "react";

import "../../assets/styls/common/sorting.css";

const Sorting = ({ selected, onSortChange, onMouseLeave }) => {
  const options = ["Популярні", "Спочатку дорогі", "Спочатку дешеві"];

  return (
    <div className="Sorting" onMouseLeave={onMouseLeave}>
      {options.map((option, i) => (
        <button
          key={i}
          className={`sorting-button ${selected === option ? "selected" : ""}`}
          type="button"
          onClick={() => onSortChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
};

export default Sorting;
