import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>Campus Complaint System</h2>
      <Link to="/">Dashboard</Link> |<Link to="/submit">Submit Complaint</Link>{" "}
      |<Link to="/complaints">All Complaints</Link>
    </nav>
  );
}

export default Navbar;
