import styles from './About.module.css';

const stats = [
    { value: '70%', label: 'Workflow Reduction' },
    { value: '1000+', label: 'Daily AI Calls' },
    { value: '22%', label: 'RAG Accuracy Boost' },
];

export default function About() {
    return (
        <section id="about" className={`section ${styles.about}`}>
            <div className="container">
                <h2 className="section-title">About Me</h2>
                <p className="section-subtitle">
                    From Full Stack Engineering to Autonomous AI Architect
                </p>

                <div className={styles.content}>
                    <div className={styles.bio}>
                        <p>
                            My journey began in mobile and web development, where I mastered the art of
                            building pixel-perfect applications using Flutter and the MERN stack. But I
                            quickly realized that the future of software wasn't just in interfaces—but in intelligence.
                        </p>
                        <p>
                            Pursuing a Master's in Artificial Intelligence at NUST, I pivoted to the bleeding
                            edge of technology: <strong>Generative AI</strong>. Today, I combine my engineering roots with
                            deep research into Large Language Models (LLMs) and Reinforcement Learning.
                        </p>
                        <p>
                            I act as a <span className={styles.highlight}>Full Stack AI Developer</span>, meaning I handle the entire pipeline.
                            I don't just write Python scripts to call an API—I build the FastAPI backend,
                            optimize the Vector Database (Pinecone/Neo4j) for retrieval, and design the React
                            frontend for the user. My signature projects include <strong>self-healing DevOps agents</strong> and
                            <strong> enterprise-grade AI Chatbots</strong> that handle complex reasoning tasks.
                        </p>

                        <div className={styles.languages}>
                            <span className={styles.languageLabel}>Languages:</span>
                            <span className={styles.language}>🇵🇰 Urdu (Native)</span>
                            <span className={styles.language}>🇬🇧 English (Professional)</span>
                        </div>
                    </div>

                    <div className={styles.statsGrid}>
                        {stats.map((stat, index) => (
                            <div key={index} className={styles.statCard}>
                                <span className={styles.statValue}>{stat.value}</span>
                                <span className={styles.statLabel}>{stat.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
