"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SidebarItemType, SidebarTheme } from "@/types/sidebar";

interface DynamicTvSidebarProps {
  userEmail?: string; // <-- NOVA PROP
  menuItems: SidebarItemType[];
  bottomItems: SidebarItemType[];
  theme: SidebarTheme;
  onLogout: () => void;
  homeLink?: string;
}

export default function DynamicTvSidebar({
  userEmail = "Usuário",
  menuItems,
  bottomItems,
  theme,
  onLogout,
}: DynamicTvSidebarProps) {
  const pathname = usePathname();

  // Criamos um "Nickname" pegando tudo antes do @ do email
  const nickname = userEmail.includes("@")
    ? userEmail.split("@")[0]
    : userEmail;
  const initial = nickname.charAt(0).toUpperCase();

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
          className={`h-6 w-6 shrink-0 transition-all duration-300 ${isActive ? theme.logoCollapsed : ""}`}
        />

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
      <aside
        className={`peer group fixed top-0 left-0 z-50 h-screen flex flex-col py-8 transition-all duration-500 ease-out
          ${theme.sidebarBackground}
          w-24 hover:w-72 focus-within:w-72
          bg-transparent hover:bg-black/95 focus-within:bg-black/95
          hover:shadow-[100px_0_100px_rgba(0,0,0,0.8)] focus-within:shadow-[100px_0_100px_rgba(0,0,0,0.8)]
        `}
      >
        {/* BLOCO DE PERFIL (AVATAR E NOME) */}
        <div
          className="flex items-center px-6 mb-8 justify-center group-hover:justify-start group-focus-within:justify-start transition-all duration-300 outline-none"
          tabIndex={0}
        >
          {/* Círculo do Avatar */}
          <div
            className={`h-10 w-10 shrink-0 rounded-full bg-zinc-800 border border-zinc-600 flex items-center justify-center transition-transform group-hover:scale-110 group-focus-within:scale-110`}
          >
            <span className="text-white font-bold text-lg">{initial}</span>
          </div>

          {/* Textos (Nome e Email) que aparecem só quando expande */}
          <div
            className={`ml-4 flex flex-col transition-all duration-500 overflow-hidden
            opacity-0 max-w-0
            group-hover:opacity-100 group-hover:max-w-[200px]
            group-focus-within:opacity-100 group-focus-within:max-w-[200px]
          `}
          >
            <span className="text-white font-bold text-lg truncate capitalize">
              {nickname}
            </span>
            <span className="text-zinc-400 text-xs truncate">{userEmail}</span>
          </div>
        </div>
        {/* FIM DO BLOCO DE PERFIL */}

        <nav className="flex-1 flex flex-col justify-center px-4 space-y-2">
          {menuItems.map((item) => renderItem(item))}
        </nav>

        <div className="px-4 pb-8 flex flex-col gap-2">
          {bottomItems.map((item) => renderItem(item, true))}
        </div>
      </aside>

      <div
        className={`fixed inset-0 bg-black/60 z-40 transition-all duration-500 pointer-events-none
          opacity-0 peer-hover:opacity-100 peer-focus-within:opacity-100
          backdrop-blur-none peer-hover:backdrop-blur-sm peer-focus-within:backdrop-blur-sm
        `}
      />
    </>
  );
}
