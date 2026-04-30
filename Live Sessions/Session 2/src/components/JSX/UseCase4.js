import products from "../../assets/products.json";

function UseCase4() {

  const handleAddToCart = (item) => {
    console.log("Added:", item);
  };

  return (
    <div className="row">

      {products.map((item) => (
        <div className="col-md-3 mb-3" key={item.id}>
          <div className="card h-100 text-center">

            <img
              src={item.imageUrl}
              className="card-img-top"
              alt={item.name}
              height="200"
              style={{ objectFit: "contain", padding: "10px" }}
            />

            <div className="card-body">
              <h5>{item.name}</h5>
              <p>₹{item.price}</p>

              <button
                className="btn btn-primary"
                onClick={() => handleAddToCart(item)}
              >
                Add to Cart
              </button>
            </div>

          </div>
        </div>
      ))}

    </div>
  );
}

export default UseCase4;