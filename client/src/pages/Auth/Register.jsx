import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Icon from "../../components/common/Icon";
import {useAuth} from "../../components/softwarte/auth/useAuth"


import "../../assets/styls/pages/register.css";

const Register = () => {
    const navigate = useNavigate();
    const {register} = useAuth();

    const [email, setEmail] = useState("");

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [middleName, setMiddleName] = useState("");

    const [password, setPassword] = useState("");
    const [repeatPassword, setRepeatPassword] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");

        if (
            !firstName.trim() ||
            !lastName.trim() ||
            !middleName.trim()
        ) {
            setError("Заповніть ПІБ повністю.");
            return;
        }

        if (password !== repeatPassword) {
            setError("Паролі не співпадають.");
            return;
        }

        try {
            setLoading(true);

            await register({
                email,
                first_name: firstName,
                last_name: lastName,
                middle_name: middleName,
                password,
            });

            navigate("/");
        } catch (err) {
            console.error(err);
            setError(err.message || "Помилка реєстрації");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="registerPage">

            <div className="registerCard">

                <h2>Реєстрація</h2>

                {error && (
                    <div className="registerError">
                        <Icon
                            name="warning"
                            size={18}
                            color="#d32f2f"
                        />

                        <span>{error}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    <div className={`inputGroup ${error ? "error" : ""}`}>
                        <label>Email</label>

                        <input
                            type="email"
                            placeholder="example@gmail.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="nameRow">

                        <div className={`inputGroup ${error ? "error" : ""}`}>
                            <label>Ім'я</label>

                            <input
                                type="text"
                                placeholder="Іван"
                                value={firstName}
                                onChange={(e) => setFirstName(e.target.value)}
                                required
                            />
                        </div>

                        <div className={`inputGroup ${error ? "error" : ""}`}>
                            <label>Прізвище</label>

                            <input
                                type="text"
                                placeholder="Петренко"
                                value={lastName}
                                onChange={(e) => setLastName(e.target.value)}
                                required
                            />
                        </div>

                    </div>

                    <div className={`inputGroup ${error ? "error" : ""}`}>
                        <label>По батькові</label>

                        <input
                            type="text"
                            placeholder="Іванович"
                            value={middleName}
                            onChange={(e) => setMiddleName(e.target.value)}
                            required
                        />
                    </div>

                    <div className={`inputGroup ${error ? "error" : ""}`}>
                        <label>Пароль</label>

                        <input
                            type="password"
                            placeholder="********"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <div className={`inputGroup ${error ? "error" : ""}`}>
                        <label>Повторіть пароль</label>

                        <input
                            type="password"
                            placeholder="********"
                            value={repeatPassword}
                            onChange={(e) => setRepeatPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="registerButton"
                        disabled={loading}
                    >
                        {loading ? "Створення..." : "Зареєструватися"}
                    </button>

                </form>

                <div className="divider">
                    <span>або</span>
                </div>

                <button className="googleButton">

                    <img
                        src="https://www.svgrepo.com/show/475656/google-color.svg"
                        alt="Google"
                    />

                    Зареєструватися через Google

                </button>

                <p className="loginText">

                    Вже є акаунт?

                    <Link to="/auth/login">
                        Увійти
                    </Link>

                </p>

            </div>

        </div>
    );
};

export default Register;