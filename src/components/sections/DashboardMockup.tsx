import {
  BarChart3,
  BedDouble,
  Bell,
  CalendarCheck2,
  CalendarDays,
  ChevronDown,
  ClipboardList,
  CreditCard,
  DoorOpen,
  LayoutDashboard,
  Settings,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import { LogoMark } from "@/components/icons";
import { cn } from "@/lib/utils";

const NAV: ReadonlyArray<{
  icon: LucideIcon;
  label: string;
  active?: boolean;
}> = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: ClipboardList, label: "Bookings" },
  { icon: DoorOpen, label: "Rooms" },
  { icon: Users, label: "Guests" },
  { icon: CreditCard, label: "Payments" },
  { icon: BarChart3, label: "Reports" },
  { icon: Settings, label: "Settings" },
];

const STATS = [
  { icon: CalendarCheck2, label: "Total Bookings", value: "234" },
  { icon: BedDouble, label: "Occupancy", value: "86%" },
  { icon: BarChart3, label: "Total Revenue", value: "৳4,82,000" },
] as const;

const ROOM_STATUS = [
  { label: "Available", value: 12, color: "#2f7d32" },
  { label: "Booked", value: 18, color: "#d97706" },
  { label: "Cleaning", value: 3, color: "#eab308" },
  { label: "Maintenance", value: 2, color: "#9ca3af" },
] as const;

/**
 * Purely decorative HTML/CSS laptop with a mock dashboard screen. Built in
 * markup (not an image) so it stays crisp at any size and is easy to replace
 * with a real product screenshot later.
 */
export function DashboardMockup({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("relative w-full max-w-[720px] select-none", className)}
    >
      <div className="rounded-t-[20px] border border-zinc-700/80 bg-[#0b0f0d] p-2 shadow-[0_30px_90px_-25px_rgba(0,0,0,0.85)]">
        <div className="overflow-hidden rounded-[12px] bg-[#f7f8f4]">
          <div className="flex h-[300px] sm:h-[330px] lg:h-[355px]">
            <aside className="flex w-[27%] min-w-[108px] flex-col bg-[#08251c] px-2.5 py-3 text-white">
              <div className="flex items-center gap-1.5 px-1">
                <LogoMark className="h-4 w-4 shrink-0" />
                <span className="text-[9px] font-bold tracking-tight">
                  Skylil Eco
                </span>
              </div>

              <nav className="mt-4 space-y-0.5">
                {NAV.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className={cn(
                        "flex items-center gap-1.5 rounded px-1.5 py-1 text-[7.5px] leading-none",
                        item.active
                          ? "bg-[#2f7d32] text-white"
                          : "text-white/65",
                      )}
                    >
                      <Icon className="h-2.5 w-2.5 shrink-0" />
                      {item.label}
                    </div>
                  );
                })}
              </nav>
            </aside>

            <div className="flex min-w-0 flex-1 flex-col p-3">
              <div className="flex items-center justify-between">
                <p className="text-[13px] font-bold">Dashboard</p>
                <div className="flex items-center gap-2 text-zinc-500">
                  <span className="flex items-center gap-1 rounded border border-zinc-200 bg-white px-1.5 py-0.5 text-[6.5px]">
                    <CalendarDays className="h-2 w-2" />
                    This Month
                    <ChevronDown className="h-2 w-2" />
                  </span>
                  <Bell className="h-3 w-3" />
                  <UserRound className="h-3 w-3" />
                </div>
              </div>

              <div className="mt-2 grid grid-cols-3 gap-1.5">
                {STATS.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={stat.label}
                      className="rounded-md border border-zinc-200 bg-white p-1.5"
                    >
                      <div className="flex items-center gap-1.5">
                        <span className="flex h-4 w-4 items-center justify-center rounded bg-[#eaf5df] text-[#2f7d32]">
                          <Icon className="h-2.5 w-2.5" />
                        </span>
                        <span className="truncate text-[10px] font-bold">
                          {stat.value}
                        </span>
                      </div>
                      <p className="mt-1 truncate text-[6.5px] text-zinc-500">
                        {stat.label}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-2 grid min-h-0 flex-1 grid-cols-[1.6fr_1fr] gap-1.5">
                <div className="flex flex-col rounded-md border border-zinc-200 bg-white p-2">
                  <p className="text-[7.5px] font-semibold">Booking Overview</p>
                  <div className="mt-1 flex min-h-0 flex-1 gap-1">
                    <div className="flex flex-col justify-between py-0.5 text-[5px] text-zinc-400">
                      <span>200</span>
                      <span>150</span>
                      <span>100</span>
                      <span>50</span>
                      <span>0</span>
                    </div>
                    <div className="relative min-h-0 flex-1">
                      <svg
                        viewBox="0 0 220 80"
                        preserveAspectRatio="none"
                        className="h-full w-full"
                      >
                        {[8, 26, 44, 62].map((y) => (
                          <line
                            key={y}
                            x1="0"
                            x2="220"
                            y1={y}
                            y2={y}
                            stroke="#e7ece4"
                            strokeWidth="0.8"
                          />
                        ))}
                        <path
                          d="M0 68 22 63 44 66 66 54 88 56 110 45 132 40 154 30 176 33 198 20 220 14V80H0Z"
                          fill="#8bde10"
                          opacity="0.18"
                        />
                        <path
                          d="M0 68 22 63 44 66 66 54 88 56 110 45 132 40 154 30 176 33 198 20 220 14"
                          fill="none"
                          stroke="#3f8c2a"
                          strokeWidth="1.4"
                        />
                      </svg>
                    </div>
                  </div>
                  <div className="mt-1 flex justify-between px-3 text-[5.5px] text-zinc-400">
                    {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((m) => (
                      <span key={m}>{m}</span>
                    ))}
                  </div>
                </div>

                <div className="rounded-md border border-zinc-200 bg-white p-2">
                  <p className="text-[7.5px] font-semibold">Room Status</p>
                  <ul className="mt-1.5 space-y-1.5">
                    {ROOM_STATUS.map((row) => (
                      <li
                        key={row.label}
                        className="flex items-center justify-between text-[6.5px]"
                      >
                        <span className="flex items-center gap-1 text-zinc-600">
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: row.color }}
                          />
                          {row.label}
                        </span>
                        <span className="font-semibold">{row.value}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto -mt-px h-3 w-[106%] -translate-x-[3%] rounded-b-[16px] bg-gradient-to-b from-[#dcdcdc] via-[#bdbdbd] to-[#8a8a8a] shadow-[0_10px_20px_rgba(0,0,0,0.35)]" />
    </div>
  );
}
