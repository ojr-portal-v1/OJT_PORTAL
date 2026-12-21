function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error('Could not read resume file.'));
        reader.readAsDataURL(file);
    });
}

export async function fetchstudentData(prn) {
    const cleanPrn = String(prn || '').trim().toUpperCase();
    return cleanPrn ? { prn: cleanPrn } : null;
}

export async function updatestudentData(prn, profileData) {
    const cleanPrn = String(prn || '').trim().toUpperCase();
    if (!cleanPrn) {
        throw new Error('PRN is required.');
    }

    let resumeDataUrl = profileData.resumeDataUrl || '';
    if (profileData.resumeFile) {
        resumeDataUrl = await fileToBase64(profileData.resumeFile);
    } else if (!profileData.resume) {
        resumeDataUrl = '';
    }

    const now = new Date().toISOString();

    return {
        prn: cleanPrn,
        cgpa: profileData.cgpa || '',
        skills: profileData.skills || '',
        bio: profileData.bio || '',
        resume: profileData.resume || '',
        resumeName: profileData.resume || '',
        resumeSize: profileData.resumeSize || '',
        resumeType: profileData.resumeType || '',
        resumeDataUrl,
        resumeUpdatedAt: profileData.resume ? now : '',
        updatedAt: now,
    };
}
