import React, { useState } from "react";
import Icon from "../../common/Icon";
import "../../../assets/styls/layout/section/Orders.css";

const Orders = () => {
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");

    const [orders, setOrders] = useState([
        {
            id: 1001,
            user: "kyryl",
            email: "kyryl@gmail.com",
            items: 3,
            total: 1450,
            status: "new",
            date: "15.08.2026 12:40",
        },
        {
            id: 1002,
            user: "user123",
            email: "user123@gmail.com",
            items: 1,
            total: 580,
            status: "processing",
            date: "15.08.2026 11:25",
        },
        {
            id: 1003,
            user: "anna",
            email: "anna@gmail.com",
            items: 5,
            total: 3240,
            status: "completed",
            date: "14.08.2026 18:10",
        },
        {
            id: 1004,
            user: "alex",
            email: "alex@gmail.com",
            items: 2,
            total: 890,
            status: "cancelled",
            date: "14.08.2026 15:32",
        },
    ]);

    const getStatusName = (status) => {
        switch (status) {
            case "new":
                return "Новый";

            case "processing":
                return "В обработке";

            case "completed":
                return "Выполнен";

            case "cancelled":
                return "Отменён";

            default:
                return status;
        }
    };

    const filteredOrders = orders.filter((order) => {
        const searchValue = search.toLowerCase();

        const matchesSearch =
            String(order.id).includes(searchValue) ||
            order.user.toLowerCase().includes(searchValue) ||
            order.email.toLowerCase().includes(searchValue);

        const matchesStatus =
            statusFilter === "all" ||
            order.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    const changeStatus = (id, newStatus) => {
        setOrders((prev) =>
            prev.map((order) =>
                order.id === id
                    ? {
                          ...order,
                          status: newStatus,
                      }
                    : order
            )
        );
    };

    const handleView = (order) => {
        console.log("Просмотр заказа:", order);
    };

    const handleDelete = (order) => {
        console.log("Удаление заказа:", order);
    };

    return (
        <div className="orders">

            <div className="ordersHeader">

                <div>
                    <h1>Заказы</h1>
                    <p>Управление заказами пользователей</p>
                </div>

            </div>


            <div className="ordersStats">

                <div className="orderStatCard">
                    <span>Всего заказов</span>
                    <strong>{orders.length}</strong>
                </div>

                <div className="orderStatCard">
                    <span>Новые</span>
                    <strong>
                        {
                            orders.filter(
                                (order) =>
                                    order.status === "new"
                            ).length
                        }
                    </strong>
                </div>

                <div className="orderStatCard">
                    <span>В обработке</span>
                    <strong>
                        {
                            orders.filter(
                                (order) =>
                                    order.status === "processing"
                            ).length
                        }
                    </strong>
                </div>

                <div className="orderStatCard">
                    <span>Выполнено</span>
                    <strong>
                        {
                            orders.filter(
                                (order) =>
                                    order.status === "completed"
                            ).length
                        }
                    </strong>
                </div>

            </div>


            <div className="ordersToolbar">

                <div className="ordersSearch">

                    <Icon
                        name="Filter"
                        size={19}
                        color="#777"
                    />

                    <input
                        type="text"
                        placeholder="Поиск по заказу или пользователю..."
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                    />

                </div>


                <select
                    className="ordersFilter"
                    value={statusFilter}
                    onChange={(e) =>
                        setStatusFilter(e.target.value)
                    }
                >
                    <option value="all">
                        Все статусы
                    </option>

                    <option value="new">
                        Новые
                    </option>

                    <option value="processing">
                        В обработке
                    </option>

                    <option value="completed">
                        Выполненные
                    </option>

                    <option value="cancelled">
                        Отменённые
                    </option>
                </select>

            </div>


            <div className="ordersTableWrapper">

                <table className="ordersTable">

                    <thead>

                        <tr>
                            <th>Заказ</th>
                            <th>Пользователь</th>
                            <th>Товары</th>
                            <th>Сумма</th>
                            <th>Статус</th>
                            <th>Дата</th>
                            <th>Действия</th>
                        </tr>

                    </thead>


                    <tbody>

                        {filteredOrders.length > 0 ? (

                            filteredOrders.map((order) => (

                                <tr key={order.id}>

                                    <td>
                                        <span className="orderId">
                                            #{order.id}
                                        </span>
                                    </td>


                                    <td>

                                        <div className="orderUser">

                                            <div className="orderAvatar">
                                                {order.user
                                                    .charAt(0)
                                                    .toUpperCase()}
                                            </div>

                                            <div>
                                                <strong>
                                                    {order.user}
                                                </strong>

                                                <small>
                                                    {order.email}
                                                </small>
                                            </div>

                                        </div>

                                    </td>


                                    <td>
                                        {order.items} шт.
                                    </td>


                                    <td>

                                        <strong className="orderPrice">
                                            {order.total} ₴
                                        </strong>

                                    </td>


                                    <td>

                                        <select
                                            className={`orderStatusSelect ${order.status}`}
                                            value={order.status}
                                            onChange={(e) =>
                                                changeStatus(
                                                    order.id,
                                                    e.target.value
                                                )
                                            }
                                        >

                                            <option value="new">
                                                Новый
                                            </option>

                                            <option value="processing">
                                                В обработке
                                            </option>

                                            <option value="completed">
                                                Выполнен
                                            </option>

                                            <option value="cancelled">
                                                Отменён
                                            </option>

                                        </select>

                                    </td>


                                    <td>
                                        <span className="orderDate">
                                            {order.date}
                                        </span>
                                    </td>


                                    <td>

                                        <div className="orderActions">

                                            <button
                                                className="orderActionButton"
                                                onClick={() =>
                                                    handleView(order)
                                                }
                                                title="Просмотреть"
                                            >
                                                <Icon
                                                    name="RightArrow"
                                                    size={17}
                                                    color="#444"
                                                />
                                            </button>


                                            <button
                                                className="orderActionButton delete"
                                                onClick={() =>
                                                    handleDelete(order)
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
                                    className="ordersEmpty"
                                >
                                    Заказы не найдены
                                </td>

                            </tr>

                        )}

                    </tbody>

                </table>

            </div>


            <div className="ordersFooter">

                <span>
                    Показано: {filteredOrders.length} из{" "}
                    {orders.length}
                </span>


                <div className="ordersPagination">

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

export default Orders;