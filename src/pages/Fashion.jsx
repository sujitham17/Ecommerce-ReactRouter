function Fashion() {
  return (
    <div className="page">
      <h2>Fashion Collection</h2>

      <div className="grid">

        <div className="card">
          <img src="https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg" />
          <h4>Men's wear</h4>
          <p>Rs.1,499</p>
        </div>

        <div className="card">
          <img src="https://images.pexels.com/photos/994523/pexels-photo-994523.jpeg" />
          <h4>Women's wear</h4>
          <p>Rs.2,299</p>
        </div>

        <div className="card">
          <img src="https://images.pexels.com/photos/343720/pexels-photo-343720.jpeg" />
          <h4>Sunglasses</h4>
          <p>Rs.799</p>
        </div>

      </div>
    </div>
  );
}

export default Fashion;