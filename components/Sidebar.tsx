"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useFinanceContext } from "@/context/Context";

interface Page {
  id: number;
  title: string;
  route: string;
  isActive: boolean;
}

const pages: Page[] = [
  {
    id: 1,
    title: "Home",
    route: "/",
    isActive: true,
  },
  {
    id: 2,
    title: "Transactions",
    route: "/transactions",
    isActive: false,
  },
  {
    id: 3,
    title: "Spending Categories",
    route: "/spending-categories",
    isActive: false,
  },
];

const sidebar = () => {
  const pathname = usePathname();
  const { sidebarOpen, setSidebarOpen } = useFinanceContext();
  const isActive = (route: string) => pathname === route;

  return (
    <>
      {/* Backdrop overlay - mobile only, shown when sidebar is open */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar panel */}
      <div
        className={[
          "fixed inset-y-0 left-0 z-50 h-full w-[280px]",
          "bg-[rgb(27,34,54)] text-white flex items-start justify-center border-r-2 border-gray-300",
          "transform transition-transform duration-300 ease-in-out",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
          "lg:static lg:translate-x-0 lg:w-56 lg:shrink-0 lg:z-auto",
        ].join(" ")}
      >
        <ul className="h-full w-full">
          <div className="h-15 w-full flex pl-2 items-center justify-start gap-4 border-b border-gray-100/20 mb-4 py-8">
            <Link href="/" onClick={() => setSidebarOpen(false)}>
              <img src="./budget.png" alt="Budget Icon" className="h-full w-12" />
            </Link>
            <h1 className="text-lg font-bold text-center">Finance Tracker</h1>
            {/* Close button - mobile only */}
            <button
              className="lg:hidden ml-auto mr-3 text-white/70 hover:text-white text-xl leading-none"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close sidebar"
            >
              &#x2715;
            </button>
          </div>
          {pages.map((page) => (
            <Link
              href={page.route}
              onClick={() => setSidebarOpen(false)}
              className={`h-12 w-full mt-1 text-sm flex items-center justify-start cursor-pointer pl-4 truncate ${isActive(page.route) ? "bg-[rgb(60,68,93)]" : "hover:bg-[rgb(43,51,74)]"} hover:text-white transition-colors duration-200`}
              key={page.id}
            >
              {page.title.toUpperCase()}
            </Link>
          ))}
        </ul>
      </div>
    </>
  );
};

export default sidebar;
