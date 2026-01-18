'use client';

import { useState } from 'react';
import { Play, Github, Code2, Bot } from 'lucide-react';
import ProjectModal from './ProjectModal';
import styles from './Projects.module.css';

const projects = [
    {
        title: 'AI Voice Agent for Real Estate',
        description: 'Built a 24/7 AI Voice Agent using Vapi and n8n that executes dynamic scripts, integrated with GoHighLevel.',
        fullDescription: 'Architected and deployed a production-ready AI Voice Agent capable of handling over 1000 daily calls. The system uses Vapi for voice synthesis and recognition, orchestrated by n8n workflows to handle complex logic. It seamlessly integrates with GoHighLevel CRM to log transcripts, update lead status, and schedule appointments in real-time.',
        images: ['/images/voice-agent-1.png'],
        tags: ['Vapi', 'n8n', 'GoHighLevel'],
        techStack: ['Vapi', 'n8n', 'GoHighLevel API', 'Python', 'Webhooks'],
        challenges: [
            'Reducing voice latency to under 400ms for natural conversation.',
            'Handling interruptions and turn-taking logic effectively.',
            'Syncing real-time call data with CRM without race conditions.'
        ],
        liveLink: '#',
        repoLink: 'https://github.com/abdulhanan-77'
    },
    {
        title: 'Self-Healing DevOps System',
        description: 'Autonomous system using Qwen3 and LangGraph that monitors logs and performs root cause analysis.',
        fullDescription: 'Engineered a resilient DevOps automation system that autonomously monitors server logs. Upon detecting anomalies, it triggers a Qwen3-based agent to analyze the root cause using RAG on documentation. It then proposes fixes, tests them in isolated Docker sandboxes, and awaits human approval for deployment.',
        images: ['/images/devops-1.png'],
        tags: ['LangGraph', 'Qwen3', 'RAG'],
        techStack: ['LangGraph', 'Qwen3', 'Docker SDK', 'Neo4j', 'FastAPI'],
        challenges: [
            'Ensuring the agent does not execute destructive commands.',
            'Building a reliable sandbox environment for automated testing.',
            'Minimizing hallucinations in root cause analysis.'
        ],
        repoLink: 'https://github.com/abdulhanan-77'
    },
    {
        title: 'COBOL to Full Stack Migration',
        description: 'Legacy code converter using Qwen2.5-Coder to automate CICS to FastAPI/Next.js transformation.',
        fullDescription: 'Developed a specialized LLM pipeline to modernize legacy banking infrastructure. The system parses COBOL/CICS code, generates equivalent Python (FastAPI) business logic and React (Next.js) frontends, and writes comprehensive tests.',
        images: ['/images/cobol-1.png'],
        tags: ['Qwen2.5-Coder', 'FastAPI', 'Next.js'],
        techStack: ['Qwen2.5-Coder', 'Devstral', 'AST Parsing', 'Next.js', 'PostgreSQL'],
        challenges: [
            'Mapping stateful mainframe logic to stateless REST APIs.',
            'Handling EBCDIC to ASCII data conversion nuances.',
            'Generating maintainable, idiomatic code rather than direct line-by-line translation.'
        ],
        repoLink: 'https://github.com/abdulhanan-77'
    },
    {
        title: 'High-Precision RAG Pipeline',
        description: 'RAG pipeline with 22% higher accuracy using 4-bit/8-bit quantization via llama.cpp and vLLM.',
        fullDescription: 'Designed a high-performance Retrieval-Augmented Generation system. By implementing hybrid search (dense + sparse) and fine-tuning the reranking step, I achieved a 22% improvement in retrieval accuracy over baseline. Optimized for cost and latency using quantized models.',
        images: ['/images/rag-1.png'],
        tags: ['RAG', 'vLLM', 'Quantization'],
        techStack: ['LlamaIndex', 'Mistral-NeMo', 'llama.cpp', 'vLLM', 'Qdrant'],
        challenges: [
            'Balancing retrieval latency with accuracy (Re-ranking overhead).',
            'Effective chunking strategies for diverse document types.',
            'Deploying quantized models without significant quality degradation.'
        ],
        repoLink: 'https://github.com/abdulhanan-77'
    },
];

export default function Projects() {
    const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const openModal = (project: typeof projects[0]) => {
        setSelectedProject(project);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
    };

    return (
        <section id="projects" className={`section ${styles.projects}`}>
            <div className="container">
                <h2 className="section-title">Featured Projects</h2>
                <p className="section-subtitle">
                    Some of my recent work in AI and automation
                </p>

                <div className={styles.grid}>
                    {projects.map((project, index) => (
                        <div key={index} className={styles.card} onClick={() => openModal(project)}>
                            <div className={styles.imageWrapper}>
                                {project.images && project.images.length > 0 ? (
                                    <img
                                        src={project.images[0]}
                                        alt={project.title}
                                        className={styles.cardImage}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                ) : (
                                    <div className={styles.imagePlaceholder}>
                                        <Bot size={48} className={styles.placeholderIcon} />
                                        <span className={styles.placeholderText}>AI Project</span>
                                    </div>
                                )}
                                <div className={styles.overlay}>
                                    <span className={styles.viewBtn}>View Details</span>
                                </div>
                            </div>
                            <div className={styles.content}>
                                <h3 className={styles.title}>{project.title}</h3>
                                <p className={styles.description}>{project.description}</p>
                                <div className={styles.tags}>
                                    {project.tags.map((tag, tagIndex) => (
                                        <span key={tagIndex} className={styles.tag}>
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <ProjectModal
                project={selectedProject}
                isOpen={isModalOpen}
                onClose={closeModal}
            />
        </section>
    );
}
