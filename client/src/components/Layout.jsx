import { Link, Outlet } from "react-router-dom";

export default function Layout() {
    return (
        <div style={{ display: "flex", minHeight: "100vh" }}>

            {/* Sidebar */}
            <aside style={{ width: "200px", background: "#eee", padding: "15px" }}>
                <h3>Admin</h3>
                <nav>
                    <ul>
                        <li>
                            <Link to='/dashboard'>Dashboard</Link>
                        </li>
                        <li>
                            <Link to='/users'>Users</Link>
                        </li>
                    </ul>
                </nav>
            </aside>

            {/* Main Content */}
            <main style={{ flex: 1, padding: "20px"}}>
                <Outlet />
            </main>
        </div>
    )
}