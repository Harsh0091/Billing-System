import { useState } from "react";
import { Plus, Package, Search, Filter, MoreVertical, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const Products = () => {
  const products = [
    {
      id: 1,
      name: "Widget Pro",
      sku: "WGT-001",
      category: "Electronics",
      price: 299.99,
      stock: 150,
      status: "in_stock",
    },
    {
      id: 2,
      name: "Super Gadget",
      sku: "SGT-002",
      category: "Electronics",
      price: 499.99,
      stock: 45,
      status: "low_stock",
    },
    {
      id: 3,
      name: "Office Chair Deluxe",
      sku: "OCD-003",
      category: "Furniture",
      price: 899.99,
      stock: 0,
      status: "out_of_stock",
    },
    {
      id: 4,
      name: "Laptop Stand",
      sku: "LPS-004",
      category: "Accessories",
      price: 79.99,
      stock: 200,
      status: "in_stock",
    },
    {
      id: 5,
      name: "Wireless Mouse",
      sku: "WMS-005",
      category: "Electronics",
      price: 49.99,
      stock: 320,
      status: "in_stock",
    },
    {
      id: 6,
      name: "Monitor Arm",
      sku: "MNA-006",
      category: "Accessories",
      price: 129.99,
      stock: 25,
      status: "low_stock",
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "in_stock":
        return <Badge variant="success">In Stock</Badge>;
      case "low_stock":
        return <Badge variant="warning">Low Stock</Badge>;
      case "out_of_stock":
        return <Badge variant="destructive">Out of Stock</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Products</h1>
          <p className="text-muted-foreground">Manage your product inventory</p>
        </div>
        <Button variant="hero">
          <Plus className="w-4 h-4" />
          Add Product
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search products..." className="pl-9" />
        </div>
        <Button variant="outline">
          <Filter className="w-4 h-4" />
          Filters
        </Button>
      </div>

      {/* Products Table */}
      <div className="bg-card rounded-xl border border-border/50 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/50 bg-muted/30">
                <th className="text-left p-4 font-medium text-sm">Product</th>
                <th className="text-left p-4 font-medium text-sm">SKU</th>
                <th className="text-left p-4 font-medium text-sm">Category</th>
                <th className="text-left p-4 font-medium text-sm">Price</th>
                <th className="text-left p-4 font-medium text-sm">Stock</th>
                <th className="text-left p-4 font-medium text-sm">Status</th>
                <th className="text-right p-4 font-medium text-sm">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Package className="w-5 h-5 text-primary" />
                      </div>
                      <span className="font-medium">{product.name}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="font-mono text-sm text-muted-foreground">{product.sku}</span>
                  </td>
                  <td className="p-4 text-muted-foreground">{product.category}</td>
                  <td className="p-4 font-medium">${product.price.toFixed(2)}</td>
                  <td className="p-4 text-muted-foreground">{product.stock}</td>
                  <td className="p-4">{getStatusBadge(product.status)}</td>
                  <td className="p-4">
                    <div className="flex items-center justify-end gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-border/50 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">Showing 1-6 of 6 products</p>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" disabled>
              Previous
            </Button>
            <Button variant="outline" size="sm" disabled>
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
