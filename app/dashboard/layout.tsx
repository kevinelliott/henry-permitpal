import Link from "next/link"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-100 z-10">
        <div className="p-6 border-b border-gray-100">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <span className="font-bold text-gray-900 text-xl">PermitPal</span>
          </Link>
        </div>
        <nav className="p-4 space-y-1">
          <Link
            href="/dashboard"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-50 text-sm font-medium"
          >
            <span>📋</span> All Permits
          </Link>
          <Link
            href="/dashboard/permits/new"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-50 text-sm font-medium"
          >
            <span>➕</span> New Permit
          </Link>
          <Link
            href="/dashboard/settings"
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-700 hover:bg-gray-50 text-sm font-medium"
          >
            <span>⚙️</span> Settings
          </Link>
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-100 space-y-2">
          <Link
            href="/dashboard/permits/new"
            className="block text-center bg-blue-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            + New Permit
          </Link>
          <Link
            href="/api/v1/auth/signout"
            className="block text-center text-gray-400 text-xs hover:text-gray-600 py-1"
          >
            Sign out
          </Link>
        </div>
      </div>
      {/* Main */}
      <div className="ml-64 min-h-screen">{children}</div>
    </div>
  )
}
