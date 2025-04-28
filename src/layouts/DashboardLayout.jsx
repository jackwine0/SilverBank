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

  // Handle responsive sidebar
  useEffect(() => {
    const checkMobile = () => {
      const mobileBreakpoint = 768;
      const isMobileView = window.innerWidth < mobileBreakpoint;
      setIsMobile(isMobileView);
      setIsSidebarOpen(!isMobileView);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Fetch and monitor auth state and user data in one effect
  useEffect(() => {
    setIsLoading(true);
    
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      try {
        if (user) {
          // Basic auth data
          const basicUserData = {
            name: user.displayName || user.email?.split('@')[0] || 'User',
            email: user.email || '',
            userId: user.uid,
            fullData: null,
            error: null
          };
          
          // Fetch additional user data from Firestore
          try {
            const userDoc = await getDoc(doc(db, "users", user.uid));
            if (userDoc.exists()) {
              basicUserData.fullData = userDoc.data();
            }
          } catch (firestoreError) {
            console.error("Error fetching user data:", firestoreError);
            basicUserData.error = "Could not load complete user profile";
          }
          
          setUserData(basicUserData);
        } else {
          // No authenticated user, redirect
          window.location.href = '/login';
        }
      } catch (error) {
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

    return () => unsubscribe();
  }, []);

  const toggleSidebar = () => {
    setIsSidebarOpen(prev => !prev);
  };

  if (isLoading) {
    return (
      <div className="dashboard-loading">
        <AiOutlineLoading3Quarters 
          className="loading-spinner" 
          size={40} 
          aria-label="Loading"
        />
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  if (userData.error && !userData.fullData) {
    return (
      <div className="dashboard-error">
        <h3>Authentication Error</h3>
        <p>{userData.error}</p>
        <button 
          className="retry-button"
          onClick={() => window.location.reload()}
          aria-label="Retry loading dashboard"
        >
          Try Again
        </button>
      </div>
    );
  }

  // Only render the full UI when everything is loaded
  return (
    <div className={`dashboard-layout ${isMobile ? 'mobile' : 'desktop'}`}>
      <Sidebar 
        userName={userData.fullData?.firstName 
          ? `${userData.fullData.firstName} ${userData.fullData.lastName || ''}`.trim() 
          : userData.name}
        userEmail={userData.email}
        isOpen={isSidebarOpen}
        isMobile={isMobile}
        toggleSidebar={toggleSidebar}
      />
      
      <main 
        className={`dashboard-main ${isSidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}
        aria-live="polite"
      >
        <Outlet context={{ 
          toggleSidebar,
          userData: {
            ...userData,
            fullData: userData.fullData || {}
          }
        }} />
      </main>
    </div>
  );
};

export default DashboardLayout;