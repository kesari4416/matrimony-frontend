import React, { useEffect, useState } from "react";
import { NavLink, Outlet, Link } from "react-router-dom";
import api from "@/lib/api";
import { LayoutDashboard, Users, Heart, FolderTree, UserPlus, Bell, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";

const items = [
  { to: "/admin", end: true, icon: LayoutDashboard, label: "Overview" },
  { to: "/admin/profiles", icon: UserPlus, label: "Profiles" },
  { to: "/admin/categories", icon: FolderTree, label: "Categories" },
  { to: "/admin/interests", icon: Heart, label: "Interests" },
  { to: "/admin/users", icon: Users, label: "Users" },
];

function NotificationsBell() {
  const [notifs, setNotifs] = useState([]);
  const [open, setOpen] = useState(false);
  const unread = notifs.filter((n) => !n.read).length;

  const load = async () => {
    try {
      const { data } = await api.get("/admin/notifications");
      setNotifs(data);
    } catch {}
  };
  useEffect(() => { load(); const t = setInterval(load, 30000); return () => clearInterval(t); }, []);

  const markAllRead = async () => {
    await api.post("/admin/notifications/read-all");
    load();
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" size="icon" data-testid="admin-notif-bell" className="relative border-brand text-maroon hover:bg-[#C5A059]/10">
          <Bell className="w-4 h-4" />
          {unread > 0 && (
            <span data-testid="admin-notif-badge" className="absolute -top-1 -right-1 bg-maroon text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {unread > 9 ? "9+" : unread}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-96 p-0" align="end" data-testid="admin-notif-panel">
        <div className="flex items-center justify-between p-3 border-b border-[#E5E0D8]">
          <div className="font-medium text-maroon">Notifications</div>
          {unread > 0 && (
            <Button size="sm" variant="ghost" onClick={markAllRead} className="text-maroon" data-testid="admin-notif-readall">
              <Check className="w-3 h-3 mr-1" /> Mark all read
            </Button>
          )}
        </div>
        <div className="max-h-96 overflow-y-auto">
          {notifs.length === 0 ? (
            <div className="p-6 text-center text-sm text-neutral-500 italic">No notifications yet.</div>
          ) : (
            notifs.map((n) => (
              <div key={n.id} className={`p-3 border-b border-[#E5E0D8] last:border-b-0 ${!n.read ? "bg-[#FFF8EC]" : "bg-white"}`} data-testid={`notif-${n.id}`}>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge className={n.kind === "interest" ? "bg-rose-100 text-rose-800 border-0" : "bg-amber-100 text-amber-800 border-0"}>
                        {n.kind === "interest" ? "Interest" : "Profile"}
                      </Badge>
                      {!n.read && <span className="w-2 h-2 rounded-full bg-maroon" />}
                    </div>
                    <div className="text-sm font-medium text-neutral-900 truncate">{n.subject}</div>
                    <div className="text-xs text-neutral-600 whitespace-pre-wrap line-clamp-3 mt-1">{n.body}</div>
                    <div className="text-[10px] text-neutral-400 mt-1">{new Date(n.sent_at).toLocaleString()}</div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        <div className="p-2 border-t border-[#E5E0D8] bg-[#FAF9F6] text-center">
          <span className="text-[11px] text-neutral-500">MOCK email · logs to backend console. Add Resend keys to enable real delivery.</span>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export default function AdminLayout() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid lg:grid-cols-[240px_1fr] gap-8">
        <aside className="bg-white border border-[#E5E0D8] rounded-xl p-3 h-fit lg:sticky lg:top-20">
          <div className="px-3 py-2 text-xs uppercase tracking-[0.2em] text-brand">Admin panel</div>
          <nav className="mt-2 space-y-1">
            {items.map((it) => (
              <NavLink
                key={it.to}
                to={it.to}
                end={it.end}
                data-testid={`admin-nav-${it.label.toLowerCase()}`}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition ${
                    isActive ? "bg-maroon text-white" : "text-neutral-800 hover:bg-[#F5EFE3]"
                  }`
                }
              >
                <it.icon className="w-4 h-4" /> {it.label}
              </NavLink>
            ))}
          </nav>
        </aside>
        <main>
          <div className="flex justify-end mb-3">
            <NotificationsBell />
          </div>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
