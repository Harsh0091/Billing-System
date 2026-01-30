import { Outlet, useLocation } from "react-router-dom";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatsCard from "@/components/dashboard/StatsCard";
import RecentDocuments from "@/components/dashboard/RecentDocuments";
import { FileText, Receipt, TrendingUp, Users } from "lucide-react";

const DashboardHome = () => {
  return (
    <div className="p-6 space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Revenue"
          value="$124,500"
          change="+12.5% from last month"
          changeType="positive"
          icon={TrendingUp}
          iconColor="bg-success/10 text-success"
        />
        <StatsCard
          title="Invoices Sent"
          value="156"
          change="+8 this week"
          changeType="positive"
          icon={FileText}
          iconColor="bg-primary/10 text-primary"
        />
        <StatsCard
          title="Pending Payments"
          value="$23,400"
          change="12 invoices pending"
          changeType="neutral"
          icon={Receipt}
          iconColor="bg-warning/10 text-warning"
        />
        <StatsCard
          title="Active Clients"
          value="48"
          change="+3 new this month"
          changeType="positive"
          icon={Users}
          iconColor="bg-info/10 text-info"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentDocuments />
        </div>
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="bg-card rounded-xl border border-border/50 shadow-card p-6">
            <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "New Invoice", icon: FileText },
                { label: "New Quotation", icon: Receipt },
                { label: "Add Product", icon: Receipt },
                { label: "Add Client", icon: Users },
              ].map((action) => (
                <button
                  key={action.label}
                  className="flex flex-col items-center gap-2 p-4 rounded-lg border border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all"
                >
                  <action.icon className="w-5 h-5 text-primary" />
                  <span className="text-xs font-medium">{action.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Activity */}
          <div className="bg-card rounded-xl border border-border/50 shadow-card p-6">
            <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
            <div className="space-y-4">
              {[
                { action: "Invoice #INV-2024-001 was paid", time: "2 hours ago" },
                { action: "New quotation sent to TechStart", time: "4 hours ago" },
                { action: "Product 'Widget Pro' added", time: "Yesterday" },
                { action: "Company settings updated", time: "2 days ago" },
              ].map((activity, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                  <div>
                    <p className="text-sm">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Dashboard = () => {
  const location = useLocation();
  const isHome = location.pathname === "/dashboard";

  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar />
      <main className="ml-64 transition-all duration-300">
        <DashboardHeader
          title={isHome ? "Dashboard" : "Overview"}
          subtitle={isHome ? "Welcome back, John!" : undefined}
          action={isHome ? { label: "New Document", onClick: () => {} } : undefined}
        />
        {isHome ? <DashboardHome /> : <Outlet />}
      </main>
    </div>
  );
};

export default Dashboard;
