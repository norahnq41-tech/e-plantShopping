import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const plantsArray = [
    {
      category: "Air Purifying Plants",
      plants: [
        { name: "Snake Plant", image: "https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg", description: "Produces oxygen at night, improving air quality.", cost: "$15" },
        { name: "Spider Plant", image: "https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg", description: "Filters formaldehyde and xylene from the air.", cost: "$12" },
        { name: "Peace Lily", image: "https://cdn.pixabay.com/photo/2019/06/12/14/14/peace-lilies-4269365_1280.jpg", description: "Removes mold spores and purifies the air.", cost: "$18" },
        { name: "Boston Fern", image: "https://cdn.pixabay.com/photo/2020/04/30/19/52/boston-fern-5114414_1280.jpg", description: "Adds humidity to the air and removes toxins.", cost: "$20" },
        { name: "Rubber Plant", image: "https://cdn.pixabay.com/photo/2020/02/15/11/49/flower-4850729_1280.jpg", description: "Easy to care for and effective at removing toxins.", cost: "$17" },
        { name: "Aloe Vera", image: "https://cdn.pixabay.com/photo/2018/04/02/07/42/leaf-3283175_1280.jpg", description: "Purifies the air and has healing properties for skin.", cost: "$14" }
      ]
    },
    {
      category: "Aromatic Fragrant Plants",
      plants: [
        { name: "Lavender", image: "https://cdn.pixabay.com/photo/2016/07/19/09/27/lavender-1527662_1280.jpg", description: "Calming scent, used in aromatherapy.", cost: "$20" },
        { name: "Jasmine", image: "https://cdn.pixabay.com/photo/2017/07/07/05/55/jasmine-2480420_1280.jpg", description: "Sweet fragrance, promotes relaxation.", cost: "$18" },
        { name: "Rosemary", image: "https://cdn.pixabay.com/photo/2019/10/11/07/12/rosemary-4541241_1280.jpg", description: "Invigorating scent, often used in cooking.", cost: "$15" },
        { name: "Mint", image: "https://cdn.pixabay.com/photo/2016/01/07/18/16/mint-1126282_1280.jpg", description: "Refreshing aroma, used in teas and cooking.", cost: "$12" },
        { name: "Lemon Balm", image: "https://cdn.pixabay.com/photo/2019/09/16/07/41/balm-4480134_1280.jpg", description: "Citrusy scent, relieves stress and promotes sleep.", cost: "$14" },
        { name: "Hyacinth", image: "https://cdn.pixabay.com/photo/2019/04/07/20/20/hyacinth-4110726_1280.jpg", description: "Beautiful flowering plant known for its fragrance.", cost: "$22" }
      ]
    },
    {
      category: "Insect Repellent Plants",
      plants: [
        { name: "Oregano", image: "https://cdn.pixabay.com/photo/2015/05/30/21/20/oregano-790702_1280.jpg", description: "Contains compounds that can deter certain insects.", cost: "$10" },
        { name: "Marigold", image: "https://cdn.pixabay.com/photo/2022/02/22/05/45/marigold-7028063_1280.jpg", description: "Natural insect repellent, also adds color to the garden.", cost: "$8" },
        { name: "Geraniums", image: "https://cdn.pixabay.com/photo/2012/04/26/21/51/flowerpot-43270_1280.jpg", description: "Known for their insect-repelling properties and pleasant scent.", cost: "$20" },
        { name: "Basil", image: "https://cdn.pixabay.com/photo/2016/07/24/20/48/tulsi-1539181_1280.jpg", description: "Repels flies and mosquitoes, also used in cooking.", cost: "$9" },
        { name: "Catnip", image: "https://cdn.pixabay.com/photo/2015/07/02/21/55/cat-829681_1280.jpg", description: "Repels mosquitoes and attracts cats.", cost: "$13" },
        { name: "Citronella", image: "https://cdn.pixabay.com/photo/2017/05/25/16/12/lemongrass-2343717_1280.jpg", description: "Its oil is a well-known mosquito repellent.", cost: "$16" }
      ]
    }
  ];

  // Styles
  const navbarStyle = {
    backgroundColor: '#4CAF50',
    color: '#fff',
    padding: '15px 30px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '20px',
  };
  const linkStyle = { color: 'white', fontSize: '26px', textDecoration: 'none', cursor: 'pointer' };
  const gridStyle = { display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '25px', padding: '20px' };
  const cardStyle = { width: '250px', border: '1px solid #ddd', borderRadius: '10px', padding: '15px', textAlign: 'center', boxShadow: '0 2px 6px rgba(0,0,0,0.1)' };
  const imageStyle = { width: '100%', height: '200px', objectFit: 'cover', borderRadius: '8px' };

  // Total number of plants in the cart (shown on the cart icon)
  const totalCartItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  // A plant is "added" if it is currently in the cart
  const isInCart = (plantName) => cartItems.some(item => item.name === plantName);

  const handleHomeClick = (e) => {
    e.preventDefault();
    onHomeClick();
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
  };

  const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleContinueShopping = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  return (
    <div>
      {/* Navigation bar */}
      <div style={navbarStyle}>
        <a href="/" onClick={handleHomeClick} style={linkStyle}>
          <div>
            <h3 style={{ margin: 0 }}>Paradise Nursery</h3>
            <i style={{ fontSize: '14px' }}>Where Green Meets Serenity</i>
          </div>
        </a>
        <div style={{ display: 'flex', gap: '40px', alignItems: 'center' }}>
          <a href="#" onClick={handlePlantsClick} style={linkStyle}>Plants</a>
          <a href="#" onClick={handleCartClick} style={linkStyle}>
            <span style={{ position: 'relative' }}>
              🛒
              <span style={{
                position: 'absolute', top: '-10px', right: '-15px',
                backgroundColor: 'white', color: '#4CAF50',
                borderRadius: '50%', padding: '2px 8px', fontSize: '14px', fontWeight: 'bold'
              }}>
                {totalCartItems}
              </span>
            </span>
          </a>
        </div>
      </div>

      {!showCart ? (
        <div>
          {plantsArray.map((category, index) => (
            <div key={index}>
              <h1 style={{ textAlign: 'center', marginTop: '30px' }}>{category.category}</h1>
              <div style={gridStyle}>
                {category.plants.map((plant, plantIndex) => (
                  <div style={cardStyle} key={plantIndex}>
                    <img style={imageStyle} src={plant.image} alt={plant.name} />
                    <h3>{plant.name}</h3>
                    <p>{plant.description}</p>
                    <p style={{ color: '#e53935', fontWeight: 'bold' }}>{plant.cost}</p>
                    <button
                      onClick={() => handleAddToCart(plant)}
                      disabled={isInCart(plant.name)}
                      style={{
                        padding: '10px 20px',
                        border: 'none',
                        borderRadius: '5px',
                        color: 'white',
                        backgroundColor: isInCart(plant.name) ? 'gray' : '#4CAF50',
                        cursor: isInCart(plant.name) ? 'not-allowed' : 'pointer',
                      }}
                    >
                      {isInCart(plant.name) ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;
