import { 
  FileText, 
  Building2, 
  Package, 
  PenTool, 
  Shield, 
  Palette,
  Zap,
  Globe,
  BarChart3
} from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Building2,
      title: "Multi-Company Management",
      description: "Create and manage multiple companies under one account. Perfect for holding companies and business groups.",
    },
    {
      icon: FileText,
      title: "Complete Document Suite",
      description: "Quotations, proforma invoices, purchase orders, delivery challans, and tax invoices — all in one place.",
    },
    {
      icon: Package,
      title: "Inventory Management",
      description: "Track products, stock levels, and pricing. Automatic calculations for documents and reports.",
    },
    {
      icon: PenTool,
      title: "Digital Signatures & Stamps",
      description: "Embed digital signatures and company stamps directly into your documents for authenticity.",
    },
    {
      icon: Palette,
      title: "White-Label Ready",
      description: "Full customization with your branding. Custom domains, logos, and color schemes for each tenant.",
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Role-based access control, data isolation, and audit trails. SOC 2 compliant infrastructure.",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Generate professional PDFs in seconds. Optimized rendering engine for complex documents.",
    },
    {
      icon: Globe,
      title: "Multi-Currency & Tax",
      description: "Support for multiple currencies, tax regimes, and regional compliance requirements.",
    },
    {
      icon: BarChart3,
      title: "Analytics & Insights",
      description: "Track document status, payment patterns, and business metrics with visual dashboards.",
    },
  ];

  return (
    <section id="features" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Everything you need to{" "}
            <span className="gradient-text">streamline billing</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            A complete platform for creating, managing, and tracking all your business documents
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative bg-card rounded-xl p-6 border border-border/50 shadow-card hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 gradient-primary rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
