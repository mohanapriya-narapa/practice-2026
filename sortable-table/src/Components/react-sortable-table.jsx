
import { useState } from "react";
export default function ReactSortableTable({ products }) {
    const [sortColumn, setSortColumn] = useState(null);
    const [direction, setDirection] = useState("asc");
    const sortedProducts = [...products];
    function handleSort(column) {
        if (sortColumn === column) {
            setDirection(direction === "asc" ? "desc" : "asc");
        } else {
            setSortColumn(column);
            setDirection("asc");
        }
    }

    if (sortColumn) {
        sortedProducts.sort((a, b) => {
            let result;
            if (sortColumn === "price") {
                result = a.price - b.price;
            }
            else {
                result = a.name.localeCompare(b.name);
            }
            if(direction==="desc")
            {
                return -result;
            }
            return result;
        });
    }
    return (
        <table>
            <thead>
                <tr>
                    <th>
                        <button onClick={() => handleSort("name")}>Name</button>
                    </th>
                    <th>
                        <button onClick={() => handleSort("price")}>Price</button>
                    </th>
                </tr>
            </thead>
            <tbody>
                {
                    sortedProducts.map(product => (
                        <tr key={product.id}>
                            <td>
                                {product.name}
                            </td>
                            <td>
                                {product.price}
                            </td>
                        </tr>
                    )
                    )
                }
            </tbody>
        </table>
    );
}