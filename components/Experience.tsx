import styles from './Experience.module.css';

const experiences = [
    {
        company: 'Vital Analytics',
        role: 'Full Stack AI Developer | Generative AI Engineer',
        period: 'Oct 2024 — Present',
        location: 'Remote',
        achievements: [
            'Built a 24/7 AI Voice Agent using Vapi and n8n to execute dynamic scripts, integrated with GoHighLevel for transcript logging and booking, scaling to 1000+ daily calls.',
            'Engineered a self-healing DevOps system using Qwen3 and LangGraph that monitors logs, uses RAG for root cause analysis, and tests fixes in Docker sandboxes.',
            'Architected a multi-agent LangGraph system using Qwen3-30B to automate Data Management Assessments, reducing manual review time by 70%.',
            'Built a COBOL-to-modern-stack converter using Qwen2.5-Coder, automating transformation into FastAPI/Next.js, cutting migration effort by 80%.',
            'Engineered a RAG pipeline achieving 22% higher retrieval accuracy with 4-bit/8-bit quantization via llama.cpp and vLLM.',
        ],
    },
    {
        company: 'CodeX Technologies',
        role: 'Front-End Web Developer (MERN)',
        period: 'Feb 2023 — Aug 2023',
        location: 'Lahore',
        achievements: [
            'Built full-stack wrappers for OpenAI API models (GPT-3.5/4) with rate limiting and token management.',
            'Optimized system prompts for customer support AI Chatbots, improving response relevance by 40%.',
            'Developed intuitive React.js frontends with streaming responses (Server-Sent Events) for real-time AI interactions.',
        ],
    },
    {
        company: 'SparkoSol',
        role: 'Machine Learning Engineer Intern',
        period: 'Jul 2021 — Sep 2021',
        location: 'Multan',
        achievements: [
            'Achieved 15% app performance improvement through code optimization techniques.',
            'Trained and evaluated Supervised Learning models using Scikit-learn with optimized accuracy.',
            'Created insightful visualizations using Matplotlib and Seaborn to identify feature correlations.',
        ],
    },
];

export default function Experience() {
    return (
        <section id="experience" className={`section section-alt ${styles.experience}`}>
            <div className="container">
                <h2 className="section-title">Work Experience</h2>
                <p className="section-subtitle">
                    My professional journey in AI and software development
                </p>

                <div className={styles.timeline}>
                    {experiences.map((exp, index) => (
                        <div key={index} className={styles.timelineItem}>
                            <div className={styles.timelineDot}></div>
                            <div className={styles.card}>
                                <div className={styles.cardHeader}>
                                    <div>
                                        <h3 className={styles.company}>{exp.company}</h3>
                                        <p className={styles.role}>{exp.role}</p>
                                    </div>
                                    <div className={styles.meta}>
                                        <span className={styles.period}>{exp.period}</span>
                                        <span className={styles.location}>
                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                                                <circle cx="12" cy="10" r="3" />
                                            </svg>
                                            {exp.location}
                                        </span>
                                    </div>
                                </div>
                                <ul className={styles.achievements}>
                                    {exp.achievements.map((achievement, i) => (
                                        <li key={i}>{achievement}</li>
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
