import { useForm, Link } from "@inertiajs/react";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";

export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6 font-sans">
            <div className="w-full max-w-6xl bg-white rounded-2xl shadow-xl overflow-hidden grid lg:grid-cols-2">
                {/* LEFT SIDE (SAMA PERSIS LOGIN) */}
                <div className="hidden lg:flex flex-col justify-between p-12 text-white relative bg-gradient-to-br from-konekdin-dark to-indigo-900">
                    <div className="z-10">
                        <h1 className="text-2xl font-bold mb-16">KonekDin</h1>

                        <h2 className="text-4xl font-bold leading-tight max-w-md">
                            Bergabung & Mulai Perjalananmu.
                        </h2>

                        <p className="mt-4 text-blue-100 max-w-sm">
                            Daftarkan akunmu dan mulai terhubung dengan mentor
                            serta komunitas akademik terbaik.
                        </p>
                    </div>

                    <div className="z-10 flex items-center gap-3">
                        <div className="flex -space-x-2">
                            <img
                                className="w-8 h-8 rounded-full border-2 border-white"
                                src="https://i.pravatar.cc/100?img=4"
                            />
                            <img
                                className="w-8 h-8 rounded-full border-2 border-white"
                                src="https://i.pravatar.cc/100?img=5"
                            />
                            <img
                                className="w-8 h-8 rounded-full border-2 border-white"
                                src="https://i.pravatar.cc/100?img=6"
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
                                Buat Akun Baru
                            </h2>
                            <p className="text-gray-500 text-sm mt-1">
                                Isi data di bawah untuk memulai
                            </p>
                        </div>

                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                post(route("register"));
                            }}
                            className="space-y-5"
                        >
                            {/* NAME */}
                            <div>
                                <label className="text-sm font-medium">
                                    Nama
                                </label>
                                <Input
                                    type="text"
                                    className="mt-1 h-12 bg-gray-100 border-none"
                                    value={data.name}
                                    onChange={(e) =>
                                        setData("name", e.target.value)
                                    }
                                />
                                {errors.name && (
                                    <p className="text-red-500 text-sm mt-1">
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            {/* EMAIL */}
                            <div>
                                <label className="text-sm font-medium">
                                    Email
                                </label>
                                <Input
                                    type="email"
                                    className="mt-1 h-12 bg-gray-100 border-none"
                                    value={data.email}
                                    onChange={(e) =>
                                        setData("email", e.target.value)
                                    }
                                />
                                {errors.email && (
                                    <p className="text-red-500 text-sm mt-1">
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            {/* PASSWORD */}
                            <div>
                                <label className="text-sm font-medium">
                                    Password
                                </label>
                                <Input
                                    type="password"
                                    className="mt-1 h-12 bg-gray-100 border-none"
                                    value={data.password}
                                    onChange={(e) =>
                                        setData("password", e.target.value)
                                    }
                                />
                                {errors.password && (
                                    <p className="text-red-500 text-sm mt-1">
                                        {errors.password}
                                    </p>
                                )}
                            </div>

                            {/* CONFIRM PASSWORD */}
                            <div>
                                <label className="text-sm font-medium">
                                    Konfirmasi Password
                                </label>
                                <Input
                                    type="password"
                                    className="mt-1 h-12 bg-gray-100 border-none"
                                    value={data.password_confirmation}
                                    onChange={(e) =>
                                        setData(
                                            "password_confirmation",
                                            e.target.value,
                                        )
                                    }
                                />
                            </div>

                            <Button
                                className="w-full h-12 text-lg bg-konekdin-dark hover:bg-indigo-900 shadow-lg"
                                disabled={processing}
                            >
                                Daftar
                            </Button>
                        </form>

                        {/* LOGIN LINK */}
                        <p className="text-sm text-center text-gray-600">
                            Sudah punya akun?{" "}
                            <Link
                                href={route("login")}
                                className="text-teal-600 font-semibold"
                            >
                                Masuk
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
