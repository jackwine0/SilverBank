import { Outlet } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';
import Sidebar from '../components/Sidebar/Sidebar';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';
import './DashboardLayout.css';

const DashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [userData, setUserData] = useState({
    name: '',
    email: '',
    userId: '',
    fullData: null,
    error: null
  });

  // Responsive sidebar
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
      setIsSidebarOpen(window.innerWidth >= 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Auth and data loading
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      try {
        if (!user) {
          window.location.href = '/login';
          return;
        }

        const userDoc = await getDoc(doc(db, "users", user.uid));
        setUserData({
          name: user.displayName || user.email?.split('@')[0] || 'User',
          email: user.email || '',
          userId: user.uid,
          fullData: userDoc.exists() ? userDoc.data() : null,
          error: null
        });
      } catch (error) {
        console.error("Dashboard error:", error);
        setUserData({
          name: '',
          email: '',
          userId: '',
          fullData: null,
          error: error.message
        });
      } finally {
        setIsLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  if (isLoading) {
    return (
      <div className="dashboard-loading">
        <AiOutlineLoading3Quarters className="loading-spinner" size={40} />
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  if (userData.error) {
    return (
      <div className="dashboard-error">
        <h3>Error Loading Dashboard</h3>
        <p>{userData.error}</p>
        <button 
          onClick={() => window.location.reload()}
          className="retry-button"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className={`dashboard-layout ${isMobile ? 'mobile' : 'desktop'}`}>
      <Sidebar
        userName={userData.fullData?.firstName || userData.name}
        userEmail={userData.email}
        isOpen={isSidebarOpen}
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
      />
      
      <main className={`dashboard-main ${isSidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
        <Outlet context={{ userData }} />
      </main>
    </div>
  );
};

export default DashboardLayout;