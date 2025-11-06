'use client'

import { useState } from 'react'
import styles from './page.module.css'

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)

  const services = [
    {
      icon: '📱',
      title: 'Digital Marketing',
      description: 'Drive growth with data-driven strategies, SEO, social media marketing, and targeted campaigns that deliver results.'
    },
    {
      icon: '💻',
      title: 'Website Development',
      description: 'Custom-built, responsive websites using modern technologies. From landing pages to complex web applications.'
    },
    {
      icon: '🎨',
      title: 'UI/UX Design',
      description: 'Beautiful, intuitive interfaces that users love. We create experiences that engage and convert.'
    },
    {
      icon: '💼',
      title: 'Business Solutions',
      description: 'Comprehensive digital transformation services to streamline operations and accelerate your business growth.'
    }
  ]

  const stats = [
    { number: '500+', label: 'Projects Completed' },
    { number: '250+', label: 'Happy Clients' },
    { number: '50+', label: 'Team Members' },
    { number: '98%', label: 'Client Satisfaction' }
  ]

  return (
    <div className={styles.container}>
      {/* Navigation */}
      <nav className={styles.nav}>
        <div className={styles.navContainer}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>N</span>
            <span className={styles.logoText}>Nexaurro</span>
          </div>

          <button
            className={styles.hamburger}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <ul className={`${styles.navLinks} ${menuOpen ? styles.navLinksOpen : ''}`}>
            <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
            <li><a href="#services" onClick={() => setMenuOpen(false)}>Services</a></li>
            <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
            <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Transform Your Digital
            <span className={styles.gradient}> Presence</span>
          </h1>
          <p className={styles.heroSubtitle}>
            We deliver cutting-edge digital solutions that drive growth, enhance user experiences, and propel your business forward.
          </p>
          <div className={styles.heroCta}>
            <a href="#contact" className={styles.btnPrimary}>Get Started</a>
            <a href="#services" className={styles.btnSecondary}>Our Services</a>
          </div>
        </div>
        <div className={styles.heroAnimation}>
          <div className={styles.floatingCard}></div>
          <div className={styles.floatingCard}></div>
          <div className={styles.floatingCard}></div>
        </div>
      </section>

      {/* Stats Section */}
      <section className={styles.stats}>
        <div className={styles.statsContainer}>
          {stats.map((stat, index) => (
            <div key={index} className={styles.statCard}>
              <h3 className={styles.statNumber}>{stat.number}</h3>
              <p className={styles.statLabel}>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className={styles.services}>
        <div className={styles.sectionContainer}>
          <h2 className={styles.sectionTitle}>Our Services</h2>
          <p className={styles.sectionSubtitle}>
            Comprehensive digital solutions tailored to your business needs
          </p>

          <div className={styles.servicesGrid}>
            {services.map((service, index) => (
              <div key={index} className={styles.serviceCard}>
                <div className={styles.serviceIcon}>{service.icon}</div>
                <h3 className={styles.serviceTitle}>{service.title}</h3>
                <p className={styles.serviceDescription}>{service.description}</p>
                <a href="#contact" className={styles.serviceLink}>
                  Learn More →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={styles.about}>
        <div className={styles.sectionContainer}>
          <div className={styles.aboutContent}>
            <div className={styles.aboutText}>
              <h2 className={styles.sectionTitle}>Why Choose Nexaurro?</h2>
              <p className={styles.aboutDescription}>
                We are a team of passionate digital experts committed to delivering excellence. With years of experience and a portfolio of successful projects, we understand what it takes to succeed in the digital landscape.
              </p>
              <ul className={styles.aboutList}>
                <li>✓ Expert team with proven track record</li>
                <li>✓ Cutting-edge technology and tools</li>
                <li>✓ Agile methodology and fast delivery</li>
                <li>✓ Dedicated support and maintenance</li>
                <li>✓ Competitive pricing and flexible packages</li>
              </ul>
            </div>
            <div className={styles.aboutVisual}>
              <div className={styles.visualBox}></div>
              <div className={styles.visualBox}></div>
              <div className={styles.visualBox}></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className={styles.ctaContent}>
          <h2 className={styles.ctaTitle}>Ready to Start Your Project?</h2>
          <p className={styles.ctaSubtitle}>
            Let's discuss how we can help transform your digital presence
          </p>
          <a href="#contact" className={styles.btnPrimary}>Contact Us Today</a>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={styles.contact}>
        <div className={styles.sectionContainer}>
          <h2 className={styles.sectionTitle}>Get In Touch</h2>
          <p className={styles.sectionSubtitle}>
            Have a project in mind? We'd love to hear from you.
          </p>

          <div className={styles.contactGrid}>
            <div className={styles.contactInfo}>
              <div className={styles.contactItem}>
                <div className={styles.contactIcon}>📧</div>
                <div>
                  <h4>Email</h4>
                  <p>hello@nexaurro.com</p>
                </div>
              </div>
              <div className={styles.contactItem}>
                <div className={styles.contactIcon}>📞</div>
                <div>
                  <h4>Phone</h4>
                  <p>+1 (555) 123-4567</p>
                </div>
              </div>
              <div className={styles.contactItem}>
                <div className={styles.contactIcon}>📍</div>
                <div>
                  <h4>Location</h4>
                  <p>123 Digital Street, Tech City</p>
                </div>
              </div>
            </div>

            <form className={styles.contactForm}>
              <input type="text" placeholder="Your Name" className={styles.input} required />
              <input type="email" placeholder="Your Email" className={styles.input} required />
              <input type="text" placeholder="Subject" className={styles.input} required />
              <textarea placeholder="Your Message" className={styles.textarea} rows={5} required></textarea>
              <button type="submit" className={styles.btnPrimary}>Send Message</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerBrand}>
            <div className={styles.logo}>
              <span className={styles.logoIcon}>N</span>
              <span className={styles.logoText}>Nexaurro</span>
            </div>
            <p>Transforming businesses through innovative digital solutions.</p>
          </div>
          <div className={styles.footerLinks}>
            <div>
              <h4>Services</h4>
              <ul>
                <li><a href="#services">Digital Marketing</a></li>
                <li><a href="#services">Web Development</a></li>
                <li><a href="#services">UI/UX Design</a></li>
                <li><a href="#services">Business Solutions</a></li>
              </ul>
            </div>
            <div>
              <h4>Company</h4>
              <ul>
                <li><a href="#about">About Us</a></li>
                <li><a href="#contact">Contact</a></li>
                <li><a href="#services">Portfolio</a></li>
                <li><a href="#contact">Careers</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p>&copy; 2024 Nexaurro. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
