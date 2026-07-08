export default function SellerDashboard({
  products,
  user,
}) {
  const myProducts = products.filter(
  (item) =>
    item.creator ===
    user?.displayName
);

  const totalProducts =
    myProducts.length;

  const totalDownloads =
    myProducts.reduce(
      (sum, item) =>
        sum + (item.downloads || 0),
      0
    );

  const totalSales =
    myProducts.reduce(
      (sum, item) =>
        sum +
        (item.price || 0) *
          (item.downloads || 0),
      0
    );

  const commission =
    Math.round(totalSales * 0.1);

  const earnings =
    totalSales - commission;

  return (
    <div className="dashboard">

      <h2>
        Seller Dashboard
      </h2>
<h3
  style={{
    marginBottom: "25px",
  }}
>
  Welcome,
  {" "}
  {user?.displayName}
</h3>
      <div className="dashboard-grid">

        <div className="dashboard-card">
          <h3>
            {totalProducts}
          </h3>
          <p>
            Products
          </p>
        </div>

        <div className="dashboard-card">
          <h3>
            {totalDownloads}
          </h3>
          <p>
            Downloads
          </p>
        </div>

        <div className="dashboard-card">
          <h3>
            ₹{totalSales}
          </h3>
          <p>
            Gross Revenue
          </p>
        </div>

        <div className="dashboard-card">
          <h3>
            ₹{commission}
          </h3>
          <p>
            ClixGrid Commission
          </p>
        </div>

        <div className="dashboard-card">
          <h3>
            ₹{earnings}
          </h3>
          <p>
            Your Earnings
          </p>
        </div>

      </div>

      <h3
        style={{
          marginTop: "40px",
        }}
      >
        Your Products
      </h3>
<div className="dashboard-card">

  <h3>

    {myProducts.filter(
      (item) =>
        Number(item.price) === 0
    ).length}

  </h3>

  <p>Free Products</p>

</div>

<div className="dashboard-card">

  <h3>

    {myProducts.filter(
      (item) =>
        Number(item.price) > 0
    ).length}

  </h3>

  <p>Paid Products</p>

</div>
      {myProducts.length === 0 ? (
        <p>
          No products uploaded.
        </p>
      ) : (
        myProducts.map((item) => (
          <div
            key={item.id}
            className="dashboard-product"
          >
            <img
              src={
                item.imageUrl ||
                item.image
              }
              alt={item.title}
            />

            <div>

              <h4>
                {item.title}
              </h4>

              <p>
                ₹{item.price}
              </p>

            </div>

          </div>
        ))
      )}

    </div>
  );
}