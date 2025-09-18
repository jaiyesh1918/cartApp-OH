const Display=({cart})=>{
    return(
        <>
        <div>
            <h2>Cart Items</h2>
            {
                cart.length===0?(
                    <p>No items in cart </p>
                ):(
                    <ul >
                        {
                            cart.map((item,i)=>(
                                <li key={i} style={{marginTop:"30px"}}>
                                {item.name}:₹{item.price}</li>
                            ))
                        }
                    </ul>
                )
            }
        </div>
        </>
    )
}
export default Display