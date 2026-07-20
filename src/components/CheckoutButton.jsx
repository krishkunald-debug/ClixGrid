import { addDoc, collection } from "firebase/firestore";
import { db } from "../firebase";

export default function CheckoutButton({
  product,
  user,
}) {
  const payNow = async () => {
    if (!user) {
      alert("Please Login First");
      return;
    }

    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,

      amount: Number(product.price) * 100,

      currency: "INR",

      name: "ClixGrid",

      description: product.title,

      image: "/logo.png",

      handler: async function (response) {

        await addDoc(collection(db, "orders"), {

          userId: user.uid,

          productId: product.id,

          productTitle: product.title,

          amount: product.price,

          paymentId:
            response.razorpay_payment_id,

          createdAt: new Date(),

        });

        alert("Payment Successful");
      },

      prefill: {

        name: user.displayName,

        email: user.email,

      },

      theme: {

        color: "#6C5CE7",

      },

    };

    const razorpay =
      new window.Razorpay(options);

    razorpay.open();
  };

  return (
    <button
      className="buy-btn"
      onClick={payNow}
    >
      Buy Now
    </button>
  );
}