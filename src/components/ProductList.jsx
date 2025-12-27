"use client"

import "./ProductList.css"

function ProductList({ products, onEdit, onDelete }) {
  return (
    <div className="table-container">
      <table className="product-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.id}</td>
              <td className="product-name">{product.name}</td>
              <td>
                <span className="category-badge">{product.category}</span>
              </td>
              <td className="price">${product.price.toFixed(2)}</td>
              <td>
                <span className={`stock-badge ${product.stock > 50 ? "high" : product.stock > 20 ? "medium" : "low"}`}>
                  {product.stock}
                </span>
              </td>
              <td>
                <span className={`status-badge ${product.status}`}>{product.status}</span>
              </td>
              <td>
                <div className="action-buttons">
                  <button onClick={() => onEdit(product)} className="edit-btn">
                    Edit
                  </button>
                  <button onClick={() => onDelete(product.id)} className="delete-btn">
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ProductList
