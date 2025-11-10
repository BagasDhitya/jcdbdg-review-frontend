import Link from "next/link"

export default function NotFound() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-gray-800 px-4">
            {/* Angka 404 */}
            <h1 className="text-7xl font-extrabold text-slate-700">404</h1>

            {/* Judul dan deskripsi */}
            <h2 className="text-2xl font-semibold mt-4">Page Not Found</h2>
            <p className="text-gray-600 mt-2 text-center max-w-md">
                The page you’re looking for doesn’t exist or may have been moved.
                Please check the URL or return to the homepage.
            </p>

            {/* Tombol kembali */}
            <Link
                href="/"
                className="mt-6 inline-block bg-slate-700 hover:bg-slate-800 text-white font-semibold px-6 py-3 rounded-lg shadow transition-all duration-200"
            >
                Back to Home
            </Link>
        </div>
    )
}
