import { Link } from "react-router-dom"

const MenuItem = ({url, children}) => {
 return (
    <Link style={{color: "white", textDecoration: "none"}} to={url}>
        {children}
    </Link>
 )
}

export default MenuItem