import React, { useState } from "react";
import Icon from "../../common/Icon";
import "../../../assets/styls/layout/section/Products.css";

const Products = () => {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");
    const [stockFilter, setStockFilter] = useState("all");

    const products = [
        {
            id: 1,
            name: "Масло для волос",
            category: "Масла",
            group: "Уход за волосами",
            price: 350,
            stock: 24,
            status: "active",
        },
        {
            id: 2,
            name: "Шампунь восстановительный",
            category: "Шампуни",
            group: "Уход за волосами",
            price: 420,
            stock: 12,
            status: "active",
        },
        {
            id: 3,
            name: "Крем для лица",
            category: "Кремы",
            group: "Уход за лицом",
            price: 580,
            stock: 0,
            status: "out",
        },
        {
            id: 4,
            name: "Сыворотка для лица",
            category: "Сыворотки",
            group: "Уход за лицом",
            price: 760,
            stock: 8,
            status: "active",
        },
    ];

    const filteredProducts = products.filter((product) => {
        const searchValue = search.toLowerCase();

        const matchesSearch =
            product.name.toLowerCase().includes(searchValue) ||
            product.category.toLowerCase().includes(searchValue) ||
            product.group.toLowerCase().includes(searchValue);

        const matchesCategory =
            category === "all" ||
            product.category === category;

        const matchesStock =
            stockFilter === "all" ||
            (stockFilter === "available" && product.stock > 0) ||
            (stockFilter === "out" && product.stock === 0);

        return (
            matchesSearch &&
            matchesCategory &&
            matchesStock
        );
    });

    const handleEdit = (product) => {
        console.log("Редактирование товара:", product);
    };

    const handleDelete = (product) => {
        console.log("Удаление товара:", product);
    };

    return (
        <div className="products">

            <div className="productsHeader">

                <div>
                    <h1>Товары</h1>
                    <p>Управление товарами магазина</p>
                </div>

                <button className="productsAddButton">
                    <span>+</span>
                    Добавить товар
                </button>

            </div>


            <div className="productsToolbar">

                <div className="productsSearch">

                    <Icon
                        name="Filter"
                        size={19}
                        color="#777"
                    />

                    <input
                        type="text"
                        placeholder="Поиск товара..."
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                    />

                </div>


                <select
                    className="productsFilter"
                    value={category}
                    onChange={(e) =>
                        setCategory(e.target.value)
                    }
                >
                    <option value="all">
                        Все категории
                    </option>

                    <option value="Масла">
                        Масла
                    </option>

                    <option value="Шампуни">
                        Шампуни
                    </option>

                    <option value="Кремы">
                        Кремы
                    </option>

                    <option value="Сыворотки">
                        Сыворотки
                    </option>
                </select>


                <select
                    className="productsFilter"
                    value={stockFilter}
                    onChange={(e) =>
                        setStockFilter(e.target.value)
                    }
                >
                    <option value="all">
                        Любой остаток
                    </option>

                    <option value="available">
                        В наличии
                    </option>

                    <option value="out">
                        Нет в наличии
                    </option>
                </select>

            </div>


            <div className="productsTableWrapper">

                <table className="productsTable">

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Товар</th>
                            <th>Категория</th>
                            <th>Группа</th>
                            <th>Цена</th>
                            <th>Остаток</th>
                            <th>Статус</th>
                            <th>Действия</th>
                        </tr>
                    </thead>

                    <tbody>

                        {filteredProducts.length > 0 ? (

                            filteredProducts.map((product) => (

                                <tr key={product.id}>

                                    <td>
                                        <span className="productId">
                                            #{product.id}
                                        </span>
                                    </td>


                                    <td>

                                        <div className="productInfo">

                                            <div className="productImage">
                                                <Icon
                                                    name="bucket"
                                                    size={20}
                                                    color="#555"
                                                />
                                            </div>

                                            <span>
                                                {product.name}
                                            </span>

                                        </div>

                                    </td>


                                    <td>
                                        <span className="productCategory">
                                            {product.category}
                                        </span>
                                    </td>


                                    <td>
                                        <span className="productGroup">
                                            {product.group}
                                        </span>
                                    </td>


                                    <td>

                                        <strong className="productPrice">
                                            {product.price} ₴
                                        </strong>

                                    </td>


                                    <td>

                                        <span
                                            className={
                                                product.stock === 0
                                                    ? "productStock empty"
                                                    : "productStock"
                                            }
                                        >
                                            {product.stock} шт.
                                        </span>

                                    </td>


                                    <td>

                                        <span
                                            className={
                                                product.stock > 0
                                                    ? "productStatus active"
                                                    : "productStatus out"
                                            }
                                        >
                                            <span className="productStatusDot"></span>

                                            {product.stock > 0
                                                ? "В наличии"
                                                : "Нет в наличии"}
                                        </span>

                                    </td>


                                    <td>

                                        <div className="productActions">

                                            <button
                                                className="productActionButton"
                                                onClick={() =>
                                                    handleEdit(product)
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
                                                className="productActionButton delete"
                                                onClick={() =>
                                                    handleDelete(product)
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
                                    colSpan="8"
                                    className="productsEmpty"
                                >
                                    Товары не найдены
                                </td>

                            </tr>

                        )}

                    </tbody>

                </table>

            </div>


            <div className="productsFooter">

                <span>
                    Показано: {filteredProducts.length} из{" "}
                    {products.length}
                </span>


                <div className="productsPagination">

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

export default Products;