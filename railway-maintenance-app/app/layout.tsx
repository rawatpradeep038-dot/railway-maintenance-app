import "./globals.css"
import Header from "@/components/Header"
import Sidebar from "@/components/Sidebar"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="flex h-screen">
        <Sidebar />
        <div className="flex flex-col flex-1">
          <Header />
          <main className="p-4 bg-gray-50 flex-1 overflow-auto">
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}
