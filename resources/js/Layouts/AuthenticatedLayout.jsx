import React, { useState } from "react";
import { Link, usePage } from "@inertiajs/react";
import {
    LayoutDashboard,
    Users,
    Calendar,
    MessageSquare,
    User,
    LogOut,
    Bell,
    Search,
    Settings,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";
import { Button } from "@/Components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    DropdownMenuLabel,
    DropdownMenuSeparator,
} from "@/Components/ui/dropdown-menu";

export default function AuthenticatedLayout({ children }) {
    const { auth } = usePage().props;
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    return (
        <div className="flex h-screen bg-[#F8FAFC] overflow-hidden font-sans">
            {/* --- SIDEBAR (Deep Navy Theme) --- */}
            <aside
                className={`bg-[#0A1045] transition-all duration-300 flex flex-col z-20 relative shadow-2xl ${
                    isSidebarOpen ? "w-72" : "w-20"
                }`}
            >
                {/* Toggle Button Inside Sidebar */}
                <button
                    onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                    className="absolute -right-3 top-10 bg-white border border-slate-200 rounded-full p-1 text-slate-600 hover:text-blue-600 shadow-md z-30 transition-transform active:scale-90"
                >
                    {isSidebarOpen ? (
                        <ChevronLeft size={16} />
                    ) : (
                        <ChevronRight size={16} />
                    )}
                </button>

                {/* Logo Section */}
                <div className="p-8 flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center font-bold text-white text-xl shadow-lg shadow-blue-900/50 flex-shrink-0">
                        K
                    </div>
                    {isSidebarOpen && (
                        <h1 className="font-extrabold text-2xl text-white tracking-tight">
                            KonekDin
                        </h1>
                    )}
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-4 space-y-2 mt-4 overflow-y-auto">
                    {isSidebarOpen && (
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-4 mb-4">
                            Menu Utama
                        </p>
                    )}

                    <SidebarLink
                        href={route("dashboard")}
                        icon={<LayoutDashboard size={20} />}
                        label="Dashboard"
                        active={route().current("dashboard")}
                        isFull={isSidebarOpen}
                    />
                    <SidebarLink
                        href="#"
                        icon={<Users size={20} />}
                        label="Cari Mentor"
                        isFull={isSidebarOpen}
                    />
                    <SidebarLink
                        href="#"
                        icon={<Calendar size={20} />}
                        label="Jadwal Saya"
                        isFull={isSidebarOpen}
                    />
                    <SidebarLink
                        href="#"
                        icon={<MessageSquare size={20} />}
                        label="Pesan"
                        isFull={isSidebarOpen}
                    />

                    <div className="pt-6">
                        {isSidebarOpen && (
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-4 mb-4">
                                Personal
                            </p>
                        )}
                        <SidebarLink
                            href="#"
                            icon={<User size={20} />}
                            label="Profil"
                            isFull={isSidebarOpen}
                        />
                        <SidebarLink
                            href="#"
                            icon={<Settings size={20} />}
                            label="Pengaturan"
                            isFull={isSidebarOpen}
                        />
                    </div>
                </nav>

                {/* Footer Sidebar (Logout) */}
                <div className="p-4 border-t border-white/10">
                    <Link
                        href={route("logout")}
                        method="post"
                        as="button"
                        className="flex items-center gap-3 p-3 w-full text-slate-400 hover:text-white hover:bg-white/5 rounded-xl transition-all"
                    >
                        <LogOut size={20} />
                        {isSidebarOpen && (
                            <span className="font-semibold text-sm">
                                Keluar
                            </span>
                        )}
                    </Link>
                </div>
            </aside>

            {/* --- CONTENT AREA --- */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Header (Clean White) */}
                <header className="h-20 bg-white border-b border-slate-100 flex items-center justify-between px-10 shadow-sm z-10">
                    <div className="flex flex-col">
                        <h2 className="text-xs text-slate-400 font-bold uppercase tracking-wider">
                            Selamat Datang Kembali
                        </h2>
                        <h1 className="text-lg font-extrabold text-slate-900">
                            {auth.user.name} 👋
                        </h1>
                    </div>

                    <div className="flex items-center gap-6">
                        {/* Search Bar Minimalist */}
                        <div className="hidden lg:flex relative w-64 group">
                            <Search
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors"
                                size={18}
                            />
                            <input
                                type="text"
                                placeholder="Cari mentor..."
                                className="w-full pl-10 pr-4 py-2.5 border-none bg-slate-50 text-sm rounded-xl focus:ring-2 focus:ring-blue-600 transition-all outline-none"
                            />
                        </div>

                        {/* Notification */}
                        <button className="p-2.5 bg-slate-50 text-slate-500 rounded-xl hover:bg-slate-100 transition-all relative group">
                            <Bell
                                size={20}
                                className="group-hover:rotate-12 transition-transform"
                            />
                            <span className="absolute top-2.5 right-3 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>

                        <div className="h-8 w-[1px] bg-slate-100 mx-2"></div>

                        {/* Profile Dropdown */}
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <button className="flex items-center gap-3 outline-none group">
                                    <div className="text-right hidden sm:block">
                                        <p className="text-sm font-bold text-slate-900 leading-none">
                                            {auth.user.name}
                                        </p>
                                        <p className="text-[10px] text-teal-600 font-bold uppercase mt-1">
                                            Pelajar
                                        </p>
                                    </div>
                                    <div className="w-11 h-11 rounded-xl bg-blue-600 border-2 border-slate-50 shadow-sm flex items-center justify-center text-white font-bold group-hover:scale-105 transition-transform">
                                        {auth.user.name
                                            .substring(0, 2)
                                            .toUpperCase()}
                                    </div>
                                </button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent
                                align="end"
                                className="w-56 mt-2 rounded-xl p-2 shadow-2xl border-none"
                            >
                                <DropdownMenuLabel className="text-slate-500 font-medium px-2 py-1.5 text-xs">
                                    Akses Akun
                                </DropdownMenuLabel>
                                <DropdownMenuSeparator className="bg-slate-50" />
                                <DropdownMenuItem className="rounded-lg cursor-pointer py-2">
                                    Profil
                                </DropdownMenuItem>
                                <DropdownMenuItem className="rounded-lg cursor-pointer py-2">
                                    Riwayat Belajar
                                </DropdownMenuItem>
                                <DropdownMenuSeparator className="bg-slate-50" />
                                <DropdownMenuItem className="text-red-600 rounded-lg cursor-pointer py-2 font-semibold">
                                    <LogOut size={16} className="mr-2" /> Keluar
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </header>

                {/* Main Content Dashboard */}
                <main className="flex-1 overflow-y-auto bg-[#F8FAFC]">
                    {children}
                </main>
            </div>
        </div>
    );
}

function SidebarLink({ href, icon, label, active, isFull }) {
    return (
        <Link
            href={href}
            className={`flex items-center gap-4 p-3.5 rounded-xl transition-all font-semibold text-sm ${
                active
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
            }`}
        >
            <div
                className={
                    active
                        ? "text-white"
                        : "text-slate-400 group-hover:text-white"
                }
            >
                {icon}
            </div>
            {isFull && <span>{label}</span>}
        </Link>
    );
}
