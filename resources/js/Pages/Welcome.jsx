import { Link, Head } from "@inertiajs/react";
import { Button } from "@/Components/ui/button";

export default function Welcome() {
    return (
        <div className="min-h-screen bg-white font-sans">
            <Head title="KonekDin - Belajar Bersama Tutor Sebaya" />

            {/* Navigation */}
            <nav className="flex items-center justify-between px-10 py-6 border-b">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-konekdin-dark rounded flex items-center justify-center text-white font-bold">
                        K
                    </div>
                    <span className="text-xl font-bold text-konekdin-dark">
                        KonekDin
                    </span>
                </div>
                <Link href={route("login")}>
                    <Button
                        variant="outline"
                        className="border-konekdin-dark text-konekdin-dark hover:bg-konekdin-dark hover:text-white"
                    >
                        Daftar/Masuk →
                    </Button>
                </Link>
            </nav>

            {/* Hero Section */}
            <main className="max-w-7xl mx-auto px-10 py-20 grid grid-cols-2 gap-10 items-center">
                <div>
                    <h1 className="text-5xl font-extrabold text-konekdin-dark leading-tight">
                        Pahami Mata Kuliah <br />
                        <span className="text-teal-500 font-serif italic">
                            Lebih Cepat
                        </span>{" "}
                        <br />
                        dengan Tutor Sebaya
                    </h1>
                    <p className="mt-6 text-slate-600 text-lg max-w-md">
                        Terhubung dengan mentor mahasiswa terbaik yang telah
                        unggul di kurikulum yang sama dengan Anda.
                    </p>
                    <div className="mt-10 flex gap-4">
                        <Button className="bg-konekdin-dark h-12 px-8">
                            Mulai Belajar →
                        </Button>
                        <Button variant="ghost" className="h-12">
                            Pelajari Lebih Lanjut
                        </Button>
                    </div>
                </div>
                <div className="relative">
                    <img
                        src="/images/hero-tutor.jpg"
                        alt="Tutor"
                        className="rounded-3xl shadow-2xl"
                    />
                    {/* Floating Badge */}
                    <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg flex items-center gap-3">
                        <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center text-teal-600">
                            ✓
                        </div>
                        <div>
                            <p className="text-sm font-bold">
                                Tutor Terverifikasi
                            </p>
                            <p className="text-xs text-slate-500">
                                Bimbingan Terpercaya
                            </p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
