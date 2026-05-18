import './App.css';
import { Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom';
import Admin from './components/Admin';
import Student from './components/Student';
import Staff from './components/Staff';
import Login from './components/Login';
import ViewScheduleStaff from './components/ViewScheduleStaff';
import AdminMenu from './components/AdminMenu';
import AdminFeedback from './components/AdminFeedback';
import StaffFeedback from './components/StaffFeedback';
import AdminInventory from './components/AdminInventory';
import AdminNotifications from './components/AdminNotifications';
import UserManagement from './components/UserManagement';
import MenuAdmin from './components/MenuAdmin';
import InventoryReports from './components/InventoryReports';
import StudentUsers from './components/StudentUsers';
import AdminViewUsers from './components/AdminViewUsers';
import StaffNotifications from './components/StaffNotifications';

import Home from './components/Home';
import AboutUs from './components/AboutUs';
import Contact from './components/Contact';
import { AuthProvider, useAuth } from './components/AuthContext';
import { DataProvider, useData } from './components/DataContext';
import StudentMenu from './components/StudentMenu';
import StudentFeedback from './components/StudentFeedback';
import StudentProfile from './components/StudentProfile';
import StudentHistory from './components/StudentHistory';
import LostId from './components/LostId';
import EnrollUser from './components/EnrollUser';
import Attendance from './components/Attendance';
import WorkerSchedule from './components/WorkerSchedule';
import AdminUserManager from './components/AdminUserManager';
import StaffRegistration from './components/StaffRegistration';
import CafeteriaRules from './components/CafeteriaRules';
import SRS from './components/AdminSrsDocs';
import { useState, useEffect, createContext, useContext } from 'react';

// Language Context
const LanguageContext = createContext();
export const useLanguage = () => useContext(LanguageContext);

// Theme Context
const ThemeContext = createContext();
export const useTheme = () => useContext(ThemeContext);

// Translations
const translations = {
  en: {
    university: "wellcome to Mekdela Amba University",
    cafeteriaSystem: "Cafeteria Menu & Feedback System",
    home: "Home",
    about: "About Us",
    contact: "Contact",
    login: "Login",
    register: "Register",
    adminDashboard: "Admin Dashboard",
    studentPortal: "Student Portal",
    staffPortal: "Staff Portal",
    viewMenu: "View Menu",
    submitFeedback: "Submit Feedback",
    logout: "Logout",
    adminWelcome: "Welcome to Admin Dashboard.",
    studentWelcome: "Welcome to Student Portal.",
    staffWelcome: "Welcome to Staff Portal.",
    cafeteriaRules: "Cafeteria Rules",
    footer: "2026 Mekdela Amba University - Cafeteria Management System | All Rights Reserved developed by tadele 0974213404,bekele 0986481821,faben 0987711772",
    light: "Light",
    dark: "Dark",
    language: "Language"
  },
  am: {
    university: "እንኳን ደህና መጡ መቅደላ አምባ ዩኒቨርሲቲ",
    cafeteriaSystem: "ካፊቴሪያ ምናሌ እና አስተያየት ስርዓት",
    home: "መነሻ",
    about: "ስለ እኛ",
    contact: "አግኙን",
    login: "ግባ",
    register: "ተመዝገብ",
    adminDashboard: "አስተዳዳሪ ዳሽቦርድ",
    studentPortal: "ተማሪ ፖርታል",
    staffPortal: "ሰራተኛ ፖርታል",
    viewMenu: "ምናሌ ተመልከት",
    submitFeedback: "አስተያየት ስጥ",
    logout: "ውጣ",
    adminWelcome: "እንኳን ወደ አስተዳዳሪ ዳሽቦርድ በደህና መጡ።",
    studentWelcome: "እንኳን ወደ ተማሪ ፖርታል በደህና መጡ።",
    staffWelcome: "እንኳን ወደ ሰራተኛ ፖርታል በደህና መጡ።",
    cafeteriaRules: "ካፊቴሪያ ደንቦች",
    footer: "© 2024 መቅደላ አምባ ዩኒቨርሲቲ - ካፊቴሪያ አስተዳደር ስርዓት | ሁሉም መብቶች ተጠብቀዋል",
    light: "ብርሃን",
    dark: "ጨለማ",
    language: "ቋንቋ"
  }
};

function AppContent() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { menu, setMenu, feedback, setFeedback, notifications, setNotifications, inventory, setInventory } = useData();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [ethiopianTime, setEthiopianTime] = useState('');
  
  const [language, setLanguage] = useState(() => localStorage.getItem('language') || 'en');
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');

  const t = translations[language] || translations.en;

  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);
      const ethiopiaTime = new Date(now.getTime() + (3 * 60 * 60 * 1000));
      setEthiopianTime(ethiopiaTime.toLocaleTimeString(language === 'en' ? 'en-US' : 'am-ET', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      }));
    }, 1000);
    return () => clearInterval(timer);
  }, [language]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const toggleLanguage = () => setLanguage(prev => prev === 'en' ? 'am' : 'en');
  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const themeStyles = {
    light: {
      headerBg: 'linear-gradient(135deg, rgb(25, 55, 95) 0%, rgb(35, 80, 135) 50%, rgb(25, 55, 95) 100%)',
      headerText: 'rgb(255, 255, 255)',
      footerBg: 'rgb(20, 50, 80)',
      footerText: 'rgb(200, 220, 255)',
      mainBg: 'rgb(240, 245, 255)',
      mainText: 'rgb(25, 55, 95)',
      cardBg: 'rgb(255, 255, 255)',
      cardBorder: 'rgb(180, 210, 240)',
      cardShadow: '0 4px 12px rgba(0, 0, 100, 0.1)',
      sidebarBg: '#ffffff',
      sidebarHover: '#e0e7ff'
    },
    dark: {
      headerBg: 'linear-gradient(135deg, rgb(15, 35, 55) 0%, rgb(25, 55, 85) 50%, rgb(15, 35, 55) 100%)',
      headerText: 'rgb(220, 232, 255)',
      footerBg: 'rgb(10, 25, 45)',
      footerText: 'rgb(180, 150, 220)',
      mainBg: 'rgb(20, 30, 45)',
      mainText: 'rgb(200, 220, 245)',
      cardBg: 'rgb(30, 45, 65)',
      cardBorder: 'rgb(50, 70, 95)',
      cardShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
      sidebarBg: '#1e293b',
      sidebarHover: '#334155'
    }
  };

  const currentTheme = themeStyles[theme];

  const SharedHeader = (
    <header className="site-header" style={{
      background: 'var(--mau-blue)',
      color: 'white',
      padding: '0.75rem 0',
      borderBottom: '3px solid #ffdd57',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '10px',
      width: '100vw',
      left: 0,
      right: 0
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        <div aria-hidden="true" style={{ width: 50, height: 50, borderRadius: '50%', border: '2px solid #ffdd57', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
          <img src="https://upload.wikimedia.org/wikipedia/en/thumb/3/31/Mekdela_Amba_University_logo.jpg/250px-Mekdela_Amba_University_logo.jpg" alt="MAU Logo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div>
          <h1 style={{ margin: 0, fontSize: "1.6rem", fontWeight: 800, letterSpacing: '0.25px', textShadow: '0 1px 2px rgba(0,0,0,0.25)' }}>{t.university}</h1>
          <p style={{ margin: 0, fontSize: "1.15rem", color: '#ffffff', opacity: 0.98, fontWeight: 600 }}>{t.cafeteriaSystem}</p>
        </div>
      </div>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ fontSize: '1rem', textAlign: 'right', color: '#ffffff', fontFamily: 'monospace', fontWeight: 600 }}>
          <div>{currentTime.toLocaleTimeString()}</div>
          <div>🇪🇹 {ethiopianTime}</div>
        </div>
        
        {!user && (
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <Link to="/home" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold', padding: '4px 8px', borderRadius: '20px', transition: 'background 0.2s' }} onMouseEnter={e => e.target.style.background = 'rgba(255,255,255,0.2)'} onMouseLeave={e => e.target.style.background = 'transparent'}>🏠 {t.home}</Link>
            <Link to="/about" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold', padding: '4px 8px', borderRadius: '20px', transition: 'background 0.2s' }} onMouseEnter={e => e.target.style.background = 'rgba(255,255,255,0.2)'} onMouseLeave={e => e.target.style.background = 'transparent'}>📖 {t.about}</Link>
            <Link to="/contact" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold', padding: '4px 8px', borderRadius: '20px', transition: 'background 0.2s' }} onMouseEnter={e => e.target.style.background = 'rgba(255,255,255,0.2)'} onMouseLeave={e => e.target.style.background = 'transparent'}>📞 {t.contact}</Link>
          </div>
        )}
        {user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 44, height: 44, borderRadius: '50%', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fff', border: '2px solid rgba(255,255,255,0.15)', flexShrink: 0 }}>
              {user.avatar ? (
                <img src={user.avatar} alt="avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <div style={{ fontWeight: 800, color: '#0696c7', fontSize: '1rem' }}>{(user.username || 'U').split(' ').map(n => n[0]).join('').slice(0,2).toUpperCase()}</div>
              )}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', color: 'white', lineHeight: 1 }}>
              <div style={{ fontWeight: 700 }}>{user.username}</div>
              <div style={{ fontSize: '0.75rem', opacity: 0.95, textTransform: 'capitalize' }}>{user.role}</div>
            </div>
            <button onClick={handleLogout} style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer', fontWeight: 700, padding: '6px 8px' }}>Logout</button>
          </div>
        ) : (
          <Link to="/login" style={{ background: '#ffdd57', color: 'var(--mau-blue)', textDecoration: 'none', padding: '6px 12px', borderRadius: 20, fontWeight: 'bold', transition: '0.2s' }} onMouseEnter={e => e.target.style.background = '#ffc107'} onMouseLeave={e => e.target.style.background = '#ffdd57'}>🔐 {t.login}</Link>
        )}
        <button onClick={toggleLanguage} style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid #ffdd57', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer', color: 'white' }}>{language === 'en' ? 'አማ' : 'EN'}</button>
        <button onClick={toggleTheme} style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid #ffdd57', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer', color: 'white' }}>{theme === 'light' ? '🌙' : '☀️'}</button>
      </div>
    </header>
  );

  const SharedFooter = (
    <footer className="site-footer" style={{ marginTop: '40px', fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial', textShadow: '0 1px 2px rgba(0,0,0,0.28)', backgroundColor: currentTheme.footerBg, color: currentTheme.footerText, padding: '20px', textAlign: 'center' }}>
      <div style={{ width: '100%', padding: '0 16px' }}>{t.footer}</div>
    </footer>
  );

  if (!user) {
    return (
      <>
        {SharedHeader}
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        {SharedFooter}
      </>
    );
  }

  return (
    <div className="App" style={{ backgroundColor: currentTheme.mainBg, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {SharedHeader}
      <div style={{ display: 'flex', flex: 1 }}>
        <aside style={{
          width: '280px',
          backgroundColor: currentTheme.sidebarBg,
          borderRight: `1px solid ${currentTheme.cardBorder}`,
          display: 'flex',
          flexDirection: 'column',
          minHeight: 'calc(100vh - 80px)'
        }}>
          <div style={{ padding: '20px', borderBottom: `1px solid ${currentTheme.cardBorder}`, textAlign: 'center' }}>
            <div style={{
              background: 'linear-gradient(135deg, var(--mau-blue), var(--mau-sky))',
              color: 'white',
              padding: '15px',
              borderRadius: '12px'
            }}>
              <div style={{ fontSize: '1.8rem' }}>👤</div>
              <div style={{ fontWeight: 'bold', marginTop: '5px' }}>{user.username}</div>
              <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', opacity: 0.9 }}>{user.role}</div>
            </div>
          </div>

          <nav style={{ flex: 1, padding: '10px 0' }}>
            {user.role === 'admin' && (
              <>
                <Link to="/admin" style={navLinkStyle(currentTheme)}>👨‍💼 Admin Dashboard</Link>
                <Link to="/admin/menu" style={navLinkStyle(currentTheme)}> Menu Management</Link>
                <Link to="/admin/feedback" style={navLinkStyle(currentTheme)}> Feedback</Link>
                <Link to="/admin/inventory" style={navLinkStyle(currentTheme)}> Inventory</Link>
                <Link to="/admin/notifications" style={navLinkStyle(currentTheme)}> Notifications</Link>
                <Link to="/admin/users" style={navLinkStyle(currentTheme)}>👥 Users</Link>
                <Link to="/admin/viewusers" style={navLinkStyle(currentTheme)}> View Users</Link>
                <Link to="/admin/reports" style={navLinkStyle(currentTheme)}> Reports</Link>
                <Link to="/admin/srs" style={navLinkStyle(currentTheme)}> SRS Docs</Link>
                <Link to="/admin/fasting" style={navLinkStyle(currentTheme)}> Fasting Enrollment</Link>
                <Link to="/admin/attendance" style={navLinkStyle(currentTheme)}> Attendance</Link>
                <Link to="/admin/worker-schedule" style={navLinkStyle(currentTheme)}>Worker Schedule</Link>
                <Link to="/admin/AdminUserManager" style={navLinkStyle(currentTheme)}> Admin Manager</Link>
                <Link to="/admin/StaffRegistration" style={navLinkStyle(currentTheme)}> Staff Registration</Link>
                <Link to="/admin/cafeteria-rules" style={navLinkStyle(currentTheme)}>Cafeteria Rules</Link>
              </>
            )}
            
            {user.role === 'student' && (
              <>
                <Link to="/student/profile" style={navLinkStyle(currentTheme)}>👤 Profile</Link>
                <Link to="/student/history" style={navLinkStyle(currentTheme)}> History</Link>
                <Link to="/student/menu" style={navLinkStyle(currentTheme)}> View Menu</Link>
                <Link to="/student/lostid" style={navLinkStyle(currentTheme)}> Report Lost ID</Link>
                <Link to="/student/feedback" style={navLinkStyle(currentTheme)}> Submit Feedback</Link>
                <Link to="/student/cafeteria-rules" style={navLinkStyle(currentTheme)}> Cafeteria Rules</Link>
              </>
            )}
            
            {user.role === 'staff' && (
              <>
                <Link to="/staff/notifications" style={navLinkStyle(currentTheme)}> Notifications</Link>
                <Link to="/staff/feedback" style={navLinkStyle(currentTheme)}> Feedback</Link>
                <Link to="/staff/users" style={navLinkStyle(currentTheme)}>👥 View Users</Link>
                <Link to="/staff/schedule" style={navLinkStyle(currentTheme)}> View Schedule</Link>
                <Link to="/staff/cafeteria-rules" style={navLinkStyle(currentTheme)}> Cafeteria Rules</Link>
              </>
            )}
          </nav>
        </aside>

        <main style={{ flex: 1, padding: '30px', overflowY: 'auto', backgroundColor: currentTheme.mainBg }}>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={<Navigate to={user.role === 'admin' ? '/admin' : user.role === 'student' ? '/student' : '/staff'} />} />
            <Route path="/home" element={<Home />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<Contact />} />
            
            <Route path="/admin" element={<Admin />}>
              <Route index element={<div style={{ padding: '40px', textAlign: 'center', backgroundColor: currentTheme.cardBg, borderRadius: '12px', boxShadow: currentTheme.cardShadow }}><h2>{t.adminWelcome}</h2></div>} />
            </Route>
            <Route path="/admin/menu" element={<AdminMenu menu={menu} setMenu={setMenu} />} />
            <Route path="/admin/feedback" element={<AdminFeedback feedback={feedback} />} />
            <Route path="/admin/inventory" element={<AdminInventory inventory={inventory} setInventory={setInventory} />} />
            <Route path="/admin/notifications" element={<AdminNotifications notifications={notifications} setNotifications={setNotifications} />} />
            <Route path="/admin/users" element={<UserManagement />} />
            <Route path="/admin/viewusers" element={<AdminViewUsers />} />
            <Route path="/admin/menuadmin" element={<MenuAdmin />} />
            <Route path="/admin/reports" element={<InventoryReports />} />
            <Route path="/admin/srs" element={<SRS />} />
            <Route path="/admin/fasting" element={<EnrollUser />} />
            <Route path="/admin/attendance" element={<Attendance />} />
            <Route path="/admin/worker-schedule" element={<WorkerSchedule />} />
            <Route path="/admin/AdminUserManager" element={<AdminUserManager />} />
            <Route path="/admin/StaffRegistration" element={<StaffRegistration />} />
            <Route path="/admin/cafeteria-rules" element={<CafeteriaRules />} />
            
            {/* Student routes - FULLY FUNCTIONAL */}
            <Route path="/student" element={<Student />}>
              <Route index element={<div style={{ padding: '40px', textAlign: 'center', backgroundColor: currentTheme.cardBg, borderRadius: '12px', boxShadow: currentTheme.cardShadow }}><h2>{t.studentWelcome}</h2><p>Select from the left menu.</p></div>} />
              <Route path="profile" element={<StudentProfile />} />
              <Route path="history" element={<StudentHistory />} />
              <Route path="menu" element={<StudentMenu menu={menu} setMenu={setMenu} />} />
              <Route path="lostid" element={<LostId />} />
              <Route path="feedback" element={<StudentFeedback feedback={feedback} setFeedback={setFeedback} />} />
              <Route path="cafeteria-rules" element={<CafeteriaRules />} />
            </Route>
            
            <Route path="/staff" element={<Staff />}>
              <Route index element={<div style={{ padding: '40px', textAlign: 'center', backgroundColor: currentTheme.cardBg, borderRadius: '12px', boxShadow: currentTheme.cardShadow }}><h2>{t.staffWelcome}</h2></div>} />
            </Route>
            <Route path="/staff/notifications" element={<StaffNotifications notifications={notifications} setNotifications={setNotifications} />} />
            <Route path="/staff/users" element={<StudentUsers />} />
            <Route path="/staff/users/:id" element={<StudentUsers />} />
            <Route path="/staff/feedback" element={<StaffFeedback />} />
            <Route path="/staff/cafeteria-rules" element={<CafeteriaRules />} />
            <Route path="/staff/schedule" element={<ViewScheduleStaff />} />
            
            <Route path="*" element={<Navigate to="/dashboard" />} />
          </Routes>
        </main>
      </div>
      {SharedFooter}
    </div>
  );
}

const navLinkStyle = (currentTheme) => ({
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  padding: '12px 20px',
  textDecoration: 'none',
  color: currentTheme.mainText,
  borderLeft: '3px solid transparent',
  transition: 'all 0.2s ease'
});

function App() {
  const [language, setLanguage] = useState(() => localStorage.getItem('language') || 'en');
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      <ThemeContext.Provider value={{ theme, setTheme }}>
        <DataProvider>
          <AuthProvider>
            <AppContent />
          </AuthProvider>
        </DataProvider>
      </ThemeContext.Provider>
    </LanguageContext.Provider>
  );
}

export default App;