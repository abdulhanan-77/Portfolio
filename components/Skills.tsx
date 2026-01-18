import { Brain, Mic, Code, Zap, Database, Cloud } from 'lucide-react';
import styles from './Skills.module.css';

const skillCategories = [
    {
        title: 'Generative AI',
        icon: <Brain size={24} />,
        skills: ['LangChain', 'LlamaIndex', 'LangGraph', 'RAG', 'Qwen3', 'Gemma3', 'Phi-4', 'Mistral', 'DeepSeek'],
    },
    {
        title: 'Voice AI & Automation',
        icon: <Mic size={24} />,
        skills: ['Vapi', 'Twilio', 'Retell', 'Whisper', 'Deepgram', 'n8n', 'Playwright', 'Browser Use', 'MCP'],
    },
    {
        title: 'Languages & Frameworks',
        icon: <Code size={24} />,
        skills: ['Python', 'FastAPI', 'Next.js', 'PyTorch', 'SQLAlchemy', 'React', 'TypeScript'],
    },
    {
        title: 'Inference & Optimization',
        icon: <Zap size={24} />,
        skills: ['vLLM', 'Ollama', 'llama.cpp', 'Hugging Face', '4-bit/8-bit Quantization', 'CUDA'],
    },
    {
        title: 'Data & Databases',
        icon: <Database size={24} />,
        skills: ['PySpark', 'Pandas', 'NumPy', 'OpenCV', 'SpaCy', 'Crawl4AI', 'Neo4j', 'PostgreSQL', 'FAISS'],
    },
    {
        title: 'DevOps & Cloud',
        icon: <Cloud size={24} />,
        skills: ['Docker', 'Kubernetes', 'Git', 'CI/CD Pipelines', 'AWS', 'Linux'],
    },
];

export default function Skills() {
    return (
        <section id="skills" className={`section ${styles.skills}`}>
            <div className="container">
                <h2 className="section-title">Skills & Technologies</h2>
                <p className="section-subtitle">
                    The tools and technologies I use to bring ideas to life
                </p>

                <div className={styles.grid}>
                    {skillCategories.map((category, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.cardHeader}>
                                <span className={styles.icon}>{category.icon}</span>
                                <h3 className={styles.cardTitle}>{category.title}</h3>
                            </div>
                            <div className={styles.skillList}>
                                {category.skills.map((skill, skillIndex) => (
                                    <span key={skillIndex} className={styles.skill}>
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
