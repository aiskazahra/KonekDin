import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/card";
import { BookOpen, Clock, Award, Star } from "lucide-react";

export default function Dashboard() {
    return (
        <AuthenticatedLayout>
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-800">
                    Selamat Datang, Fardiaz! 👋
                </h2>
                <p className="text-gray-500">Semangat belajarnya hari ini.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard
                    title="Kursus Aktif"
                    value="4"
                    icon={<BookOpen className="text-blue-600" />}
                    color="bg-blue-50"
                />
                <StatCard
                    title="Total Jam"
                    value="24h"
                    icon={<Clock className="text-orange-600" />}
                    color="bg-orange-50"
                />
                <StatCard
                    title="Sertifikat"
                    value="2"
                    icon={<Award className="text-purple-600" />}
                    color="bg-purple-50"
                />
                <StatCard
                    title="Poin"
                    value="850"
                    icon={<Star className="text-yellow-600" />}
                    color="bg-yellow-50"
                />
            </div>

            {/* Bagian Bawah: Aktivitas Terakhir / List Kursus */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">
                        Kursus Yang Sedang Dipelajari
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4 text-sm text-gray-500">
                        <p>
                            Belum ada aktivitas baru. Silakan cari tutor atau
                            pilih kursus untuk memulai.
                        </p>
                    </div>
                </CardContent>
            </Card>
        </AuthenticatedLayout>
    );
}

const StatCard = ({ title, value, icon, color }) => (
    <Card className="border-none shadow-sm">
        <CardContent className="flex items-center p-6 gap-4">
            <div className={`p-3 rounded-xl ${color}`}>{icon}</div>
            <div>
                <p className="text-sm font-medium text-gray-500">{title}</p>
                <p className="text-2xl font-bold text-gray-800">{value}</p>
            </div>
        </CardContent>
    </Card>
);
