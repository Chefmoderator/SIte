import React from "react";

const Button = ({ onClick, className, text, children, status = "children" }) => {
    let content;

    if (status === "text") {
        content = text ?? "Кнопка";
    } else {
        content = children ?? "Кнопка";
    }

    return (
        <button onClick={onClick} className={className}>
            {content}
        </button>
    );
};


export default Button