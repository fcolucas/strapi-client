import Link from "next/link";
import { PropsWithChildren } from "react";

type BasicLayoutProps = PropsWithChildren;

export default function BasicLayout(props: BasicLayoutProps) {
  const { children } = props;

  return (
    <div>
      <header className="sticky top-0 left-0 right-0 bg-white z-[100] py-2 px-4 shadow-md">
        <div className="max-w-7xl mx-auto">
          <nav className="flex items-center gap-2">
            <Link href="/" className="font-bold uppercase p-4">
              Home
            </Link>
            <Link href="/posts" className="font-bold uppercase p-4">
              Posts
            </Link>
            <Link href="/products" className="font-bold uppercase p-4">
              Products
            </Link>
          </nav>
        </div>
      </header>

      {children}
    </div>
  );
}
