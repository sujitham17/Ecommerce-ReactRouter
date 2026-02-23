function Groceries() {
  return (
    <div className="page">
      <h2>Daily Groceries</h2>

      <div className="grid">
        <div className="card">
          <img src="https://images.pexels.com/photos/264537/pexels-photo-264537.jpeg" alt="Fruits" />
          <h4>Vegetables</h4>
          <p>Rs.199</p>
        </div>

       <div className="card">
        <img src="https://images.pexels.com/photos/625422/pexels-photo-625422.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Spices"/>
       <h4>Spices</h4>
  <p>Rs.149</p>
</div>

        <div className="card">
          <img src="https://images.pexels.com/photos/4110256/pexels-photo-4110256.jpeg" alt="Cereals" />
          <h4>Cereals</h4>
          <p>Rs.299</p>
        </div>
      </div>
    </div>
  );
}

export default Groceries;