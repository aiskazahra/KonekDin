import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, Link } from "@inertiajs/react";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/Components/ui/card";
import { Button } from "@/Components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/Components/ui/select";
import {
    BookOpenText,
    CalendarDays,
    Clock3,
    Filter,
    MessageSquareHeart,
    Zap,
    RefreshCw,
    Star,
    Heart,
} from "lucide-react";

export default function Dashboard(props) {
    // Harga contoh, nanti diambil dari database
    const pricePerSession = 250000;

    // Helper untuk format rupiah (Rp)
    const formatRupiah = (number) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
        }).format(number);
    };

    return (
        <AuthenticatedLayout
            auth={props.auth}
            errors={props.errors}
            header={
                <h2 className="font-semibold text-xl text-slate-800 leading-tight">
                    Dashboard Pelajar
                </h2>
            }
        >
            <Head title="KonekDin - Dashboard Pelajar" />

            <div className="py-6 px-4 md:px-8 bg-konekdin-bg min-h-screen font-sans">
                <div className="max-w-[1500px] mx-auto grid grid-cols-1 xl:grid-cols-[2fr,1fr] gap-8">
                    {/* -- KOLOM KIRI (UTAMA) -- */}
                    <div className="space-y-8">
                        {/* 1. Hero Blue Card (Mirip image_14.png) */}
                        <Card className="bg-konekdin-dark border-none rounded-3xl shadow-2xl p-8 text-white relative overflow-hidden">
                            <div className="relative z-10 max-w-xl">
                                <div className="inline-flex items-center gap-2 bg-blue-900/50 px-3 py-1 rounded-full text-xs font-medium text-blue-200 mb-3 border border-blue-800">
                                    <Zap size={14} className="text-blue-300" />{" "}
                                    KATEGORI MATA PELAJARAN
                                </div>
                                <h1 className="text-5xl font-extrabold tracking-tight">
                                    Algoritma
                                </h1>
                                <p className="mt-4 text-blue-100 text-lg leading-relaxed">
                                    Kuasai pengurutan, teori graf, dan
                                    pemrograman dinamis dengan mentor teknis
                                    tingkat atas. Pilih slot waktu yang Anda
                                    inginkan untuk melihat ahli yang tersedia.
                                </p>
                            </div>
                            <div className="absolute right-[-50px] top-[-50px] opacity-10 bg-[url('/images/pattern.png')] bg-contain w-80 h-80 rotate-12"></div>
                        </Card>

                        {/* 2. Form Cari Tutor (Mirip image_14.png) */}
                        <Card className="rounded-2xl shadow-xl border-slate-100 p-8">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {/* Mata Kuliah */}
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold flex items-center gap-2 text-slate-700">
                                        <div className="w-5 h-5 flex items-center justify-center bg-blue-100 text-blue-700 rounded-md">
                                            1
                                        </div>
                                        Pilih Mata Kuliah
                                    </label>
                                    <Select defaultValue="algoritma">
                                        <SelectTrigger className="h-12 border-slate-200 rounded-xl bg-slate-50 focus:ring-blue-600">
                                            <div className="flex items-center gap-2">
                                                <BookOpenText
                                                    size={18}
                                                    className="text-slate-400"
                                                />
                                                <SelectValue placeholder="Pilih..." />
                                            </div>
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="algoritma">
                                                Algoritma
                                            </SelectItem>
                                            <SelectItem value="web">
                                                Pemrograman Web
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                {/* Hari */}
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold flex items-center gap-2 text-slate-700">
                                        <div className="w-5 h-5 flex items-center justify-center bg-blue-100 text-blue-700 rounded-md">
                                            2
                                        </div>
                                        Pilih Hari
                                    </label>
                                    <Select defaultValue="senin">
                                        <SelectTrigger className="h-12 border-slate-200 rounded-xl bg-slate-50">
                                            <div className="flex items-center gap-2">
                                                <CalendarDays
                                                    size={18}
                                                    className="text-slate-400"
                                                />
                                                <SelectValue placeholder="Pilih..." />
                                            </div>
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="senin">
                                                Senin, 14 Okt
                                            </SelectItem>
                                            <SelectItem value="selasa">
                                                Selasa, 15 Okt
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                {/* Jam */}
                                <div className="space-y-2">
                                    <label className="text-sm font-semibold flex items-center gap-2 text-slate-700">
                                        <div className="w-5 h-5 flex items-center justify-center bg-blue-100 text-blue-700 rounded-md">
                                            3
                                        </div>
                                        Pilih Jam
                                    </label>
                                    <Select defaultValue="11">
                                        <SelectTrigger className="h-12 border-slate-200 rounded-xl bg-slate-50">
                                            <div className="flex items-center gap-2">
                                                <Clock3
                                                    size={18}
                                                    className="text-slate-400"
                                                />
                                                <SelectValue placeholder="Pilih..." />
                                            </div>
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="11">
                                                11:00 - 12:30 WIB
                                            </SelectItem>
                                            <SelectItem value="13">
                                                13:00 - 14:30 WIB
                                            </SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            <Button className="w-full mt-8 h-12 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl transition-all">
                                Tampilkan Daftar Tutor
                            </Button>
                        </Card>

                        {/* 3. Banner Pencocokan (Mirip image_15.png) */}
                        <div className="flex items-center gap-4 bg-orange-100 border border-orange-200 p-5 rounded-2xl text-orange-950 shadow-sm">
                            <div className="p-3 bg-orange-200/50 rounded-full text-orange-800">
                                <Zap size={22} strokeWidth={2.5} />
                            </div>
                            <div>
                                <p className="font-bold text-lg">
                                    Pencocokan Instan Berhasil!
                                </p>
                                <p className="text-sm text-orange-800">
                                    Algoritma cerdas kami menemukan tutor
                                    Algoritma terbaik untuk level Anda.
                                </p>
                            </div>
                        </div>

                        {/* 4. Bagian Daftar Tutor (Mirip image_16.png) */}
                        <div className="space-y-6">
                            <div className="flex justify-between items-center">
                                <h2 className="text-3xl font-extrabold text-konekdin-dark tracking-tight">
                                    Opsi Lain Untukmu
                                </h2>
                                <Link className="text-teal-600 font-semibold hover:underline flex items-center gap-1.5">
                                    Lihat Semua Tutor →
                                </Link>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {/* Tutor Card Contoh */}
                                <Card className="p-5 rounded-3xl shadow-lg border-none hover:shadow-2xl transition-all group relative">
                                    <div className="absolute top-4 right-4">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="text-slate-300 hover:text-red-500 rounded-full"
                                        >
                                            <Heart size={20} />
                                        </Button>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <img
                                            src="https://i.pravatar.cc/150?u=sarah"
                                            alt="Sarah"
                                            className="w-16 h-16 rounded-2xl object-cover"
                                        />
                                        <div>
                                            <h4 className="font-extrabold text-lg text-slate-950">
                                                Sarah Jenkins
                                            </h4>
                                            <p className="text-sm text-slate-500 font-medium">
                                                UI/UX Design Specialist
                                            </p>
                                            <div className="flex items-center gap-1 mt-1 text-teal-600 bg-teal-50 px-2 py-0.5 rounded-full inline-flex">
                                                <Star
                                                    size={14}
                                                    className="fill-teal-600"
                                                />{" "}
                                                <span className="font-bold text-xs">
                                                    4.8
                                                </span>{" "}
                                                <span className="text-xs text-slate-400 font-normal">
                                                    (94 Ulasan)
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex justify-between items-center mt-5 pt-4 border-t border-slate-100">
                                        <p className="text-lg font-extrabold text-slate-950">
                                            {formatRupiah(pricePerSession)}
                                            <span className="text-xs text-slate-400 font-normal">
                                                /sesi
                                            </span>
                                        </p>
                                        <Button
                                            size="sm"
                                            className="bg-konekdin-dark hover:bg-blue-900 rounded-xl px-4 text-xs"
                                        >
                                            Lihat Profil
                                        </Button>
                                    </div>
                                </Card>
                            </div>
                        </div>
                    </div>

                    {/* -- KOLOM KANAN (RINGKASAN) -- */}
                    <Card className="rounded-3xl shadow-xl border-none p-8 xl:sticky xl:top-24 h-fit space-y-8">
                        <div>
                            <CardTitle className="text-2xl font-extrabold text-slate-950 tracking-tight">
                                Ringkasan Pesanan
                            </CardTitle>
                            <CardDescription className="text-slate-500 mt-1">
                                Lengkapi detail sesi Anda
                            </CardDescription>
                        </div>

                        {/* Alur Proses (Mirip image_14.png) */}
                        <div className="space-y-6 relative pl-8">
                            <div className="absolute left-3 top-0 bottom-0 w-[2px] bg-slate-100"></div>

                            {/* Step 1 */}
                            <div className="flex items-center gap-4 relative">
                                <div className="absolute left-[-26px] top-1 w-6 h-6 flex items-center justify-center bg-teal-100 text-teal-600 rounded-full font-bold text-sm">
                                    ✓
                                </div>
                                <div className="w-12 h-12 flex items-center justify-center bg-slate-100 text-slate-400 rounded-xl">
                                    <BookOpenText size={22} />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-slate-900">
                                        Mata Pelajaran
                                    </p>
                                    <p className="text-xs text-slate-500">
                                        Algoritma
                                    </p>
                                </div>
                            </div>
                            {/* Step 2 */}
                            <div className="flex items-center gap-4 relative">
                                <div className="absolute left-[-26px] top-1 w-6 h-6 flex items-center justify-center bg-teal-600 text-white rounded-full font-bold text-sm">
                                    ✓
                                </div>
                                <div className="w-12 h-12 flex items-center justify-center bg-blue-100 text-blue-700 rounded-xl">
                                    <Clock3 size={22} />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-slate-900">
                                        Waktu Terpilih
                                    </p>
                                    <p className="text-xs text-teal-600 font-medium">
                                        Senin, 11:00 - 12:30
                                    </p>
                                </div>
                            </div>
                            {/* Step 3 */}
                            <div className="flex items-center gap-4 relative">
                                <div className="absolute left-[-26px] top-1 w-6 h-6 flex items-center justify-center border-2 border-slate-200 bg-white text-slate-300 rounded-full font-bold text-sm">
                                    3
                                </div>
                                <div className="w-12 h-12 flex items-center justify-center border border-slate-200 text-slate-300 rounded-xl">
                                    <Zap size={22} />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-slate-300">
                                        Konfirmasi Tutor
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Harga (Mirip image_18.png) */}
                        <div className="space-y-4 pt-6 border-t border-slate-100">
                            <h4 className="text-lg font-bold text-slate-950 flex items-center gap-2">
                                <div className="w-5 h-5 flex items-center justify-center bg-teal-100 text-teal-700 rounded-md">
                                    ✓
                                </div>
                                Ringkasan Biaya
                            </h4>
                            <div className="space-y-2 text-sm text-slate-600">
                                <div className="flex justify-between">
                                    <p>Sesi Privat (1.5 jam)</p>
                                    <p className="font-semibold text-slate-800">
                                        {formatRupiah(pricePerSession)}
                                    </p>
                                </div>
                                <div className="flex justify-between">
                                    <p>Biaya Layanan Platform</p>
                                    <p className="font-semibold text-slate-800">
                                        {formatRupiah(5000)}
                                    </p>
                                </div>
                            </div>
                            <div className="flex justify-between items-center pt-4 border-t border-slate-100 mt-4">
                                <p className="text-xl font-extrabold text-konekdin-dark">
                                    Total Pembayaran
                                </p>
                                <p className="text-2xl font-extrabold text-blue-700">
                                    {formatRupiah(pricePerSession + 5000)}
                                </p>
                            </div>
                        </div>

                        <Button className="w-full h-12 bg-konekdin-dark hover:bg-blue-900 text-white rounded-xl text-md font-semibold transition-all shadow-xl shadow-blue-200">
                            Konfirmasi & Pesan Sesi
                        </Button>
                    </Card>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
