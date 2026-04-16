import React, { useState } from "react";
import { Link } from "@inertiajs/react";
import {
    Home,
    BookOpen,
    Users,
    Bell,
    Search,
    UserCircle,
    LogOut,
    Menu,
    X,
    Settings,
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
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    return (
        <div className="flex h-screen bg-[#F8FAFC] overflow-hidden">
            {/* Sidebar */}
            <aside
                className={`bg-white border-r transition-all duration-300 flex flex-col z-20 ${isSidebarOpen ? "w-64" : "w-20"}`}
            >
                <div className="p-6 flex items-center justify-between">
                    <h1
                        className={`font-bold text-blue-600 transition-all ${isSidebarOpen ? "text-2xl opacity-100" : "opacity-0 hidden"}`}
                    >
                        KonekDin
                    </h1>
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                    >
                        {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
                    </Button>
                </div>

                <nav className="flex-1 px-3 space-y-2 mt-4">
                    <SidebarLink
                        href="/dashboard"
                        icon={<Home size={20} />}
                        label="Dashboard"
                        active={window.location.pathname === "/dashboard"}
                        isFull={isSidebarOpen}
                    />
                    <SidebarLink
                        href="/tutor"
                        icon={<Users size={20} />}
                        label="Cari Tutor"
                        active={window.location.pathname === "/tutor"}
                        isFull={isSidebarOpen}
                    />
                    <SidebarLink
                        href="#"
                        icon={<BookOpen size={20} />}
                        label="Kursus Saya"
                        isFull={isSidebarOpen}
                    />
                </nav>

                <div className="p-4 border-t">
                    <SidebarLink
                        href="#"
                        icon={<Settings size={20} />}
                        label="Pengaturan"
                        isFull={isSidebarOpen}
                    />
                </div>
            </aside>

            {/* Content Area */}
            <div className="flex-1 flex flex-col overflow-hidden">
                <header className="h-16 bg-white border-b flex items-center justify-between px-8">
                    <div className="hidden md:flex relative w-80">
                        <Search
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            size={16}
                        />
                        <input
                            type="text"
                            placeholder="Cari materi..."
                            className="w-full pl-10 pr-4 py-2 border rounded-full bg-gray-50 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                    </div>

                    <div className="flex items-center gap-4">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="relative"
                        >
                            <Bell size={20} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
                        </Button>

                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button
                                    variant="ghost"
                                    className="flex items-center gap-2 outline-none"
                                >
                                    <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">
                                        FE
                                    </div>
                                    <span className="font-medium text-sm">
                                        Fardiaz
                                    </span>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-56">
                                <DropdownMenuLabel>Akun Saya</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem>Profil</DropdownMenuItem>
                                <DropdownMenuItem>
                                    Riwayat Transaksi
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="text-red-600">
                                    Keluar
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto p-8 font-sans">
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
            className={`flex items-center gap-3 p-3 rounded-xl transition-all ${active ? "bg-blue-600 text-white" : "text-gray-500 hover:bg-blue-50 hover:text-blue-600"}`}
        >
            {icon}
            {isFull && <span className="font-medium text-sm">{label}</span>}
        </Link>
    );
}
