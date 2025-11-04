export default function NotAuthorized() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-red-50">
            <h1 className="text-3xl font-bold text-red-600 mb-4">Access Denied</h1>
            <p className="text-gray-700">You do not have permission to access this page.</p>
        </div>
    );
}
