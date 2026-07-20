import {
  doc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";

import { db } from "../firebase";

export default function SellerDashboard({
  products,
  user,
}) {

  const editProduct = async (item) => {

    const newPrice = prompt(
      "Enter New Price",
      item.price
    );

    if (newPrice == null) return;

    try {

      await updateDoc(
        doc(db, "products", item.id),
        {
          price: Number(newPrice),
        }
      );

      alert("Product Updated Successfully");

      window.location.reload();

    } catch (err) {

      console.log(err);

      alert("Update Failed");

    }

  };

  const deleteProduct = async (id) => {

    const ok = window.confirm(
      "Delete this product?"
    );

    if (!ok) return;

    try {

      await deleteDoc(
        doc(db, "products", id)
      );

      alert("Deleted Successfully");

      window.location.reload();

    } catch (err) {

      console.log(err);

      alert("Delete Failed");

    }

  };

  const myProducts = products.filter(
    (item) =>
      item.creatorId === user?.uid
  );

  const totalProducts = myProducts.length;

  const totalDownloads = myProducts.reduce(
    (sum, item) =>
      sum + (item.downloads || 0),
    0
  );

  const totalSales = myProducts.reduce(
    (sum, item) => {

      if (Number(item.price) === 0)
        return sum;

      return (
        sum +
        Number(item.price) *
        (item.downloads || 0)
      );

    },
    0
  );

  const commission = Math.round(
    totalSales * 0.05
  );

  const earnings =
    totalSales - commission;

  return (

    <div className="dashboard">

      <h2>Seller Dashboard</h2>

      <h3
        style={{
          marginBottom: "25px",
        }}
      >
        Welcome {user?.displayName}
      </h3>

      <div className="dashboard-grid">

        <div className="dashboard-card">
          <h3>{totalProducts}</h3>
          <p>Products</p>
        </div>

        <div className="dashboard-card">
          <h3>{totalDownloads}</h3>
          <p>Downloads</p>
        </div>

        <div className="dashboard-card">
          <h3>₹{totalSales}</h3>
          <p>Gross Revenue</p>
        </div>

        <div className="dashboard-card">
          <h3>₹{commission}</h3>
          <p>ClixGrid Commission (5%)</p>
        </div>

        <div className="dashboard-card">
          <h3>₹{earnings}</h3>
          <p>Your Earnings</p>
        </div>

        <div className="dashboard-card">
          <h3>
            {
              myProducts.filter(
                (item) =>
                  Number(item.price) === 0
              ).length
            }
          </h3>
          <p>Free Products</p>
        </div>

        <div className="dashboard-card">
          <h3>
            {
              myProducts.filter(
                (item) =>
                  Number(item.price) > 0
              ).length
            }
          </h3>
          <p>Paid Products</p>
        </div>

      </div>

      <h3
        style={{
          marginTop: "40px",
        }}
      >
        Your Products
      </h3>

      {myProducts.length === 0 ? (

        <p>No products uploaded.</p>

      ) : (

        myProducts.map((item) => (

          <div
            key={item.id}
            className="dashboard-product"
          >

            <img
              src={item.image}
              alt={item.title}
            />

            <div>

              <h4>{item.title}</h4>

              <p>₹{item.price}</p>

              <p>
                Downloads :
                {" "}
                {item.downloads || 0}
              </p>

              <p>
                Category :
                {" "}
                {item.category}
              </p>

            </div>

            <button
              className="edit-btn"
              onClick={() =>
                editProduct(item)
              }
            >
              ✏ Edit
            </button>

            <button
              className="delete-btn"
              onClick={() =>
                deleteProduct(item.id)
              }
            >
              🗑 Delete
            </button>

          </div>

        ))

      )}

    </div>

  );

}