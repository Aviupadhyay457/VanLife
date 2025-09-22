import {Link} from "react-router-dom"
import {navLinks} from "./utilities/naveElementData"
export default function NavElement(){
    let naveLinkItems=navLinks?.map(item=><Link key={item} to={item.toLowerCase()==="home"?"/":item.toLowerCase()} >{item}</Link>)
    console.log(naveLinkItems)
    return(
        <>
            {naveLinkItems}
        </>
        
    )
}