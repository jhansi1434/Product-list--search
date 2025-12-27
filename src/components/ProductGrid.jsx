"use client"

import "./ProductGrid.css"

function ProductGrid({ products, onEdit, onDelete }) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <div key={product.id} className="product-card">
          <div className="card-header">
            <span className={`status-badge ${product.status}`}>{product.status}</span>
            <span className={`stock-badge ${product.stock > 50 ? "high" : product.stock > 20 ? "medium" : "low"}`}>
              {product.stock} in stock
            </span>
          </div>

          <div className="card-body">
            <h3 className="product-title">{product.name}</h3>
            <p className="product-category">{product.category}</p>
            <p className="product-description">{product.description}</p>
            <div className="product-price">${product.price.toFixed(2)}</div>
          </div>

          <div className="card-footer">
            <button onClick={() => onEdit(product)} className="edit-btn">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M11.333 2A1.885 1.885 0 0 1 14 4.667L5 13.667H2v-3L11.333 2z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Edit
            </button>
            <button onClick={() => onDelete(product.id)} className="delete-btn">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M2 4h12M5.333 4V2.667a1.333 1.333 0 0 1 1.334-1.334h2.666a1.333 1.333 0 0 1 1.334 1.334V4m2 0v9.333a1.333 1.333 0 0 1-1.334 1.334H4.667a1.333 1.333 0 0 1-1.334-1.334V4h9.334z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ProductGrid
