"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Trash2 } from "lucide-react";

interface Product {
  sku: string;
  count: number;
}

export default function StockCounter() {
  const [products, setProducts] = useState<Product[]>(() => {
    const stored = localStorage.getItem("stock-counter-products");
    return stored ? JSON.parse(stored) : [];
  });
  const [newSku, setNewSku] = useState("");
  const [animatingSku, setAnimatingSku] = useState<string | null>(null);

  useEffect(() => {
    if (products.length > 0) {
      localStorage.setItem("stock-counter-products", JSON.stringify(products));
    }
  }, [products]);

  const addProduct = () => {
    if (newSku.trim()) {
      const existingProduct = products.find((p) => p.sku === newSku.trim());

      if (existingProduct) {
        // Increment existing product
        setProducts(
          products.map((p) =>
            p.sku === newSku.trim() ? { ...p, count: p.count + 1 } : p
          )
        );
        setAnimatingSku(newSku.trim());
        setTimeout(() => setAnimatingSku(null), 600);
      } else {
        // Add new product with count of 1
        const newProduct: Product = {
          sku: newSku.trim(),
          count: 1,
        };
        setProducts([...products, newProduct]);
      }
      setNewSku("");
    }
  };

  const deleteProduct = (sku: string) => {
    const updatedProducts = products.filter((p) => p.sku !== sku);
    setProducts(updatedProducts);
    if (updatedProducts.length === 0) {
      localStorage.removeItem("stock-counter-products");
    }
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mx-auto max-w-2xl space-y-8">
        <div className="space-y-3">
          <label className="text-sm font-medium">Add Product SKU</label>
          <div className="flex gap-2">
            <Input
              value={newSku}
              onChange={(e) => setNewSku(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addProduct()}
              placeholder="Enter product SKU"
              className="flex-1"
            />
            <Button onClick={addProduct} size="default">
              Add
            </Button>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {products.map((product) => (
            <div
              key={product.sku}
              className="flex items-center justify-between rounded-lg border bg-card p-4"
            >
              <div className="space-y-1">
                <div className="font-mono text-sm font-medium">
                  {product.sku}
                </div>
                <div
                  className={`font-mono text-2xl tabular-nums transition-all duration-300 ${
                    animatingSku === product.sku
                      ? "scale-125 text-green-600 font-bold"
                      : "scale-100"
                  }`}
                >
                  {product.count}
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => deleteProduct(product.sku)}
                className="text-muted-foreground hover:text-destructive"
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
