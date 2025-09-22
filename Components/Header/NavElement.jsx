import {Link} from "react-router-dom"
import {navLinks} from "./utilities/NavElementData"
export default function NavElement(){
    let naveLinkItems=navLinks?.map(item=><Link key={item} to={item.toLowerCase()} className="navItem">{item}</Link>)
    console.log(naveLinkItems)
    return(
        <>
            {naveLinkItems}
        </>
        
    )
}