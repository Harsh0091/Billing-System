import { FileText, MoreVertical, ExternalLink, Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const RecentDocuments = () => {
  const documents = [
    {
      id: "INV-2024-001",
      type: "Tax Invoice",
      client: "Acme Corporation",
      amount: "$12,450.00",
      status: "paid",
      date: "Jan 15, 2024",
    },
    {
      id: "QT-2024-015",
      type: "Quotation",
      client: "TechStart Inc",
      amount: "$8,900.00",
      status: "pending",
      date: "Jan 14, 2024",
    },
    {
      id: "PO-2024-008",
      type: "Purchase Order",
      client: "Global Supplies",
      amount: "$3,200.00",
      status: "approved",
      date: "Jan 13, 2024",
    },
    {
      id: "DC-2024-022",
      type: "Delivery Challan",
      client: "Metro Retail",
      amount: "$5,600.00",
      status: "delivered",
      date: "Jan 12, 2024",
    },
    {
      id: "PI-2024-003",
      type: "Proforma Invoice",
      client: "Innovate Labs",
      amount: "$15,800.00",
      status: "draft",
      date: "Jan 11, 2024",
    },
  ];

  const getStatusVariant = (status: string) => {
    switch (status) {
      case "paid":
      case "approved":
      case "delivered":
        return "success";
      case "pending":
        return "warning";
      case "draft":
        return "secondary";
      default:
        return "default";
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border/50 shadow-card">
      <div className="p-6 border-b border-border/50">
        <h2 className="text-lg font-semibold">Recent Documents</h2>
        <p className="text-sm text-muted-foreground">Your latest invoices and documents</p>
      </div>
      <div className="divide-y divide-border/50">
        {documents.map((doc) => (
          <div key={doc.id} className="p-4 hover:bg-muted/50 transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <FileText className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-medium text-sm">{doc.id}</p>
                  <Badge variant={getStatusVariant(doc.status) as any} className="capitalize">
                    {doc.status}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground truncate">
                  {doc.type} • {doc.client}
                </p>
              </div>
              <div className="text-right hidden sm:block">
                <p className="font-medium">{doc.amount}</p>
                <p className="text-sm text-muted-foreground">{doc.date}</p>
              </div>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <ExternalLink className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Download className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="p-4 border-t border-border/50">
        <Button variant="ghost" className="w-full">
          View All Documents
        </Button>
      </div>
    </div>
  );
};

export default RecentDocuments;
