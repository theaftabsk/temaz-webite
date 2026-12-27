import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-[70vh] flex items-center justify-center bg-[#F5F7FA] px-4">
      <div className="max-w-md w-full bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-4 shadow-xs">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-[#EAF4FC] text-[#368BD0]">
          404 — Page Not Found
        </span>
        <h1 className="text-2xl font-bold text-[#10233E]">
          We Couldn&apos;t Find That Page
        </h1>
        <p className="text-sm text-slate-600">
          The page you are looking for may have moved or no longer exists.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#10233E] hover:bg-[#1A3358] text-white text-sm font-semibold transition-colors"
          >
            Back to Home
            <ArrowRight className="w-4 h-4 text-[#368BD0]" />
          </Link>
        </div>
      </div>
    </main>
  );
}
