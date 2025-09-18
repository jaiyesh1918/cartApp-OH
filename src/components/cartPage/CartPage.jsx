import { useEffect, useState } from "react"
import Count from "../count/Count"
import Display from "../display/Display"
import { useNavigate } from "react-router"
import { products } from "../../dataset/data"
const CartPage=()=>{
const total={
background: "#98c6af",
color:"white"
}
const box={
  background:"white",
  display: 'flex',
  flexDirection: 'row', 
  justifyContent: 'center', 
  alignItems: 'center', 
  gap: '50px' ,


}  
const pro={
  padding:"40px",
  border:"2px solid black",
  background:"#f24472"
}
const [search,setsearch]=useState("")
const [cart,setcart]=useState([])
const navigate=useNavigate()
useEffect(()=>{
const user=localStorage.getItem("user")
if(!user){
    navigate("/login")
}
  const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
setcart(savedCart);
},[navigate])
const addToCart = (product) => {
    const newcart = [...cart, product];
    setcart(newcart);
    localStorage.setItem("cart", JSON.stringify(newcart));
  };
  const handlelogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("cart");
    navigate("/login", { replace: true });
  };
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

    return(
<div style={total}>
<h1 style={{textAlign:"center",color:"white",  fontFamily: 'Montserrat'}}>PRODUCTS</h1>
<button style={{float:"right",backgroundImage: "linear-gradient(to left,yellow,black)" ,color:"white",width:"130px"}} onClick={handlelogout}>Logout</button>
<Count style={{float:"right"}} count={cart.length} />

<input  type="text" name="" id=""  placeholder="search.." value={search} onChange={e=>{setsearch(e.target.value)}}/>
<div style={box}>
    {
        filteredProducts.map((p)=>(
            <div style={pro}>
              <img src={p.image} alt={p.name} width="120" height="120" />
                <p>
                    {p.name} : ₹{p.price}
                </p>
                <button style={{float:"right",backgroundImage: "linear-gradient(to left,yellow,black)" ,color:"white",width:"130px"}} onClick={()=>{addToCart(p)}}>Add to cart</button>
            </div>
        ))
    }
</div>
<Display cart={cart} />
</div>
    )
}
export default CartPage