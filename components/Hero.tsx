import Image from 'next/image';
import { Linkedin, Github, Mail, Phone, Download, ArrowRight, Bot } from 'lucide-react';
import styles from './Hero.module.css';

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={styles.greeting}>Hello, I'm</div>
                    <h1 className={styles.name}>Syed Abdul Hanan</h1>
                    <h2 className={styles.title}>
                        Full Stack AI Developer <span className={styles.separator}>|</span> Generative AI & AI Agents
                    </h2>
                    <p className={styles.tagline}>
                        I engineer scalable, production-ready Generative AI systems. From autonomous AI Agents
                        to responsive AI Chatbots, I bridge the gap between complex models and user-friendly applications.
                    </p>

                    <div className={styles.buttons}>
                        <a href="#projects" className={styles.btnPrimary}>
                            View Projects
                            <ArrowRight size={20} />
                        </a>
                        <a href="/resume.pdf" download className={styles.btnOutline}>
                            <Download size={20} />
                            Download Resume
                        </a>
                    </div>

                    <div className={styles.socials}>
                        <a href="https://www.linkedin.com/in/syed-abdul-hanan-ai-engineer/" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="LinkedIn">
                            <Linkedin size={22} />
                        </a>
                        <a href="https://github.com/abdulhanan-77" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="GitHub">
                            <Github size={22} />
                        </a>
                        <a href="mailto:abdul07hanan07@gmail.com" className={`${styles.socialLink} ${styles.socialLinkWithText}`} aria-label="Email">
                            <Mail size={22} />
                            <span>abdul07hanan07@gmail.com</span>
                        </a>
                        <a href="tel:+923351712831" className={`${styles.socialLink} ${styles.socialLinkWithText}`} aria-label="Phone">
                            <Phone size={22} />
                            <span>+92 335 1712831</span>
                        </a>
                    </div>
                </div>

                <div className={styles.imageWrapper}>
                    <div className={styles.imageContainer}>
                        <Image
                            src="/images/profile.png"
                            alt="Syed Abdul Hanan"
                            width={400}
                            height={400}
                            priority
                            className={styles.profileImage}
                            style={{ objectFit: 'cover' }}
                        />
                        <div className={styles.imageBorder}></div>
                    </div>
                    <div className={styles.floatingBadge}>
                        <span className={styles.badgeIcon}><Bot size={24} /></span>
                        <span>AI Engineer</span>
                    </div>
                </div>
            </div>

            <div className={styles.scrollIndicator}>
                <span>Scroll Down</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 5v14M19 12l-7 7-7-7" />
                </svg>
            </div>
        </section>
    );
}
