import React, { useState } from 'react';
import './faculty_login.css';

const DASHBOARD_SECTIONS = [
    { id: 'overview', label: 'Dashboard', number: '01' },
    { id: 'students', label: 'Student List & Verification', number: '02' },
    { id: 'selected', label: 'Selected Students', number: '03' },
    { id: 'monitoring', label: 'Internship Monitoring', number: '04' },
    { id: 'reports', label: 'Reports and Analytics', number: '05' },
];

function FacultyLogin({ initialProfile = {}, onLogout }) {
    const [activeSection, setActiveSection] = useState('overview');
    const [menuOpen, setMenuOpen] = useState(false);
    const [selectedStudent, setSelectedStudent] = useState(false);
    const [selectedOpp, setSelectedOpp] = useState(false);

    const students = [];
    const applications = [];
    const opportunities = [];
    const departments = [];

    const emailName = (initialProfile.email || '').split('@')[0].replace(/[._-]+/g, ' ').trim();
    const facultyName = initialProfile.fullName || emailName || 'Faculty Member';
    const activeTitle =
        DASHBOARD_SECTIONS.find((sec) => sec.id === activeSection)?.label || 'Dashboard';

    function selectSection(sectionId) {
        setActiveSection(sectionId);
        setMenuOpen(false);
        setSelectedStudent(false);
        setSelectedOpp(false);
    }

    function renderStudentsSection() {
        if (selectedStudent) {
            return (
                <section className="faculty-panel">
                    <div className="faculty-back-bar">
                        <button
                            type="button"
                            className="faculty-back-button"
                            onClick={() => setSelectedStudent(false)}
                        >
                            ← Back to student list
                        </button>
                        <span className="faculty-status-pill pending">Needs verification</span>
                    </div>

                    <div className="faculty-panel-heading">
                        <div>
                            <span className="faculty-eyebrow">
                                STEP 02 · STUDENT DETAILS &amp; VERIFICATION
                            </span>
                            <h3>Student Name</h3>
                            <p>Course · Department · Academic Year</p>
                        </div>
                        <span className="faculty-count-badge">PRN: —</span>
                    </div>

                    <div className="faculty-student-details">
                        <div className="faculty-facts-grid">
                            <span>
                                <strong>College email</strong>—
                            </span>
                            <span>
                                <strong>Phone number</strong>—
                            </span>
                            <span>
                                <strong>Current aggregate</strong>—
                            </span>
                            <span>
                                <strong>Faculty / stream</strong>—
                            </span>
                            <span>
                                <strong>Skills</strong>—
                            </span>
                            <span>
                                <strong>Attached resume</strong>No resume uploaded
                            </span>
                        </div>

                        <div className="faculty-verify-controls">
                            <label className="faculty-inline-field">
                                <span>Verification remark</span>
                                <input
                                    value=""
                                    onChange={() => { }}
                                    placeholder="Add verification note or correction request"
                                />
                            </label>
                            <button type="button" className="faculty-secondary-button">
                                Flag for review
                            </button>
                            <button type="button" className="faculty-primary-button">
                                Verify details
                            </button>
                        </div>
                    </div>

                    <div className="faculty-detail-section">
                        <h4>Applied internships &amp; jobs (0)</h4>
                        <div className="faculty-empty-state">
                            No application records to display.
                        </div>
                    </div>
                </section>
            );
        }

        return (
            <section className="faculty-panel">
                <div className="faculty-panel-heading">
                    <div>
                        <h3>Student list &amp; verification</h3>
                    </div>
                    <span className="faculty-count-badge">{students.length} student(s)</span>
                </div>

                <div className="faculty-toolbar">
                    <label className="faculty-search">
                        <span className="faculty-visually-hidden">Search students</span>
                        <span aria-hidden="true">⌕</span>
                        <input
                            value=""
                            onChange={() => { }}
                            placeholder="Search name, PRN, course, skills, or ID"
                        />
                    </label>

                    <div className="faculty-filter-row">
                        <select className="faculty-filter-select" aria-label="Filter by department" value="All departments" onChange={() => { }}>
                            <option>All departments</option>
                        </select>
                        <select className="faculty-filter-select" aria-label="Filter by verification status" value="All" onChange={() => { }}>
                            <option value="All">All profiles</option>
                            <option value="Verified">Verified</option>
                            <option value="Needs review">Needs review</option>
                        </select>
                    </div>
                </div>

                <div className="faculty-table-wrap">
                    <table className="faculty-table">
                        <thead>
                            <tr>
                                <th>Student</th>
                                <th>Course &amp; aggregate</th>
                                <th>Profile status</th>
                                <th>Resume</th>
                                <th>Applications</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {students.map((student, idx) => (
                                <tr key={student.id || idx}>
                                    <td>
                                        <strong>{student.fullName}</strong>
                                        <span>{student.prn}</span>
                                    </td>
                                    <td>{student.course}</td>
                                    <td>
                                        <span className="faculty-status-pill pending">Pending</span>
                                    </td>
                                    <td>—</td>
                                    <td>0 applied</td>
                                    <td>
                                        <button
                                            type="button"
                                            className="faculty-table-action"
                                            onClick={() => setSelectedStudent(true)}
                                        >
                                            Verify &amp; view details →
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {!students.length && (
                        <div className="faculty-empty-state">No student records available.</div>
                    )}
                </div>
            </section>
        );
    }

    function renderSelectedSection() {
        return (
            <section className="faculty-panel">
                <div className="faculty-panel-heading">
                    <div>
                        <span className="faculty-eyebrow">PLACEMENT &amp; OJT SELECTIONS</span>
                        <h3>Selected students</h3>
                    </div>
                    <span className="faculty-count-badge">{applications.length} record(s)</span>
                </div>

                <div className="faculty-toolbar">
                    <label className="faculty-search">
                        <span className="faculty-visually-hidden">Search selected students</span>
                        <span aria-hidden="true">⌕</span>
                        <input
                            value=""
                            onChange={() => { }}
                            placeholder="Search student name, PRN, opportunity, or company"
                        />
                    </label>
                </div>

                <div className="faculty-stage-tabs" role="group" aria-label="Filter selected stage">
                    {['All', 'Selected', 'Completed'].map((stage) => (
                        <button
                            key={stage}
                            type="button"
                            className={`faculty-stage-tab${stage === 'All' ? ' active' : ''}`}
                        >
                            {stage}
                        </button>
                    ))}
                </div>

                <div className="faculty-empty-state">
                    No selected or completed student records available.
                </div>
            </section>
        );
    }

    function renderMonitoringSection() {
        if (selectedOpp) {
            return (
                <section className="faculty-panel">
                    <div className="faculty-back-bar">
                        <button
                            type="button"
                            className="faculty-back-button"
                            onClick={() => setSelectedOpp(false)}
                        >
                            ← Back to internships &amp; jobs
                        </button>
                        <span className="faculty-count-badge">0 applied · 0 completed</span>
                    </div>

                    <div className="faculty-panel-heading">
                        <div>
                            <span className="faculty-eyebrow">OPPORTUNITY MONITORING DETAIL</span>
                            <h3>Opportunity Title</h3>
                            <p>Company · Internship (OJT)</p>
                        </div>
                        <span className="faculty-type-tag internship">internship</span>
                    </div>

                    <div className="faculty-detail-section">
                        <h4>Selected &amp; completed OJT monitoring (0)</h4>
                        <div className="faculty-empty-state">
                            No OJT monitoring records available.
                        </div>
                    </div>
                </section>
            );
        }

        return (
            <section className="faculty-panel">
                <div className="faculty-panel-heading">
                    <div>
                        <span className="faculty-eyebrow">INTERNSHIPS &amp; JOBS</span>
                        <h3>Internship monitoring</h3>
                    </div>
                    <span className="faculty-count-badge">{opportunities.length} opportunities</span>
                </div>

                <div className="faculty-monitor-grid">
                    {opportunities.map((opp, idx) => (
                        <article className="faculty-monitor-card" key={opp.id || idx}>
                            <div className="faculty-opportunity-card-top">
                                <span className="faculty-type-tag internship">internship</span>
                                <span className="faculty-count-badge">Open</span>
                            </div>
                            <h4>{opp.title}</h4>
                            <p>{opp.company}</p>
                            <div className="faculty-monitor-counts">
                                <span>0 Applied</span>
                                <span>0 Selected</span>
                                <span>0 Completed</span>
                            </div>
                            <div className="faculty-opportunity-footer">
                                <span>—</span>
                                <button
                                    type="button"
                                    className="faculty-primary-button"
                                    onClick={() => setSelectedOpp(true)}
                                >
                                    View students →
                                </button>
                            </div>
                        </article>
                    ))}
                </div>

                {!opportunities.length && (
                    <div className="faculty-empty-state">No opportunities available.</div>
                )}
            </section>
        );
    }

    function renderReportsSection() {
        const bars = [
            'Profiles verified',
            'Total applications',
            'Shortlisted',
            'Interview scheduled',
            'Selected',
            'OJT completed',
        ];

        return (
            <section className="faculty-panel">
                <div className="faculty-panel-heading">
                    <div>
                        <span className="faculty-eyebrow">DEPARTMENT ANALYTICS</span>
                        <h3>Reports and analytics</h3>
                        <p>
                            Department-wise verification, application funnel, and OJT completion
                            summary.
                        </p>
                    </div>
                    <button type="button" className="faculty-primary-button">
                        Export CSV report
                    </button>
                </div>

                <div className="faculty-report-grid">
                    {bars.map((label) => (
                        <div className="faculty-report-row" key={label}>
                            <div>
                                <strong>{label}</strong>
                                <span>0</span>
                            </div>
                            <div className="faculty-report-track">
                                <span style={{ width: '0%' }} />
                            </div>
                        </div>
                    ))}
                </div>

                <div className="faculty-table-wrap">
                    <table className="faculty-table">
                        <thead>
                            <tr>
                                <th>Department</th>
                                <th>Students</th>
                                <th>Verified</th>
                                <th>Applications</th>
                                <th>Selected</th>
                                <th>OJT completed</th>
                            </tr>
                        </thead>
                        <tbody>
                            {departments.map((dept, idx) => (
                                <tr key={dept.id || idx}>
                                    <td>
                                        <strong>{dept.name}</strong>
                                    </td>
                                    <td>0</td>
                                    <td>0</td>
                                    <td>0</td>
                                    <td>0</td>
                                    <td>0</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {!departments.length && (
                        <div className="faculty-empty-state">No department report rows available.</div>
                    )}
                </div>
            </section>
        );
    }

    let content;
    if (activeSection === 'overview') {
        content = (
            <>
                <section className="faculty-welcome">
                    <div>
                        <span className="faculty-eyebrow">FACULTY WORKSPACE</span>
                        <h2>Welcome, {facultyName}</h2>
                    </div>
                </section>

                <section className="faculty-metrics" aria-label="Department activity summary">
                    <article>
                        <span>Students in scope</span>
                        <strong>0</strong>
                        <small>Department overview</small>
                    </article>
                    <article>
                        <span>Pending verification</span>
                        <strong>0</strong>
                        <small>Profiles &amp; resumes to review</small>
                    </article>
                    <article>
                        <span>Active applications</span>
                        <strong>0</strong>
                        <small>Tracked across pipeline stages</small>
                    </article>
                    <article>
                        <span>Selected &amp; OJT</span>
                        <strong>0</strong>
                        <small>0 OJT completed</small>
                    </article>
                </section>

                <div className="faculty-overview-grid">
                    <section className="faculty-panel faculty-quick-panel">
                        <div className="faculty-panel-heading">
                            <div>
                                <span className="faculty-eyebrow">QUICK ACCESS</span>
                                <h3>Faculty workflow</h3>
                            </div>
                        </div>
                        {[
                            ['students', 'Review & verify student details'],
                            ['monitoring', 'Monitor internships by opportunity'],
                            ['reports', 'Generate department report'],
                        ].map(([section, label]) => (
                            <button
                                type="button"
                                className="faculty-quick-link"
                                key={section}
                                onClick={() => selectSection(section)}
                            >
                                <span>{label}</span>
                                <span aria-hidden="true">→</span>
                            </button>
                        ))}
                    </section>
                </div>
            </>
        );
    } else if (activeSection === 'students') {
        content = renderStudentsSection();
    } else if (activeSection === 'selected') {
        content = renderSelectedSection();
    } else if (activeSection === 'monitoring') {
        content = renderMonitoringSection();
    } else {
        content = renderReportsSection();
    }

    return (
        <div className="faculty-dashboard">
            <aside className="faculty-sidebar">
                <div className="faculty-sidebar-header">
                    <a
                        className="faculty-brand"
                        href="#faculty-dashboard"
                        onClick={(e) => {
                            e.preventDefault();
                            selectSection('overview');
                        }}
                    >
                        <span className="faculty-brand-mark">P</span>
                        <span>
                            <strong>OJT Portal</strong>
                            <small>Faculty workspace</small>
                        </span>
                    </a>
                    <button
                        type="button"
                        className="faculty-mobile-menu-toggle"
                        aria-label={
                            menuOpen ? 'Close faculty navigation' : 'Open faculty navigation'
                        }
                        aria-controls="faculty-side-nav"
                        aria-expanded={menuOpen}
                        onClick={() => setMenuOpen((prev) => !prev)}
                    >
                        <span className="faculty-hamburger-line" />
                        <span className="faculty-hamburger-line" />
                        <span className="faculty-hamburger-line" />
                    </button>
                </div>

                <div className="faculty-sidebar-label">FACULTY MENU</div>
                <nav
                    className={`faculty-side-nav${menuOpen ? ' is-open' : ''}`}
                    id="faculty-side-nav"
                    aria-label="Faculty dashboard"
                >
                    {DASHBOARD_SECTIONS.map((section) => (
                        <button
                            type="button"
                            key={section.id}
                            className={`faculty-nav-item${activeSection === section.id ? ' active' : ''
                                }`}
                            aria-current={activeSection === section.id ? 'page' : undefined}
                            onClick={() => selectSection(section.id)}
                        >
                            <span className="faculty-nav-number">{section.number}</span>
                            <span>{section.label}</span>
                        </button>
                    ))}
                </nav>
            </aside>

            <div className="faculty-main">
                <header className="faculty-topbar">
                    <div>
                        <span>Prof. Ramkrishna More College, Akurdi</span>
                        <strong>{activeTitle}</strong>
                    </div>
                    <div className="faculty-account">
                        <span className="faculty-avatar" aria-hidden="true">
                            {facultyName.slice(0, 1).toUpperCase()}
                        </span>
                        <span className="faculty-account-name">{facultyName}</span>
                        <button
                            type="button"
                            className="faculty-logout-button"
                            onClick={onLogout}
                        >
                            Log out
                        </button>
                    </div>
                </header>

                <main className="faculty-content">{content}</main>
            </div>
        </div>
    );
}

export default FacultyLogin;