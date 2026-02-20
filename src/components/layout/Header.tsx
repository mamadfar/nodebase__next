import Link from "next/link";
import ThemeModeToggle from "../theme/ThemeModeToggle";

const Header = () => {
  return (
    <header className="border-b border-border/60">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-[1fr_auto] items-center gap-4 px-4 py-3 md:px-6">
        <Link href="/" className="text-sm font-semibold tracking-tight">
          3D Desk Booking
        </Link>
        <ThemeModeToggle />
      </div>
    </header>
  );
};

export default Header;
