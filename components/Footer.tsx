import styles from './Footer.module.css';
import { Linkedin, Github, Mail } from 'lucide-react';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={styles.brand}>
                        <a href="#" className={styles.logo}>
                            <span className={styles.logoText}>Syed</span>
                            <span className={styles.logoAccent}>Abdul Hanan</span>
                        </a>
                        <p className={styles.tagline}>
                            Full Stack AI Developer building the future with Generative AI.
                        </p>
                    </div>

                    <div className={styles.links}>
                        <h4 className={styles.linksTitle}>Quick Links</h4>
                        <nav className={styles.nav}>
                            <a href="#about">About</a>
                            <a href="#skills">Skills</a>
                            <a href="#experience">Experience</a>
                            <a href="#projects">Projects</a>
                            <a href="#contact">Contact</a>
                        </nav>
                    </div>

                    <div className={styles.socials}>
                        <h4 className={styles.linksTitle}>Connect</h4>
                        <div className={styles.socialLinks}>
                            <a href="https://www.linkedin.com/in/syed-abdul-hanan-ai-engineer/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                                <Linkedin size={20} />
                            </a>
                            <a href="https://github.com/abdulhanan-77" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                                <Github size={20} />
                            </a>
                            <a href="mailto:abdul07hanan07@gmail.com" aria-label="Email">
                                <Mail size={20} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className={styles.bottom}>
                    <p className={styles.copyright}>
                        © {currentYear} Syed Abdul Hanan. All rights reserved.
                    </p>
                    <p className={styles.madeWith}>
                        Made with ❤️ and lots of ☕
                    </p>
                </div>
            </div>
        </footer>
    );
}
