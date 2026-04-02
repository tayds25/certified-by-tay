import Link from "next/link";
import type { ReactNode } from "react";

export type NavBarProps = {
	brand?: ReactNode;
	links?: { label: string; href: string }[];
	className?: string;
};

export default function NavBar({
	brand = <Link href="/">Brand</Link>,
	links = [
		{ label: "Home", href: "/" },
		{ label: "About", href: "/about" },
		{ label: "Contact", href: "/contact" },
	],
	className = "",
}: NavBarProps) {
	return (
		<nav className={`w-full border-b px-4 py-3 flex items-center justify-between bg-white ${className}`}>
			<div>{brand}</div>
			<ul className="flex gap-6">
				{links.map((link) => (
					<li key={link.href}>
						<Link href={link.href}>{link.label}</Link>
					</li>
				))}
			</ul>
		</nav>
	);
}
