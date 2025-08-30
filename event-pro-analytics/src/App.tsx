
import { Routes, Route, NavLink } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Events from "./pages/Events";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

function NavItem({ to, label }: { to: string; label: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `px-3 py-2 rounded-xl ${isActive ? "bg-brand-600 text-white" : "text-gray-700 hover:bg-gray-100"}`
      }
    >
      {label}
    </NavLink>
  );
}

export default function App() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4">
          <div className="font-bold text-xl text-brand-700">Event Pro Analytics</div>
          <nav className="flex gap-2 ml-auto">
            <NavItem to="/" label="Dashboard" />
            <NavItem to="/events" label="Events" />
            <NavItem to="/reports" label="Reports" />
            <NavItem to="/settings" label="Settings" />
          </nav>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/events" element={<Events />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </main>
      <footer className="border-t">
        <div className="max-w-6xl mx-auto px-4 py-6 text-sm text-gray-500">
          © {new Date().getFullYear()} Event Pro Analytics
        </div>
      </footer>
    </div>
  );
}
