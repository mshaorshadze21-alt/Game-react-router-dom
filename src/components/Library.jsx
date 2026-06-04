
import { NavLink } from "react-router-dom"

const Library = () => {
  return (
    <div>
        <p>ცოდნა არ არის პასუხების დამახსოვრება</p>
        <p>ცოდნა სწორი კითხვების დასმაა</p>
        <p>კითხვა:
            რომელი ბიბლიოთეკა გამოიყენება React-ში გვერდებს შორის გადასასვლელად?
        </p>
        <span>პასუხები: 
            <ul>
                <li> <NavLink to="Gameover">CSS</NavLink></li>
                <li> <NavLink to="laboratory">React Router</NavLink></li>
                <li><NavLink to="gameover">bootstrap</NavLink></li>
            </ul>
        </span>
    </div>
  )
}

export default Library