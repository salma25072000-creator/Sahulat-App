
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  CalendarDays,
  ShieldCheck,
  Clock,
  ArrowRight,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import api from "../../services/api";

interface Booking {
  _id: string;
  serviceName: string;
  trackingNumber: string;
  status: string;
  amount: number;
  area: string;
}

export default function AdminDashboard() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [bookingResponse, userResponse] = await Promise.all([
          api.get("/admin/bookings"),
          api.get("/admin/users"),
        ]);

        const bookingData = bookingResponse.data;
        const userData = userResponse.data;

        setBookings(
          Array.isArray(bookingData)
            ? bookingData
            : bookingData.bookings || []
        );

        setUsers(
          Array.isArray(userData)
            ? userData
            : userData.users || []
        );
      } catch (err: any) {
        setError(
          err.response?.data?.message ||
          "Unable to load admin dashboard data."
        );
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  const pending = bookings.filter(
    (booking) => booking.status === "Requested"
  ).length;

  const completed = bookings.filter(
    (booking) => booking.status === "Completed"
  ).length;

  const stats = [
    {
      title: "Total Users",
      value: users.length,
      icon: Users,
    },
    {
      title: "Total Bookings",
      value: bookings.length,
      icon: CalendarDays,
    },
    {
      title: "Pending Requests",
      value: pending,
      icon: Clock,
    },
    {
      title: "Completed Bookings",
      value: completed,
      icon: CheckCircle,
    },
  ];

  return (
    <div className="space-y-8">
      <section className="rounded-3xl bg-[#352014] p-8 text-white">
        <p className="font-semibold tracking-widest text-[#E9B96F]">
          ADMINISTRATION
        </p>

        <h1 className="mt-3 text-3xl font-bold">
          Admin Dashboard
        </h1>

        <p className="mt-3 max-w-xl text-[#F8E4CF]">
          Monitor users, manage service bookings and review provider verification requests.
        </p>

        <Link
          to="/admin/verification"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#E9B96F] px-5 py-3 font-bold text-[#352014]"
        >
          <ShieldCheck size={18} />
          Review Providers
        </Link>
      </section>

      {error && (
        <div className="flex items-center gap-3 rounded-xl bg-red-50 p-4 text-red-700">
          <AlertCircle size={20} />
          {error}
        </div>
      )}

      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-[#E8D8C8] bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">
                  {stat.title}
                </p>

                <div className="rounded-xl bg-[#F8E4CF] p-3 text-[#352014]">
                  <Icon size={22} />
                </div>
              </div>

              <h2 className="mt-4 text-3xl font-bold text-[#352014]">
                {loading ? "..." : stat.value}
              </h2>
            </div>
          );
        })}
      </section>

      <section className="rounded-2xl border border-[#E8D8C8] bg-white p-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-[#352014]">
              Recent Bookings
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Latest customer service requests
            </p>
          </div>

          <Link
            to="/admin/bookings"
            className="flex items-center gap-2 text-sm font-bold text-[#9A682B]"
          >
            View All <ArrowRight size={16} />
          </Link>
        </div>

        {loading ? (
          <p className="py-8 text-center text-gray-500">
            Loading dashboard...
          </p>
        ) : bookings.length === 0 ? (
          <div className="py-10 text-center">
            <CalendarDays
              size={42}
              className="mx-auto text-[#B9823B]"
            />
            <h3 className="mt-4 font-bold text-[#352014]">
              No bookings available
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              New customer bookings will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left">
              <thead>
                <tr className="border-b text-sm text-gray-500">
                  <th className="p-3">Service</th>
                  <th className="p-3">Tracking ID</th>
                  <th className="p-3">Area</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>

              <tbody>
                {bookings.slice(0, 6).map((booking) => (
                  <tr
                    key={booking._id}
                    className="border-b last:border-0"
                  >
                    <td className="p-3 font-semibold text-[#352014]">
                      {booking.serviceName}
                    </td>

                    <td className="p-3 text-sm text-gray-500">
                      {booking.trackingNumber}
                    </td>

                    <td className="p-3 text-sm text-gray-600">
                      {booking.area}
                    </td>

                    <td className="p-3 font-semibold">
                      Rs. {booking.amount}
                    </td>

                    <td className="p-3">
                      <span className="rounded-full bg-[#F8E4CF] px-3 py-1 text-xs font-semibold text-[#352014]">
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
