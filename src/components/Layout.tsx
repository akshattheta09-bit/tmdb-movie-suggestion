import { Outlet } from "react-router-dom"
import Header from "./Header.tsx"

const Layout = () => {
  return (
    <div className="relative min-h-screen bg-background text-primary">
      <div className="gradient-overlay pointer-events-none fixed inset-0 -z-10 opacity-90" aria-hidden />
      <Header />
      <main className="px-4 pb-10 pt-6 md:px-8 lg:px-12">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
