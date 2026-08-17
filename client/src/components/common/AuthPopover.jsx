import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "../../assets/styls/common/authPopover.css";

const AuthPopover = () => {
    const popoverRef = useRef(null);
    const [position, setPosition] = useState("center");

    useEffect(() => {
        const updatePosition = () => {
            if (!popoverRef.current) return;

            const rect = popoverRef.current.getBoundingClientRect();

            if (rect.right > window.innerWidth) {
                setPosition("left");
            } else if (rect.left < 0) {
                setPosition("right");
            } else {
                setPosition("center");
            }
        };

        updatePosition();

        window.addEventListener("resize", updatePosition);

        return () => {
            window.removeEventListener("resize", updatePosition);
        };
    }, []);

    return (
        <div
            ref={popoverRef}
            className={`authPopover ${position}`}
        >
            <h4>Необхідно увійти</h4>

            <p>
                Щоб користуватися обраним, кошиком, порівнянням товарів
                та особистим кабінетом, увійдіть або зареєструйтеся.
            </p>

            <div className="authPopover-buttons">
                <Link to="/auth/login" className="authPopover-login">
                    Увійти
                </Link>

                <Link to="/auth/register" className="authPopover-register">
                    Реєстрація
                </Link>
            </div>
        </div>
    );
};

export default AuthPopover;