import React, { useEffect, useState } from 'react';
import './App.css';

const products = [
    ['06', 'Twite Schola', 'Digital platforms for Schools, Colleges & EdTech Businesses.', 'cap', 'blue', '/icons/schola.png'],
    ['02', 'Twite HRMS', 'Complete HR, Attendance, Payroll & Workforce Automation Platform.', 'users', 'green', '/icons/hrms.png'],
    ['07', 'Twite ATS', 'End-to-end Recruitment & Applicant Tracking System.', 'person', 'pink', '/icons/ats.png'],
    ['06', 'Twite AI Attendance', 'AI-based Face Recognition Attendance Ecosystem.', 'scan', 'orange', '/icons/attendance.png'],
    ['05', 'Twite Accounting', 'Accounting, ledgers, invoices, expenses and financial reporting platform.', 'wallet', 'blue', '/icons/accounting.png'],

    ['11', 'Twite AI Face Track', 'Face recognition tracking for attendance, security and access insights.', 'scan', 'orange', '/icons/face-track.png'],
    ['12', 'Twite Q&A Bot', 'Conversational bot for FAQs, knowledge support and instant answers.', 'chat', 'green', '/icons/qa-bot.png'],
    ['18', 'Twite HR Agent', 'AI HR assistant for policies, employee queries and HR workflows.', 'briefcase', 'teal', '/icons/hr-agent.png'],
    ['16', 'Twite AI Sales Agent', 'AI sales assistant for lead follow-up, qualification and customer engagement.', 'target', 'orange', '/icons/sales-agent.png'],
    ['09', 'Twite Stay', 'Smart platform for hotels, hostels, PGs and rental management.', 'bed', 'violet', '/icons/stay.png'],

    ['06', 'Twite Safe Touch', 'AI-powered safety education helping children understand safe and unsafe situations.', 'fingerprint', 'teal', '/icons/safe-touch.png'],
    ['07', 'Twite Warehouse System', 'Inventory, stock movement and warehouse operations management.', 'warehouse', 'green', '/icons/warehouse.png'],
    ['08', 'Twite AI Tutor Bot', 'AI learning assistant for tutoring, doubt solving and guided practice.', 'bot', 'blue', '/icons/tutor-bot.png'],
    ['10', 'Twite Doc', 'Secure all-in-one clinic and hospital management system.', 'doc', 'sky', '/icons/doc.png'],
    ['13', 'Twite Retail Billing System', 'POS billing, invoices, inventory and retail counter management.', 'receipt', 'pink', '/icons/retail-billing.png'],

    ['14', 'Twite Assessment Bot', 'AI assessment builder for tests, scoring and candidate evaluation.', 'clipboard', 'blue', '/icons/assessment-bot.png'],
    ['15', 'Twite Task Management', 'Plan, assign, track and complete team tasks from one workspace.', 'checklist', 'violet', '/icons/task-management.png'],
    ['17', 'Twite Boutique App', 'Boutique billing, catalog, orders and customer management app.', 'store', 'pink', '/icons/boutique-app.png'],
    ['19', 'Twite Pet Selling', 'Pet store sales, listings, customer orders and inventory management.', 'heart', 'green', '/icons/pet-selling.png'],
    ['20', 'Twite HR Grievance Bot', 'Confidential grievance intake, routing and resolution tracking bot.', 'shield', 'violet', '/icons/hr-grievance-bot.png'],
];

const industries = [
    ['/image1.png', 'Hospitality', 'Smart solutions for hotels, resorts and guest services.'],
    ['/image2.png', 'Education', 'Secure, intelligent systems for learning institutions.'],
    ['/image3.png', 'Corporate', 'Tools to streamline operations and workplace productivity.'],
    ['/image4.png', 'Staffing', 'Connect the right talent with the right opportunities.'],
    ['/image5.png', 'Real Estate', 'Manage properties, communities and leasing workflows.'],
    ['/image6.png', 'Retail', 'Deliver seamless shopping and billing experiences.'],
    ['/image7.png', 'Healthcare', 'Support patient care with secure digital systems.'],
    ['/image8.png', 'Enterprise IT', 'Reliable IT solutions for modern enterprises.'],
    ['/image9.png', 'Logistics', 'Optimize supply chains and delivery operations.'],
    ['/image10.png', 'Manufacturing', 'Improve efficiency and quality with automation.'],
];

const orbitItems = [
    ['AI-Powered', 'Intelligence', 'chip', 'top'],
    ['Scalable', 'Solutions', 'settings', 'rightTop'],
    ['Customer', 'Focused', 'person', 'rightBottom'],
    ['Secure &', 'Reliable', 'shield', 'leftBottom'],
    ['Unified', 'Ecosystem', 'nodes', 'leftTop'],
];

const productLinks = {
    'Twite HRMS': 'https://hrmssales.twite.ai/',
    'Twite Schola': 'https://erpsales.twite.ai/',
    'Twite ATS': 'https://atssales.twite.ai/',
    'Twite AI Attendance': 'https://atsales.twite.ai/',
    'Twite Accounting': 'https://accsales.twite.ai/',
    'Twite AI Tutor Bot': 'https://twite.ai/products/#slaitutor',
    'Twite Assessment Bot': 'https://twite.ai/products/#aiassessment',
    'Twite Q&A Bot': 'https://twite.ai/products/#aiqa',
    'Twite HR Agent': 'https://twite.ai/products/#aihr',
    'Twite Task Management': 'https://twite.ai/products/#task',
    'Twite Retail Billing System': 'https://twite.ai/products/#retail',
    'Twite Boutique App': 'https://twite.ai/products/#botique',
    'Twite Pet Selling': 'https://twite.ai/products/#pet',
    'Twite AI Sales Agent': 'https://twite.ai/products/',
    'Twite HR Grievance Bot': 'https://twite.ai/products/',
    'Twite Doc': 'https://twite.ai/products/',
    'Twite AI Face Track': 'https://ftsales.twite.ai/',
    'Twite Safe Touch': 'https://twite.ai/products/',
    'Twite Warehouse System': 'https://twite.ai/products/',
    'Twite Stay': 'https://twite.ai/products/',
};

function getProductLink(title) {
    return productLinks[title] || '#contact';
}

function Icon({ name }) {
    const common = {
        width: '28',
        height: '28',
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: '1.9',
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': 'true',
    };

    const paths = {
        building: <><path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" /><path d="M16 8h2a2 2 0 0 1 2 2v11" /><path d="M8 7h.01M12 7h.01M8 11h.01M12 11h.01M8 15h.01M12 15h.01" /><path d="M3 21h18" /></>,
        users: <><path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" /><circle cx="9.5" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.7" /><path d="M16 3.2a4 4 0 0 1 0 7.6" /></>,
        team: <><path d="M17 21v-2a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3v2" /><circle cx="10" cy="7" r="4" /><path d="M21 21v-2a3 3 0 0 0-2-2.8" /><path d="M17 4a3 3 0 0 1 0 6" /></>,
        link: <><path d="M10 13a5 5 0 0 0 7.1 0l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1" /><path d="M14 11a5 5 0 0 0-7.1 0l-2 2A5 5 0 0 0 12 20.1l1.1-1.1" /></>,
        scan: <><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" /><rect x="8" y="8" width="8" height="8" rx="2" /><path d="M12 5v2M12 17v2M5 12h2M17 12h2" /></>,
        code: <><path d="m8 9-4 3 4 3" /><path d="m16 9 4 3-4 3" /><path d="m14 4-4 16" /></>,
        cap: <><path d="m22 10-10-5-10 5 10 5 10-5Z" /><path d="M6 12v5c3 2 9 2 12 0v-5" /></>,
        person: <><circle cx="12" cy="7" r="4" /><path d="M5.5 21a6.5 6.5 0 0 1 13 0" /></>,
        id: <><rect x="4" y="5" width="16" height="14" rx="2" /><circle cx="10" cy="11" r="2.5" /><path d="M15 10h2M15 14h2M8 16c1.2-1.1 2.8-1.1 4 0" /></>,
        wallet: <><path d="M3 7h15a3 3 0 0 1 3 3v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" /><path d="M3 7l12-3v3" /><path d="M17 13h.01" /></>,
        bars: <><path d="M5 20V10" /><path d="M12 20V4" /><path d="M19 20v-7" /></>,
        calendar: <><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M8 3v4M16 3v4M4 10h16M8 14h3M13 14h3M8 17h3" /></>,
        clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /><path d="M17 18l3 3" /></>,
        card: <><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 10h18M16 15h2" /></>,
        doc: <><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v5h5M10 13h6M10 17h4" /></>,
        bell: <><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
        chat: <><path d="M21 12a8 8 0 0 1-8 8H7l-4 2 1.5-4A8 8 0 1 1 21 12Z" /><path d="M8 12h.01M12 12h.01M16 12h.01" /></>,
        target: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3" /><path d="M17 7l4-4M17 3h4v4" /></>,
        cart: <><circle cx="9" cy="20" r="1" /><circle cx="18" cy="20" r="1" /><path d="M3 4h2l3 12h10l3-8H7" /></>,
        phone: <><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></>,
        shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="m9 12 2 2 4-5" /></>,
        fingerprint: <><path d="M12 10a3 3 0 0 1 3 3c0 2.2-.8 4.4-2.2 6.1" /><path d="M8.8 18.5c.8-1.4 1.2-3.2 1.2-5.5a2 2 0 1 1 4 0" /><path d="M6 13a6 6 0 0 1 12 0c0 1.4-.2 2.8-.6 4.1" /><path d="M4.2 17A10 10 0 0 1 4 13a8 8 0 0 1 16 0c0 2.2-.4 4.1-1.1 5.8" /><path d="M9.2 4.5A9 9 0 0 1 12 4a9 9 0 0 1 2.8.5" /></>,
        warehouse: <><path d="M3 10.5 12 4l9 6.5" /><path d="M5 10v10h14V10" /><path d="M8 20v-6h8v6" /><path d="M8 14h8M10 17h4" /></>,
        bot: <><rect x="5" y="8" width="14" height="10" rx="3" /><path d="M12 8V4" /><circle cx="9" cy="13" r="1" /><circle cx="15" cy="13" r="1" /><path d="M9 17h6M4 12H2M22 12h-2" /></>,
        receipt: <><path d="M6 3h12v18l-2-1-2 1-2-1-2 1-2-1-2 1V3Z" /><path d="M9 8h6M9 12h6M9 16h3" /></>,
        clipboard: <><rect x="6" y="5" width="12" height="16" rx="2" /><path d="M9 5a3 3 0 0 1 6 0" /><path d="M9 12h6M9 16h4" /></>,
        checklist: <><path d="m5 7 2 2 4-4" /><path d="M13 8h6" /><path d="m5 15 2 2 4-4" /><path d="M13 16h6" /></>,
        store: <><path d="M4 10h16l-1.5-5h-13Z" /><path d="M5 10v10h14V10" /><path d="M8 20v-6h8v6" /><path d="M4 10c0 1.5 1.2 2.5 2.5 2.5S9 11.5 9 10c0 1.5 1.2 2.5 3 2.5s3-1 3-2.5c0 1.5 1.2 2.5 2.5 2.5S20 11.5 20 10" /></>,
        chip: <><rect x="7" y="7" width="10" height="10" rx="2" /><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3" /></>,
        settings: <><path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" /><path d="M3 12h2M19 12h2M12 3v2M12 19v2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" /></>,
        pin: <><path d="M12 21s6-5.2 6-11a6 6 0 1 0-12 0c0 5.8 6 11 6 11Z" /><circle cx="12" cy="10" r="2" /></>,
        nodes: <><circle cx="7" cy="8" r="3" /><circle cx="17" cy="8" r="3" /><circle cx="12" cy="17" r="3" /><path d="M10 9.5 12 14M14 14l2-4.5M10 8h4" /></>,
        bed: <><path d="M4 11V5M4 11h16M20 11v8M4 19v-8M7 11V8h6v3" /></>,
        briefcase: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5h6v2M3 12h18" /></>,
        heart: <><path d="M20.8 5.6a5.4 5.4 0 0 0-7.6 0L12 6.8l-1.2-1.2a5.4 5.4 0 1 0-7.6 7.6L12 22l8.8-8.8a5.4 5.4 0 0 0 0-7.6Z" /></>,
        server: <><rect x="4" y="4" width="16" height="6" rx="1" /><rect x="4" y="14" width="16" height="6" rx="1" /><path d="M8 7h.01M8 17h.01" /></>,
        truck: <><path d="M3 6h12v10H3z" /><path d="M15 10h4l2 3v3h-6" /><circle cx="7" cy="18" r="2" /><circle cx="17" cy="18" r="2" /></>,
        network: <><circle cx="12" cy="5" r="3" /><circle cx="5" cy="19" r="3" /><circle cx="19" cy="19" r="3" /><path d="M10.5 7.5 6.5 16M13.5 7.5 17.5 16M8 19h8" /></>,
    };

    return <svg {...common}>{paths[name] || paths.chip}</svg>;
}

function Home() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isVisible, setIsVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            setIsScrolled(currentScrollY > 50);
            setIsVisible(!(currentScrollY > lastScrollY && currentScrollY > 200));
            setLastScrollY(currentScrollY);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [lastScrollY]);

    return (
        <div className="scholarly-container portfolio-page">
            <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''} ${!isVisible ? 'navbar-hidden' : ''}`}>
                <div className="logo" style={{ width: isScrolled ? '210px' : '260px', transition: 'width 0.4s ease' }}>
                    <img src="/twite_logo.png" alt="Twite Logo" />
                </div>

                <div className="nav-links">
                    <a href="https://twite.ai/">About Us</a>
                    <a href="#contact">Contact Us</a>
                </div>
                <a href="#products" className="portfolio-primary nav-cta">Explore All Products <span>-&gt;</span></a>
            </nav>

            <main className="portfolio-shell">
                <section className="portfolio-hero" id="features">
                    <div className="portfolio-hero-copy">
                        <div className="portfolio-kicker">TWITE PRODUCT PORTFOLIO</div>
                        <h1>
                            One Ecosystem.
                            <span>Limitless Possibilities.</span>
                        </h1>
                        <p>
                            20+ AI-powered products. A premium portfolio experience where businesses discover Twite’s complete ecosystem of AI products, enterprise platforms, HR solutions, hospitality systems, automation tools and digital transformation services — all in one place.
                        </p>
                    </div>

                    <div className="portfolio-orbit" aria-label="Twite product ecosystem">
                        <div className="orbit-ring orbit-ring-one"></div>
                        <div className="orbit-ring orbit-ring-two"></div>
                        <div className="orbit-ring orbit-ring-three"></div>
                        <div className="orbit-path"></div>
                        <div className="orbit-center">
                            <img src="/twite_logo1.png" alt="" />
                            <div>
                                <strong>Twite</strong>
                                <small>AI TECHNOLOGIES</small>
                            </div>
                        </div>
                        {orbitItems.map(([title, subtitle, icon, position]) => (
                            <div className={`orbit-node orbit-${position}`} key={position}>
                                <span><Icon name={icon} /></span>
                                <strong>{title}</strong>
                                <small>{subtitle}</small>
                            </div>
                        ))}
                        <i className="orbit-dot dot-one"></i>
                        <i className="orbit-dot dot-two"></i>
                        <i className="orbit-dot dot-three"></i>
                        <i className="orbit-dot dot-four"></i>
                    </div>
                </section>

                <section className="portfolio-industries">
                    <div className="industry-title">SOLUTIONS ACROSS INDUSTRIES</div>
                    <div className="industry-grid">
                        {industries.map(([image, label, description]) => (
                            <div className="industry-item" key={label}>
                                <img src={image} alt="" />
                                <h3>{label}</h3>
                                <p>{description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="portfolio-products" id="products">
                    <div className="portfolio-section-title">
                        <span>Twite Universe</span>
                        <h2>All <b>Twite</b> Products. All In <b>One Place.</b></h2>
                    </div>

                    <div className="portfolio-product-grid">
                        {products.map(([number, title, description, icon, tone, iconImage]) => (
                            <a className="portfolio-product-card" href={getProductLink(title)} key={`${number}-${title}`}>
                                <div className={`product-icon product-${tone}`}>
                                    <img src={iconImage} alt={title} className="product-custom-icon" />
                                </div>
                                <div>
                                    <h3>{title}</h3>
                                    <p>{description}</p>
                                    <span className="portfolio-product-link">Explore <span>-&gt;</span></span>
                                </div>
                            </a>
                        ))}
                    </div>
                </section>

                <section className="portfolio-digital">
                    <div>
                        <h2>Your Complete Partner in <span>Digital Transformation</span></h2>
                        <p>From staffing to software, automation to AI - Twite builds scalable solutions that empower modern businesses.</p>
                    </div>
                </section>
            </main>

            <footer className="footer" id="contact">
                <div className="footer-content">
                    <div className="footer-left-column">
                        <h2 className="footer-heading">Contact Us</h2>
                        <div className="footer-left">
                            <div className="footer-contact-item">
                                <h4>Phone</h4>
                                <p>+91 97888 99948</p>
                                <p>+91 98842 98443</p>
                            </div>
                            <div className="footer-contact-item">
                                <h4>Email</h4>
                                <p>info@twite.ai</p>
                                <p>sales@twite.ai</p>
                            </div>
                            <div className="footer-contact-item">
                                <h4>Address</h4>
                                <p>Chennai</p>
                                <p>Bangalore</p>
                                <p>Srilanka</p>
                            </div>
                        </div>
                    </div>
                    <div className="footer-social-column">
                        <h4>Social</h4>
                        <div className="footer-social">
                            <a href="https://x.com/Twite_AI" target="_blank" rel="noopener noreferrer" className="social-link">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
                                Twitter
                            </a>
                            <a href="https://www.instagram.com/twite_ai_technologies" target="_blank" rel="noopener noreferrer" className="social-link">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                                Instagram
                            </a>
                            <a href="https://www.linkedin.com/company/twite-ai-technologies" target="_blank" rel="noopener noreferrer" className="social-link">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                                Linkedin
                            </a>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p className="footer-rate-note">All rates are subject to applicable taxes and may change based on project scope.</p>
                    <p>Copyright ©  2026 Twite AI Technologies | Powered by <span style={{ color: '#007bff', fontWeight: 700 }}>Twite AI</span></p>
                </div>
            </footer>
        </div>
    );
}

export default Home;
