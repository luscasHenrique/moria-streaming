"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SidebarItemType, SidebarTheme } from "@/types/sidebar";

interface DynamicTvSidebarProps {
  menuItems: SidebarItemType[];
  bottomItems: SidebarItemType[];
  theme: SidebarTheme;
  onLogout: () => void;
  homeLink?: string;
}

export default function DynamicTvSidebar({
  menuItems,
  bottomItems,
  theme,
  onLogout, // Agora usamos apenas onLogout
}: DynamicTvSidebarProps) {
  const pathname = usePathname();

  const renderItem = (item: SidebarItemType, isBottom = false) => {
    const isActive = item.href ? pathname === item.href : false;
    const isDanger = item.variant === "danger";

    const itemColors = isDanger
      ? `${theme.dangerBase} hover:text-white focus:text-white focus:scale-110 focus:ml-2`
      : `${theme.itemBase} hover:text-white focus:text-white focus:scale-110 focus:ml-2`;

    const activeColors = isActive && !isDanger ? "text-white font-bold" : "";

    const content = (
      <button
        onClick={item.onClick}
        className={`w-full flex items-center py-4 px-2 bg-transparent transition-all duration-300 outline-none
          ${itemColors} ${activeColors}
          justify-center group-hover:justify-start group-focus-within:justify-start
        `}
      >
        <item.icon
          className={`h-6 w-6 transition-all duration-300 ${isActive ? theme.logoCollapsed : ""}`}
        />

        {/* Usamos max-w-0 e opacity-0 para esconder, e animamos no hover do container "group" */}
        <span
          className={`whitespace-nowrap ml-6 text-lg tracking-wider transition-all duration-500 overflow-hidden
          opacity-0 max-w-0
          group-hover:opacity-100 group-hover:max-w-[200px]
          group-focus-within:opacity-100 group-focus-within:max-w-[200px]
        `}
        >
          {item.label}
        </span>
      </button>
    );

    return (
      <div key={item.label} className={isBottom ? "" : "mb-2"}>
        {item.href ? (
          <Link
            href={item.href}
            className="w-full block outline-none"
            tabIndex={0}
          >
            {content}
          </Link>
        ) : (
          <div tabIndex={0} className="w-full block outline-none rounded-md">
            {content}
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      {/* MÁGICA 1: O "peer" e o "group"
        "peer" avisa os elementos irmãos que ele está sendo interagido.
        "group" avisa os elementos filhos (textos do botão) que ele está sendo interagido.
      */}
      <aside
        className={`peer group fixed top-0 left-0 z-50 h-screen flex flex-col py-8 transition-all duration-500 ease-out
          ${theme.sidebarBackground}
          w-24 hover:w-72 focus-within:w-72
          bg-transparent hover:bg-black/95 focus-within:bg-black/95
          hover:shadow-[100px_0_100px_rgba(0,0,0,0.8)] focus-within:shadow-[100px_0_100px_rgba(0,0,0,0.8)]
        `}
      >
        <nav className="flex-1 flex flex-col justify-center px-4 space-y-2">
          {menuItems.map((item) => renderItem(item))}
        </nav>

        <div className="px-4 pb-8 flex flex-col gap-2">
          {bottomItems.map((item) => renderItem(item, true))}
        </div>
      </aside>

      {/* MÁGICA 2: O Overlay reage ao "peer-hover" (quando o aside é focado ou passado o mouse) 
        Ele deve vir logo abaixo do "peer" no HTML.
      */}
      <div
        className={`fixed inset-0 bg-black/60 z-40 transition-all duration-500 pointer-events-none
          opacity-0 peer-hover:opacity-100 peer-focus-within:opacity-100
          backdrop-blur-none peer-hover:backdrop-blur-sm peer-focus-within:backdrop-blur-sm
        `}
      />
    </>
  );
}
