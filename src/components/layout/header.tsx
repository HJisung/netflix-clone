import Link from "next/link";
import { SearchIcon } from "@/components/ui/icons";

const links = [
  { label: "Home", href: "/" },
  { label: "Longform", href: "/longform/seoul" },
  { label: "Shorts", href: "#" },
  { label: "Photo", href: "#" },
  { label: "Community", href: "#" },
];

export function Header({ active = "Home" }: { active?: string }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-black/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1600px] items-center gap-7 px-4 sm:h-[72px] sm:px-8 lg:px-12">
        <Link href="/" className="group flex shrink-0 items-center gap-2 focus-visible:outline-none" aria-label="Frame home"><span className="grid size-7 place-items-center bg-nf-red text-sm font-black italic shadow-[0_0_20px_rgba(229,9,20,.35)]">F</span><span className="text-lg font-black tracking-[0.22em]">FRAME</span></Link>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">{links.map((link) => <Link key={link.label} href={link.href} className={`text-sm transition-colors hover:text-white ${active === link.label ? "font-semibold text-white" : "text-nf-muted"}`}>{link.label}</Link>)}</nav>
        <div className="ml-auto flex items-center gap-2 sm:gap-4"><button className="grid size-10 place-items-center rounded-full text-white transition-colors hover:bg-white/10" aria-label="Search"><SearchIcon className="size-5" /></button><button className="rounded border border-white/25 px-3 py-2 text-xs font-semibold transition-colors hover:border-white hover:bg-white hover:text-black sm:px-4 sm:text-sm">Sign in</button></div>
      </div>
    </header>
  );
}
