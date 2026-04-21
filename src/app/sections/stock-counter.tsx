import { NotepadText } from "lucide-react";
import InputField from "./field";

export default function StockCounter() {
  return (
    <div className="flex items-center justify-center">
      <div className="flex flex-col w-[800px] items-center justify-start gap-6 shadow-lg rounded-lg font-sans p-4">
        {/* Header */}
        <div className="flex w-full h-[80px] bg-white p-4 rounded-lg gap-2">
          <div className="flex items-center justify-center w-10 h-10 bg-black rounded-lg">
            <NotepadText color="#fff" />
          </div>
          <div>
            <p className="text-2xl font-bold">Stock Counter</p>
            <p>Manage your inventory efficiently</p>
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
