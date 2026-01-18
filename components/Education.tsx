import styles from './Education.module.css';

const education = [
    {
        degree: 'MS Artificial Intelligence',
        institution: 'National University of Sciences & Technology (NUST)',
        location: 'Islamabad, Pakistan',
        period: 'Sep 2023 — Dec 2025',
        thesis: 'Pre-Flood Disaster Damage Detection using Multimodal Deep Learning',
        highlights: [
            'Advanced Generative AI Architectures & Transformer research',
            'LLM Fine-Tuning with LoRA/QLoRA techniques',
            'RAG Systems & Vector Database optimization',
        ],
    },
    {
        degree: 'BS Computer Science',
        institution: 'Air University',
        location: 'Multan, Pakistan',
        period: 'Oct 2018 — Jul 2022',
        highlights: [
            'Data Structures & Algorithms',
            'Software Engineering fundamentals',
            'Mobile & Web Development projects',
        ],
    },
];

export default function Education() {
    return (
        <section id="education" className={`section section-alt ${styles.education}`}>
            <div className="container">
                <h2 className="section-title">Education</h2>
                <p className="section-subtitle">
                    My academic journey in Computer Science and AI
                </p>

                <div className={styles.grid}>
                    {education.map((edu, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.iconWrapper}>
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                                    <path d="M6 12v5c3 3 9 3 12 0v-5" />
                                </svg>
                            </div>
                            <div className={styles.content}>
                                <h3 className={styles.degree}>{edu.degree}</h3>
                                <p className={styles.institution}>{edu.institution}</p>
                                <div className={styles.meta}>
                                    <span className={styles.period}>{edu.period}</span>
                                    <span className={styles.location}>
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                                            <circle cx="12" cy="10" r="3" />
                                        </svg>
                                        {edu.location}
                                    </span>
                                </div>
                                {edu.thesis && (
                                    <p className={styles.thesis}>
                                        <strong>Thesis:</strong> {edu.thesis}
                                    </p>
                                )}
                                <ul className={styles.highlights}>
                                    {edu.highlights.map((highlight, i) => (
                                        <li key={i}>{highlight}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
