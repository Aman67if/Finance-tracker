"use client";

import { Dropdown } from "primereact/dropdown";
import { useFinanceContext } from "@/context/Context";

const Navbar = () => {
  const { role, setRole, theme, setTheme, sidebarOpen, setSidebarOpen } =
    useFinanceContext();
  const userType: string[] = ["User", "Admin"];
  const Theme: string[] = ["Light", "Dark", "System"];

  return (
    <div
      className="h-16 w-full text-black flex items-center justify-between px-3 sm:px-4 border-b shrink-0"
      style={{
        backgroundColor: "var(--bg-navbar)",
        borderColor: "var(--border)",
        color: "var(--text-primary)",
      }}
    >
      <div className="flex items-center gap-2 sm:gap-4 min-w-0 flex-1">
        {/* Hamburger */}
        <button
          className="lg:hidden shrink-0 flex flex-col justify-center items-center w-8 h-8 gap-1.5"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label="Toggle sidebar"
        >
          <svg
            width="800"
            height="800"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4 7H7M20 7H11"
              stroke="var(--text-secondary)"
              stroke-width="1.5"
              stroke-linecap="round"
            />
            <path
              d="M20 17H17M4 17h9"
              stroke="var(--text-secondary)"
              stroke-width="1.5"
              stroke-linecap="round"
            />
            <path
              d="M4 12H7 20"
              stroke="var(--text-secondary)"
              stroke-width="1.5"
              stroke-linecap="round"
            />
          </svg>
        </button>

        <div
          className="flex items-center bg-[#f0f3fa] rounded-full"
          style={{ backgroundColor: "var(--bg-input)" }}
        >
          <Dropdown
            value={role}
            onChange={(e) => setRole(e.value)}
            options={userType}
            optionLabel="Role"
            showClear
            placeholder="Select Role"
            className="w-28 sm:w-38 text-sm border border-gray-300 rounded-full py-1 px-4"
            style={{ borderColor: "var(--border)" }}
            pt={{
              panel: {
                className:
                  "bg-white text-black mt-2 border border-gray-300 rounded-md shadow-lg w-32",
                style: {
                  backgroundColor: "var(--bg-card)",
                  color: "var(--text-primary)",
                  borderColor: "var(--border)",
                },
              },
              item: {
                className: "w-full hover:bg-gray-500 px-2 py-2 text-black",
                style: { color: "var(--text-primary)" },
              },
            }}
          />
        </div>

        <div
          className="flex items-center bg-[#f0f3fa] rounded-full"
          style={{ backgroundColor: "var(--bg-input)" }}
        >
          <Dropdown
            value={theme}
            onChange={(e) => setTheme(e.value)}
            options={Theme}
            optionLabel="Theme"
            showClear
            placeholder="Select Theme"
            className="w-28 sm:w-38 text-sm border border-gray-300 rounded-full py-1 px-4"
            style={{ borderColor: "var(--border)" }}
            pt={{
              panel: {
                className:
                  "bg-white text-black mt-2 border border-gray-300 rounded-md shadow-lg w-32",
                style: {
                  backgroundColor: "var(--bg-card)",
                  color: "var(--text-primary)",
                  borderColor: "var(--border)",
                },
              },
              item: {
                className: "w-full hover:bg-gray-500 px-2 py-2 text-black",
                style: { color: "var(--text-primary)" },
              },
            }}
          />
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4 shrink-0 ml-2">
        <h3
          className="hidden md:block text-sm sm:text-base"
          style={{ color: "var(--text-primary)" }}
        >
          AMAN CHOUDHARY
        </h3>
        <img
          src="https://images.unsplash.com/photo-1774258161364-0b87c4936968?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="profile"
          className="h-9 w-9 sm:h-11 sm:w-11 rounded-full object-cover border-2 border-white shrink-0"
        />
      </div>
    </div>
  );
};

export default Navbar;
