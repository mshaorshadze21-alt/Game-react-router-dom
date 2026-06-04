import { useState } from "react"
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";


const Laboratory = () => {
    const navigate = useNavigate();

    

    const [hasKey, setHasKey] = useState(false);

    if(hasKey) {
        navigate("Archive")
    }

  return (
    <div>
        Laboratory


        <button onClick={()=> setHasKey(!hasKey)}>აიღე გასაღები</button>

    </div>
  )
}

export default Laboratory