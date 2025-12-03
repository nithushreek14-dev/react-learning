import React, { useState, useEffect } from "react";

const Home = () => {
  const slides = [
    {
      title: "iPhone 14 Series",
      subtitle: "Up to 10% off Voucher",
      img: "c:\Users\Nithuu\Downloads\dc40ba897215f42e5883a64157f0aa3a4d1a866a.jpg"
    },

  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setIndex((prev) => (prev + 1) % slides.length),
      3000
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <ul style={styles.menu}>
          <li>Woman’s Fashion</li>
          <li>Men’s Fashion</li>
          <li>Electronics</li>
          <li>Home & Lifestyle</li>
          <li>Medicine</li>
          <li>Sports & Outdoor</li>
          <li>Baby’s & Toys</li>
          <li>Groceries & Pets</li>
          <li>Health & Beauty</li>
        </ul>
      </div>

      {/* Slider */}
      <div style={styles.slider}>
        <div style={styles.textBox}>
          <h2 style={styles.smallText}>{slides[index].title}</h2>
          <h1 style={styles.bigText}>{slides[index].subtitle}</h1>
          <button style={styles.button}>Shop Now →</button>
        </div>

        <img src={slides[index].img} alt="Slide" style={styles.image} />
      </div>
    </div>
  );
};

export default Home;

// Inline styles to keep everything in one file
const styles = {
  container: {
    display: "flex",
    padding: "20px"
  },
  sidebar: {
    width: "220px",
    borderRight: "1px solid #ddd",
    paddingRight: "20px"
  },
  menu: {
    listStyle: "none",
    padding: 0,
    fontSize: "15px"
  },
  slider: {
    flex: 1,
    height: "350px",
    marginLeft: "20px",
    background: "black",
    color: "white",
    borderRadius: "8px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "40px",
    overflow: "hidden"
  },
  smallText: {
    color: "#bfbfbf",
    marginBottom: "10px"
  },
  bigText: {
    fontSize: "36px",
    fontWeight: "bold",
    maxWidth: "300px",
    lineHeight: 1.2
  },
  button: {
    marginTop: "20px",
    padding: "10px 20px",
    background: "white",
    border: "none",
    fontWeight: "bold",
    borderRadius: "4px",
    cursor: "pointer"
  },
  image: {
    height: "100%",
    width: "auto",
    objectFit: "cover"
  }
};
