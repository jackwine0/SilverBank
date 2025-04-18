// layouts/DashboardLayout.jsx
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'

const DashboardLayout = () => {
  return (
    <div className="flex h-screen ">
      <Sidebar /> {/* Your sidebar component */}
      <main className="flex-1 overflow-y-auto p-6">
        <Outlet /> {/* This renders child routes (e.g., Dashboard) */}
      </main>
    </div>
  )
}

export default DashboardLayout