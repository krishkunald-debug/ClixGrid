function ProductModal({
  product,
  setSelectedProduct,
  addToCart,
  addToWishlist,
  downloadProduct,
}) {
  if (!product) return null;

  return (
    <div
      className="modal-overlay"
      onClick={() =>
        setSelectedProduct(null)
      }
    >
      <div
        className="product-details-modal"
        onClick={(e) =>
          e.stopPropagation()
        }
      >
        <img
          src={
            product.imageUrl ||
            product.image
          }
          alt={product.title}
        />

        <h2>{product.title}</h2>

        <p className="details-price">
          ₹{product.price}
        </p>

        <p className="details-description">
          {product.description ||
            "No description available"}
        </p>

        <div className="details-buttons">
          <button
            onClick={() =>
              addToCart(product)
            }
          >
            Add To Cart
          </button>

          <button
            onClick={() =>
              addToWishlist(product)
            }
          >
            Wishlist
          </button>

          <button
            onClick={() =>
              downloadProduct(product)
            }
          >
            Download
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductModal;