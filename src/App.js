import { useState } from 'react';
import LandingPage from './Landing_page/landing_page';
import StudentLogin from './Student_login/student_login';
import FacultyLogin from './Faculty_login/faculty_login';
import CompanyLogin from './Company_login/company_login';
import AdminLogin from './Admin_login/admin_login';

function App() {
  const [studentProfile, setStudentProfile] = useState(null);
  const [facultyProfile, setFacultyProfile] = useState(null);
  const [companyProfile, setCompanyProfile] = useState(null);
  const [adminProfile, setAdminProfile] = useState(null);

  async function handleLoginSuccess(role, profile, authMode) {
    if (role === 'Student') {
      const normalizedPrn = String(profile?.prn || '').trim().toUpperCase();
      setStudentProfile({ ...(profile || {}), prn: normalizedPrn, authMode });
      return;
    }

    if (role === 'Faculty') setFacultyProfile(profile || {});
    if (role === 'Company') {
      setCompanyProfile({
        ...(profile || {}),
        approvalStatus: authMode === 'register' ? 'Pending admin verification' : 'Approved',
      });
    }
    if (role === 'Admin') setAdminProfile(profile || {});
  }

  async function handleStudentRegistration() {
    return { alreadyRegistered: false };
  }

  if (studentProfile) return <StudentLogin initialProfile={studentProfile} onLogout={() => setStudentProfile(null)} />;
  if (facultyProfile) return <FacultyLogin initialProfile={facultyProfile} onLogout={() => setFacultyProfile(null)} />;
  if (companyProfile) return <CompanyLogin initialProfile={companyProfile} onLogout={() => setCompanyProfile(null)} />;
  if (adminProfile) return <AdminLogin initialProfile={adminProfile} onLogout={() => setAdminProfile(null)} />;

  return (
    <LandingPage
      onLoginSuccess={handleLoginSuccess}
      onStudentRegister={handleStudentRegistration}
    />
  );
}

export default App;