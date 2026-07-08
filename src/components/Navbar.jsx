export default function Navbar({
  cart = [],
  wishlist = [],
  setShowCart,
  setShowWishlist,
}) {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px",
        background: "#171923",
        borderRadius: "20px",
        flexWrap: "wrap",
        gap: "15px",
      }}
    >
      <h1
        style={{
          color: "#6a5cff",
          fontSize: "32px",
          fontWeight: "bold",
        }}
      >
        ClixGrid
      </h1>

      <div
        style={{
          display: "flex",
          gap: "12px",
          flexWrap: "wrap",
        }}
      >
        <button
          onClick={() => setShowCart?.((prev) => !prev)}
          style={buttonStyle}
        >
          Cart ({cart.length})
        </button>

        <button
          onClick={() => setShowWishlist?.((prev) => !prev)}
          style={buttonStyle}
        >
          Wishlist ({wishlist.length})
        </button>
      </div>
    </nav>
  );
}

const buttonStyle = {
  border: "none",
  padding: "12px 18px",
  borderRadius: "12px",
  background: "#6a5cff",
  color: "white",
  cursor: "pointer",
  fontWeight: "700",
};