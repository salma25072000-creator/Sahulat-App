
import { useEffect, useState, type FormEvent } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";
import axios from "axios";
import {
  Home,
  CalendarDays,
  Users,
  BriefcaseBusiness,
  Wallet,
  LogOut,
  Bell,
  Search,
  Menu,
  Plus,
  CheckCircle,
  Clock,
  ShieldCheck,
  User,
  ArrowRight,
} from "lucide-react";
import "./index.css";
import CustomerDashboard from "./pages/customer/CustomerDashboard";
import ProviderDashboard from "./pages/provider/ProviderDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

type UserData = {
  id: string;
  name: string;
  email: string;
  role: "Customer" | "Provider" | "Admin";
};

function getUser(): UserData | null {
  try {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
}

// LOGIN PAGE
function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await api.post("/auth/login", {
        email,
        password,
      });

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      const role = response.data.user.role;

      navigate(
        role === "Admin"
          ? "/admin"
          : role === "Provider"
          ? "/provider"
          : "/customer"
      );
    } catch (error: any) {
      setError(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF1E1] flex items-center justify-center p-5">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">
        <div className="flex flex-col justify-between bg-[#352014] p-10 text-white md:p-14">
          <div>
            <h1 className="text-4xl font-bold">
              Sahulat<span className="text-[#E9B96F]">.</span>
            </h1>
            <p className="mt-3 text-[#F8E4CF]">
              Everyday services, made simple.
            </p>
          </div>

          <div className="my-16">
            <h2 className="text-4xl font-bold leading-tight">
              Your services. Your schedule. Your choice.
            </h2>
            <p className="mt-5 text-[#F8E4CF]">
              Find trusted professionals and manage your services in one place.
            </p>
          </div>

          <p className="text-sm text-[#F8E4CF]">
            © 2026 Sahulat Platform
          </p>
        </div>

        <form onSubmit={handleLogin} className="flex flex-col justify-center p-8 md:p-14">
          <h2 className="text-3xl font-bold text-[#352014]">
            Welcome back
          </h2>
          <p className="mb-8 mt-2 text-gray-500">
            Sign in to your Sahulat account
          </p>

          {error && (
            <p className="mb-4 rounded-xl bg-red-50 p-3 text-red-600">
              {error}
            </p>
          )}

          <label className="mb-2 font-semibold">Email address</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mb-5 rounded-xl border border-[#E8D8C8] p-3 outline-none focus:border-[#B9823B]"
          />

          <label className="mb-2 font-semibold">Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
            className="mb-6 rounded-xl border border-[#E8D8C8] p-3 outline-none focus:border-[#B9823B]"
          />

          <button
            disabled={loading}
            className="rounded-xl bg-[#352014] p-3 font-semibold text-white hover:bg-[#513522] disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>

          <p className="mt-6 text-center text-gray-500">
            Don't have an account?{" "}
            <Link to="/register" className="font-bold text-[#9A682B]">
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

// REGISTER PAGE
function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "Customer",
  });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await api.post("/auth/register", form);
      setMessage("Registration successful! Please sign in.");

      setTimeout(() => navigate("/"), 1500);
    } catch (error: any) {
      setMessage(error.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FFF1E1] p-5">
      <form
        onSubmit={handleRegister}
        className="w-full max-w-lg rounded-3xl bg-white p-8 shadow-xl md:p-12"
      >
        <h1 className="text-3xl font-bold text-[#352014]">
          Create account
        </h1>
        <p className="mb-7 mt-2 text-gray-500">
          Join the Sahulat community
        </p>

        {message && (
          <p className="mb-4 rounded-xl bg-[#F8E4CF] p-3 text-[#352014]">
            {message}
          </p>
        )}

        <label className="mb-2 block font-semibold">Full name</label>
        <input
          required
          className="mb-4 w-full rounded-xl border p-3"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          placeholder="Your name"
        />

        <label className="mb-2 block font-semibold">Email</label>
        <input
          required
          type="email"
          className="mb-4 w-full rounded-xl border p-3"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="you@example.com"
        />

        <label className="mb-2 block font-semibold">Password</label>
        <input
          required
          minLength={8}
          type="password"
          className="mb-4 w-full rounded-xl border p-3"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          placeholder="Minimum 8 characters"
        />

        <label className="mb-2 block font-semibold">Account type</label>
        <select
          className="mb-6 w-full rounded-xl border p-3"
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        >
          <option value="Customer">Customer</option>
          <option value="Provider">Service Provider</option>
        </select>

        <button
          disabled={loading}
          className="w-full rounded-xl bg-[#352014] p-3 font-semibold text-white disabled:opacity-60"
        >
          {loading ? "Creating account..." : "Create Account"}
        </button>

        <p className="mt-6 text-center text-gray-500">
          Already registered?{" "}
          <Link to="/" className="font-bold text-[#9A682B]">
            Sign in
          </Link>
        </p>
      </form>
    </div>
  );
}

// PROTECTED ROUTE
function ProtectedRoute({
  children,
  allowedRoles,
}: {
  children: React.ReactNode;
  allowedRoles?: string[];
}) {
  const user = getUser();
  const token = localStorage.getItem("token");

  if (!token || !user) return <Navigate to="/" replace />;

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

// DASHBOARD LAYOUT
function DashboardLayout({
  children,
  title,
}: {
  children: React.ReactNode;
  title: string;
}) {
  const user = getUser();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  if (!user) return <Navigate to="/" replace />;

  const role = user.role;

  const links =
    role === "Admin"
      ? [
          { name: "Dashboard", path: "/admin", icon: Home },
          { name: "Users", path: "/admin/users", icon: Users },
          { name: "Bookings", path: "/admin/bookings", icon: CalendarDays },
          { name: "Verification", path: "/admin/verification", icon: ShieldCheck },
          { name: "Reports", path: "/admin/reports", icon: Wallet },
        ]
      : role === "Provider"
      ? [
          { name: "Dashboard", path: "/provider", icon: Home },
          { name: "My Jobs", path: "/provider/jobs", icon: BriefcaseBusiness },
          { name: "Profile", path: "/provider/profile", icon: User },
          { name: "Verification", path: "/provider/verification", icon: ShieldCheck },
        ]
      : [
          { name: "Dashboard", path: "/customer", icon: Home },
          { name: "Services", path: "/customer/services", icon: Search },
          { name: "My Bookings", path: "/customer/bookings", icon: CalendarDays },
          { name: "Payments", path: "/customer/payments", icon: Wallet },
        ];

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-[#FFF1E1] md:flex">
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#352014] p-6 text-white transition-transform md:static md:translate-x-0 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <h1 className="mb-2 text-3xl font-bold">
          Sahulat<span className="text-[#E9B96F]">.</span>
        </h1>
        <p className="mb-10 text-sm text-[#F8E4CF]">{role} Portal</p>

        <nav className="space-y-2">
          {links.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center gap-3 rounded-xl p-3 transition ${
                  active
                    ? "bg-[#E9B96F] font-bold text-[#352014]"
                    : "text-[#F8E4CF] hover:bg-[#513522]"
                }`}
              >
                <Icon size={19} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <button
          onClick={logout}
          className="mt-12 flex w-full items-center gap-3 rounded-xl p-3 text-[#F8E4CF] hover:bg-[#513522]"
        >
          <LogOut size={19} /> Logout
        </button>
      </aside>

      <main className="min-w-0 flex-1">
        <header className="flex items-center justify-between border-b border-[#E8D8C8] bg-white px-5 py-5 md:px-10">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden"
            >
              <Menu />
            </button>
            <div>
              <h2 className="text-xl font-bold text-[#352014]">{title}</h2>
              <p className="text-sm text-gray-500">Welcome, {user.name}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Bell className="text-[#352014]" />
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F8E4CF] font-bold text-[#352014]">
              {user.name.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <div className="p-5 md:p-10">{children}</div>
      </main>
    </div>
  );
}

// DASHBOARD OVERVIEW
function DashboardHome() {
  const user = getUser();

  return (
    <div>
      <div className="mb-8 rounded-3xl bg-[#352014] p-8 text-white">
        <p className="text-[#E9B96F]">SAHULAT SERVICE PLATFORM</p>
        <h1 className="mt-3 text-3xl font-bold md:text-4xl">
          Welcome, {user?.name}!
        </h1>
        <p className="mt-3 text-[#F8E4CF]">
          Manage your services and activities from one place.
        </p>

        {user?.role === "Customer" && (
          <Link
            to="/customer/services"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#E9B96F] px-5 py-3 font-bold text-[#352014]"
          >
            Book a Service <ArrowRight size={18} />
          </Link>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {[
          {
            title: "My Bookings",
            value: "View bookings",
            icon: CalendarDays,
            path:
              user?.role === "Admin"
                ? "/admin/bookings"
                : user?.role === "Provider"
                ? "/provider/jobs"
                : "/customer/bookings",
          },
          {
            title: "My Profile",
            value: user?.role || "Account",
            icon: User,
            path: user?.role === "Provider" ? "/provider/profile" : "/",
          },
          {
            title: "Notifications",
            value: "Stay updated",
            icon: Bell,
            path: "/",
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="rounded-2xl border border-[#E8D8C8] bg-white p-6 shadow-sm"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F8E4CF] text-[#352014]">
                <Icon size={24} />
              </div>
              <h3 className="text-lg font-bold text-[#352014]">{card.title}</h3>
              <p className="mt-1 text-gray-500">{card.value}</p>
              <Link
                to={card.path}
                className="mt-5 inline-flex items-center gap-2 font-semibold text-[#9A682B]"
              >
                Open <ArrowRight size={16} />
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// CUSTOMER SERVICES AND BOOKING
function Services() {
  const [form, setForm] = useState({
    serviceName: "",
    description: "",
    category: "",
    area: "",
    address: "",
    scheduledDate: "",
    amount: "",
  });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const submitBooking = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await api.post("/bookings", {
        ...form,
        amount: Number(form.amount),
      });

      setMessage(
        `Booking created successfully! Tracking number: ${
          response.data.booking?.trackingNumber || "Created"
        }`
      );

      setForm({
        serviceName: "",
        description: "",
        category: "",
        area: "",
        address: "",
        scheduledDate: "",
        amount: "",
      });
    } catch (error: any) {
      setMessage(error.response?.data?.message || "Could not create booking");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-[#352014]">Book a Service</h2>
        <p className="mt-2 text-gray-500">
          Enter your service details to create a booking.
        </p>
      </div>

      <form onSubmit={submitBooking} className="space-y-4 rounded-3xl bg-white p-6 shadow-sm md:p-8">
        {message && (
          <p className="rounded-xl bg-[#F8E4CF] p-3 text-[#352014]">
            {message}
          </p>
        )}

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-2 block font-semibold">Service name</label>
            <input
              required
              className="w-full rounded-xl border p-3"
              placeholder="e.g. Home cleaning"
              value={form.serviceName}
              onChange={(e) => setForm({ ...form, serviceName: e.target.value })}
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold">Category</label>
            <input
              required
              className="w-full rounded-xl border p-3"
              placeholder="e.g. Cleaning"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold">Area</label>
            <input
              required
              className="w-full rounded-xl border p-3"
              placeholder="Your area"
              value={form.area}
              onChange={(e) => setForm({ ...form, area: e.target.value })}
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold">Scheduled date</label>
            <input
              required
              type="date"
              min={new Date().toISOString().split("T")[0]}
              className="w-full rounded-xl border p-3"
              value={form.scheduledDate}
              onChange={(e) => setForm({ ...form, scheduledDate: e.target.value })}
            />
          </div>

          <div>
            <label className="mb-2 block font-semibold">Estimated amount</label>
            <input
              required
              type="number"
              min="1"
              className="w-full rounded-xl border p-3"
              placeholder="Amount"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block font-semibold">Full address</label>
          <input
            required
            className="w-full rounded-xl border p-3"
            placeholder="Enter your complete address"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
          />
        </div>

        <div>
          <label className="mb-2 block font-semibold">Service description</label>
          <textarea
            required
            rows={4}
            className="w-full rounded-xl border p-3"
            placeholder="Describe the service you need..."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>

        <button
          disabled={loading}
          className="flex items-center gap-2 rounded-xl bg-[#352014] px-6 py-3 font-semibold text-white disabled:opacity-60"
        >
          <Plus size={18} />
          {loading ? "Submitting..." : "Create Booking"}
        </button>
      </form>
    </div>
  );
}

// BOOKINGS LIST
function Bookings() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await api.get("/bookings/my");
        setBookings(
          Array.isArray(response.data)
            ? response.data
            : response.data.bookings || []
        );
      } catch (err: any) {
        setError(err.response?.data?.message || "Could not load bookings");
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  if (loading) return <p>Loading bookings...</p>;

  return (
    <div>
      <h2 className="mb-6 text-2xl font-bold text-[#352014]">My Bookings</h2>

      {error && <p className="mb-4 text-red-600">{error}</p>}

      {bookings.length === 0 ? (
        <div className="rounded-2xl bg-white p-10 text-center">
          <CalendarDays className="mx-auto mb-4 text-[#9A682B]" size={40} />
          <h3 className="text-xl font-bold text-[#352014]">No bookings yet</h3>
          <p className="mt-2 text-gray-500">
            Your bookings will appear here.
          </p>
          <Link
            to="/customer/services"
            className="mt-5 inline-block rounded-xl bg-[#352014] px-5 py-3 text-white"
          >
            Book a Service
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <div
              key={booking._id}
              className="rounded-2xl border border-[#E8D8C8] bg-white p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-[#352014]">
                    {booking.serviceName}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    {booking.trackingNumber}
                  </p>
                </div>
                <span className="rounded-full bg-[#F8E4CF] px-4 py-2 text-sm font-semibold text-[#352014]">
                  {booking.status}
                </span>
              </div>
              <p className="mt-4 text-gray-600">{booking.description}</p>
              <div className="mt-4 flex flex-wrap gap-5 text-sm text-gray-500">
                <span>{booking.area}</span>
                <span>Rs. {booking.amount}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// SIMPLE ROLE PAGES
function SimplePage({ title }: { title: string }) {
  return (
    <div className="rounded-3xl bg-white p-8 shadow-sm">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F8E4CF] text-[#352014]">
        <BriefcaseBusiness size={28} />
      </div>
      <h2 className="text-2xl font-bold text-[#352014]">{title}</h2>
      <p className="mt-3 text-gray-500">
        This section is ready for its next feature integration.
      </p>
    </div>
  );
}

// APP ROUTES
function AppRoutes() {
  const user = getUser();

  return (
    <Routes>
      <Route
        path="/"
        element={user ? (
          <Navigate
            to={
              user.role === "Admin"
                ? "/admin"
                : user.role === "Provider"
                ? "/provider"
                : "/customer"
            }
            replace
          />
        ) : <Login />}
      />

      <Route path="/register" element={<Register />} />

      <Route
        path="/customer"
        element={
          <ProtectedRoute allowedRoles={["Customer"]}>
            <DashboardLayout title="Customer Dashboard">
              <DashboardHome />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/customer/services"
        element={
          <ProtectedRoute allowedRoles={["Customer"]}>
            <DashboardLayout title="Services">
              <Services />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/customer/bookings"
        element={
          <ProtectedRoute allowedRoles={["Customer"]}>
            <DashboardLayout title="My Bookings">
              <Bookings />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/customer/payments"
        element={
          <ProtectedRoute allowedRoles={["Customer"]}>
            <DashboardLayout title="Payments">
              <SimplePage title="My Payments" />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/provider"
        element={
          <ProtectedRoute allowedRoles={["Provider"]}>
            <DashboardLayout title="Provider Dashboard">
              <DashboardHome />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/provider/jobs"
        element={
          <ProtectedRoute allowedRoles={["Provider"]}>
            <DashboardLayout title="My Jobs">
              <Bookings />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/provider/profile"
        element={
          <ProtectedRoute allowedRoles={["Provider"]}>
            <DashboardLayout title="Provider Profile">
              <SimplePage title="Provider Profile" />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/provider/verification"
        element={
          <ProtectedRoute allowedRoles={["Provider"]}>
            <DashboardLayout title="Provider Verification">
              <SimplePage title="Verification & Documents" />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={["Admin"]}>
            <DashboardLayout title="Admin Dashboard">
              <DashboardHome />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/users"
        element={
          <ProtectedRoute allowedRoles={["Admin"]}>
            <DashboardLayout title="Manage Users">
              <SimplePage title="Users Management" />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/bookings"
        element={
          <ProtectedRoute allowedRoles={["Admin"]}>
            <DashboardLayout title="All Bookings">
              <Bookings />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/verification"
        element={
          <ProtectedRoute allowedRoles={["Admin"]}>
            <DashboardLayout title="Provider Verification">
              <SimplePage title="Provider Verification" />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/reports"
        element={
          <ProtectedRoute allowedRoles={["Admin"]}>
            <DashboardLayout title="Reports">
              <SimplePage title="Analytics & Reports" />
            </DashboardLayout>
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

