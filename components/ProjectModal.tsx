'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { X, ExternalLink, Github, ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './ProjectModal.module.css';

interface Project {
    title: string;
    description: string;
    fullDescription: string;
    images: string[];
    tags: string[];
    techStack: string[];
    liveLink?: string;
    repoLink?: string;
    challenges?: string[];
}

interface ProjectModalProps {
    project: Project | null;
    isOpen: boolean;
    onClose: () => void;
}

export default function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen || !project) return null;

    const nextImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentImageIndex((prev) => (prev + 1) % project.images.length);
    };

    const prevImage = (e: React.MouseEvent) => {
        e.stopPropagation();
        setCurrentImageIndex((prev) => (prev - 1 + project.images.length) % project.images.length);
    };

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                <button className={styles.closeBtn} onClick={onClose}>
                    <X size={24} />
                </button>

                <div className={styles.imageGallery}>
                    <div className={styles.mainImageWrapper}>
                        {project.images.length > 0 ? (
                            <Image
                                src={project.images[currentImageIndex]}
                                alt={`${project.title} screenshot ${currentImageIndex + 1}`}
                                fill
                                className={styles.mainImage}
                                style={{ objectFit: 'cover' }}
                            />
                        ) : (
                            <div className={styles.placeholderImage}>
                                <span>No Image Available</span>
                            </div>
                        )}

                        {project.images.length > 1 && (
                            <>
                                <button className={`${styles.navBtn} ${styles.prevBtn}`} onClick={prevImage}>
                                    <ChevronLeft size={24} />
                                </button>
                                <button className={`${styles.navBtn} ${styles.nextBtn}`} onClick={nextImage}>
                                    <ChevronRight size={24} />
                                </button>
                                <div className={styles.dots}>
                                    {project.images.map((_, idx) => (
                                        <span
                                            key={idx}
                                            className={`${styles.dot} ${idx === currentImageIndex ? styles.activeDot : ''}`}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setCurrentImageIndex(idx);
                                            }}
                                        />
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                </div>

                <div className={styles.content}>
                    <div className={styles.header}>
                        <h2 className={styles.title}>{project.title}</h2>
                        <div className={styles.links}>
                            {project.liveLink && (
                                <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className={styles.linkBtn}>
                                    <ExternalLink size={16} /> Live Demo
                                </a>
                            )}
                            {project.repoLink && (
                                <a href={project.repoLink} target="_blank" rel="noopener noreferrer" className={styles.linkBtn}>
                                    <Github size={16} /> Repository
                                </a>
                            )}
                        </div>
                    </div>

                    <p className={styles.description}>{project.fullDescription}</p>

                    <div className={styles.section}>
                        <h3 className={styles.sectionTitle}>Key Tech Stack</h3>
                        <div className={styles.tags}>
                            {project.techStack.map((tech, index) => (
                                <span key={index} className={styles.techTag}>
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>

                    {project.challenges && project.challenges.length > 0 && (
                        <div className={styles.section}>
                            <h3 className={styles.sectionTitle}>Key Challenges Solved</h3>
                            <ul className={styles.challengesList}>
                                {project.challenges.map((challenge, index) => (
                                    <li key={index}>{challenge}</li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
