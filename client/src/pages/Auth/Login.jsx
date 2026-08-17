import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Icon from "../../components/common/Icon";
import { useAuth } from "../../components/softwarte/auth/useAuth";

import "../../assets/styls/pages/login.css";

const Login = () => {
    const navigate = useNavigate();

    const {login} = useAuth()
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await login(email, password)
            setError(false);

            navigate("/")
        } catch (error) {
            console.error(error);
            setError(true);
        }
    };

    return (
        <div className="loginPage">
            <div className="loginCard">

                <h2>Вхід</h2>

                {error && (
                    <div className="loginError">
                        <Icon name="warning" size={18}/>
                        <span>Невірна пошта або пароль</span>
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    <div className={`inputGroup ${error ? "error" : ""}`}>
                        <label>Email</label>

                        <input
                            type="email"
                            placeholder="example@gmail.com"
                            value={email}
                            onChange={(e)=>setEmail(e.target.value)}
                        />
                    </div>

                    <div className={`inputGroup ${error ? "error" : ""}`}>
                        <label>Пароль</label>

                        <input
                            type="password"
                            placeholder="********"
                            value={password}
                            onChange={(e)=>setPassword(e.target.value)}
                        />
                    </div>

                    <button className="loginButton">
                        Увійти
                    </button>

                </form>

                <div className="divider">
                    <span>або</span>
                </div>

                <button className="googleButton">

                    <img
                        src="https://www.svgrepo.com/show/475656/google-color.svg"
                        alt=""
                    />

                    Увійти через Google

                </button>

                <Link className="forgotPassword">
                    Забули пароль?
                </Link>

                <p className="registerText">

                    Немає акаунта?

                    <Link to="/auth/register">
                        Зареєструватися
                    </Link>

                </p>

            </div>
        </div>
    );
};

export default Login;