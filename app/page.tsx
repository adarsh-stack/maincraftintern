import Header from "./Components/Header";
import Hero from "./Components/Hero";
import Features from "./Components/Features";
import Link from "next/link";
export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Features />

      {/* Footer Section */}
      <footer className="py-12 border-t border-slate-100 text-center text-slate-500">
        <div className="max-w-7xl mx-auto px-6">
          <p className="mb-4">Copyright © 2025 Herbal Care</p>
          <div className="flex justify-center gap-6 text-sm font-medium">
            <Link href="#" className="hover:text-[#4facfe]">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-[#4facfe]">
              Terms
            </Link>
            <Link href="#" className="hover:text-[#4facfe]">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
