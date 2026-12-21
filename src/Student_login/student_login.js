import React, { useEffect, useState } from 'react';
import StudentProfile from './student_profile_field';
import StudentResumeSection from './student_resume_section';
import { fetchstudentData, updatestudentData } from './studentDataApi';
import './student_login.css';

const SECTIONS = [
    { id: 'overview', label: 'Dashboard', number: '01' },
    { id: 'profile', label: 'My Profile', number: '02' },
    { id: 'resume', label: 'Upload Resume', number: '03' },
    { id: 'internships', label: 'Available Internships', number: '04' },
    { id: 'jobs', label: 'Available Jobs', number: '05' },
    { id: 'applications', label: 'My Applications', number: '06' },
    { id: 'interviews', label: 'Interview Schedule', number: '07' },
    { id: 'selected', label: 'Selected Opportunities', number: '08' },
    { id: 'certificates', label: 'Internship Certificates', number: '09' },
];

function StudentLogin({ initialProfile = {}, onLogout }) {
    const [activeSection, setActiveSection] = useState('overview');
    const [menuOpen, setMenuOpen] = useState(false);

    const [student, setStudent] = useState({
        photo: initialProfile.photo || '',
        fullName: initialProfile.fullName || '',
        prn: initialProfile.prn || '',
        email: initialProfile.email || '',
        phone: '',
        faculty: '',
        department: '',
        course: '',
        academicYear: '',
        cgpa: '',
        skills: '',
        bio: '',
        resume: '',
        isVerified: false,
    });

    const [opportunities] = useState([]);
    const [applications] = useState([]);
    const [announcements] = useState([]);

    useEffect(() => {
        const prn = String(initialProfile.prn || '')
            .trim()
            .toUpperCase();
        if (!prn) return;

        fetchstudentData(prn)
            .then((data) => {
                const record = data?.student || data;
                if (!record) return;

                setStudent((prev) => ({
                    ...prev,
                    photo: typeof record.photo === 'string' ? record.photo.trim() : '',
                    fullName: record.fullName || prev.fullName,
                    prn: record.prn || prev.prn,
                    email: record.email || prev.email,
                    phone: record.phone || prev.phone,
                    faculty: record.faculty || prev.faculty,
                    department: record.department || prev.department,
                    course: record.course || prev.course,
                    academicYear: record.academicYear || prev.academicYear,
                    cgpa: record.cgpa ?? prev.cgpa,
                    skills: Array.isArray(record.skills) ? record.skills.join(', ') : record.skills ?? prev.skills,
                    bio: record.bio || record.careerObjective || prev.bio || '',
                    resume: record.resume || record.resumeName || prev.resume || '',
                    resumeName: record.resumeName || record.resume || prev.resumeName || '',
                    resumeDataUrl: record.resumeDataUrl || prev.resumeDataUrl || '',
                    resumeSize: record.resumeSize || prev.resumeSize || '',
                    resumeType: record.resumeType || prev.resumeType || '',
                    resumeUpdatedAt: record.resumeUpdatedAt || prev.resumeUpdatedAt || '',
                    isVerified: Boolean(record.verified ?? record.isVerified),
                    updatedAt: record.updatedAt || prev.updatedAt || '',
                }));
            })
            .catch((err) => {
                console.error(err.message);
            });
    }, [initialProfile.prn]);

    async function handleSaveProfile(updatedStudent) {
        const saved = await updatestudentData(updatedStudent.prn, updatedStudent);
        const record = saved?.student || saved;
        if (!record) return;

        setStudent((prev) => ({
            ...prev,
            cgpa: record.cgpa ?? prev.cgpa,
            skills: Array.isArray(record.skills) ? record.skills.join(', ') : record.skills ?? prev.skills,
            bio: record.bio || prev.bio,
            resume: record.resumeName || record.resume || prev.resume,
            resumeDataUrl: record.resumeDataUrl || prev.resumeDataUrl || '',
            updatedAt: record.updatedAt || new Date().toISOString(),
            resumeFile: null,
        }));
    }

    function openSection(sectionId) {
        setActiveSection(sectionId);
        setMenuOpen(false);
    }

    const filledFields = [
        student.fullName,
        student.email,
        student.phone,
        student.department,
        student.course,
        student.academicYear,
        student.cgpa,
        student.resume,
    ].filter(Boolean).length;

    const completion = Math.round((filledFields / 8) * 100);
    const currentTitle = SECTIONS.find((s) => s.id === activeSection)?.label || 'Dashboard';
    const firstName = student.fullName.trim().split(/\s+/)[0] || student.prn || 'Student';

    return (
        <div className="student-dashboard">
            <aside className="student-sidebar">
                <div className="student-sidebar-header">
                    <a
                        className="student-brand"
                        href="#student-dashboard"
                        onClick={(e) => {
                            e.preventDefault();
                            openSection('overview');
                        }}
                    >
                        <span className="student-brand-mark">
                            <img src="/Image/logo.jpg" alt="PDEA Logo" className="student-brand-logo" />
                        </span>
                        <span className="student-brand-text">
                            <span className="student-brand-title">
                                <strong>OJT PORTAL</strong>
                                <span className="student-role-chip">STUDENT DASHBOARD</span>
                            </span>
                        </span>
                    </a>

                    <button
                        type="button"
                        className="student-mobile-menu-toggle"
                        aria-label="Toggle student navigation"
                        aria-expanded={menuOpen}
                        onClick={() => setMenuOpen((prev) => !prev)}
                    >
                        <span className="student-hamburger-line" />
                        <span className="student-hamburger-line" />
                        <span className="student-hamburger-line" />
                    </button>
                </div>

                <div className="student-sidebar-label">STUDENT MENU</div>
                <nav className={`student-side-nav${menuOpen ? ' is-open' : ''}`} aria-label="Student dashboard">
                    {SECTIONS.map((section) => (
                        <button
                            type="button"
                            key={section.id}
                            className={`student-nav-item${activeSection === section.id ? ' active' : ''}`}
                            onClick={() => openSection(section.id)}
                        >
                            <span className="student-nav-number">{section.number}</span>
                            <span>{section.label}</span>
                        </button>
                    ))}
                </nav>

                <div className="student-sidebar-footer">
                    <strong>Prof. Ramkrishna More College, Akurdi</strong>
                </div>
            </aside>

            <div className="student-main">
                <header className="student-topbar">
                    <div className="student-topbar-heading">
                        <div className="student-topbar-breadcrumb">
                            <span>Prof. Ramkrishna More College</span>
                        </div>
                        <strong>{currentTitle}</strong>
                    </div>

                    <div className="student-account">
                        <div className="student-account-chip">
                            <span className="student-avatar">
                                {student.photo ? (
                                    <img src={student.photo} alt={firstName} />
                                ) : (
                                    firstName.slice(0, 1).toUpperCase()
                                )}
                            </span>
                            <div className="student-account-meta">
                                <span className="student-account-name">{student.fullName || firstName}</span>
                                <small>PRN: {student.prn || '—'}</small>
                            </div>
                        </div>

                        <button
                            type="button"
                            className="student-logout-button"
                            onClick={onLogout}
                            title="Sign out of Student Portal"
                        >
                            <span>Log out</span>
                        </button>
                    </div>
                </header>

                <main className="student-content">
                    {activeSection === 'overview' && (
                        <>
                            <section className="student-welcome">
                                <div className="student-welcome-main">
                                    <span className="student-eyebrow">STUDENT CAREER PORTAL</span>
                                    <h2>Welcome back, {firstName}</h2>
                                    <p>
                                        {[student.course, student.department, student.academicYear]
                                            .filter(Boolean)
                                            .join(' · ') || 'Complete your academic profile to unlock OJT & placement roles'}
                                    </p>

                                    <div className="student-hero-chips">
                                        <span className={`student-verify-badge ${student.isVerified ? 'verified' : 'pending'}`}>
                                            {student.isVerified ? '✓ Profile Verified' : '● Verification Pending'}
                                        </span>
                                    </div>
                                </div>

                                <div className="student-welcome-actions">
                                    <button
                                        type="button"
                                        className="student-secondary-button"
                                        onClick={() => openSection('profile')}
                                    >
                                        <span>My profile</span>
                                    </button>

                                    <button
                                        type="button"
                                        className="student-primary-button"
                                        onClick={() => openSection('internships')}
                                    >
                                        <span>Browse internships</span>
                                    </button>
                                </div>
                            </section>

                            <section className="student-metrics" aria-label="Student dashboard key metrics">
                                <article className="metric-card-accent-navy" onClick={() => openSection('profile')}>
                                    <div className="metric-card-top">
                                        <span>Profile Readiness</span>
                                        <span className="metric-tag">{completion === 100 ? 'Complete' : 'Update'}</span>
                                    </div>
                                    <strong>{completion}%</strong>
                                    <div className="metric-mini-bar" aria-hidden="true">
                                        <div style={{ width: `${completion}%` }} />
                                    </div>
                                </article>

                                <article className="metric-card-accent-blue" onClick={() => openSection('internships')}>
                                    <div className="metric-card-top">
                                        <span>Open Internship</span>
                                        <span className="metric-tag">Live</span>
                                    </div>
                                    <strong>{opportunities.length}</strong>
                                    <span>Total Open Internship</span>
                                </article>

                                <article className="metric-card-accent-green" onClick={() => openSection('applications')}>
                                    <div className="metric-card-top">
                                        <span>My Applications</span>
                                        <span className="metric-tag">Submitted</span>
                                    </div>
                                    <strong>{applications.length}</strong>
                                    <small>Total applied roles</small>
                                </article>

                                <article className="metric-card-accent-burgundy">
                                    <div className="metric-card-top">
                                        <span>Open Jobs</span>
                                        <span className="metric-tag">Live</span>
                                    </div>
                                    <strong>{announcements.length}</strong>
                                    <small>Placement cell updates</small>
                                </article>

                                <article className="metric-card-accent-blue" onClick={() => openSection('interviews')}>
                                    <div className="metric-card-top">
                                        <span>Interviews</span>
                                        <span className="metric-tag">Schedule</span>
                                    </div>
                                    <strong>{applications.filter((app) => app.status === 'interview').length}</strong>
                                    <small>Upcoming rounds</small>
                                </article>

                                <article className="metric-card-accent-green" onClick={() => openSection('selected')}>
                                    <div className="metric-card-top">
                                        <span>Selected Offers</span>
                                        <span className="metric-tag">Offers</span>
                                    </div>
                                    <strong>{applications.filter((app) => app.status === 'selected').length}</strong>
                                    <small>Confirmed selections</small>
                                </article>

                                <article className="metric-card-accent-navy" onClick={() => openSection('applications')}>
                                    <div className="metric-card-top">
                                        <span>Shortlisted</span>
                                        <span className="metric-tag">Stage</span>
                                    </div>
                                    <strong>{applications.filter((app) => app.status === 'shortlisted').length}</strong>
                                    <small>Total shortlisted</small>
                                </article>

                                <article className="metric-card-accent-burgundy" onClick={() => openSection('certificates')}>
                                    <div className="metric-card-top">
                                        <span>Certificates</span>
                                        <span className="metric-tag">OJT</span>
                                    </div>
                                    <strong>
                                        {applications.filter((app) => app.certificateUrl || app.status === 'completed').length}
                                    </strong>
                                    <small>Issued completion letters</small>
                                </article>
                            </section>
                        </>
                    )}

                    {activeSection === 'profile' && (
                        <StudentProfile
                            student={student}
                            setStudent={setStudent}
                            onSaveProfile={handleSaveProfile}
                            onOpenResumeSection={() => openSection('resume')}
                        />
                    )}

                    {activeSection === 'resume' && (
                        <section className="student-panel student-resume-page">
                            <div className="student-panel-heading">
                                <div>
                                    <span className="student-eyebrow">YOUR DOCUMENT</span>
                                    <h3>Upload Resume</h3>
                                    <p>
                                        Add a PDF, JPG, or PNG resume. You can preview, replace, or delete it here.
                                    </p>
                                </div>
                            </div>
                            <StudentResumeSection
                                student={student}
                                setStudent={setStudent}
                                onSaveProfile={handleSaveProfile}
                                showActions
                            />
                        </section>
                    )}

                    {activeSection !== 'overview' &&
                        activeSection !== 'profile' &&
                        activeSection !== 'resume' && (
                            <section className="student-panel">
                                <div className="student-panel-heading">
                                    <div>
                                        <span className="student-eyebrow">SECTION</span>
                                        <h3>{currentTitle}</h3>
                                        <p>Connect your API data and form fields for {currentTitle.toLowerCase()} here.</p>
                                    </div>
                                </div>
                            </section>
                        )}
                </main>
            </div>
        </div>
    );
}

export default StudentLogin;