function Electronics() {
  return (
    <div className="page">
      <h2>Electronics Store</h2>

      <div className="grid">
        <div className="card">
          <img src="https://images.pexels.com/photos/18105/pexels-photo.jpg" alt="Laptop" />
          <h4>Laptop</h4>
          <p>Rs.55,999</p>
        </div>

        <div className="card">
          <img src="https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg" alt="Phone" />
          <h4>Smartphone</h4>
          <p>Rs.24,999</p>
        </div>

        <div className="card">
          <img src="https://images.pexels.com/photos/3394666/pexels-photo-3394666.jpeg" alt="Headphones" />
          <h4>Headphones</h4>
          <p>Rs.3,499</p>
        </div>
      </div>
    </div>
  );
}

export default Electronics;