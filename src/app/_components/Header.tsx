"use client";
import { cn } from "cn";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFish } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";

const Header: React.FC = () => {
  return (
    <header className="bg-slate-800 shadow-sm">
      <div
        className={cn(
          "mx-auto max-w-2xl px-4 py-3 sm:px-6",
          "flex items-center justify-between",
          "text-base font-bold text-white sm:text-lg"
        )}
      >
        <div>
          <Link
            href="/"
            className="flex items-center gap-1.5 transition hover:opacity-80"
          >
            <FontAwesomeIcon icon={faFish} />
            <span>jptpmpwのブログ</span>
          </Link>
        </div>
        <div>
          <Link
            href="/about"
            className="rounded px-2 py-1 text-sm transition hover:bg-slate-700 sm:text-base"
          >
            About
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;