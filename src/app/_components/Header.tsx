"use client";
import { cn } from "cn";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFish } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { supabase } from "@/utils/supabase";
import { useAuth } from "@/app/_hooks/useAuth";
import { useRouter } from "next/navigation";

const Header: React.FC = () => {
  const router = useRouter();
  const { isLoading, session } = useAuth();

  const logout = async () => {
    await supabase.auth.signOut();
    router.replace("/");
  };

  return (
    <header className="bg-slate-800 shadow-sm">
      <div
        className={cn(
          "mx-auto max-w-2xl px-4 py-3 sm:px-6",
          "flex flex-wrap items-center justify-between gap-2",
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

        <nav aria-label="メインメニュー" className="flex flex-wrap items-center gap-2">
          {!isLoading &&
            (session ? (
              <button
                onClick={logout}
                className="cursor-pointer rounded px-2 py-1 text-sm transition hover:bg-slate-700 sm:text-base"
              >
                Logout
              </button>
            ) : (
              <Link
                href="/login"
                className="rounded px-2 py-1 text-sm transition hover:bg-slate-700 sm:text-base"
              >
                Login
              </Link>
            ))}
          <Link
            href="/about"
            className="rounded px-2 py-1 text-sm transition hover:bg-slate-700 sm:text-base"
          >
            About
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;