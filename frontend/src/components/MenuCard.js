export default function MenuCard({ item }) {
  return (
    <div className="card mb-4">

      {item.image && (
        <img
          src={`http://localhost:5000/uploads/${item.image}`}
          className="card-img-top"
          style={{ height: "200px", objectFit: "cover" }}
          alt={item.name}
        />
      )}

      <div className="card-body text-center">
        <h5>{item.name}</h5>
        <p>{item.description}</p>
        <h6 className="text-success">₹{item.price}</h6>

        <a href="/order" className="btn btn-primary mt-2">
          Order Now
        </a>
      </div>
    </div>
  );
}
