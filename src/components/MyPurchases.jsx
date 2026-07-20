import { useEffect, useState } from "react";

import {
  collection,
  getDocs,
} from "firebase/firestore";

import { db } from "../firebase";

export default function MyPurchases({ user }) {

  const [items, setItems] = useState([]);

  useEffect(() => {

    loadPurchases();

  }, []);

  const loadPurchases = async () => {

    const snapshot = await getDocs(
      collection(db, "purchases")
    );

    const data = snapshot.docs

      .map(doc => ({
        id: doc.id,
        ...doc.data(),
      }))

      .filter(
        item =>
          item.userId === user?.uid
      );

    setItems(data);

  };

  return (

    <div className="dashboard">

      <h2>My Purchases</h2>

      {

        items.length === 0 ?

        <p>No Purchases Yet.</p>

        :

        items.map(item => (

          <div
            key={item.id}
            className="dashboard-product"
          >

            <img
              src={item.image}
              alt=""
            />

            <div>

              <h4>{item.title}</h4>

              <p>₹{item.price}</p>

            </div>

            <button

              onClick={() =>
                window.open(
                  item.fileUrl
                )
              }

            >

              Download

            </button>

          </div>

        ))

      }

    </div>

  );

}