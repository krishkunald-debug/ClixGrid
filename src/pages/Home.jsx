import {
  useState,
  useEffect,
} from "react";

import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import CartDrawer from "../components/CartDrawer";
import WishlistDrawer from "../components/WishlistDrawer";

import {
  collection,
  addDoc,
  onSnapshot,
} from "firebase/firestore";

import {
  signInWithPopup,
  GoogleAuthProvider,
  onAuthStateChanged,
  signOut,
} from "firebase/auth";

import {
  ref,
  uploadBytes,
  getDownloadURL,
} from "firebase/storage";

import {
  db,
  auth,
  storage,
} from "../firebase";

export default function Home() {

  // PRODUCTS

  const [products, setProducts] =
    useState([]);

  // USER

  const [user, setUser] =
    useState(null);

  // CART

  const [cart, setCart] =
    useState([]);

  // WISHLIST

  const [wishlist, setWishlist] =
    useState([]);

  // DRAWERS

  const [showCart, setShowCart] =
    useState(false);

  const [showWishlist, setShowWishlist] =
    useState(false);

  // FORM

  const [title, setTitle] =
    useState("");

  const [price, setPrice] =
    useState("");

  const [imageFile, setImageFile] =
    useState(null);

  const [category, setCategory] =
    useState("Templates");

  const [uploading, setUploading] =
    useState(false);

  // REALTIME PRODUCTS

  useEffect(() => {

    const unsubscribe =
      onSnapshot(

        collection(
          db,
          "products"
        ),

        (snapshot) => {

          const items = [];

          snapshot.forEach(
            (doc) => {

              items.push({

                id: doc.id,

                ...doc.data(),
              });
            }
          );

          setProducts(items);
        }
      );

    return () =>
      unsubscribe();

  }, []);

  // AUTH CHECK

  useEffect(() => {

    const unsubscribe =
      onAuthStateChanged(

        auth,

        (currentUser) => {

          setUser(
            currentUser
          );
        }
      );

    return () =>
      unsubscribe();

  }, []);

  // LOGIN

  const handleLogin =
    async () => {

      try {

        const provider =
          new GoogleAuthProvider();

        await signInWithPopup(
          auth,
          provider
        );

      } catch (error) {

        console.log(error);

        alert(
          "Login failed"
        );
      }
    };

  // LOGOUT

  const handleLogout =
    async () => {

      await signOut(auth);
    };

  // ADD PRODUCT

  const handleAddProduct =
    async () => {

      if (
        !title ||
        !price ||
        !imageFile
      ) {

        alert(
          "Fill all fields"
        );

        return;
      }

      try {

        setUploading(true);

        // STORAGE REF

        const storageRef =
          ref(

            storage,

            `products/${Date.now()}`
          );

        // UPLOAD IMAGE

        await uploadBytes(
          storageRef,
          imageFile
        );

        // GET URL

        const downloadURL =
          await getDownloadURL(
            storageRef
          );

        // SAVE PRODUCT

        await addDoc(

          collection(
            db,
            "products"
          ),

          {
            title,

            price,

            image:
              downloadURL,

            category,

            creator:
              user?.displayName ||
              "Guest",

            creatorImage:
              user?.photoURL ||
              "",
          }
        );

        setTitle("");
        setPrice("");

        setImageFile(
          null
        );

        setUploading(false);

        alert(
          "Uploaded 🚀"
        );

      } catch (error) {

        console.log(error);

        alert(
          "Upload failed"
        );

        setUploading(false);
      }
    };

  // CART

  const addToCart = (product) => {

    const exists =
      cart.find(
        (item) =>
          item.id ===
          product.id
      );

    if (exists) {

      alert(
        "Already in cart"
      );

      return;
    }

    setCart([
      ...cart,
      product,
    ]);
  };

  // WISHLIST

  const toggleWishlist =
    (product) => {

      const exists =
        wishlist.find(
          (item) =>
            item.id ===
            product.id
        );

      if (exists) {

        setWishlist(

          wishlist.filter(
            (item) =>
              item.id !==
              product.id
          )
        );

      } else {

        setWishlist([
          ...wishlist,
          product,
        ]);
      }
    };

  return (

    <div
      style={{
        background:
          "#0b0d12",

        minHeight:
          "100vh",

        color:
          "white",

        padding:
          "30px",
      }}
    >

      <Navbar
        cart={cart}
        wishlist={wishlist}
        setShowCart={
          setShowCart
        }
        setShowWishlist={
          setShowWishlist
        }
      />

      {/* USER */}

      <div
        style={{
          display:
            "flex",

          justifyContent:
            "space-between",

          alignItems:
            "center",

          marginTop:
            "20px",

          marginBottom:
            "20px",

          flexWrap:
            "wrap",

          gap: "20px",
        }}
      >

        {user ? (

          <div
            style={{
              display:
                "flex",

              alignItems:
                "center",

              gap: "12px",
            }}
          >

            <img
              src={
                user.photoURL
              }

              alt=""

              width="50"

              height="50"

              style={{
                borderRadius:
                  "50%",
              }}
            />

            <div>

              <h3>
                {
                  user.displayName
                }
              </h3>

              <p>
                {user.email}
              </p>
            </div>
          </div>

        ) : (

          <h2>
            Welcome Guest
          </h2>
        )}

        {user ? (

          <button
            onClick={
              handleLogout
            }

            style={
              purpleButton
            }
          >
            Logout
          </button>

        ) : (

          <button
            onClick={
              handleLogin
            }

            style={
              purpleButton
            }
          >
            Login With Google
          </button>
        )}
      </div>

      {/* UPLOAD */}

      <div
        style={{
          background:
            "#171923",

          padding:
            "30px",

          borderRadius:
            "24px",

          marginTop:
            "30px",
        }}
      >

        <h2>
          Upload Product
        </h2>

        <input
          type="text"

          placeholder="Title"

          value={title}

          onChange={(e) =>
            setTitle(
              e.target.value
            )
          }

          style={inputStyle}
        />

        <input
          type="number"

          placeholder="Price"

          value={price}

          onChange={(e) =>
            setPrice(
              e.target.value
            )
          }

          style={inputStyle}
        />

        <input
          type="file"

          onChange={(e) =>
            setImageFile(
              e.target.files[0]
            )
          }

          style={{
            marginTop:
              "16px",
          }}
        />

        <select
          value={category}

          onChange={(e) =>
            setCategory(
              e.target.value
            )
          }

          style={inputStyle}
        >

          <option>
            Templates
          </option>

          <option>
            UI Kits
          </option>

          <option>
            Thumbnails
          </option>
        </select>

        <button
          onClick={
            handleAddProduct
          }

          disabled={
            uploading
          }

          style={{
            ...purpleButton,

            marginTop:
              "20px",

            opacity:
              uploading
                ? 0.6
                : 1,
          }}
        >
          {uploading
            ? "Uploading..."
            : "Upload"}
        </button>
      </div>

      {/* CART */}

      {showCart && (

        <CartDrawer
          cart={cart}
        />
      )}

      {/* WISHLIST */}

      {showWishlist && (

        <WishlistDrawer
          wishlist={wishlist}
        />
      )}

      {/* PRODUCTS */}

      <div
        style={{
          display:
            "grid",

          gridTemplateColumns:
            "repeat(auto-fit,minmax(300px,1fr))",

          gap:
            "24px",

          marginTop:
            "30px",
        }}
      >

        {products.map(
          (product) => (

            <ProductCard
              key={
                product.id
              }

              product={
                product
              }

              addToCart={
                addToCart
              }

              toggleWishlist={
                toggleWishlist
              }

              wishlist={
                wishlist
              }
            />
          )
        )}
      </div>
    </div>
  );
}

const inputStyle = {

  width: "100%",

  padding: "16px",

  borderRadius: "16px",

  border: "none",

  marginTop: "14px",
};

const purpleButton = {

  border: "none",

  padding: "14px 20px",

  borderRadius: "14px",

  background:
    "linear-gradient(135deg,#6a5cff,#8f7cff)",

  color: "white",

  cursor: "pointer",

  fontWeight: "700",
};