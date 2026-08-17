import React, { useState } from "react";
import Icon from "../../common/Icon";
import "../../../assets/styls/layout/section/Users.css";

const Users = () => {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");

    const users = [
        {
            id: 1,
            login: "admin",
            email: "admin@gmail.com",
            role: "Администратор",
            status: "active",
            registered: "15.08.2026",
        },
        {
            id: 2,
            login: "kyryl",
            email: "kyryl@gmail.com",
            role: "Пользователь",
            status: "active",
            registered: "14.08.2026",
        },
        {
            id: 3,
            login: "user123",
            email: "user123@gmail.com",
            role: "Пользователь",
            status: "blocked",
            registered: "12.08.2026",
        },
    ];

    const filteredUsers = users.filter((user) => {
        const searchValue = search.toLowerCase();

        const matchesSearch =
            user.login.toLowerCase().includes(searchValue) ||
            user.email.toLowerCase().includes(searchValue);

        const matchesFilter =
            filter === "all" ||
            user.status === filter ||
            (filter === "admin" && user.role === "Администратор");

        return matchesSearch && matchesFilter;
    });

    const handleEdit = (user) => {
        console.log("Редактирование:", user);
    };

    const handleDelete = (user) => {
        console.log("Удаление:", user);
    };

    const handleBlock = (user) => {
        console.log("Изменение статуса:", user);
    };

    return (
        <div className="users">

            <div className="usersHeader">

                <div>
                    <h1>Пользователи</h1>
                    <p>Управление аккаунтами пользователей</p>
                </div>

                <button className="usersAddButton">
                    <span>+</span>
                    Добавить пользователя
                </button>

            </div>


            <div className="usersToolbar">

                <div className="usersSearch">

                    <Icon
                        name="Filter"
                        size={19}
                        color="#777"
                    />

                    <input
                        type="text"
                        placeholder="Поиск по логину или email..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                </div>


                <select
                    className="usersFilter"
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                >
                    <option value="all">Все пользователи</option>
                    <option value="active">Активные</option>
                    <option value="blocked">Заблокированные</option>
                    <option value="admin">Администраторы</option>
                </select>

            </div>


            <div className="usersTableWrapper">

                <table className="usersTable">

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Пользователь</th>
                            <th>Email</th>
                            <th>Роль</th>
                            <th>Статус</th>
                            <th>Регистрация</th>
                            <th>Действия</th>
                        </tr>
                    </thead>

                    <tbody>

                        {filteredUsers.length > 0 ? (

                            filteredUsers.map((user) => (

                                <tr key={user.id}>

                                    <td>
                                        <span className="userId">
                                            #{user.id}
                                        </span>
                                    </td>

                                    <td>
                                        <div className="userInfo">

                                            <div className="userAvatar">
                                                {user.login
                                                    .charAt(0)
                                                    .toUpperCase()}
                                            </div>

                                            <span>
                                                {user.login}
                                            </span>

                                        </div>
                                    </td>

                                    <td>
                                        <span className="userEmail">
                                            {user.email}
                                        </span>
                                    </td>

                                    <td>

                                        <span
                                            className={
                                                user.role === "Администратор"
                                                    ? "userRole admin"
                                                    : "userRole"
                                            }
                                        >
                                            {user.role}
                                        </span>

                                    </td>

                                    <td>

                                        <span
                                            className={
                                                user.status === "active"
                                                    ? "userStatus active"
                                                    : "userStatus blocked"
                                            }
                                        >
                                            <span className="statusDot"></span>

                                            {user.status === "active"
                                                ? "Активен"
                                                : "Заблокирован"}
                                        </span>

                                    </td>

                                    <td>
                                        {user.registered}
                                    </td>

                                    <td>

                                        <div className="userActions">

                                            <button
                                                className="userActionButton"
                                                onClick={() =>
                                                    handleEdit(user)
                                                }
                                                title="Редактировать"
                                            >
                                                <Icon
                                                    name="Filter"
                                                    size={17}
                                                    color="#444"
                                                />
                                            </button>

                                            <button
                                                className="userActionButton"
                                                onClick={() =>
                                                    handleBlock(user)
                                                }
                                                title={
                                                    user.status === "active"
                                                        ? "Заблокировать"
                                                        : "Разблокировать"
                                                }
                                            >
                                                <Icon
                                                    name={
                                                        user.status === "active"
                                                            ? "close"
                                                            : "RightArrow"
                                                    }
                                                    size={17}
                                                    color="#444"
                                                />
                                            </button>

                                            <button
                                                className="userActionButton delete"
                                                onClick={() =>
                                                    handleDelete(user)
                                                }
                                                title="Удалить"
                                            >
                                                <Icon
                                                    name="close"
                                                    size={17}
                                                    color="#d33"
                                                />
                                            </button>

                                        </div>

                                    </td>

                                </tr>

                            ))

                        ) : (

                            <tr>
                                <td
                                    colSpan="7"
                                    className="usersEmpty"
                                >
                                    Пользователи не найдены
                                </td>
                            </tr>

                        )}

                    </tbody>

                </table>

            </div>


            <div className="usersFooter">

                <span>
                    Показано: {filteredUsers.length} из {users.length}
                </span>

                <div className="usersPagination">

                    <button disabled>
                        <Icon
                            name="LeftArrow"
                            size={17}
                            color="#777"
                        />
                    </button>

                    <span className="activePage">
                        1
                    </span>

                    <button disabled>
                        <Icon
                            name="RightArrow"
                            size={17}
                            color="#777"
                        />
                    </button>

                </div>

            </div>

        </div>
    );
};

export default Users;