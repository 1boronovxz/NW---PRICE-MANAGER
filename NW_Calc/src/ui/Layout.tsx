import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="min-h-screen">
      <header className="bg-gradient-to-r from-indigo-500 via-purple-500 to-rose-400 text-white">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold">NOMAD WOOD | PRICEMANAGER</div>
          <nav className="flex gap-2 text-sm">
            <Tab to="/">Калькулятор</Tab>
            <Tab to="/projects">Сохранённые</Tab>
            <Tab to="/price">Прайс-лист</Tab>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}

function Tab({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        `rounded-md px-3 py-1.5 transition ${isActive ? "bg-white/20" : "hover:bg-white/10"}`
      }
    >
      {children}
    </NavLink>
  );
}
