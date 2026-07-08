export default function CheckoutButton({
  product,
}) {

  const handlePayment =
    async () => {

      const options = {

        key:
          "YOUR_RAZORPAY_KEY",

        amount:
          Number(
            product.price
          ) * 100,

        currency:
          "INR",

        name:
          "ClixGrid",

        description:
          product.title,

        image:
          product.image,

        handler:
          function (
            response
          ) {

            alert(
              "Payment Successful 🚀"
            );

            window.open(
              product.image,
              "_blank"
            );
          },

        theme: {
          color:
            "#6a5cff",
        },
      };

      const razorpay =
        new window.Razorpay(
          options
        );

      razorpay.open();
    };

  return (

    <button
      onClick={
        handlePayment
      }

      style={{
        border:
          "none",

        padding:
          "12px 18px",

        borderRadius:
          "14px",

        background:
          "#18c964",

        color:
          "white",

        cursor:
          "pointer",

        fontWeight:
          "700",
      }}
    >
      Buy Now
    </button>
  );
}