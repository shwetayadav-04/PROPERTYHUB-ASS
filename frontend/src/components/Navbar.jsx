import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>PropertyHub</h2>

      <Link to="/">Home</Link>
      {" | "}
      <Link to="/add-property">Add Property</Link>
    </nav>
  );
}

export default Navbar;