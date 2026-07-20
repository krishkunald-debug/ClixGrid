import "./App.css";
import { useState, useEffect } from "react";

import {
  collection,
  getDocs,
  doc,
  updateDoc,
  increment,
  addDoc,
  onSnapshot,
} from "firebase/firestore";
import MyPurchases from "./components/MyPurchases";

import {
  signInWithPopup,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";

import {
  db,
  auth,
  provider,
} from "./firebase";

import ProductCard from "./components/ProductCard";
import UploadModal from "./components/UploadModal";
import SellerDashboard from "./components/SellerDashboard";

function App() {

  // =========================
  // STATES
  // =========================

  const [products, setProducts] = useState([]);

  const [search, setSearch] = useState("");

  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const [priceFilter, setPriceFilter] =
    useState("All");

  const [cart, setCart] = useState([]);

  const [wishlist, setWishlist] =
    useState([]);

  const [downloads, setDownloads] =
    useState([]);

  const [showCart, setShowCart] =
    useState(false);

  const [showWishlist, setShowWishlist] =
    useState(false);

  const [showUpload, setShowUpload] =
    useState(false);

  const [showDashboard, setShowDashboard] =
    useState(false);
const [showPurchases, setShowPurchases] =
  useState(false);
  const [user, setUser] =
    useState(null);

  // =========================
  // FIREBASE PRODUCTS
  // =========================

  useEffect(() => {

  const unsubscribe = onSnapshot(

    collection(db, "products"),

    (snapshot) => {

      const items = snapshot.docs.map((doc) => ({

        id: doc.id,

        ...doc.data(),

      }));

      setProducts(items);

    }

  );

  return () => unsubscribe();

}, []);

  // =========================
  // GOOGLE LOGIN
  // =========================

  useEffect(() => {

    const unsubscribe =
      onAuthStateChanged(
        auth,
        (currentUser) => {
          setUser(currentUser);
        }
      );

    return () => unsubscribe();

  }, []);

  const login = async () => {
    await signInWithPopup(
      auth,
      provider
    );
  };

  const logout = async () => {
    await signOut(auth);
  };

  // =========================
  // ACTIONS
  // =========================

  
  const addToCart = (product) => {

  const exists = cart.find(
    (item) => item.id === product.id
  );

  if (exists) {

    setCart(
      cart.map((item) =>
        item.id === product.id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );

  } else {

    setCart([
      ...cart,
      {
        ...product,
        quantity: 1,
      },
    ]);

  }

};
const removeFromCart = (id) => {

  setCart(
    cart.filter(
      (item) => item.id !== id
    )
  );

};
const increaseQty = (id) => {

  setCart(

    cart.map((item) =>

      item.id === id
        ? {
            ...item,
            quantity: item.quantity + 1,
          }
        : item

    )

  );

};
const decreaseQty = (id) => {

  setCart(

    cart.map((item) =>

      item.id === id
        ? {
            ...item,
            quantity:
              item.quantity > 1
                ? item.quantity - 1
                : 1,
          }
        : item

    )

  );

};
  const addToWishlist = (product) => {

    const exists = wishlist.find(
      (item) => item.id === product.id
    );

    if (exists) {

      setWishlist(
        wishlist.filter(
          (item) =>
            item.id !== product.id
        )
      );

    } else {

      setWishlist((prev) => [
        ...prev,
        product,
      ]);

    }

  };

  const downloadProduct = (product) => {

    setDownloads((prev) => [
      ...prev,
      product,
    ]);

  };

 const buyNow = (product) => {

  const options = {

    key: import.meta.env.VITE_RAZORPAY_KEY,

    amount: Number(product.price) * 100,

    currency: "INR",

    name: "ClixGrid",

    description: product.title,

    image: product.image,

    handler: async function (response) {

      alert("Payment Successful!");

      try {

        const productRef = doc(
          db,
          "products",
          product.id
        );

        await updateDoc(productRef, {

          downloads: increment(1)

        });

        downloadProduct(product);

      } catch (err) {

        console.log(err);

      }

    },

    theme: {

      color: "#6C63FF"

    }

  };

  const paymentObject = new window.Razorpay(options);

  paymentObject.open();

};


  
const handleDownload = async (product) => {

  if (!product.fileUrl) {
    alert("Download link not available.");
    return;
  }

  try {

    const productRef = doc(
      db,
      "products",
      product.id
    );

    await updateDoc(productRef, {

      downloads: increment(1),

    });

    window.open(product.fileUrl, "_blank");

  } catch (err) {

    console.log(err);

  }

};
  const cartTotal = cart.reduce(

  (sum, item) =>

    sum +

    Number(item.price) *

      (item.quantity || 1),

  0

);
      // =========================
  // FILTERS
  // =========================


    const filteredProducts = products

.filter((product)=>{

const matchesSearch=(product.title||"")

.toLowerCase()

.includes(search.toLowerCase());

const matchesCategory=

selectedCategory==="All"

?true

:product.category===selectedCategory;

const matchesPrice=

priceFilter==="All"

?true

:priceFilter==="Free"

?Number(product.price)===0

:Number(product.price)>0;

return matchesSearch &&

matchesCategory &&

matchesPrice;

})

.sort(

(a,b)=>

(b.downloads||0)-

(a.downloads||0)

);

  // =========================
  // JSX
  // =========================

  return (

    <div className="app">

      <nav className="navbar">
<button
onClick={() =>
setShowPurchases(
!showPurchases
)
}
>

My Purchases

</button>
  <div className="logo">

    ClixGrid

    <span
      style={{
        fontSize: "13px",
        marginLeft: "10px",
        color: "#888",
      }}
    >
      ({products.length} Products)
    </span>

  </div>

  <div className="nav-actions">

          {!user ? (

            <button
              className="login-btn"
              onClick={login}
            >
              Google Login
            </button>

          ) : (

            <>

              <button
                className="upload-btn"
                onClick={() =>
                  setShowUpload(true)
                }
              >
                Upload Product
              </button>

              <button
                className="dashboard-btn"
                onClick={() =>
                  setShowDashboard(
                    !showDashboard
                  )
                }
              >
                Dashboard
              </button>

              <img
                src={user.photoURL}
                alt=""
                className="user-avatar"
              />

              <span className="user-name">
                {user.displayName}
              </span>

              <button
                className="logout-btn"
                onClick={logout}
              >
                Logout
              </button>

            </>

          )}

          <button
            className="cart-btn"
            onClick={() =>
              setShowCart(!showCart)
            }
          >
            🛒 {cart.length}
          </button>

          <button
            className="wishlist-btn"
            onClick={() =>
              setShowWishlist(
                !showWishlist
              )
            }
          >
            ❤️ {wishlist.length}
          </button>

        </div>

      </nav>

      <section className="hero">

        <div className="hero-content">

          <h1>
            Buy & Sell Digital Products
          </h1>

          <p>
            Templates, Logos, Courses,
            UI Kits, Wallpapers,
            Presets and much more.
          </p>

        </div>

      </section>

      <section className="filter-bar">

        <input
          type="text"
          placeholder="Search Products..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
        />

        <select
          value={selectedCategory}
          onChange={(e) =>
            setSelectedCategory(
              e.target.value
            )
          }
        >

          <option>All</option>
          <option>Templates</option>
          <option>Logos</option>
          <option>Posters</option>
          <option>Thumbnails</option>
          <option>Banners</option>
          <option>Business Cards</option>
          <option>Social Media Kits</option>
          <option>UI Kits</option>
          <option>Courses</option>
          <option>Wallpapers</option>
          <option>Presets</option>

        </select>

        <select
          value={priceFilter}
          onChange={(e) =>
            setPriceFilter(
              e.target.value
            )
          }
        >

          <option>All</option>
          <option>Free</option>
          <option>Paid</option>

        </select>

      </section>

      <section className="products-section">

        <h2>
          Trending Products
        </h2>

        <div className="products-grid">

          {filteredProducts.map(
            (product) => (

              <ProductCard
  key={product.id}
  product={product}
  addToCart={addToCart}
  addToWishlist={addToWishlist}
  downloadProduct={handleDownload}
  buyNow={buyNow}
/>

            )
          )}

        </div>

      </section>
            {/* =========================
          CART
      ========================= */}

      {showCart && (

        <div className="side-panel">

          <h2>Shopping Cart</h2>

          {cart.length === 0 ? (

            <p>Your cart is empty.</p>

          ) : (

            <>

              {cart.map((item) => (

                <div
                  key={item.id}
                  className="panel-item"
                >

                  <img
                    src={item.imageUrl || item.image}
                    alt={item.title}
                  />
<button
  className="remove-btn"
  onClick={() =>
    setCart(cart.filter((p) => p.id !== item.id))
  }
>
  ❌ Remove
</button>
                  <div>

                    <h4>{item.title}</h4>

                    <p>
₹{item.price}
</p>

<div className="qty-box">

<button
onClick={() =>
decreaseQty(item.id)
}
>
-
</button>

<span>
{item.quantity}
</span>

<button
onClick={() =>
increaseQty(item.id)
}
>
+
</button>

</div>

<button
className="remove-btn"
onClick={() =>
removeFromCart(item.id)
}
>
Remove
</button>

                  </div>

                </div>

              ))}

              <hr />

              <h3>
                Total : ₹{cartTotal}
              </h3>

              <button
  className="checkout-btn"
  onClick={() => {

    if (cart.length === 0) {

      alert("Cart is empty");

      return;

    }

    const options = {

      key: "rzp_test_TAtTl64kbGRbrs",

      amount: cartTotal * 100,

      currency: "INR",

      name: "ClixGrid",

      description: "Shopping Cart",

      handler: function () {

        alert("Payment Successful!");

      },

      prefill: {

        name: user?.displayName || "",

        email: user?.email || "",

      },

      theme: {

        color: "#6C63FF",

      },

    };

    const razorpay = new window.Razorpay(options);

    razorpay.open();

  }}
>
  Proceed To Checkout
</button>

            </>

          )}

        </div>

      )}

      {/* =========================
          WISHLIST
      ========================= */}

      {showWishlist && (

        <div className="wishlist-panel">

          <h2>Wishlist</h2>

          {wishlist.length === 0 ? (

            <p>No wishlist items.</p>

          ) : (

            wishlist.map((item) => (

              <div
                key={item.id}
                className="panel-item"
              >

                <img
                  src={item.imageUrl || item.image}
                  alt={item.title}
                />

                <div>

                  <h4>{item.title}</h4>

                  <p>₹{item.price}</p>

                </div>

              </div>

            ))

          )}

        </div>

      )}

      {/* =========================
          UPLOAD MODAL
      ========================= */}

      {showUpload && (

  <div
    className="modal-overlay"
    onClick={() =>
      setShowUpload(false)
    }
  >

    <div
      onClick={(e) =>
        e.stopPropagation()
      }
    >

      <UploadModal
  user={user}
/>
    </div>

  </div>

)}
      {/* =========================
          SELLER DASHBOARD
      ========================= */}
{showDashboard && (
  <SellerDashboard
    products={products}
    user={user}
  />
)}

{showPurchases && (
  <MyPurchases
    user={user}
  />
)}
      
      
            {/* =========================
          FOOTER
      ========================= */}

      <footer className="footer">

        <h2>ClixGrid</h2>

        <p>
          India's Marketplace for Digital Creators
        </p>

        <div className="footer-links">

          <span>Templates</span>
          <span>Logos</span>
          <span>Courses</span>
          <span>UI Kits</span>
          <span>Wallpapers</span>
          <span>Presets</span>

        </div>

        <p
          style={{
            marginTop: "20px",
            opacity: "0.7",
          }}
        >
          © {new Date().getFullYear()} ClixGrid.
          All Rights Reserved.
        </p>

      </footer>

    </div>

    );

  }

export default App;