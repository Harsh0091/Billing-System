import { useState } from "react";
import { Plus, FileText, Search, Filter, Download, Eye, Send, MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const Invoices = () => {
  const invoices = [
    {
      id: "INV-2024-001",
      client: "Acme Corporation",
      amount: 12450.0,
      date: "Jan 15, 2024",
      dueDate: "Feb 15, 2024",
      status: "paid",
    },
    {
      id: "INV-2024-002",
      client: "TechStart Inc",
      amount: 8900.0,
      date: "Jan 14, 2024",
      dueDate: "Feb 14, 2024",
      status: "pending",
    },
    {
      id: "INV-2024-003",
      client: "Global Supplies",
      amount: 3200.0,
      date: "Jan 13, 2024",
      dueDate: "Feb 13, 2024",
      status: "overdue",
    },
    {
      id: "INV-2024-004",
      client: "Metro Retail",
      amount: 5600.0,
      date: "Jan 12, 2024",
      dueDate: "Feb 12, 2024",
      status: "paid",
    },
    {
      id: "INV-2024-005",
      client: "Innovate Labs",
      amount: 15800.0,
      date: "Jan 11, 2024",
      dueDate: "Feb 11, 2024",
      status: "draft",
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "paid":
        return <Badge variant="success">Paid</Badge>;
      case "pending":
        return <Badge variant="warning">Pending</Badge>;
      case "overdue":
        return <Badge variant="destructive">Overdue</Badge>;
      case "draft":
        return <Badge variant="secondary">Draft</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Tax Invoices</h1>
          <p className="text-muted-foreground">Create and manage tax invoices</p>
        </div>
        <Button variant="hero">
          <Plus className="w-4 h-4" />
          New Invoice
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-card rounded-xl p-4 border border-border/50">
          <p className="text-sm text-muted-foreground">Total Invoiced</p>
          <p className="text-2xl font-bold">$45,950</p>
        </div>
        <div className="bg-card rounded-xl p-4 border border-border/50">
          <p className="text-sm text-muted-foreground">Paid</p>
          <p className="text-2xl font-bold text-success">$18,050</p>
        </div>
        <div className="bg-card rounded-xl p-4 border border-border/50">
          <p className="text-sm text-muted-foreground">Pending</p>
          <p className="text-2xl font-bold text-warning">$24,700</p>
        </div>
        <div className="bg-card rounded-xl p-4 border border-border/50">
          <p className="text-sm text-muted-foreground">Overdue</p>
          <p className="text-2xl font-bold text-destructive">$3,200</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search invoices..." className="pl-9" />
        </div>
        <Button variant="outline">
          <Filter className="w-4 h-4" />
          Filters
        </Button>
      </div>

      {/* Invoices List */}
      <div className="bg-card rounded-xl border border-border/50 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/50 bg-muted/30">
                <th className="text-left p-4 font-medium text-sm">Invoice</th>
                <th className="text-left p-4 font-medium text-sm">Client</th>
                <th className="text-left p-4 font-medium text-sm">Amount</th>
                <th className="text-left p-4 font-medium text-sm">Date</th>
                <th className="text-left p-4 font-medium text-sm">Due Date</th>
                <th className="text-left p-4 font-medium text-sm">Status</th>
                <th className="text-right p-4 font-medium text-sm">Actions</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((invoice) => (
                <tr key={invoice.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <FileText className="w-5 h-5 text-primary" />
                      </div>
                      <span className="font-medium">{invoice.id}</span>
                    </div>
                  </td>
                  <td className="p-4">{invoice.client}</td>
                  <td className="p-4 font-medium">${invoice.amount.toLocaleString()}</td>
                  <td className="p-4 text-muted-foreground">{invoice.date}</td>
                  <td className="p-4 text-muted-foreground">{invoice.dueDate}</td>
                  <td className="p-4">{getStatusBadge(invoice.status)}</td>
                  <td className="p-4">
                    <div className="flex items-center justify-end gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Download className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Invoices;
