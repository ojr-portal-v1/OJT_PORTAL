import React, { useState } from 'react';
import './admin_login.css';

const DASHBOARD_SECTIONS = [
    { id: 'overview', label: 'Dashboard', number: '01' },
    { id: 'accounts', label: 'Student & Faculty Accounts', number: '02' },
    { id: 'companies', label: 'Company Approvals', number: '03' },
    { id: 'departments', label: 'Departments & Courses', number: '04' },
    { id: 'opportunities', label: 'Opportunity Review', number: '05' },
    { id: 'post-internship', label: 'Post Internship', number: '06' },
    { id: 'post-job', label: 'Post Job', number: '07' },
    { id: 'applications', label: 'Applications & Placements', number: '08' },
    { id: 'announcements', label: 'Announcements', number: '09' },
    { id: 'reports', label: 'Reports & Analytics', number: '10' },
    { id: 'settings', label: 'Portal Settings', number: '11' },
];

const PIPELINE_STAGES = [
    'Applied',
    'Shortlisted',
    'Interview scheduled',
    'Selected',
    'Completed',
];

function AdminLogin({ initialProfile = {}, onLogout }) {
    const [activeSection, setActiveSection] = useState('overview');
    const [menuOpen, setMenuOpen] = useState(false);
    const [accountTab, setAccountTab] = useState('Students');
    const [companyFilter, setCompanyFilter] = useState('All');
    const [oppFilter, setOppFilter] = useState('All');
    const [appStage, setAppStage] = useState('All');
    const [facultyFilter, setFacultyFilter] = useState('All faculties');

    const students = [];
    const faculty = [];
    const companies = [];
    const departments = [];
    const opportunities = [];
    const applications = [];
    const announcements = [];

    const emailName = (initialProfile.email || '').split('@')[0].replace(/[._-]+/g, ' ').trim();
    const adminName = initialProfile.fullName || emailName || 'Placement Administrator';
    const activeTitle =
        DASHBOARD_SECTIONS.find((sec) => sec.id === activeSection)?.label || 'Dashboard';

    function selectSection(sectionId) {
        setActiveSection(sectionId);
        setMenuOpen(false);
    }

    function renderOverview() {
        return (
            <>
                <section className="admin-welcome">
                    <div>
                        <span className="admin-eyebrow">PLACEMENT CELL ADMINISTRATION</span>
                        <h2>Welcome, {adminName}</h2>
                        <p>
                            Centralized governance across student accounts, faculty coordinators,
                            recruiters, and OJT workflows.
                        </p>
                    </div>
                    <span className="admin-role-badge">Placement Cell Admin</span>
                </section>

                <section className="admin-metrics" aria-label="College placement summary">
                    <article><span>Total Students</span><strong>0</strong><small>Profile(s) verified</small></article>
                    <article><span>Total Faculty</span><strong>0</strong><small>Coordinator(s)</small></article>
                    <article><span>Registered Companies</span><strong>0</strong><small>Awaiting approval</small></article>
                    <article><span>Total Internships</span><strong>0</strong><small>OJT opportunities</small></article>
                    <article><span>Total Job Opportunities</span><strong>0</strong><small>Placement roles</small></article>
                    <article><span>Total Applications</span><strong>0</strong><small>Active &amp; completed records</small></article>
                    <article><span>Students Placed</span><strong>0</strong><small>Selected candidates</small></article>
                    <article><span>Internships Completed</span><strong>0</strong><small>Verified OJT completions</small></article>
                </section>

                <section className="admin-panel">
                    <div className="admin-panel-heading">
                        <div>
                            <span className="admin-eyebrow">REQUIRES ATTENTION</span>
                            <h3>Placement cell review queue</h3>
                        </div>
                    </div>
                    <div className="admin-queue-grid">
                        <button type="button" onClick={() => selectSection('companies')}>
                            <span className="admin-queue-count">0</span>
                            <span>
                                <strong>Company registrations</strong>
                                <small>Verify organization credentials</small>
                            </span>
                            <span aria-hidden="true">→</span>
                        </button>
                        <button type="button" onClick={() => selectSection('opportunities')}>
                            <span className="admin-queue-count">0</span>
                            <span>
                                <strong>Opportunity moderation</strong>
                                <small>Approve or reject postings</small>
                            </span>
                            <span aria-hidden="true">→</span>
                        </button>
                        <button type="button" onClick={() => selectSection('applications')}>
                            <span className="admin-queue-count">0</span>
                            <span>
                                <strong>Active interviews</strong>
                                <small>Monitor college-wide outcomes</small>
                            </span>
                            <span aria-hidden="true">→</span>
                        </button>
                    </div>
                </section>

                <section className="admin-panel">
                    <div className="admin-panel-heading">
                        <div>
                            <span className="admin-eyebrow">COLLEGE-WIDE SEQUENCE</span>
                            <h3>Application &amp; OJT pipeline</h3>
                        </div>
                        <button
                            type="button"
                            className="admin-text-button"
                            onClick={() => selectSection('applications')}
                        >
                            Open tracker →
                        </button>
                    </div>
                    <div className="admin-pipeline-strip">
                        {PIPELINE_STAGES.map((stage, index) => (
                            <div className="admin-pipeline-tile" key={stage}>
                                <span>Stage 0{index + 1}</span>
                                <strong>0</strong>
                                <small>{stage}</small>
                            </div>
                        ))}
                    </div>
                </section>
            </>
        );
    }

    function renderAccounts() {
        const rows = accountTab === 'Students' ? students : faculty;
        return (
            <section className="admin-panel">
                <div className="admin-panel-heading">
                    <div>
                        <span className="admin-eyebrow">ACCOUNT DIRECTORY &amp; PERMISSIONS</span>
                        <h3>Manage student &amp; faculty accounts</h3>
                        <p>Control account status and assign faculty coordinator or OJT permissions.</p>
                    </div>
                    <span className="admin-count-badge">{rows.length} {accountTab.toLowerCase()}</span>
                </div>

                <div className="admin-toolbar">
                    <div className="admin-tabs" role="group" aria-label="Account type">
                        {['Students', 'Faculty'].map((type) => (
                            <button
                                type="button"
                                key={type}
                                className={accountTab === type ? 'active' : ''}
                                aria-pressed={accountTab === type}
                                onClick={() => setAccountTab(type)}
                            >
                                {type}
                            </button>
                        ))}
                    </div>
                    <div className="admin-filter-group">
                        <input
                            className="admin-search-input"
                            value=""
                            onChange={() => { }}
                            placeholder={`Search ${accountTab.toLowerCase()}...`}
                        />
                        <label className="admin-filter">
                            <span className="admin-visually-hidden">Filter by department</span>
                            <select value="All departments" onChange={() => { }}>
                                <option>All departments</option>
                            </select>
                        </label>
                    </div>
                </div>

                <div className="admin-table-wrap">
                    <table className="admin-table">
                        <thead>
                            {accountTab === 'Students' ? (
                                <tr>
                                    <th>Student</th>
                                    <th>Department &amp; course</th>
                                    <th>Profile verification</th>
                                    <th>Account status</th>
                                </tr>
                            ) : (
                                <tr>
                                    <th>Faculty member</th>
                                    <th>Department &amp; email</th>
                                    <th>Coordinator scope</th>
                                    <th>OJT update rights</th>
                                    <th>Account status</th>
                                </tr>
                            )}
                        </thead>
                        <tbody>
                            {rows.map((item, idx) => (
                                <tr key={item.id || idx}>
                                    <td><strong>{item.fullName || item.name}</strong></td>
                                    <td>{item.department || '—'}</td>
                                    <td>—</td>
                                    {accountTab === 'Faculty' && <td>—</td>}
                                    <td>Active</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {!rows.length && <div className="admin-empty-state">No accounts available.</div>}
                </div>
            </section>
        );
    }

    function renderCompanies() {
        return (
            <section className="admin-panel">
                <div className="admin-panel-heading">
                    <div>
                        <span className="admin-eyebrow">RECRUITER VERIFICATION</span>
                        <h3>Company approvals</h3>
                        <p>Verify organization details before enabling vacancy publishing.</p>
                    </div>
                    <span className="admin-count-badge">0 pending</span>
                </div>

                <div className="admin-toolbar">
                    <div className="admin-tabs" role="group" aria-label="Filter companies">
                        {['All', 'Pending review', 'Approved', 'Rejected'].map((status) => (
                            <button
                                key={status}
                                type="button"
                                className={companyFilter === status ? 'active' : ''}
                                onClick={() => setCompanyFilter(status)}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="admin-review-list">
                    {companies.map((company, idx) => (
                        <article className="admin-review-card" key={company.id || idx}>
                            <div className="admin-review-main">
                                <span className="admin-status-pill warning">Pending review</span>
                                <h4>{company.name}</h4>
                            </div>
                            <div className="admin-review-actions">
                                <button type="button" className="admin-secondary-button">Reject</button>
                                <button type="button" className="admin-primary-button">Approve company</button>
                            </div>
                        </article>
                    ))}
                    {!companies.length && <div className="admin-empty-state">No companies available.</div>}
                </div>
            </section>
        );
    }

    function renderDepartments() {
        return (
            <>
                <section className="admin-panel">
                    <div className="admin-panel-heading">
                        <div>
                            <span className="admin-eyebrow">ACADEMIC STRUCTURE</span>
                            <h3>Departments and courses</h3>
                            <p>Manage Arts, Commerce, and Science departments and courses.</p>
                        </div>
                        <span className="admin-count-badge">{departments.length} departments</span>
                    </div>
                    <form className="admin-add-department" onSubmit={(e) => e.preventDefault()}>
                        <label className="admin-field">
                            <span>Faculty</span>
                            <select value="science" onChange={() => { }}>
                                <option value="science">Science</option>
                                <option value="commerce">Commerce</option>
                                <option value="arts">Arts</option>
                            </select>
                        </label>
                        <label className="admin-field">
                            <span>New department name</span>
                            <input
                                value=""
                                onChange={() => { }}
                                placeholder="e.g. Department of Statistics"
                            />
                        </label>
                        <button type="submit" className="admin-primary-button">Add department</button>
                    </form>
                </section>

                <div className="admin-toolbar">
                    <div className="admin-tabs" role="group" aria-label="Filter by faculty">
                        {['All faculties', 'Arts', 'Commerce', 'Science'].map((stream) => (
                            <button
                                key={stream}
                                type="button"
                                className={facultyFilter === stream ? 'active' : ''}
                                onClick={() => setFacultyFilter(stream)}
                            >
                                {stream}
                            </button>
                        ))}
                    </div>
                </div>

                <section className="admin-department-grid">
                    {departments.map((dept, idx) => (
                        <article className="admin-department-card" key={dept.id || idx}>
                            <span>{dept.faculty}</span>
                            <h4>{dept.name}</h4>
                        </article>
                    ))}
                </section>
                {!departments.length && (
                    <div className="admin-empty-state">No departments available.</div>
                )}
            </>
        );
    }

    function renderOpportunityForm(type) {
        const isInternship = type === 'internship';
        return (
            <form className="admin-panel" onSubmit={(e) => e.preventDefault()}>
                <div className="admin-panel-heading">
                    <div>
                        <span className="admin-eyebrow">COLLEGE OPPORTUNITY</span>
                        <h3>{isInternship ? 'Post an internship (OJT)' : 'Post a job vacancy'}</h3>
                        <p>Publish {isInternship ? 'an internship' : 'a job'} listing for students.</p>
                    </div>
                </div>
                <div className="admin-opportunity-fields">
                    <label className="admin-field admin-opportunity-field-wide">
                        <span>Position title</span>
                        <input
                            placeholder={isInternship ? 'e.g. Software Development Intern' : 'e.g. Graduate Analyst'}
                        />
                    </label>
                    <label className="admin-field">
                        <span>Eligible faculty / stream</span>
                        <select value="Science" onChange={() => { }}>
                            <option value="All faculties">All faculties</option>
                            <option value="Science">Science</option>
                            <option value="Commerce">Commerce</option>
                            <option value="Arts">Arts</option>
                        </select>
                    </label>
                    <label className="admin-field">
                        <span>Eligible department</span>
                        <select value="" onChange={() => { }}>
                            <option value="" disabled>Select department</option>
                            <option value="All departments">All departments</option>
                        </select>
                    </label>
                    <label className="admin-field">
                        <span>Qualification / degree</span>
                        <input placeholder="e.g. B.Sc. Computer Science" />
                    </label>
                    <label className="admin-field">
                        <span>Minimum aggregate / CGPA</span>
                        <input placeholder="e.g. 6.5 CGPA" />
                    </label>
                    <label className="admin-field admin-opportunity-field-wide">
                        <span>Required skills</span>
                        <input placeholder="e.g. React, SQL, Excel" />
                    </label>
                    <label className="admin-field">
                        <span>{isInternship ? 'Duration & OJT hours' : 'Employment type'}</span>
                        <input placeholder={isInternship ? 'e.g. 3 months (240 hrs OJT)' : 'e.g. Full time'} />
                    </label>
                    <label className="admin-field">
                        <span>{isInternship ? 'Monthly stipend' : 'Annual CTC / salary'}</span>
                        <input placeholder={isInternship ? 'e.g. ₹12,000 / month' : 'e.g. ₹3.6 LPA'} />
                    </label>
                    <label className="admin-field">
                        <span>Work location &amp; mode</span>
                        <input placeholder="e.g. Pune · Hybrid" />
                    </label>
                    <label className="admin-field">
                        <span>Application deadline</span>
                        <input placeholder="e.g. 25 Mar 2027" />
                    </label>
                </div>
                <div className="admin-opportunity-footer">
                    <p>College placement cell opportunity form.</p>
                    <button type="submit" className="admin-primary-button">
                        Publish {isInternship ? 'internship' : 'job'}
                    </button>
                </div>
            </form>
        );
    }

    function renderOpportunities() {
        return (
            <section className="admin-panel">
                <div className="admin-panel-heading">
                    <div>
                        <span className="admin-eyebrow">POSTING MODERATION</span>
                        <h3>Opportunity review</h3>
                        <p>Review internship and job postings before publishing.</p>
                    </div>
                    <span className="admin-count-badge">0 pending review</span>
                </div>

                <div className="admin-toolbar">
                    <div className="admin-tabs" role="group" aria-label="Filter postings">
                        {['All', 'Pending review', 'Approved', 'Rejected'].map((status) => (
                            <button
                                key={status}
                                type="button"
                                className={oppFilter === status ? 'active' : ''}
                                onClick={() => setOppFilter(status)}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                    <label className="admin-filter">
                        <span className="admin-visually-hidden">Filter by type</span>
                        <select value="All" onChange={() => { }}>
                            <option value="All">All types</option>
                            <option value="internship">Internships only</option>
                            <option value="job">Jobs only</option>
                        </select>
                    </label>
                </div>

                <div className="admin-review-list">
                    {opportunities.map((opp, idx) => (
                        <article className="admin-review-card" key={opp.id || idx}>
                            <div className="admin-review-main">
                                <span className="admin-status-pill warning">Pending review</span>
                                <h4>{opp.title}</h4>
                            </div>
                            <div className="admin-review-actions">
                                <button type="button" className="admin-secondary-button">Reject</button>
                                <button type="button" className="admin-primary-button">Approve posting</button>
                            </div>
                        </article>
                    ))}
                    {!opportunities.length && <div className="admin-empty-state">No postings available.</div>}
                </div>
            </section>
        );
    }

    function renderApplications() {
        return (
            <section className="admin-panel">
                <div className="admin-panel-heading">
                    <div>
                        <span className="admin-eyebrow">COLLEGE-WIDE OUTCOMES</span>
                        <h3>Applications and placements</h3>
                        <p>Track student applications, selections, and OJT completions.</p>
                    </div>
                    <span className="admin-count-badge">{applications.length} records</span>
                </div>

                <div className="admin-toolbar">
                    <div className="admin-tabs" role="group" aria-label="Filter stage">
                        {['All', ...PIPELINE_STAGES].map((stage) => (
                            <button
                                key={stage}
                                type="button"
                                className={appStage === stage ? 'active' : ''}
                                onClick={() => setAppStage(stage)}
                            >
                                {stage}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="admin-table-wrap">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Student</th>
                                <th>Department</th>
                                <th>Opportunity &amp; company</th>
                                <th>OJT / interview info</th>
                                <th>Stage</th>
                            </tr>
                        </thead>
                        <tbody>
                            {applications.map((app, idx) => (
                                <tr key={app.id || idx}>
                                    <td>{app.studentName || '—'}</td>
                                    <td>—</td>
                                    <td>{app.title || '—'}</td>
                                    <td>—</td>
                                    <td>{app.status || 'Applied'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {!applications.length && (
                        <div className="admin-empty-state">No application records available.</div>
                    )}
                </div>
            </section>
        );
    }

    function renderAnnouncements() {
        return (
            <>
                <form className="admin-panel admin-announcement-form" onSubmit={(e) => e.preventDefault()}>
                    <div className="admin-panel-heading">
                        <div>
                            <span className="admin-eyebrow">PORTAL COMMUNICATIONS</span>
                            <h3>Publish announcement</h3>
                            <p>Share notices with Student, Faculty, and Company dashboards.</p>
                        </div>
                    </div>
                    <label className="admin-field">
                        <span>Announcement title</span>
                        <input value="" onChange={() => { }} placeholder="Enter announcement title" />
                    </label>
                    <label className="admin-field">
                        <span>Message</span>
                        <textarea rows="4" value="" onChange={() => { }} placeholder="Write notice details" />
                    </label>
                    <div className="admin-announcement-footer">
                        <label className="admin-field">
                            <span>Target audience</span>
                            <select value="All users" onChange={() => { }}>
                                <option>All users</option>
                                <option>Students</option>
                                <option>Faculty</option>
                                <option>Companies</option>
                            </select>
                        </label>
                        <label className="admin-field">
                            <span>Priority</span>
                            <select value="General" onChange={() => { }}>
                                <option>General</option>
                                <option>Important</option>
                                <option>Urgent</option>
                            </select>
                        </label>
                        <button type="submit" className="admin-primary-button">Publish announcement</button>
                    </div>
                </form>

                <section className="admin-panel">
                    <div className="admin-panel-heading">
                        <div>
                            <span className="admin-eyebrow">PUBLISHED NOTICES</span>
                            <h3>Active announcements</h3>
                        </div>
                        <span className="admin-count-badge">{announcements.length} published</span>
                    </div>
                    {!announcements.length && (
                        <div className="admin-empty-state">No published announcements.</div>
                    )}
                </section>
            </>
        );
    }

    function renderReports() {
        return (
            <section className="admin-panel">
                <div className="admin-panel-heading">
                    <div>
                        <span className="admin-eyebrow">COLLEGE-WIDE &amp; DEPARTMENT REPORTING</span>
                        <h3>Reports and analytics</h3>
                        <p>Overview of placement and OJT metrics.</p>
                    </div>
                    <button type="button" className="admin-primary-button">Export CSV report</button>
                </div>

                <div className="admin-report-cards">
                    <article><span>Students</span><strong>0</strong></article>
                    <article><span>Applications</span><strong>0</strong></article>
                    <article><span>Students placed</span><strong>0</strong></article>
                    <article><span>OJT completed</span><strong>0</strong></article>
                </div>

                <div className="admin-table-wrap">
                    <table className="admin-table">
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
                            <tr>
                                <td colSpan="6">
                                    <div className="admin-empty-state">No report rows available.</div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>
        );
    }

    function renderSettings() {
        const toggles = [
            ['Allow student registration', 'Enable new student sign-ups.'],
            ['Allow company registration', 'Allow recruiters to submit profiles.'],
            ['Require admin approval for companies', 'Verify companies before posting.'],
            ['Moderate internship & job postings', 'Approve postings before they go live.'],
        ];
        const roles = ['Student', 'Faculty', 'Company', 'Admin'];

        return (
            <>
                <section className="admin-panel">
                    <div className="admin-panel-heading">
                        <div>
                            <span className="admin-eyebrow">PORTAL CONFIGURATION</span>
                            <h3>Portal settings</h3>
                            <p>Configure registration and moderation settings.</p>
                        </div>
                        <label className="admin-filter">
                            <span className="admin-visually-hidden">Academic year</span>
                            <select value="2026–27" onChange={() => { }}>
                                <option value="2025–26">Academic Year 2025–26</option>
                                <option value="2026–27">Academic Year 2026–27</option>
                                <option value="2027–28">Academic Year 2027–28</option>
                            </select>
                        </label>
                    </div>
                    <div className="admin-setting-list">
                        {toggles.map(([title, desc]) => (
                            <div className="admin-setting-row" key={title}>
                                <div>
                                    <strong>{title}</strong>
                                    <span>{desc}</span>
                                </div>
                                <button type="button" className="admin-toggle enabled" aria-label={title}>
                                    <span />
                                </button>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="admin-panel">
                    <div className="admin-panel-heading">
                        <div>
                            <span className="admin-eyebrow">ROLE ACCESS</span>
                            <h3>User access permissions</h3>
                            <p>Portal role access layout.</p>
                        </div>
                    </div>
                    <div className="admin-setting-list">
                        {roles.map((role) => (
                            <div className="admin-setting-row" key={role}>
                                <div>
                                    <strong>{role} portal</strong>
                                    <span>Access enabled</span>
                                </div>
                                <button type="button" className="admin-toggle enabled" aria-label={`${role} portal access`}>
                                    <span />
                                </button>
                            </div>
                        ))}
                    </div>
                </section>
            </>
        );
    }

    let content;
    if (activeSection === 'overview') content = renderOverview();
    else if (activeSection === 'accounts') content = renderAccounts();
    else if (activeSection === 'companies') content = renderCompanies();
    else if (activeSection === 'departments') content = renderDepartments();
    else if (activeSection === 'opportunities') content = renderOpportunities();
    else if (activeSection === 'post-internship') content = renderOpportunityForm('internship');
    else if (activeSection === 'post-job') content = renderOpportunityForm('job');
    else if (activeSection === 'applications') content = renderApplications();
    else if (activeSection === 'announcements') content = renderAnnouncements();
    else if (activeSection === 'reports') content = renderReports();
    else content = renderSettings();

    return (
        <div className="admin-dashboard">
            <aside className="admin-sidebar">
                <div className="admin-sidebar-header">
                    <a
                        className="admin-brand"
                        href="#admin-dashboard"
                        onClick={(e) => {
                            e.preventDefault();
                            selectSection('overview');
                        }}
                    >
                        <span className="admin-brand-mark">P</span>
                        <span>
                            <strong>OJT Portal</strong>
                            <small>Admin workspace</small>
                        </span>
                    </a>
                    <button
                        type="button"
                        className="admin-mobile-menu-toggle"
                        aria-label={menuOpen ? 'Close admin navigation' : 'Open admin navigation'}
                        aria-controls="admin-side-nav"
                        aria-expanded={menuOpen}
                        onClick={() => setMenuOpen((prev) => !prev)}
                    >
                        <span className="admin-hamburger-line" />
                        <span className="admin-hamburger-line" />
                        <span className="admin-hamburger-line" />
                    </button>
                </div>

                <div className="admin-sidebar-label">ADMIN MENU</div>
                <nav
                    className={`admin-side-nav${menuOpen ? ' is-open' : ''}`}
                    id="admin-side-nav"
                    aria-label="Admin dashboard"
                >
                    {DASHBOARD_SECTIONS.map((section) => (
                        <button
                            type="button"
                            key={section.id}
                            className={`admin-nav-item${activeSection === section.id ? ' active' : ''}`}
                            aria-current={activeSection === section.id ? 'page' : undefined}
                            onClick={() => selectSection(section.id)}
                        >
                            <span className="admin-nav-number">{section.number}</span>
                            <span>{section.label}</span>
                        </button>
                    ))}
                </nav>

                <div className="admin-sidebar-footer">
                    <strong>Placement Cell</strong>
                    <span>College-wide administration</span>
                </div>
            </aside>

            <div className="admin-main">
                <header className="admin-topbar">
                    <div>
                        <span>Prof. Ramkrishna More College, Akurdi</span>
                        <strong>{activeTitle}</strong>
                    </div>
                    <div className="admin-account">
                        <span className="admin-avatar" aria-hidden="true">
                            {adminName.slice(0, 1).toUpperCase()}
                        </span>
                        <span className="admin-account-name">{adminName}</span>
                        <button type="button" className="admin-logout-button" onClick={onLogout}>
                            Log out
                        </button>
                    </div>
                </header>

                <main className="admin-content">{content}</main>
            </div>
        </div>
    );
}

export default AdminLogin;
