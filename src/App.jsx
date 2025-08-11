import { useState } from "react";
import "./App.css";
function App() {
 const [products,setProducts]=useState([
  {
    title:"car one",
    image:"https://shorturl.at/8njU7",
    price:150000
  },
   {
    title:"car two",
    image:"https://shorturl.at/vB7GH",
    price:1250000
  },
   {
    title:"car three",
    image:"https://shorturl.at/tJasE",
    price:1550000
  },
   {
    title:"car four",
    image:"https://tinyurl.com/yc8xeb3s",
    price:1560000
  },
   {
    title:"car five",
    image:"https://tinyurl.com/444kdbju",
    price:1140000
  },
   {
    title:"car six",
    image:"https://shorturl.at/hdQcO",
    price:1560000
  },
   {
    title:"car seven",
    image:"https://tinyurl.com/yc8xeb3s",
    price:1580000
  },
   {
    title:"car eight",
    image:"https://tinyurl.com/444kdbju",
    price:1740000
  },

 ])
return (
    <>
    <h1 className="na">LAVANYA'S FIRST REACT PROJECT</h1>
     <h1>Products</h1>
     <div className="productsContainer">
     <div className="productItem">
      <img src="https://shorturl.at/8njU7" height="250" width="250"className="productImage"/>
      <p className="productTitle">car one</p>
     <p className="productPrice">price:150000</p>
     </div>
     <div className="productItem">
      <img src="https://shorturl.at/vB7GH" height="250" width="250"className="productImage"/>
      <p className="productTitle">car two</p>
     <p className="productPrice">price:1250000</p>
     
     </div>
     <div className="productItem">
      <img src="https://shorturl.at/tJasE" height="250" width="250"className="productImage"/>
      <p className="productTitle">car three</p>
     <p className="productPrice">price:1550000</p>
     </div>
     
     <div className="productItem">
      <img src="https://tinyurl.com/yc8xeb3s" height="250" width="250"className="productImage"/>
      <p className="productTitle">car four</p>
     <p className="productPrice">price:1560000</p>
     </div>
     
     <div className="productItem">
      <img src="https://tinyurl.com/444kdbju" height="250" width="250"className="productImage"/>
      <p className="productTitle">car five</p>
     <p className="productPrice">price:1140000</p>
     </div>
     <div className="productItem">
      <img src="https://shorturl.at/hdQcO" height="250" width="250"className="productImage"/>
      <p className="productTitle">car six</p>
     <p className="productPrice">price:1890000</p>
     </div>
     <div className="productItem">
      <img src="https://tinyurl.com/yc8xeb3s" height="250" width="250"className="productImage"/>
      <p className="productTitle">car seven</p>
     <p className="productPrice">price:1580000</p>
     </div>
     <div className="productItem">
      <img src="https://tinyurl.com/444kdbju" height="250" width="250"className="productImage"/>
      <p className="productTitle">car eight</p>
     <p className="productPrice">price:1740000</p>
     </div>
    
     
     </div>
    
     </>
  )
}

export default App
