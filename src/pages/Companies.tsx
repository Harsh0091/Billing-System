import { useState } from "react";
import { Plus, Building2, MoreVertical, Edit, Trash2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import DashboardHeader from "@/components/dashboard/DashboardHeader";

const Companies = () => {
  const companies = [
    {
      id: 1,
      name: "Acme Corporation",
      logo: null,
      type: "Private Limited",
      gst: "29AABCU9603R1ZM",
      address: "123 Business Park, Mumbai, India",
      status: "active",
      documents: 156,
    },
    {
      id: 2,
      name: "TechStart Solutions",
      logo: null,
      type: "LLP",
      gst: "27AABCT1234R1Z1",
      address: "Tech Hub, Bangalore, India",
      status: "active",
      documents: 89,
    },
    {
      id: 3,
      name: "Global Exports Ltd",
      logo: null,
      type: "Private Limited",
      gst: "07AABCG5678R1Z2",
      address: "Export Zone, Delhi, India",
      status: "inactive",
      documents: 234,
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Companies</h1>
          <p className="text-muted-foreground">Manage your companies and their settings</p>
        </div>
        <Button variant="hero">
          <Plus className="w-4 h-4" />
          Add Company
        </Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {companies.map((company) => (
          <div
            key={company.id}
            className="bg-card rounded-xl border border-border/50 shadow-card hover:shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden"
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-primary" />
                </div>
                <Badge variant={company.status === "active" ? "success" : "secondary"}>
                  {company.status}
                </Badge>
              </div>
              <h3 className="text-lg font-semibold mb-1">{company.name}</h3>
              <p className="text-sm text-muted-foreground mb-3">{company.type}</p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <span className="font-medium">GST:</span>
                  <span className="font-mono text-xs">{company.gst}</span>
                </div>
                <p className="text-muted-foreground line-clamp-1">{company.address}</p>
              </div>
            </div>
            <div className="px-6 py-4 bg-muted/30 border-t border-border/50 flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                {company.documents} documents
              </span>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Edit className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <ExternalLink className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}

        {/* Add Company Card */}
        <button className="bg-card rounded-xl border-2 border-dashed border-border hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 p-6 flex flex-col items-center justify-center min-h-[280px]">
          <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center mb-4">
            <Plus className="w-6 h-6 text-muted-foreground" />
          </div>
          <p className="font-medium">Add New Company</p>
          <p className="text-sm text-muted-foreground">Create a new company profile</p>
        </button>
      </div>
    </div>
  );
};

export default Companies;
