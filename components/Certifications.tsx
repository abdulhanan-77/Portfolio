import { Award, BookOpen, Globe, BarChart } from 'lucide-react';
import styles from './Certifications.module.css';

const certifications = [
    {
        name: 'Supervised Machine Learning',
        issuer: 'DeepLearning.AI / Stanford',
        icon: <Award size={24} />,
        pdfUrl: '/certificates/supervised-ml.pdf',
    },
    {
        name: 'Unsupervised Learning & Recommenders',
        issuer: 'DeepLearning.AI / Stanford',
        icon: <Award size={24} />,
        pdfUrl: '/certificates/unsupervised-learning.pdf',
    },
    {
        name: 'AI for Good Specialization',
        issuer: 'DeepLearning.AI',
        icon: <Globe size={24} />,
        pdfUrl: '/certificates/ai-for-good.pdf',
    },
    {
        name: 'What is Data Science?',
        issuer: 'IBM',
        icon: <BookOpen size={24} />,
        pdfUrl: '/certificates/data-science.pdf',
    },
    {
        name: 'Tableau Fundamentals',
        issuer: 'DataCamp',
        icon: <BarChart size={24} />,
        pdfUrl: '/certificates/tableau.pdf',
    },
    {
        name: 'Frontend Developer Path',
        issuer: 'Scrimba',
        icon: <Code size={24} />,
    },
];

import { Code } from 'lucide-react';

export default function Certifications() {
    return (
        <section id="certifications" className={`section ${styles.certifications}`}>
            <div className="container">
                <h2 className="section-title">Certifications</h2>
                <p className="section-subtitle">
                    Professional certifications and courses completed
                </p>

                <div className={styles.grid}>
                    {certifications.map((cert, index) => (
                        <a
                            key={index}
                            href={cert.pdfUrl || '#'}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.cardLink}
                        >
                            <div className={styles.card}>
                                <span className={styles.icon}>{cert.icon}</span>
                                <div className={styles.content}>
                                    <h3 className={styles.name}>{cert.name}</h3>
                                    <p className={styles.issuer}>{cert.issuer}</p>
                                </div>
                                <div className={styles.badge}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
