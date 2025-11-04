"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";

interface ProtectedRouteProps {
    children: React.ReactNode;
    role: string | undefined; // misalnya didapat dari session, cookie, atau context
}

export default function ProtectionPage({ children, role }: ProtectedRouteProps) {
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        // jika user bukan ADMIN dan mencoba akses ke /admin
        if (pathname.startsWith("/admin") && role !== "ADMIN") {
            router.replace("/not-authorized"); // arahkan ke halaman lain
        }
    }, [pathname, role, router]);

    // Jangan render halaman sebelum validasi selesai
    if (pathname.startsWith("/admin") && role !== "ADMIN") {
        return null; // atau tampilkan spinner/loading
    }

    return <>{children}</>;
}
