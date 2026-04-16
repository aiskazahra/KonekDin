import React from "react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Card, CardContent, CardFooter } from "@/Components/ui/card";
import { Button } from "@/Components/ui/button";
import { Badge } from "@/Components/ui/badge"; // Pastikan sudah install badge: npx shadcn-ui@latest add badge
import { Star, MapPin, BookOpen, Search } from "lucide-react";

const tutors = [
    {
        id: 1,
        name: "Dr. Alsa",
        skill: "Fullstack Web",
        rate: "4.9",
        price: "Rp 150k/jam",
        image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alsa",
    },
    {
        id: 2,
        name: "Angga Tech",
        skill: "Cyber Security",
        rate: "4.8",
        price: "Rp 200k/jam",
        image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Angga",
    },
    {
        id: 3,
        name: "Toriq Design",
        skill: "UI/UX Design",
        rate: "5.0",
        price: "Rp 125k/jam",
        image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Toriq",
    },
];

export default function SearchTutor() {
    return (
        <AuthenticatedLayout>
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">
                        Cari Tutor Terbaik
                    </h2>
                    <p className="text-gray-500 text-sm">
                        Temukan mentor yang sesuai dengan minat belajarmu.
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline">Filter</Button>
                    <Button className="bg-blue-600">Terdekat</Button>
                </div>
            </div>

            {/* Grid List Tutor */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {tutors.map((tutor) => (
                    <Card
                        key={tutor.id}
                        className="overflow-hidden hover:shadow-md transition-shadow"
                    >
                        <div className="h-32 bg-blue-100 flex items-center justify-center">
                            <img
                                src={tutor.image}
                                alt={tutor.name}
                                className="h-24 w-24 rounded-full bg-white border-4 border-white shadow-sm"
                            />
                        </div>
                        <CardContent className="pt-4 text-center">
                            <h3 className="font-bold text-lg">{tutor.name}</h3>
                            <p className="text-blue-600 text-sm font-medium mb-2">
                                {tutor.skill}
                            </p>

                            <div className="flex items-center justify-center gap-4 text-gray-500 text-xs mb-4">
                                <span className="flex items-center gap-1">
                                    <Star
                                        size={14}
                                        className="text-yellow-400 fill-yellow-400"
                                    />{" "}
                                    {tutor.rate}
                                </span>
                                <span className="flex items-center gap-1">
                                    <MapPin size={14} /> Online
                                </span>
                            </div>

                            <div className="bg-gray-50 p-2 rounded-lg">
                                <p className="text-xs text-gray-400">
                                    Harga Mulai
                                </p>
                                <p className="font-bold text-gray-800">
                                    {tutor.price}
                                </p>
                            </div>
                        </CardContent>
                        <CardFooter className="p-4 border-t bg-gray-50/50 flex gap-2">
                            <Button variant="outline" className="flex-1">
                                Detail
                            </Button>
                            <Button className="flex-1 bg-blue-600">
                                Booking
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </AuthenticatedLayout>
    );
}
