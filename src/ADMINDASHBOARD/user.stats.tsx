
import {
  Users,
  UserCheck,
  Clock,
  UserX,
} from "lucide-react";
import { User } from "./types/users";


interface UserStatsProps {
  users: User[];
}

export default function UserStats({ users }: UserStatsProps) {
  const stats = [
    {
      title: "Total Users",
      value: users.length,
      icon: Users,
      description: "All registered accounts",
    },
    {
      title: "Active Users",
      value: users.filter((u) => u.status === "Active").length,
      icon: UserCheck,
      description: "Currently active accounts",
    },
    {
      title: "Pending Users",
      value: users.filter((u) => u.status === "Pending").length,
      icon: Clock,
      description: "Waiting for approval",
    },
    {
      title: "Suspended Users",
      value: users.filter((u) => u.status === "Suspended").length,
      icon: UserX,
      description: "Restricted accounts",
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-teal-300"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">
                {stat.title}
              </p>

              <div className="rounded-lg bg-[#E8F2EF] p-2.5 text-[#087B72]">
                <Icon size={20} />
              </div>
            </div>

            <h3 className="mt-4 text-2xl font-bold text-[#073B3A]">
              {stat.value.toLocaleString()}
            </h3>

            <p className="mt-2 text-xs text-slate-400">
              {stat.description}
            </p>
          </div>
        );
      })}
    </section>
  );
}
