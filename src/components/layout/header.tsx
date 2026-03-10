import Link from "next/link";
import ThemeSelector from "@/components/ui/theme-selector";

const navLinks = [
    { label: "New word", href: "/words/new" },
    { label: "Words list", href: "/words" },
]

export default function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-border bg-background backdrop-blur-xl">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-6">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2.5">
                    <div className="flex size-8 items-center justify-center rounded-lg bg-primary">
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            className="size-4.5 text-primary-foreground"
                            aria-hidden="true">
                            <path
                                d="M13 3L4 14h7l-1 7 9-11h-7l1-7z"
                                fill="currentColor"/>
                        </svg>
                    </div>
                    <span className="text-lg font-semibold tracking-tight text-foreground">WordStack</span>
                </Link>

                {/* Desktop nav */}
                <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="rounded-md px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                <ThemeSelector/>
            </div>

        </header>
    );
}