
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  Clock,
  CheckCircle,
  ArrowRight,
  ShieldCheck,
  CalendarDays,
} from "lucide-react";
import api from "../../services/api";

interface Booking {
  _id: string;
  serviceName: string;
  trackingNumber: string;
  status: string;
  amount: number;
  area: string;
  description: string;
}

export default function ProviderDashboard() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadJobs = async () => {
      try {
        const response = await api.get("/bookings/my");
        setBookings(
          Array.isArray(response.data)
            ? response.data
            : response.data.bookings || []
        );
      } catch (error) {
        console.error("Unable to load provider jobs:", error);
      } finally {
        setLoading(false);
      }
    };

    loadJobs();
  }, []);

  const active = bookings.filter((b) =>
    ["Accepted", "On the way", "In Progress"].includes(b.status)
  ).length;

  const completed = bookings.filter(
    (b) => b.status === "Completed"
  ).length;

  const stats = [
    { title: "Total Jobs", value: bookings.length, icon: BriefcaseBusiness },
    { title: "Active Jobs", value: active, icon: Clock },
    { title: "Completed Jobs", value: completed, icon: CheckCircle },
  ];

  return (
    <div className="space-y-8">
      <section className="rounded-3xl bg-[#352014] p-8 text-white">
        <p className="font-semibold tracking-widest text-[#E9B96F]">
          PROVIDER PORTAL
        </p>
        <h1 className="mt-3 text-3xl font-bold">
          Manage Your Services
        </h1>
        <p className="mt-3 max-w-xl text-[#F8E4CF]">
          Track your assigned jobs, manage your work and grow your service business with Sahulat.
        </p>
        <Link
          to="/provider/verification"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#E9B96F] px-5 py-3 font-bold text-[#352014]"
        >
          <ShieldCheck size={18} />
          Verification Profile
        </Link>
      </section>

      <section className="grid gap-5 sm:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-[#E8D8C8] bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">{stat.title}</p>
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
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-[#352014]">
              My Assigned Jobs
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Review your service assignments
            </p>
          </div>
          <Link
            to="/provider/jobs"
            className="flex items-center gap-2 text-sm font-bold text-[#9A682B]"
          >
            View All <ArrowRight size={16} />
          </Link>
        </div>

        {loading ? (
          <p className="py-8 text-center text-gray-500">
            Loading jobs...
          </p>
        ) : bookings.length === 0 ? (
          <div className="py-10 text-center">
            <CalendarDays size={42} className="mx-auto text-[#B9823B]" />
            <h3 className="mt-4 font-bold text-[#352014]">
              No assigned jobs
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Assigned customer requests will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {bookings.slice(0, 5).map((booking) => (
              <div
                key={booking._id}
                className="rounded-xl bg-[#FFF8F0] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-[#352014]">
                      {booking.serviceName}
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">
                      {booking.trackingNumber} · {booking.area}
                    </p>
                  </div>
                  <span className="rounded-full bg-[#F8E4CF] px-3 py-1 text-xs font-semibold text-[#352014]">
                    {booking.status}
                  </span>
                </div>
                <p className="mt-3 text-sm text-gray-600">
                  {booking.description}
                </p>
                <p className="mt-3 font-bold text-[#352014]">
                  Rs. {booking.amount}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
