import React, { useRef, useState } from 'react';
import './student_resume_section.css';

const ALLOWED_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];
const ALLOWED_EXTS = ['.pdf', '.jpg', '.jpeg', '.png'];

function toDataUrl(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error('Could not read file.'));
        reader.readAsDataURL(file);
    });
}

export function StudentResumePreview({ student }) {
    const [open, setOpen] = useState(false);

    const name = student?.resume || student?.resumeName || '';
    const type = student?.resumeType || name.split('.').pop()?.toUpperCase() || '';
    const url = student?.resumeDataUrl;

    if (!url) return null;

    return (
        <>
            <button type="button" className="student-resume-preview" onClick={() => setOpen(true)}>
                Preview
            </button>

            {open && (
                <div
                    className="student-resume-preview-backdrop"
                    onClick={() => setOpen(false)}
                >
                    <section
                        className="student-resume-preview-dialog"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="student-resume-preview-header">
                            <strong>{name}</strong>
                            <button
                                type="button"
                                className="student-resume-preview-close"
                                onClick={() => setOpen(false)}
                            >
                                Close
                            </button>
                        </div>

                        {type === 'PDF' ? (
                            <iframe title={name} src={`${url}#toolbar=0&navpanes=0`} />
                        ) : (
                            <img src={url} alt={name} draggable="false" />
                        )}
                    </section>
                </div>
            )}
        </>
    );
}

function StudentResumeSection({ student, setStudent, onSaveProfile, showActions = false, compact = false }) {
    const fileRef = useRef(null);
    const [msg, setMsg] = useState('');
    const [saving, setSaving] = useState(false);

    const name = student?.resume || student?.resumeName || '';
    const badge = student?.resumeType || name.split('.').pop()?.toUpperCase() || '';
    const canEdit = showActions && !compact;

    async function updateResume(data) {
        setSaving(true);
        setMsg('');
        try {
            const next = { ...student, ...data };
            if (onSaveProfile) await onSaveProfile(next);
            if (setStudent) setStudent(next);
        } catch (err) {
            setMsg(err.message || 'Something went wrong.');
        } finally {
            setSaving(false);
        }
    }

    async function handleUpload(e) {
        const file = e.target.files?.[0];
        e.target.value = '';
        if (!file) return;

        const lower = file.name.toLowerCase();
        const valid = ALLOWED_TYPES.includes(file.type) || ALLOWED_EXTS.some((ext) => lower.endsWith(ext));
        if (!valid) {
            setMsg('Please select a PDF, JPG, or PNG file.');
            return;
        }

        const url = await toDataUrl(file);
        const size = `${Math.max(1, Math.round(file.size / 1024))} KB`;
        const ext = lower.endsWith('.jpeg') ? 'JPG' : file.name.split('.').pop().toUpperCase();

        await updateResume({
            resume: file.name,
            resumeName: file.name,
            resumeSize: size,
            resumeType: ext,
            resumeDataUrl: url,
            resumeUpdatedAt: new Date().toISOString(),
        });
        setMsg('Resume saved to profile.');
    }

    async function handleDelete() {
        await updateResume({
            resume: '',
            resumeName: '',
            resumeSize: '',
            resumeType: '',
            resumeDataUrl: '',
            resumeUpdatedAt: '',
        });
        if (fileRef.current) fileRef.current.value = '';
        setMsg('Resume removed.');
    }

    return (
        <div id="student-resume-section" className="profile-saved-box">
            <span>RESUME ATTACHMENT (PDF / JPG / PNG)</span>

            {canEdit && (
                <input
                    ref={fileRef}
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                    className="student-visually-hidden"
                    onChange={handleUpload}
                />
            )}

            <div className="profile-saved-resume-row">
                <div>
                    {name && badge && (
                        <span className={`profile-pdf-pill ${badge === 'PDF' ? 'is-pdf' : 'is-img'}`}>
                            {badge}
                        </span>
                    )}{' '}
                    <strong>{name ? `${name}${student?.resumeSize ? ` (${student.resumeSize})` : ''}` : 'No resume uploaded yet'}</strong>
                </div>

                {canEdit && (
                    <div className="profile-resume-btns">
                        <StudentResumePreview student={student} />
                        <button
                            type="button"
                            className="student-secondary-button profile-compact-btn"
                            disabled={saving}
                            onClick={() => fileRef.current?.click()}
                        >
                            {saving ? 'Saving...' : name ? 'Replace' : 'Upload Resume'}
                        </button>
                        {name && (
                            <button
                                type="button"
                                className="profile-delete-btn"
                                disabled={saving}
                                onClick={handleDelete}
                            >
                                Delete
                            </button>
                        )}
                    </div>
                )}
            </div>

            {msg && <small className="profile-empty-muted">{msg}</small>}
        </div>
    );
}

export default StudentResumeSection;