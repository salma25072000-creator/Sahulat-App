
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  BriefcaseBusiness,
  UserRound,
  FileCheck,
  BarChart3,
  Settings,
  LogOut,
  Bell,
  Menu,
} from "lucide-react";

interface DashboardLayoutProps {
  title: string;
  role: "Customer" | "Provider" | "Admin";
  children: React.ReactNode;
}

const menuItems = {
  Customer: [
    { label: "Dashboard", path: "/customer", icon: LayoutDashboard },
    { label: "Services", path: "/customer/services", icon: BriefcaseBusiness },
    { label: "My Bookings", path: "/customer/bookings", icon: CalendarDays },
  ],
  Provider: [
    { label: "Dashboard", path: "/provider", icon: LayoutDashboard },
    { label: "My Jobs", path: "/provider/jobs", icon: BriefcaseBusiness },
    { label: "My Profile", path: "/provider/profile", icon: UserRound },
    { label: "Verification", path: "/provider/verification", icon: FileCheck },
  ],
  Admin: [
    { label: "Dashboard", path: "/admin", icon: LayoutDashboard },
    { label: "Users", path: "/admin/users", icon: Users },
    { label: "Bookings", path: "/admin/bookings", icon: CalendarDays },
    { label: "Verification", path: "/admin/verification", icon: FileCheck },
    { label: "Reports", path: "/admin/reports", icon: BarChart3 },
  ],
};

function DashboardLayout({
  title,
  role,
  children,
}: DashboardLayoutProps) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-sahulat-cream md:flex">
      <aside className="flex w-full flex-col bg-sahulat-brown p-5 text-white md:min-h-screen md:w-64">
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-wide">Sahulat.</h1>
          <p className="mt-1 text-sm text-orange-200">
            Everyday services, simplified
          </p>
        </div>

        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-orange-200">
          {role} Menu
        </p>

        <nav className="flex flex-wrap gap-2 md:flex-col">
          {menuItems[role].map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === `/${role.toLowerCase()}`}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                    isActive
                      ? "bg-sahulat-gold font-semibold text-sahulat-brown"
                      : "text-orange-50 hover:bg-white/10"
                  }`
                }
              >
                <Icon size={19} />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="mt-auto hidden pt-8 md:block">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-orange-100 hover:bg-white/10"
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>

      <main className="min-w-0 flex-1">
        <header className="flex items-center justify-between border-b border-orange-100 bg-white px-5 py-5 md:px-8">
          <div>
            <p className="text-sm text-stone-500">{role} Portal</p>
            <h2 className="text-xl font-bold text-sahulat-brown">
              {title}
            </h2>
          </div>

          <button
            aria-label="Notifications"
            className="rounded-xl bg-sahulat-peach p-3 text-sahulat-brown"
          >
            <Bell size={20} />
          </button>
        </header>

        <section className="p-5 md:p-8">{children}</section>
      </main>
    </div>
  );
}

export default DashboardLayout;
