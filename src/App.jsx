"use client"

import { useState, useEffect } from "react"
import ProductList from "./components/ProductList"
import ProductGrid from "./components/ProductGrid"
import ProductDialog from "./components/ProductDialog"
import productsData from "./data/products.json"
import "./App.css"

function App() {
  const [products, setProducts] = useState(productsData)
  const [searchTerm, setSearchTerm] = useState("")
  const [debouncedSearch, setDebouncedSearch] = useState("")
  const [viewMode, setViewMode] = useState("list")
  const [currentPage, setCurrentPage] = useState(1)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)

  const itemsPerPage = 10

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm)
      setCurrentPage(1)
    }, 500)

    return () => clearTimeout(timer)
  }, [searchTerm])

  // Filter products
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(debouncedSearch.toLowerCase()),
  )

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage)

  const handleAddProduct = (productData) => {
    const newProduct = {
      ...productData,
      id: Math.max(...products.map((p) => p.id), 0) + 1,
    }
    setProducts([...products, newProduct])
    setIsDialogOpen(false)
  }

  const handleEditProduct = (productData) => {
    setProducts(products.map((p) => (p.id === productData.id ? productData : p)))
    setIsDialogOpen(false)
    setEditingProduct(null)
  }

  const handleDeleteProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id))
  }

  const openEditDialog = (product) => {
    setEditingProduct(product)
    setIsDialogOpen(true)
  }

  const openAddDialog = () => {
    setEditingProduct(null)
    setIsDialogOpen(true)
  }

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Product Management</h1>
        <p>Manage your product inventory</p>
      </header>

      <div className="controls-bar">
        <div className="search-container">
          <svg className="search-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16zM18 18l-4-4"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="action-buttons">
          <div className="view-toggle">
            <button
              onClick={() => setViewMode("list")}
              className={`toggle-btn ${viewMode === "list" ? "active" : ""}`}
              aria-label="List view"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <rect x="3" y="4" width="14" height="2" fill="currentColor" />
                <rect x="3" y="9" width="14" height="2" fill="currentColor" />
                <rect x="3" y="14" width="14" height="2" fill="currentColor" />
              </svg>
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={`toggle-btn ${viewMode === "grid" ? "active" : ""}`}
              aria-label="Grid view"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <rect x="3" y="3" width="6" height="6" fill="currentColor" />
                <rect x="11" y="3" width="6" height="6" fill="currentColor" />
                <rect x="3" y="11" width="6" height="6" fill="currentColor" />
                <rect x="11" y="11" width="6" height="6" fill="currentColor" />
              </svg>
            </button>
          </div>

          <button onClick={openAddDialog} className="add-btn">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            Add Product
          </button>
        </div>
      </div>

      <div className="results-info">
        Showing {paginatedProducts.length} of {filteredProducts.length} products
      </div>

      {viewMode === "list" ? (
        <ProductList products={paginatedProducts} onEdit={openEditDialog} onDelete={handleDeleteProduct} />
      ) : (
        <ProductGrid products={paginatedProducts} onEdit={openEditDialog} onDelete={handleDeleteProduct} />
      )}

      {totalPages > 1 && (
        <div className="pagination">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
            className="pagination-btn"
          >
            Previous
          </button>
          <span className="pagination-info">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
            className="pagination-btn"
          >
            Next
          </button>
        </div>
      )}

      <ProductDialog
        isOpen={isDialogOpen}
        onClose={() => {
          setIsDialogOpen(false)
          setEditingProduct(null)
        }}
        onSubmit={editingProduct ? handleEditProduct : handleAddProduct}
        product={editingProduct}
      />
    </div>
  )
}

export default App
