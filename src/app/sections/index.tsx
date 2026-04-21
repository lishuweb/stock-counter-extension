"use client";

import { useEffect, useState } from "react";
import { NotepadText } from "lucide-react";
import InputField from "./field";
import { Button } from "@/components/ui/button";
import { downloadExcelFile } from "../utils/exportToExcel";

export default function Main() {
  const [data, setData] = useState<any[]>([]);
  const [mounted, setMounted] = useState(false);

  // Safe: runs only in browser after mount
  useEffect(() => {
    setMounted(true);
    const stored =
      typeof window !== "undefined"
        ? localStorage.getItem("stock-counter-products")
        : null;
    const parsed = stored ? JSON.parse(stored) : [];
    setData(parsed);
  }, []);

  if (!mounted) return null;

  return (
    <div className="flex items-center justify-center">
      <div className="flex flex-col w-[800px] items-center justify-start gap-6 shadow-lg rounded-lg font-sans p-4">
        {/* Header */}
        <div className="flex w-full h-[80px] bg-white p-4 rounded-lg gap-2">
          <div className="flex items-center justify-center w-10 h-10 bg-black rounded-lg">
            <NotepadText color="#fff" />
          </div>

          <div className="space-y-1">
            <h1 className="text-2xl font-semibold tracking-tight">
              Stock Counter
            </h1>
            <p className="text-sm text-muted-foreground">
              Manage your inventory
            </p>
          </div>

          <div className="justify-end flex flex-1">
            <Button onClick={() => downloadExcelFile(data)}>
              Export to Excel
            </Button>
          </div>
        </div>

        {/* Input */}
        <div className="w-full">
          <InputField />
        </div>
      </div>
    </div>
  );
}
