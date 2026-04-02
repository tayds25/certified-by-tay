import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";

// Assets
import Logo_Light from "../../assets/Logo_Light.svg";
import Logo_Dark from "../../assets/Logo_Dark.svg";

export type NavBarProps = {
	brand?: ReactNode;
	links?: { label: string; href: string }[];
	className?: string;
};

export default function NavBar({
	brand = <Link href="/">
                <Image
                    src={Logo_Light}
                    alt="Certified by Tay"
                    priority
                    style={{ height: 70, width: 70 }}
                />
            </Link>,
	links = [
		{ label: "Websites", href: "/websites" },
		{ label: "About", href: "/about" },
	],
	className = "w-full border-b px-4 py-3 flex items-center justify-between bg-(--color-background-header)",
}: NavBarProps) {
	return (
		<nav className={`${className}`}>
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
