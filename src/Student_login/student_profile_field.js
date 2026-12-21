import React, { useEffect, useState } from 'react';
import { StudentResumePreview } from './student_resume_section';
import './student_profile_field.css';

function StudentProfile({ student, setStudent, onSaveProfile, onOpenResumeSection }) {
    const hasSavedData = Boolean(
        student?.cgpa ||
        student?.resume ||
        student?.resumeName ||
        student?.skills?.trim() ||
        student?.bio?.trim()
    );

    const [notice, setNotice] = useState('');
    const [saving, setSaving] = useState(false);
    const [editing, setEditing] = useState(!hasSavedData);

    useEffect(() => {
        if (hasSavedData) {
            setEditing(false);
        }
    }, [hasSavedData]);

    function handleChange(e) {
        const { name, value } = e.target;
        setStudent((prev) => ({ ...prev, [name]: value }));
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setSaving(true);
        setNotice('');

        try {
            if (onSaveProfile) {
                await onSaveProfile(student);
            }
            setEditing(false);
            setNotice('Profile saved successfully.');
        } catch (err) {
            setNotice(err.message || 'Unable to save profile.');
        } finally {
            setSaving(false);
        }
    }

    const avatarLetter = (student?.fullName || student?.prn || 'S').trim().charAt(0).toUpperCase();
    const skillsList = (student?.skills || '')
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean);
    const resumeName = student?.resume || student?.resumeName || '';

    return (
        <div className="profile-center-shell">
            {notice && <div className="student-notice">{notice}</div>}

            <article className="profile-unified-card">
                <div className="profile-cover-banner">
                    <span className="profile-college-tag">PDEA · PROF. RAMKRISHNA MORE COLLEGE</span>
                    <span className={`profile-status-chip ${student?.isVerified ? 'verified' : 'pending'}`}>
                        {student?.isVerified ? '✓ Verified Student' : '● Verification Pending'}
                    </span>
                </div>

                <div className="profile-identity-center">
                    <div className="profile-avatar-ring">
                        {student?.photo ? (
                            <img
                                src={student.photo}
                                alt={student.fullName || 'Student'}
                                onError={() => setStudent((prev) => ({ ...prev, photo: '' }))}
                            />
                        ) : (
                            <span>{avatarLetter}</span>
                        )}
                    </div>

                    <h2>{student?.fullName || 'Student Name'}</h2>
                    <p className="profile-email-text">{student?.email || 'Email not linked'}</p>

                    <div className="profile-prn-pill">
                        <span>PRN :</span>
                        <strong>{student?.prn || 'Not Assigned'}</strong>
                    </div>
                </div>

                <div className="profile-reg-strip">
                    <div className="profile-reg-item">
                        <span>FACULTY</span>
                        <strong>{student?.faculty || 'Pending sync'}</strong>
                    </div>
                    <div className="profile-reg-item">
                        <span>COURSE / PROGRAM</span>
                        <strong>{student?.course || 'Pending sync'}</strong>
                    </div>
                    <div className="profile-reg-item">
                        <span>DEPARTMENT</span>
                        <strong>{student?.department || 'Pending sync'}</strong>
                    </div>
                    <div className="profile-reg-item">
                        <span>ACADEMIC YEAR</span>
                        <strong>{student?.academicYear || 'Pending sync'}</strong>
                    </div>
                </div>

                <div className="profile-section-divider" />

                <div className="profile-career-body">
                    <div className="profile-career-header">
                        <div>
                            <h3>Career &amp; Academic Profile</h3>
                            <p>
                                {editing
                                    ? 'Update your CGPA, skills, and career objective for placement eligibility.'
                                    : 'Your saved academic and placement profile.'}
                            </p>
                        </div>

                        {!editing && (
                            <button
                                type="button"
                                className="student-secondary-button"
                                onClick={() => {
                                    setEditing(true);
                                    setNotice('');
                                }}
                            >
                                Edit Profile
                            </button>
                        )}
                    </div>

                    {!editing ? (
                        <div className="profile-saved-summary">
                            <div className="profile-saved-grid">
                                <div className="profile-saved-box">
                                    <span>CGPA</span>
                                    <strong>{student?.cgpa || 'Not added'}</strong>
                                </div>

                                <div className="profile-saved-box">
                                    <span>UPLOADED RESUME</span>
                                    <div className="profile-saved-resume-row">
                                        <strong>{resumeName || 'No resume uploaded yet'}</strong>
                                        <StudentResumePreview student={student} />
                                        {onOpenResumeSection && (
                                            <button
                                                type="button"
                                                className="student-text-button"
                                                onClick={onOpenResumeSection}
                                            >
                                                Manage Resume
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="profile-saved-block">
                                <span>SKILL</span>
                                {skillsList.length > 0 ? (
                                    <div className="profile-skill-tags">
                                        {skillsList.map((skill, index) => (
                                            <span key={`${skill}-${index}`}>{skill}</span>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="profile-empty-muted">No skills added yet.</p>
                                )}
                            </div>

                            <div className="profile-saved-block">
                                <span>CAREER OBJECTIVE</span>
                                <p className="profile-bio-display">
                                    {student?.bio?.trim() || 'No career objective added yet.'}
                                </p>
                            </div>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="profile-career-form">
                            <div className="profile-two-col">
                                <label className="student-field">
                                    <span>CGPA</span>
                                    <input
                                        type="text"
                                        inputMode="decimal"
                                        name="cgpa"
                                        value={student?.cgpa || ''}
                                        onChange={handleChange}
                                        placeholder="Enter CGPA (e.g. 8.65)"
                                    />
                                </label>

                                <div className="profile-saved-box">
                                    <span>UPLOADED RESUME</span>
                                    <div className="profile-saved-resume-row">
                                        <strong>{resumeName || 'No resume uploaded yet'}</strong>
                                        <StudentResumePreview student={student} />
                                        {onOpenResumeSection && (
                                            <button
                                                type="button"
                                                className="student-text-button"
                                                onClick={onOpenResumeSection}
                                            >
                                                Manage Resume
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="student-field">
                                <span>Skill</span>
                                <input
                                    type="text"
                                    name="skills"
                                    value={student?.skills || ''}
                                    onChange={handleChange}
                                    placeholder="Type skills separated by commas (e.g. Python, Java, SQL, Flask, HTML)"
                                />
                                {skillsList.length > 0 && (
                                    <div className="profile-skill-tags">
                                        {skillsList.map((skill, index) => (
                                            <span key={`${skill}-${index}`}>{skill}</span>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <label className="student-field">
                                <span>Career Objective</span>
                                <textarea
                                    rows="4"
                                    name="bio"
                                    value={student?.bio || ''}
                                    onChange={handleChange}
                                    placeholder="Summarize your technical strengths, academic projects, and the OJT roles you are targeting..."
                                />
                            </label>

                            <div className="student-form-footer">
                                <p>Registration identity fields remain locked as per college records.</p>
                                <button type="submit" className="student-primary-button" disabled={saving}>
                                    {saving ? 'Saving...' : 'Save Career Profile'}
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </article>
        </div>
    );
}

export default StudentProfile;