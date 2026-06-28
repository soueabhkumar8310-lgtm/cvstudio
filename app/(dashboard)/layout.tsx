import DashboardSidebar from '@/components/DashboardSidebar'

export const metadata = {
  title: 'CVStudio - Dashboard',
  description: 'Manage your resumes, cover letters, and invoices',
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen bg-zinc-50">
      <DashboardSidebar />
      <main className="flex-1 overflow-x-auto">
        {children}
      </main>
    </div>
  )
}
