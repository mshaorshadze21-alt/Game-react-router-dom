import { NavLink } from "react-router-dom"



const Game = () => {
  return (
    <div>
        <h1>თამაშის სახელი</h1>
        <p>აღწერა</p>
        <NavLink to="Library">დაწყება</NavLink>

    </div>
  )
}

export default Game