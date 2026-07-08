export default function WishlistDrawer({
  wishlist,
}) {

  return (

    <div
      style={{
        background: "#171923",

        padding: "24px",

        borderRadius: "24px",

        marginTop: "30px",
      }}
    >

      <h2>
        Wishlist
      </h2>

      {wishlist.map((item) => (

        <div
          key={item.id}

          style={{
            marginTop: "14px",
          }}
        >
          {item.title}
        </div>
      ))}
    </div>
  );
}