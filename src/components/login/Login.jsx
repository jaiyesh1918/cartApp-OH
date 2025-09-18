import { useState,useEffect } from "react"
import { users } from "../../dataset/data"
import { useNavigate } from "react-router"
import styles from  "./Login.module.css"
const Login=()=>{
    const [creds,setcreds]=useState({
        email:"",
        password:""
    })

    const navigate=useNavigate()
    useEffect(()=>{
const userid=localStorage.getItem("user")
if (userid){
    navigate("/cart",{ replace: true })
}
    },[navigate])
    const handlelogin=()=>{
        if(creds.email===""){
            alert("please enter  email")
            return
        }
        if(creds.password===""){
            alert("please enter  password")
            return
        }

        let isFound=false
        for(const user of users){
            if(user.email===creds.email){
                    if(user.password===creds.password){
                isFound=true
                break
             }
          }
        }
        if(!isFound){
        alert("invalid credentials")
        return
    }     
        localStorage.setItem("user", "ABCDF")
        localStorage.setItem("cart", JSON.stringify([]))
        navigate("/cart", { replace: true })
    }

    return(
        <>
        <div className={styles.div}>
            <h2 className={styles.h2}>Login</h2>
        <input  type="text" name="" id="" placeholder="email.." value={creds.email} onChange={e=>{setcreds({...creds,email:e.target.value})}} /><br />
        <input type="password" name="" id="" placeholder="password.." value={creds.password} onChange={e=>{setcreds({...creds,password:e.target.value})}} /><br />
        <button className={styles.button} onClick={handlelogin} >Login</button>
        </div>
        </>
    )
}
export default Login