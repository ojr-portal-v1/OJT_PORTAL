import React, { useState } from 'react';
import './company_login.css';

const DASHBOARD_SECTIONS = [
    { id: 'overview', label: 'Dashboard', number: '01' },
    { id: 'profile', label: 'Company Profile', number: '02' },
    { id: 'post-internship', label: 'Post Internship', number: '03' },
    { id: 'post-job', label: 'Post Job', number: '04' },
    { id: 'vacancies', label: 'Manage Vacancies', number: '05' },
    { id: 'applicants', label: 'View Applicants', number: '06' },
    { id: 'shortlisted', label: 'Shortlisted Students', number: '07' },
    { id: 'interviews', label: 'Interview Schedule', number: '08' },
    { id: 'selected', label: 'Selected Candidates', number: '09' },
    { id: 'completed', label: 'Completed & OJT Docs', number: '10' },
];

const VACANCY_STATUSES = ['Open', 'Paused', 'Closed'];

function CompanyLogin({ initialProfile = {}, onLogout }) {
    const [activeSection, setActiveSection] = useState('overview');
    const [menuOpen, setMenuOpen] = useState(false);
    const [selectedApplicant, setSelectedApplicant] = useState(false);
    const [stageRoleSelected, setStageRoleSelected] = useState({
        shortlisted: false,
        interviews: false,
        selected: false,
        completed: false,
    });

    const vacancies = [];
    const applications = [];
    const announcements = [];

    const companyName = initialProfile.companyName || 'Company Account';
    const approvalStatus = initialProfile.approvalStatus || 'Pending review';
    const isApproved = approvalStatus.toLowerCase() === 'approved';
    const activeTitle =
        DASHBOARD_SECTIONS.find((sec) => sec.id === activeSection)?.label || 'Company Dashboard';

    function selectSection(sectionId) {
        setActiveSection(sectionId);
        setMenuOpen(false);
        setSelectedApplicant(false);
    }

    function renderApprovalNotice() {
        return (
            <div className="company-approval-notice" role="status">
                <span className="company-approval-mark" aria-hidden="true">!</span>
                <div>
                    <strong>Awaiting placement cell verification</strong>
                    <p>
                        Complete your organization profile while the placement cell reviews your
                        registration. Posting internships and jobs unlocks upon approval.
                    </p>
                </div>
            </div>
        );
    }

    function renderCompanyProfile() {
        return (
            <form className="company-panel" onSubmit={(e) => e.preventDefault()}>
                <div className="company-panel-heading">
                    <div>
                        <span className="company-eyebrow">ORGANIZATION DETAILS</span>
                        <h3>Company profile</h3>
                        <p>
                            Maintain accurate contact, industry, and overview details for students
                            and the placement cell.
                        </p>
                    </div>
                    <span className={`company-verification-badge ${isApproved ? 'approved' : 'pending'}`}>
                        {isApproved ? 'Verified partner' : approvalStatus}
                    </span>
                </div>

                {!isApproved && renderApprovalNotice()}

                <div className="company-profile-fields">
                    <label className="company-field">
                        <span>Company / organization name</span>
                        <input name="name" defaultValue={initialProfile.companyName || ''} />
                    </label>
                    <label className="company-field">
                        <span>Official email</span>
                        <input name="email" type="email" defaultValue={initialProfile.email || ''} />
                    </label>
                    <label className="company-field">
                        <span>Contact person</span>
                        <input name="contactPerson" placeholder="HR or Campus Recruiter" />
                    </label>
                    <label className="company-field">
                        <span>Contact number</span>
                        <input name="phone" type="tel" />
                    </label>
                    <label className="company-field">
                        <span>Company website</span>
                        <input name="website" type="url" placeholder="https://company.com" />
                    </label>
                    <label className="company-field">
                        <span>Industry sector</span>
                        <input name="industry" placeholder="e.g. Information Technology" />
                    </label>
                    <label className="company-field company-field-wide">
                        <span>Organization overview</span>
                        <textarea name="description" rows="4" />
                    </label>
                </div>

                <div className="company-form-footer">
                    <p>Account verification status: {approvalStatus}</p>
                    <button type="submit" className="company-primary-button">
                        Save company profile
                    </button>
                </div>
            </form>
        );
    }

    function renderVacancyForm(type) {
        const isInternship = type === 'internship';
        const title = isInternship ? 'Post an internship (OJT)' : 'Post a job vacancy';

        return (
            <form className="company-panel" onSubmit={(e) => e.preventDefault()}>
                <div className="company-panel-heading">
                    <div>
                        <span className="company-eyebrow">NEW OPPORTUNITY</span>
                        <h3>{title}</h3>
                    </div>
                    <span className={`company-verification-badge ${isApproved ? 'approved' : 'pending'}`}>
                        {isApproved ? 'Verified partner' : approvalStatus}
                    </span>
                </div>

                <div className="company-vacancy-fields">
                    <label className="company-field company-field-wide">
                        <span>Position title</span>
                        <input
                            placeholder={
                                isInternship
                                    ? 'e.g. Software Development Intern'
                                    : 'e.g. Graduate Analyst'
                            }
                        />
                    </label>
                    <label className="company-field">
                        <span>Eligible faculty / stream</span>
                        <select defaultValue="Science">
                            <option value="All faculties">All faculties (Arts, Commerce &amp; Science)</option>
                            <option value="Science">Science</option>
                            <option value="Commerce">Commerce</option>
                            <option value="Arts">Arts</option>
                        </select>
                    </label>
                    <label className="company-field">
                        <span>Eligible department</span>
                        <select defaultValue="">
                            <option value="" disabled>Select department</option>
                            <option value="All departments">All departments (Open to all)</option>
                        </select>
                    </label>
                    <label className="company-field">
                        <span>Qualification / degree</span>
                        <input placeholder="e.g. B.Sc. Computer Science or B.C.A." />
                    </label>
                    <label className="company-field">
                        <span>Minimum aggregate / CGPA</span>
                        <input placeholder="e.g. 60% or 6.5 CGPA" />
                    </label>
                    <label className="company-field">
                        <span>10th (SSC) minimum % (Optional)</span>
                        <input placeholder="e.g. 60% (optional)" />
                    </label>
                    <label className="company-field">
                        <span>12th (HSC) minimum % (Optional)</span>
                        <input placeholder="e.g. 60% (optional)" />
                    </label>
                    <label className="company-field company-field-wide">
                        <span>Required marksheets / documents (Optional)</span>
                        <input placeholder="e.g. 10th, 12th, and latest semester marksheets (optional)" />
                    </label>
                    <label className="company-field company-field-wide">
                        <span>Required skills</span>
                        <input placeholder="Separate skills with commas (e.g. React, SQL, Excel)" />
                    </label>
                    <label className="company-field">
                        <span>{isInternship ? 'Duration & OJT hours' : 'Employment type'}</span>
                        <input
                            placeholder={
                                isInternship ? 'e.g. 3 months (240 hrs OJT)' : 'e.g. Full time'
                            }
                        />
                    </label>
                    <label className="company-field">
                        <span>{isInternship ? 'Monthly stipend' : 'Annual CTC / salary'}</span>
                        <input
                            placeholder={isInternship ? 'e.g. ₹12,000 / month' : 'e.g. ₹3.6 LPA'}
                        />
                    </label>
                    <label className="company-field">
                        <span>Work location &amp; mode</span>
                        <input placeholder="e.g. Pune · Hybrid" />
                    </label>
                    <label className="company-field">
                        <span>Application deadline</span>
                        <input placeholder="e.g. 25 Mar 2027" />
                    </label>
                    <label className="company-field">
                        <span>Number of openings</span>
                        <input type="number" min="1" defaultValue="2" />
                    </label>
                </div>

                <div className="company-form-footer">
                    <p>Postings undergo placement cell review before becoming visible to students.</p>
                    <button type="submit" className="company-primary-button">
                        Publish {type}
                    </button>
                </div>
            </form>
        );
    }

    function renderVacancies() {
        return (
            <section className="company-panel">
                <div className="company-panel-heading">
                    <div>
                        <span className="company-eyebrow">OPPORTUNITY MANAGEMENT</span>
                        <h3>Manage vacancies</h3>
                        <p>
                            Monitor moderation status, update hiring status, and inspect incoming
                            applications per role.
                        </p>
                    </div>
                    <span className="company-count-badge">0 open &amp; live</span>
                </div>

                <div className="company-vacancy-list">
                    {vacancies.map((vacancy, idx) => (
                        <article className="company-vacancy-card" key={vacancy.id || idx}>
                            <div className="company-vacancy-card-heading">
                                <div>
                                    <h4>{vacancy.title}</h4>
                                </div>
                                <label className="company-field company-vacancy-status">
                                    <span>Hiring status</span>
                                    <select defaultValue="Open">
                                        {VACANCY_STATUSES.map((status) => (
                                            <option key={status}>{status}</option>
                                        ))}
                                    </select>
                                </label>
                            </div>
                        </article>
                    ))}
                    {!vacancies.length && (
                        <div className="company-empty-state">
                            No vacancies posted yet. Create an internship or job listing to begin recruiting.
                        </div>
                    )}
                </div>
            </section>
        );
    }

    function renderApplicantsStage() {
        if (selectedApplicant) {
            return (
                <section className="company-panel">
                    <div className="company-back-bar">
                        <button
                            type="button"
                            className="company-back-button"
                            onClick={() => setSelectedApplicant(false)}
                        >
                            ← Back to applicants
                        </button>
                        <span className="company-status-pill">Applied</span>
                    </div>
                    <div className="company-panel-heading">
                        <div>
                            <span className="company-eyebrow">APPLICANT PROFILE &amp; DOCUMENTS</span>
                            <h3>Candidate Name</h3>
                            <p>Applied role details</p>
                        </div>
                        <span className="company-count-badge">PRN: —</span>
                    </div>
                </section>
            );
        }

        return (
            <section className="company-panel">
                <div className="company-panel-heading">
                    <div>
                        <h3>View applicants</h3>
                    </div>
                    <span className="company-count-badge">{applications.length} applicant(s)</span>
                </div>

                <div className="company-toolbar">
                    <select className="company-filter-select" aria-label="Filter by vacancy" defaultValue="All vacancies">
                        <option>All vacancies</option>
                    </select>
                    <select className="company-filter-select" aria-label="Filter by pipeline stage" defaultValue="All">
                        <option value="All">All stages</option>
                        <option value="Applied">Applied (New)</option>
                        <option value="Shortlisted">Shortlisted</option>
                        <option value="Interview scheduled">Interview scheduled</option>
                        <option value="Selected">Selected</option>
                        <option value="Completed">Completed</option>
                        <option value="Rejected">Rejected</option>
                    </select>
                </div>

                <div className="company-empty-state">No applications available.</div>
            </section>
        );
    }

    function renderRoleSelector(stageKey, eyebrow, title, subtitle) {
        return (
            <section className="company-panel">
                <div className="company-panel-heading">
                    <div>
                        <span className="company-eyebrow">{eyebrow}</span>
                        <h3>{title}</h3>
                        <p>{subtitle}</p>
                    </div>
                    <span className="company-count-badge">{vacancies.length} posting(s)</span>
                </div>

                {vacancies.length ? (
                    <div className="company-role-grid">
                        {vacancies.map((vacancy, idx) => (
                            <article className="company-role-card" key={vacancy.id || idx}>
                                <h4>{vacancy.title}</h4>
                                <div className="company-role-card-footer">
                                    <span>0 candidates</span>
                                    <button
                                        type="button"
                                        className="company-primary-button"
                                        onClick={() =>
                                            setStageRoleSelected((prev) => ({ ...prev, [stageKey]: true }))
                                        }
                                    >
                                        Open →
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    <div className="company-empty-state">No postings available yet.</div>
                )}
            </section>
        );
    }

    function renderShortlistedStage() {
        if (!stageRoleSelected.shortlisted) {
            return renderRoleSelector(
                'shortlisted',
                'SHORTLISTED STUDENTS',
                'Select an internship or job',
                'Choose a posting to review shortlisted students and schedule interviews.'
            );
        }

        return (
            <section className="company-panel">
                <div className="company-back-bar">
                    <button
                        type="button"
                        className="company-back-button"
                        onClick={() =>
                            setStageRoleSelected((prev) => ({ ...prev, shortlisted: false }))
                        }
                    >
                        ← Back to postings
                    </button>
                    <span className="company-count-badge">0 shortlisted</span>
                </div>
                <div className="company-empty-state">
                    No shortlisted students remaining for this posting.
                </div>
            </section>
        );
    }

    function renderInterviewsStage() {
        if (!stageRoleSelected.interviews) {
            return renderRoleSelector(
                'interviews',
                'INTERVIEW SCHEDULE',
                'Select an internship or job',
                'Choose a posting to view scheduled interviews and record selection results.'
            );
        }

        return (
            <section className="company-panel">
                <div className="company-back-bar">
                    <button
                        type="button"
                        className="company-back-button"
                        onClick={() =>
                            setStageRoleSelected((prev) => ({ ...prev, interviews: false }))
                        }
                    >
                        ← Back to postings
                    </button>
                    <span className="company-count-badge">0 scheduled</span>
                </div>
                <div className="company-empty-state">
                    No interviews currently scheduled for this posting.
                </div>
            </section>
        );
    }

    function renderSelectedStage() {
        if (!stageRoleSelected.selected) {
            return renderRoleSelector(
                'selected',
                'SELECTED CANDIDATES',
                'Select an internship or job',
                'Choose a posting to view selected students and attach offer letters and joining dates.'
            );
        }

        return (
            <section className="company-panel">
                <div className="company-back-bar">
                    <button
                        type="button"
                        className="company-back-button"
                        onClick={() =>
                            setStageRoleSelected((prev) => ({ ...prev, selected: false }))
                        }
                    >
                        ← Back to postings
                    </button>
                    <span className="company-count-badge">0 selected</span>
                </div>
                <div className="company-empty-state">
                    No selected candidates for this posting yet.
                </div>
            </section>
        );
    }

    function renderCompletedOjtStage() {
        if (!stageRoleSelected.completed) {
            return renderRoleSelector(
                'completed',
                'OJT COMPLETION & DOCUMENTS',
                'Select an internship',
                'Choose an internship to view trainees, record hours and attendance, and upload completion certificates.'
            );
        }

        return (
            <section className="company-panel">
                <div className="company-back-bar">
                    <button
                        type="button"
                        className="company-back-button"
                        onClick={() =>
                            setStageRoleSelected((prev) => ({ ...prev, completed: false }))
                        }
                    >
                        ← Back to internships
                    </button>
                    <span className="company-count-badge">0 completed</span>
                </div>
                <div className="company-empty-state">No trainees currently in this internship.</div>
            </section>
        );
    }

    function renderOverview() {
        return (
            <>
                {!isApproved && renderApprovalNotice()}

                <section className="company-welcome">
                    <div>
                        <h2>Welcome, {companyName}</h2>
                    </div>
                    <span className={`company-verification-badge ${isApproved ? 'approved' : 'pending'}`}>
                        {isApproved ? 'Verified partner' : approvalStatus}
                    </span>
                </section>

                <section className="company-metrics" aria-label="Company recruitment summary">
                    <article><span>Open vacancies</span><strong>0</strong><small>0 total posted</small></article>
                    <article><span>Total applicants</span><strong>0</strong><small>0 awaiting screening</small></article>
                    <article><span>Shortlisted &amp; interviews</span><strong>0</strong><small>0 interview(s) scheduled</small></article>
                    <article><span>Selected &amp; completed</span><strong>0</strong><small>0 OJT completed</small></article>
                </section>

                <section className="company-pipeline-strip" aria-label="Sequential hiring pipeline">
                    <button type="button" className="company-pipeline-card" onClick={() => selectSection('applicants')}>
                        <span>Applicants</span>
                        <strong>0</strong>
                        <small>Screen &amp; shortlist →</small>
                    </button>
                    <button type="button" className="company-pipeline-card" onClick={() => selectSection('shortlisted')}>
                        <span>Shortlisted</span>
                        <strong>0</strong>
                        <small>Schedule interviews →</small>
                    </button>
                    <button type="button" className="company-pipeline-card" onClick={() => selectSection('interviews')}>
                        <span>Interviews</span>
                        <strong>0</strong>
                        <small>Evaluate &amp; select →</small>
                    </button>
                    <button type="button" className="company-pipeline-card" onClick={() => selectSection('selected')}>
                        <span>Selected</span>
                        <strong>0</strong>
                        <small>Issue offers →</small>
                    </button>
                    <button type="button" className="company-pipeline-card" onClick={() => selectSection('completed')}>
                        <span>Completed</span>
                        <strong>0</strong>
                        <small>OJT certificates →</small>
                    </button>
                </section>

                {announcements.length > 0 && (
                    <section className="company-panel">
                        <div className="company-panel-heading">
                            <div>
                                <span className="company-eyebrow">PLACEMENT CELL NOTICES</span>
                                <h3>Announcements</h3>
                            </div>
                            <span className="company-count-badge">{announcements.length} updates</span>
                        </div>
                    </section>
                )}
            </>
        );
    }

    let content;
    if (activeSection === 'overview') content = renderOverview();
    else if (activeSection === 'profile') content = renderCompanyProfile();
    else if (activeSection === 'post-internship') content = renderVacancyForm('internship');
    else if (activeSection === 'post-job') content = renderVacancyForm('job');
    else if (activeSection === 'vacancies') content = renderVacancies();
    else if (activeSection === 'applicants') content = renderApplicantsStage();
    else if (activeSection === 'shortlisted') content = renderShortlistedStage();
    else if (activeSection === 'interviews') content = renderInterviewsStage();
    else if (activeSection === 'selected') content = renderSelectedStage();
    else content = renderCompletedOjtStage();

    return (
        <div className="company-dashboard">
            <aside className="company-sidebar">
                <div className="company-sidebar-header">
                    <a
                        className="company-brand"
                        href="#company-dashboard"
                        onClick={(e) => {
                            e.preventDefault();
                            selectSection('overview');
                        }}
                    >
                        <span className="company-brand-mark">P</span>
                        <span>
                            <strong>OJT Portal</strong>
                            <small>Recruiter workspace</small>
                        </span>
                    </a>
                    <button
                        type="button"
                        className="company-mobile-menu-toggle"
                        aria-label={menuOpen ? 'Close company navigation' : 'Open company navigation'}
                        aria-controls="company-side-nav"
                        aria-expanded={menuOpen}
                        onClick={() => setMenuOpen((prev) => !prev)}
                    >
                        <span className="company-hamburger-line" />
                        <span className="company-hamburger-line" />
                        <span className="company-hamburger-line" />
                    </button>
                </div>

                <div className="company-sidebar-label">COMPANY MENU</div>
                <nav
                    className={`company-side-nav${menuOpen ? ' is-open' : ''}`}
                    id="company-side-nav"
                    aria-label="Company dashboard"
                >
                    {DASHBOARD_SECTIONS.map((section) => (
                        <button
                            type="button"
                            key={section.id}
                            className={`company-nav-item${activeSection === section.id ? ' active' : ''}`}
                            aria-current={activeSection === section.id ? 'page' : undefined}
                            onClick={() => selectSection(section.id)}
                        >
                            <span className="company-nav-number">{section.number}</span>
                            <span>{section.label}</span>
                        </button>
                    ))}
                </nav>

                <div className="company-sidebar-footer">
                    <strong>Partner verification</strong>
                    <span>{approvalStatus}</span>
                </div>
            </aside>

            <div className="company-main">
                <header className="company-topbar">
                    <div>
                        <span>Prof. Ramkrishna More College, Akurdi</span>
                        <strong>{activeTitle}</strong>
                    </div>
                    <div className="company-account">
                        <span className="company-avatar" aria-hidden="true">
                            {companyName.slice(0, 1).toUpperCase()}
                        </span>
                        <span className="company-account-name">{companyName}</span>
                        <button type="button" className="company-logout-button" onClick={onLogout}>
                            Log out
                        </button>
                    </div>
                </header>

                <main className="company-content">{content}</main>
            </div>
        </div>
    );
}

export default CompanyLogin;
