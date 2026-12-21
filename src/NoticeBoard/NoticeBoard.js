import React, { useEffect, useRef, useState } from 'react';
import './NoticeBoard.css';
import { PLACEMENT_NOTICES, JOB_NOTICES } from './noticeData';

const SCROLL_SPEED = 35;

export default function NoticeBoard() {
    const [tab, setTab] = useState('placement');
    const [selectedId, setSelectedId] = useState(null);
    const [paused, setPaused] = useState(false);
    const listBoxRef = useRef(null);

    const notices = tab === 'placement' ? PLACEMENT_NOTICES : JOB_NOTICES;
    const loopedNotices = [...notices, ...notices, ...notices];

    useEffect(() => {
        if (listBoxRef.current) {
            listBoxRef.current.scrollTop = 0;
        }
    }, [tab]);

    useEffect(() => {
        const box = listBoxRef.current;
        if (!box || paused) return;

        let frameId;
        let lastTime = performance.now();
        let scrollPos = box.scrollTop;

        function tick(now) {
            const elapsed = (now - lastTime) / 1000;
            lastTime = now;

            if (Math.abs(box.scrollTop - scrollPos) > 2) {
                scrollPos = box.scrollTop;
            }

            scrollPos += SCROLL_SPEED * elapsed;

            const oneBlockHeight = box.scrollHeight / 3;
            if (oneBlockHeight > 0 && scrollPos >= oneBlockHeight) {
                scrollPos -= oneBlockHeight;
            }

            box.scrollTop = scrollPos;
            frameId = requestAnimationFrame(tick);
        }

        frameId = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frameId);
    }, [paused, tab]);

    return (
        <aside className="hero-notice-box" aria-label="Placement and Job Notices">
            <div className="notice-tabs" role="tablist">
                <button
                    type="button"
                    role="tab"
                    aria-selected={tab === 'placement'}
                    className={`notice-tab${tab === 'placement' ? ' is-active' : ''}`}
                    onClick={() => setTab('placement')}
                >
                    Placement Notice
                </button>
                <button
                    type="button"
                    role="tab"
                    aria-selected={tab === 'job'}
                    className={`notice-tab${tab === 'job' ? ' is-active' : ''}`}
                    onClick={() => setTab('job')}
                >
                    Job Notice
                </button>
            </div>

            <div
                className="notice-viewport"
                ref={listBoxRef}
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                onTouchStart={() => setPaused(true)}
                onTouchEnd={() => setPaused(false)}
            >
                <ul className="notice-marquee-list">
                    {loopedNotices.map((item, index) => (
                        <li
                            key={`${item.id}-${index}`}
                            className={`notice-item${selectedId === item.id ? ' is-selected' : ''}`}
                            onClick={() => setSelectedId(item.id)}
                        >
                            <div className="notice-meta">
                                <span className="notice-date">{item.date}</span>
                                {item.tag && <span className="notice-badge">{item.tag}</span>}
                            </div>
                            <a href={item.link} className="notice-title">
                                {item.title}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </aside>
    );
}