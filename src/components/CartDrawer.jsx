export default function CartDrawer({
  cart,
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
        Shopping Cart
      </h2>

      {cart.map((item) => (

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