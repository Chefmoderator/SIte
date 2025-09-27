import React from "react";

const Badge = ({status}) => {
    let text = ""
    let className = ""
    switch (status) {
        case "avaible":
            text = "• В наличии"
            className = "bage bage-available"
            break;
        case "outOfStock":
            text = "• Нет в наличии"
            className = "bage bage-outOfStock"
            break;
        case "limited":
            text = "• Осталось мало";
            className = "bage bage-limited"
            break;
        default:
            text = "Неизвестно"
            className = "badge"
    }
    return <span className={className}>{text}</span>
}

export default Badge;