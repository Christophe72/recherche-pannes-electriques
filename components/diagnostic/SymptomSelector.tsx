import { categories } from "@/data/categories";
import DiagnosticCard from "./DiagnosticCard";

export default function SymptomSelector() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
      {categories.map((category) => (
        <DiagnosticCard key={category.id} category={category} />
      ))}
    </div>
  );
}
