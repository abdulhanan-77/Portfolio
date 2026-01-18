'use client';

import { useState, FormEvent } from 'react';
import { Mail, Phone, Linkedin, MapPin, Send } from 'lucide-react';
import styles from './Contact.module.css';

export default function Contact() {
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus('submitting');
        // Simulation of submission
        setTimeout(() => setStatus('success'), 1500);
    };

    return (
        <section id="contact" className={`section section-alt ${styles.contact}`}>
            <div className="container">
                <h2 className="section-title">Get In Touch</h2>
                <p className="section-subtitle">
                    Have a project in mind? Let's discuss how I can help bring your AI vision to life.
                </p>

                <div className={styles.content}>
                    <div className={styles.info}>
                        <h3 className={styles.infoTitle}>Let's Connect</h3>
                        <p className={styles.infoText}>
                            I'm always excited to work on challenging AI projects. Whether you need
                            an AI agent, a RAG system, or a full-stack AI solution, I'm here to help.
                        </p>

                        <div className={styles.contactItems}>
                            <a href="mailto:abdul07hanan07@gmail.com" className={styles.contactItem}>
                                <div className={styles.contactIcon}>
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <span className={styles.contactLabel}>Email</span>
                                    <span className={styles.contactValueHighlight}>abdul07hanan07@gmail.com</span>
                                </div>
                            </a>

                            <a href="tel:+923351712831" className={styles.contactItem}>
                                <div className={styles.contactIcon}>
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <span className={styles.contactLabel}>Phone</span>
                                    <span className={styles.contactValueHighlight}>+92 335 1712831</span>
                                </div>
                            </a>

                            <a href="https://www.linkedin.com/in/syed-abdul-hanan-ai-engineer/" target="_blank" rel="noopener noreferrer" className={styles.contactItem}>
                                <div className={styles.contactIcon}>
                                    <Linkedin size={24} />
                                </div>
                                <div>
                                    <span className={styles.contactLabel}>LinkedIn</span>
                                    <span className={styles.contactValue}>Connect on LinkedIn</span>
                                </div>
                            </a>

                            <div className={styles.contactItem}>
                                <div className={styles.contactIcon}>
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <span className={styles.contactLabel}>Location</span>
                                    <span className={styles.contactValue}>Islamabad, Pakistan</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className={styles.form}>
                        <div className={styles.formGroup}>
                            <label htmlFor="name" className={styles.label}>Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                required
                                className={styles.input}
                                placeholder="Your name"
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="email" className={styles.label}>Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                required
                                className={styles.input}
                                placeholder="your@email.com"
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="message" className={styles.label}>Message</label>
                            <textarea
                                id="message"
                                name="message"
                                required
                                rows={5}
                                className={styles.textarea}
                                placeholder="Tell me about your project..."
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={status === 'submitting'}
                            className={styles.submitBtn}
                        >
                            {status === 'submitting' ? (
                                <>
                                    <span className={styles.spinner}></span>
                                    Sending...
                                </>
                            ) : (
                                <>
                                    Send Message
                                    <Send size={18} />
                                </>
                            )}
                        </button>

                        {status === 'success' && (
                            <p className={styles.successMessage}>
                                ✓ Message sent successfully! I'll get back to you soon.
                            </p>
                        )}
                    </form>
                </div>
            </div>
        </section>
    );
}
