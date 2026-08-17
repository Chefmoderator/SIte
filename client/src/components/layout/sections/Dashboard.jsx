import React from "react";
import Icon from "../../common/Icon";
import "../../../assets/styls/layout/section/Dashboard.css";

const Dashboard = () => {
    return (
        <div className="dashboard">

            <div className="dashboardTop">
                <div>
                    <h1>Обзор</h1>
                    <p>Статистика и состояние магазина</p>
                </div>

                <div className="dashboardDate">
                    Сегодня
                </div>
            </div>

            <div className="dashboardStats">

                <div className="dashboardStatCard">
                    <div className="dashboardStatIcon">
                        <Icon
                            name="acount"
                            size={24}
                            color="#333"
                        />
                    </div>

                    <div className="dashboardStatInfo">
                        <span>Пользователи</span>
                        <strong>0</strong>
                    </div>

                    <small>Всего пользователей</small>
                </div>


                <div className="dashboardStatCard">
                    <div className="dashboardStatIcon">
                        <Icon
                            name="bucket"
                            size={24}
                            color="#333"
                        />
                    </div>

                    <div className="dashboardStatInfo">
                        <span>Товары</span>
                        <strong>0</strong>
                    </div>

                    <small>Товаров в магазине</small>
                </div>


                <div className="dashboardStatCard">
                    <div className="dashboardStatIcon">
                        <Icon
                            name="bucket"
                            size={24}
                            color="#333"
                        />
                    </div>

                    <div className="dashboardStatInfo">
                        <span>Заказы</span>
                        <strong>0</strong>
                    </div>

                    <small>Всего заказов</small>
                </div>


                <div className="dashboardStatCard">
                    <div className="dashboardStatIcon">
                        <Icon
                            name="scales"
                            size={24}
                            color="#333"
                        />
                    </div>

                    <div className="dashboardStatInfo">
                        <span>Выручка</span>
                        <strong>0 ₴</strong>
                    </div>

                    <small>Общая выручка</small>
                </div>

            </div>


            <div className="dashboardGrid">

                <div className="dashboardBlock dashboardSales">
                    <div className="dashboardBlockHeader">
                        <div>
                            <h2>Продажи</h2>
                            <p>Динамика продаж</p>
                        </div>

                        <select>
                            <option>7 дней</option>
                            <option>30 дней</option>
                            <option>3 месяца</option>
                            <option>Год</option>
                        </select>
                    </div>

                    <div className="dashboardChart">
                        <div className="chartEmpty">
                            <span>Нет данных о продажах</span>
                        </div>
                    </div>
                </div>


                <div className="dashboardBlock dashboardOrders">

                    <div className="dashboardBlockHeader">
                        <div>
                            <h2>Последние заказы</h2>
                            <p>Недавние заказы пользователей</p>
                        </div>
                    </div>

                    <div className="dashboardEmpty">
                        <Icon
                            name="bucket"
                            size={32}
                            color="#999"
                        />

                        <span>Заказов пока нет</span>
                    </div>

                </div>

            </div>


            <div className="dashboardBottom">

                <div className="dashboardBlock">

                    <div className="dashboardBlockHeader">
                        <div>
                            <h2>Популярные товары</h2>
                            <p>Товары с наибольшим количеством продаж</p>
                        </div>
                    </div>

                    <div className="dashboardEmpty">
                        <Icon
                            name="bucket"
                            size={32}
                            color="#999"
                        />

                        <span>Нет данных о товарах</span>
                    </div>

                </div>


                <div className="dashboardBlock">

                    <div className="dashboardBlockHeader">
                        <div>
                            <h2>Активность</h2>
                            <p>Последние действия в магазине</p>
                        </div>
                    </div>

                    <div className="dashboardEmpty">
                        <span>Активности пока нет</span>
                    </div>

                </div>

            </div>

        </div>
    );
};

export default Dashboard;