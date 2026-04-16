import { useForm, Link } from "@inertiajs/react";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Checkbox } from "@/Components/ui/checkbox";

export default function Login() {
    const { data, setData, post, processing } = useForm({
        email: "",
        password: "",
        remember: false,
    });

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6 font-sans">
            <div className="w-full max-w-6xl bg-white rounded-2xl shadow-xl overflow-hidden grid lg:grid-cols-2">
                {/* LEFT SIDE */}
                <div className="hidden lg:flex flex-col justify-between p-12 text-white relative bg-gradient-to-br from-konekdin-dark to-indigo-900">
                    <div className="z-10">
                        <h1 className="text-2xl font-bold mb-16">KonekDin</h1>

                        <h2 className="text-4xl font-bold leading-tight max-w-md">
                            Membangun Jembatan Akademik Masa Depan.
                        </h2>

                        <p className="mt-4 text-blue-100 max-w-sm">
                            Bergabunglah dengan ribuan mahasiswa dan mentor
                            profesional dalam ekosistem pembelajaran kolaboratif
                            terbaik.
                        </p>
                    </div>

                    <div className="z-10 flex items-center gap-3">
                        <div className="flex -space-x-2">
                            <img
                                className="w-8 h-8 rounded-full border-2 border-white"
                                src="https://i.pravatar.cc/100?img=1"
                            />
                            <img
                                className="w-8 h-8 rounded-full border-2 border-white"
                                src="https://i.pravatar.cc/100?img=2"
                            />
                            <img
                                className="w-8 h-8 rounded-full border-2 border-white"
                                src="https://i.pravatar.cc/100?img=3"
                            />
                        </div>
                        <span className="bg-green-500 text-xs px-2 py-1 rounded-full">
                            +10K
                        </span>
                    </div>

                    <div className="absolute inset-0 opacity-20 bg-[url('/images/pattern.png')] bg-cover"></div>
                </div>

                {/* RIGHT SIDE */}
                <div className="flex items-center justify-center p-10 bg-gray-50">
                    <div className="w-full max-w-md space-y-6">
                        <div>
                            <h2 className="text-2xl font-semibold text-gray-900">
                                Selamat Datang Kembali
                            </h2>
                            <p className="text-gray-500 text-sm mt-1">
                                Masuk ke akun KonekDin Anda untuk melanjutkan
                                belajar
                            </p>
                        </div>

                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                post(route("login"));
                            }}
                            className="space-y-5"
                        >
                            <div>
                                <label className="text-sm font-medium">
                                    Alamat Email
                                </label>
                                <Input
                                    type="email"
                                    placeholder="nama@email.com"
                                    className="mt-1 h-12 bg-gray-100 border-none focus:ring-2 focus:ring-konekdin-dark"
                                    value={data.email}
                                    onChange={(e) =>
                                        setData("email", e.target.value)
                                    }
                                />
                            </div>

                            <div>
                                <div className="flex justify-between">
                                    <label className="text-sm font-medium">
                                        Kata Sandi
                                    </label>

                                    {/* 🔥 FIX LUPA PASSWORD */}
                                    <Link
                                        href={route("password.request")}
                                        className="text-sm text-teal-600"
                                    >
                                        Lupa Kata Sandi?
                                    </Link>
                                </div>

                                <Input
                                    type="password"
                                    placeholder="••••••••"
                                    className="mt-1 h-12 bg-gray-100 border-none"
                                    value={data.password}
                                    onChange={(e) =>
                                        setData("password", e.target.value)
                                    }
                                />
                            </div>

                            <div className="flex items-center gap-2 text-sm">
                                <Checkbox
                                    id="remember"
                                    onCheckedChange={(val) =>
                                        setData("remember", val)
                                    }
                                />
                                <label htmlFor="remember">Ingat Saya</label>
                            </div>

                            <Button
                                className="w-full h-12 text-lg bg-konekdin-dark hover:bg-indigo-900 shadow-lg"
                                disabled={processing}
                            >
                                Masuk
                            </Button>
                        </form>

                        {/* Divider */}
                        <div className="flex items-center gap-3 text-sm text-gray-400">
                            <div className="flex-1 h-px bg-gray-200"></div>
                            atau masuk dengan
                            <div className="flex-1 h-px bg-gray-200"></div>
                        </div>

                        {/* Google Button */}
                        <button className="w-full h-12 border rounded-lg flex items-center justify-center gap-2 hover:bg-gray-100 transition">
                            <img
                                src="https://www.svgrepo.com/show/475656/google-color.svg"
                                className="w-5"
                            />
                            Masuk dengan Google
                        </button>

                        {/* 🔥 FIX DAFTAR */}
                        <p className="text-sm text-center text-gray-600">
                            Belum punya akun?{" "}
                            <Link
                                href={route("register")}
                                className="text-teal-600 font-semibold"
                            >
                                Daftar Sekarang
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
