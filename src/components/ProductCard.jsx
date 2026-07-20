import { useState } from "react";

export default function ProductCard({
  product,
  addToCart,
  addToWishlist,
  downloadProduct,
  buyNow,
}) {

  const [showModal, setShowModal] =
    useState(false);

  const [addedToCart, setAddedToCart] =
    useState(false);

  const toggleCart = () => {
  addToCart(product);

  setAddedToCart((prev) => !prev);
};

  const isFree =
    Number(product.price) === 0;

  return (
    <>

      {/* ======================
          PRODUCT CARD
      ====================== */}

      <div className="product-card">

    <div
  className="product-image-box"
  onClick={() => setShowModal(true)}
>    

  {/* Bestseller Badge */}

  {product.downloads >= 10 && (

    <div className="best-seller">
      🔥 Bestseller
    </div>

  )}

  {/* New Badge */}

  {Date.now() - product.createdAt < 604800000 && (

    <div className="new-badge">
      NEW
    </div>

  )}

  <img
    src={
      product.imageUrl ||
      product.image
    }
    alt={product.title}
  />

  {isFree ? (

    <span className="free-badge">
      FREE
    </span>

  ) : (

    <span className="price-badge">
      ₹{product.price}
    </span>

  )}

</div>

        </div>

        <div className="product-info">

          <span className="category-badge">
            {product.category}
          </span>
<p>
{product.category}
</p>

<p>
{product.creator}
</p>

<p>

{product.price==0

?"Free"

:`₹${product.price}`}

</p>
          <h3>
            {product.title}
          </h3>

          <p className="creator-name">

            By{" "}

            {product.creator ||
              "ClixGrid"}

          </p>

          <div className="rating-row">

            <div className="rating-row">

⭐ {product.rating || 5}

<span>

({product.reviews || 0} Reviews)

</span>

</div>
          </div>

          <div className="card-buttons">

            <button
              className="view-btn"
              onClick={() =>
                setShowModal(true)
              }
            >
              View Details
            </button>

            <button
              className="cart-btn-card"
              onClick={toggleCart}
            >
              {addedToCart
                ? "Remove Cart"
                : "Add To Cart"}
            </button>

          </div>

        </div>

      
            {/* ======================
          PRODUCT MODAL
      ====================== */}

      {showModal && (

        <div
          className="modal-overlay"
          onClick={() =>
            setShowModal(false)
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
              className="details-image"
            />

            <h2>{product.title}</h2>

            <span className="category-badge">
              {product.category}
            </span>

            <h3 className="details-price">

              {isFree
                ? "FREE"
                : `₹${product.price}`}

            </h3>

            <p className="details-description">

              {product.description ||
                "No description available."}

            </p>

            <div className="details-info">

              <p>

                👤 Seller :
                {" "}
                {product.creator ||
                  "ClixGrid"}

              </p>

              <p>

                ⭐ Rating :
                {" "}
                {product.rating || 5}/5

              </p>

              <p>

                ⬇ Downloads :
                {" "}
                {product.downloads || 0}

              </p>

            </div>

            <div className="details-buttons">

              <button
                onClick={toggleCart}
              >
                {addedToCart
                  ? "Remove Cart"
                  : "Add To Cart"}
              </button>

              <button
                onClick={() =>
                  addToWishlist(product)
                }
              >
                Wishlist
              </button>

              {isFree ? (

                <button
  className="download-btn"
  onClick={() => {

    downloadProduct(product);

    setShowModal(false);

  }}
>
  ⬇ Download Free
</button>

              ) : (

                <button
  onClick={() => buyNow(product)}
>
  Buy Now
</button>

              )}

            </div>
                        <hr />

            <div className="related-products">

              <h3>You may also like</h3>

              <p
                style={{
                  color: "#888",
                  marginTop: "10px",
                }}
              >
                More {product.category} products
                coming soon...
              </p>

            </div>

          </div>

        </div>

      )}

    </>

  );

}