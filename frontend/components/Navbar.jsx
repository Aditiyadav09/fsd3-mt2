import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <NavLink to="/" end>Dashboard</NavLink>
      <NavLink to="/submit">Submit Complaint</NavLink>
      <NavLink to="/complaints">All Complaints</NavLink>
    </nav>
  );
}

export default Navbar;
