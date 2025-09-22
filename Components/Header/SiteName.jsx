import {Link} from "react-router-dom"
export default function SiteName({children}){
    return (
            <h1 className="site-name"><Link to="/">{children}</Link></h1>
    )
}