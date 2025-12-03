import './globals.css'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'

export const metadata = {
  title: "Vehicle Management System",
  description: "Dashboard for VMS"
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100">
        <Header />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 p-6">
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}
