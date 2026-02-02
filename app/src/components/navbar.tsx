import { Link } from "react-router-dom";
function NavBar() {
  return (
    <div className="navbar">
      <h1>CreatorVerse</h1>
      <div style={{ display: "inline" }}>
        <Link to="/">
          <button>Show All</button>
        </Link>
        <Link to="/addcreator">
          <button>Add</button>
        </Link>
      </div>
    </div>
  );
}
export default NavBar;
