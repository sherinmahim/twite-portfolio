import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { hover, animate } from 'motion';
import './App.css';

const pricingCardsData = [
    {
        id: 0,
        title: "Bronze",
        price: "₹20",
        goal: "Build a strong HR base with essential tools to manage employees efficiently.",
        features: [
            "✔ Onboarding & Offboarding",
            "✔ Employee Database Management",
            "✔ Document Management",
            "✔ Time-Off Management",
            "✔ Basic Attendance Management",
            "✔ HR Reports",
            "✔ Employee Self-Service Porta"
        ],
        content: [
            {
                title: "📚 Student Management",
                items: [
                    "Student Admission & Registration",
                    "Basic Student Profile (Personal + Academic)",
                    "Class & Section Allocation",
                    "Student ID Generation"
                ]
            },
            {
                title: "🏫 Board Compatibility",
                items: [
                    "Support for State Board / CBSE / ICSE / IGSE",
                    "Flexible Academic Structure Setup"
                ]
            },
            {
                title: "👨👩👧 Parent Module",
                items: [
                    "Parent Login Access",
                    "View Student Profile",
                    "Attendance View",
                    "Fee Status View"
                ]
            },
            {
                title: "👩🏫 Staff Management",
                items: [
                    "Staff Profile Management",
                    "Basic Role Assignment"
                ]
            },
            {
                title: "🗓️ Attendance",
                items: [
                    "Manual Student Attendance",
                    "Daily Attendance Reports"
                ]
            },
            {
                title: "💰 Fees Management",
                items: [
                    "Fee Structure Setup",
                    "Fee Collection Entry (Manual)",
                    "Basic Fee Reports"
                ]
            },
            {
                title: "📊 Reports",
                items: [
                    "Student List Reports",
                    "Attendance Summary",
                    "Fee Collection Summary"
                ]
            },
            {
                title: "🔐 Data & Security",
                items: [
                    "Data Backup & Recovery System",
                    "Basic Data Security"
                ]
            },
            {
                title: "📢 Communication",
                items: [
                    "Basic SMS Notifications (Manual Trigger)"
                ]
            }
        ],
        isPopular: false
    },
    {
        id: 1,
        title: "Silver",
        price: "₹35",
        goal: "Scale HR operations with hiring, payroll, and performance systems.",
        features: [
            "✔ All Bronze Features +",
            "✔ Recruitment & Applicant Tracking System (ATS",
            "✔ Performance Management",
            "✔ Roster Management",
            "✔ Expense Management",
            "✔ Core HR Compensation Management",
            "✔ Basic Payroll Management",
            "✔ HR Help Desk"
        ],
        content: [
            {
                title: "📚 Student Management",
                items: [
                    "All Bronze Features +",
                    "Document Uploads (TC, Certificates)",
                    "Student Promotion / Transfer"
                ]
            },
            {
                title: "👨👩👧 Parent Module",
                items: [
                    "All Bronze Features +",
                    "Notifications (Attendance / Fees / Exams)",
                    "Event & Holiday Updates"
                ]
            },
            {
                title: "👩🏫 Staff Management",
                items: [
                    "Staff Attendance",
                    "Leave Management"
                ]
            },
            {
                title: "🗓️ Attendance",
                items: [
                    "Bulk Attendance Entry",
                    "Attendance Analytics (Monthly Trends)"
                ]
            },
            {
                title: "💰 Fees Management",
                items: [
                    "Online Fee Payment Integration",
                    "Automated Fee Reminders",
                    "Pending Fee Tracking"
                ]
            },
            {
                title: "📝 Academics",
                items: [
                    "Exam Creation & Scheduling",
                    "Marks Entry & Report Card Generation",
                    "Grade System Setup"
                ]
            },
            {
                title: "🏆 Additional Modules",
                items: [
                    "Certificate Management",
                    "Extra-Curricular Activities Tracking"
                ]
            },
            {
                title: "📢 Communication",
                items: [
                    "Bulk SMS & Email Notifications",
                    "Event / Holiday Notifications"
                ]
            },
            {
                title: "📊 Reports & Dashboard",
                items: [
                    "Role-based Dashboard",
                    "Financial Reports (Detailed)"
                ]
            }
        ],
        isPopular: true
    },
    {
        id: 2,
        title: "Gold",
        price: "₹50",
        goal: "Transform HR into a data-driven, AI-powered function.",
        features: [
            "✔ All Silver Features +",
            "✔ AI Bot",
            "✔ Advanced Payroll Management",
            "✔ AI Attendance with Geo-Fencing",
            "✔ Security & Compliance",
            "✔ Advanced HR Analytics"
        ],
        content: [
            {
                title: "📚 Student Management",
                items: [
                    "All Silver Features +",
                    "Student Portal Access",
                    "Alumni Management System"
                ]
            },
            {
                title: "🏫 Multi-Branch Control",
                items: [
                    "Multi-Campus Management",
                    "Centralized Dashboard",
                    "Inter-branch Student Transfer"
                ]
            },
            {
                title: "👨👩👧 Parent Module",
                items: [
                    "All Silver Features +",
                    "Real-time Alerts (Attendance / Fees / Transport)",
                    "Two-way Communication with School"
                ]
            },
            {
                title: "👩🏫 Staff Management",
                items: [
                    "Payroll Management",
                    "Performance Tracking"
                ]
            },
            {
                title: "🗓️ Attendance (Advanced)",
                items: [
                    "AI-Based Attendance (Face Recognition / Smart Tracking)",
                    "Real-time Alerts to Parents"
                ]
            },
            {
                title: "💰 Fees Management",
                items: [
                    "Multi-Payment Gateway",
                    "Auto Reconciliation",
                    "Invoice & Receipt Automation"
                ]
            },
            {
                title: "📝 Academics",
                items: [
                    "Advanced Report Cards",
                    "Homework / Assignment Management",
                    "Timetable Automation",
                    "E-Learning / LMS Integration"
                ]
            },
            {
                title: "📢 Communication",
                items: [
                    "WhatsApp Integration",
                    "Two-way Communication"
                ]
            },
            {
                title: "📊 Advanced Analytics",
                items: [
                    "AI-based Insights",
                    "Predictive Reports"
                ]
            },
            {
                title: "🚌 Transport Management",
                items: [
                    "Route Planning",
                    "GPS Tracking",
                    "Pickup/Drop Alerts"
                ]
            },
            {
                title: "📚 Library Management (Gold)",
                items: [
                    "Book Catalog & Search (ISBN/Category)",
                    "Issue / Return / Renewal Tracking",
                    "Fine Calculation & Overdue Alerts",
                    "Barcode / QR Integration"
                ]
            },
            {
                title: "🏫 Hostel Management (Gold)",
                items: [
                    "Room & Bed Allocation",
                    "Hostel Fees & Mess Management",
                    "Entry/Exit Tracking & Gate Pass",
                    "Complaints & Maintenance Tracking"
                ]
            },
            {
                title: "📦 Inventory & Assets",
                items: [
                    "Inventory Management",
                    "Asset Tracking"
                ]
            },
            {
                title: "🔐 Security & Control",
                items: [
                    "Advanced Role-Based Access",
                    "Enhanced Data Security & Compliance"
                ]
            }
        ],
        isPopular: false
    }
];



function Home() {
    const [activeIndex, setActiveIndex] = useState(1);
    const [isInteracting, setIsInteracting] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState(null);
    const [isSuburban, setIsSuburban] = useState(true);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isVisible, setIsVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const videoRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            setIsScrolled(currentScrollY > 50);

            if (currentScrollY > lastScrollY && currentScrollY > 200) {
                setIsVisible(false);
            } else {
                setIsVisible(true);
            }
            setLastScrollY(currentScrollY);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [lastScrollY]);

    const toggleVideo = (e) => {
        if (e) e.preventDefault();
        if (videoRef.current) {
            videoRef.current.play();
            document.getElementById('video')?.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const handleDragEnd = (event, info) => {
        const swipeThreshold = 50;
        if (info.offset.x < -swipeThreshold) {
            setActiveIndex((prev) => (prev + 1) % pricingCardsData.length);
        } else if (info.offset.x > swipeThreshold) {
            setActiveIndex((prev) => (prev - 1 + pricingCardsData.length) % pricingCardsData.length);
        }
    };

    useEffect(() => {
        if (isInteracting) return;

        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % pricingCardsData.length);
        }, 2500); // Rotate every 2.5 seconds (quicker)
        return () => clearInterval(interval);
    }, [isInteracting]);

    useEffect(() => {
        const cards = document.querySelectorAll('.headache-card');
        if (cards.length > 0) {
            // Apply initial grayscale
            cards.forEach(card => {
                const img = card.querySelector('img');
                if (img) img.style.filter = 'grayscale(100%)';
            });

            const cancelHover = hover(cards, (element) => {
                animate(element, { y: -8, scale: 1.02, filter: 'drop-shadow(0 15px 30px rgba(0,0,0,0.2))' }, { duration: 0.3 });

                const img = element.querySelector('img');
                if (img) animate(img, { filter: 'grayscale(0%)' }, { duration: 0.3 });

                return () => {
                    animate(element, { y: 0, scale: 1, filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.1))' }, { duration: 0.3 });
                    if (img) animate(img, { filter: 'grayscale(100%)' }, { duration: 0.3 });
                };
            });
            return () => cancelHover();
        }
    }, []);

    useEffect(() => {
        const handleRipple = (event) => {
            const button = event.target.closest("button, .btn-primary, .btn-secondary-white, .book-demo-btn, .cta-btn");
            if (!button) return;

            button.classList.add("ripple-button");

            const circle = document.createElement("span");
            const diameter = Math.max(button.clientWidth, button.clientHeight);
            const radius = diameter / 2;

            const rect = button.getBoundingClientRect();
            circle.style.width = circle.style.height = `${diameter}px`;
            circle.style.left = `${event.clientX - rect.left - radius}px`;
            circle.style.top = `${event.clientY - rect.top - radius}px`;
            circle.classList.add("ripple");

            button.appendChild(circle);

            setTimeout(() => {
                circle.remove();
            }, 600);
        };

        document.addEventListener("mousedown", handleRipple);
        return () => document.removeEventListener("mousedown", handleRipple);
    }, []);

    return (
        <div className="scholarly-container">
            {/* NAVIGATIONBAR */}
            <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''} ${!isVisible ? 'navbar-hidden' : ''}`}>
                <div className="logo" style={{ width: isScrolled ? '180px' : '220px', transition: 'width 0.4s ease' }}>
                    <img src="/hrms_logo.png" alt="HRMS Logo" />
                </div>

                <div className="nav-links">
                    <a href="#features">Features</a>
                    <a href="#pricing">Pricing</a>
                    <a href="#comparison">Comparison</a>
                    <a href="#contact">Contact Us</a>
                </div>
            </nav>

            {/* HERO SECTION (REMOVED) */}
            {false && (
                <section className="hero-section scholarly-hero">
                    <div className="trust-badge">
                        <span className="sparkle">✨</span> Trusted by 1,200+ schools across India
                    </div>
                    <h1>Run Your Entire School on <br />One Simple <span className="gradient-text">Platform</span></h1>
                    <p className="hero-description">
                        Manage attendance, fees, academics, and communication — all in one place.
                    </p>
                    <div className="price-info">
                        Starts at just ₹20 <strong>per Student/Month</strong>
                    </div>
                    <div className="hero-btns">
                        <a href="#contact" className="btn-primary">Talk to sales</a>
                    </div>
                </section>
            )}

            {/* EXACT IMAGE RECREATION HERO */}
            <section className="recreated-hero">
                <div className="hero-container">
                    <div className="hero-flex">
                        <div className="hero-content">
                            <div className="hero-badge">ALL-IN-ONE AI HRMS</div>
                            <h1 className="hero-main-title">
                                Smarter <span className="highlight-blue">HR</span><br />
                                Starts <span className="highlight-blue">Here.</span>
                            </h1>

                            <p className="hero-description">
                                Manage your entire workforce — from hiring to payroll — in one intelligent platform.<br />
                                No complexity. No hidden costs. Just results.
                            </p>

                            <div className="hero-feature-grid" id="features">
                                {[
                                    { title: "Cost Efficient", desc: "Maximize your ROI with a solution that eliminates overhead. Save on infrastructure and maintenance while getting enterprise-grade HR power.", icon: <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path></svg> },
                                    { title: "Ease of Use", desc: "No manuals required. A clean, intuitive design ensures high adoption rates across your organization, from tech-savvy teams to field workers.", icon: <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="13.5" cy="6.5" r=".5" /><circle cx="17.5" cy="10.5" r=".5" /><circle cx="8.5" cy="7.5" r=".5" /><circle cx="6.5" cy="12.5" r=".5" /><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" /></svg> },
                                    { title: "White Label", desc: "Make it yours. Customize the portal with your brand's colors and logo to create a cohesive internal culture and professional experience.", icon: <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg> },
                                    { title: "Core HR", desc: "The bedrock of your HR operations. Manage employee data, digital documents, and organizational structures in one secure, centralized hub.", icon: <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> },
                                    { title: "Attendance & Leave", desc: "Precision tracking with geofencing and biometric integration. Automate leave requests and approval workflows flawlessly.", icon: <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="14" x2="23" y2="14"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="14" x2="4" y2="14"></line></svg> },
                                    { title: "AI That Actually Works", desc: "Leverage smart automation for turnover prediction and sentiment analysis. Spend less time on data and more time on people.", icon: <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 12 12 17 22 12"></polyline><polyline points="2 17 12 22 22 17"></polyline></svg> },
                                    { title: "All-in-One Platform", desc: "Eliminate tool sprawl. Seamlessly integrate recruitment, payroll, performance, and training into a single, unified HR ecosystem.", icon: <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg> },
                                    { title: "Go Live in Days", desc: "Why wait months? Our streamlined implementation process and dedicated migration support ensure you're up and running in record time.", icon: <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg> },
                                    { title: "Transparent Pricing", desc: "Straightforward plans that grow with you. No complex contracts or per-feature add-ons—just simple, honest value for your business.", icon: <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg> },
                                    { title: "Powerful Insights", desc: "Transform raw data into strategy. Access visual dashboards and one-click reports to track KPIs and employee health effortlessly.", icon: <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg> },
                                    { title: "Competitive Edge", desc: "More modern than greytHR.\nMore affordable than Keka.\nSimpler than Darwinbox.\nMore complete than Zoho People.\nThe perfect balance of power, simplicity, and cost.", icon: <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg> },
                                    { title: "Performance Management", desc: "Drive growth through alignment. Track OKRs, manage continuous feedback, and conduct reviews that actually improve results.", icon: <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg> }
                                ].map((feat, index) => (
                                    <motion.div
                                        key={index}
                                        className="grid-feat-card"
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                                        style={{ animationDelay: `${index * 0.2}s` }}
                                    >
                                        <div className="feat-card-header">
                                            <div className="feat-card-icon-circle">{feat.icon}</div>
                                            <h4>{feat.title}</h4>
                                        </div>
                                        <p>{feat.desc}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>



                    <div className="hero-stats-capsule">
                        <div className="stats-left-text">
                            <h3>A Perfect Fit for Every Institution</h3>
                            <p>From small schools to the largest organizations.</p>
                        </div>

                        <div className="stats-grid">
                            <div className="stat-card">
                                <div className="stat-card-icon">
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="8.5" cy="7" r="4" /><path d="M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM23 21v-2a4 4 0 0 0-3-3.87" /></svg>
                                </div>
                                <div className="stat-card-text">
                                    <span className="stat-num">500+</span>
                                    <span className="stat-label">Institutions <br />Trust Us</span>
                                </div>
                            </div>
                            <div className="stat-divider"></div>
                            <div className="stat-card">
                                <div className="stat-card-icon">
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></svg>
                                </div>
                                <div className="stat-card-text">
                                    <span className="stat-num">100K+</span>
                                    <span className="stat-label">Students <br />Managed</span>
                                </div>
                            </div>
                            <div className="stat-divider"></div>
                            <div className="stat-card">
                                <div className="stat-card-icon">
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="7" r="4" /><path d="M5.5 21v-2a6.5 6.5 0 0 1 13 0v2" /></svg>
                                </div>
                                <div className="stat-card-text">
                                    <span className="stat-num">10K+</span>
                                    <span className="stat-label">Teachers <br />Empowered</span>
                                </div>
                            </div>
                            <div className="stat-divider"></div>
                            <div className="stat-card">
                                <div className="stat-card-icon">
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg>
                                </div>
                                <div className="stat-card-text">
                                    <span className="stat-num">99.9%</span>
                                    <span className="stat-label">System <br />Uptime</span>
                                </div>
                            </div>
                        </div>

                        <div className="stats-right-action">
                            <a href="#video" className="stats-demo-btn" onClick={toggleVideo}>
                                <div className="btn-icon">
                                    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                                </div>
                                <div className="btn-content">
                                    <strong>Click for a Video</strong>
                                    <span>Watch how Twite HRMS works</span>
                                </div>
                                <div className="btn-arrow">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline></svg>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* STILL MANAGING MANUALLY SECTION */}
            <section className="manual-headaches-section" id="video">
                <div className="section-header">
                    <h2>AI-Powered HRMS Built for Growing Businesses.
                    </h2>
                    <p>Discover how one powerful platform simplifies school and College management from admissions to analytics.</p>
                </div>

                <div className="manual-video-wrap">
                    <video
                        ref={videoRef}
                        className="manual-video"
                        playsInline
                        controls
                        preload="metadata"
                    >
                        <source src="/twite_hrms_video.mp4" type="video/mp4" />
                        Your browser does not support the video tag.
                    </video>
                </div>

                <div className="hero-btns" style={{ display: "flex", justifyContent: "center", marginTop: "40px" }}>
                    <a href="#contact" className="btn-primary" style={{ textDecoration: "none" }}>Talk To Sales</a>
                </div>
            </section>


            <section className="pricing-section" id="pricing">
                <h2>Simple, Transparent Pricing</h2>
                <p>Choose a plan that fits your school/college size</p>

                <div
                    className="pricing-carousel-container"
                    style={{ position: 'relative', height: '620px', display: 'flex', justifyContent: 'center', alignItems: 'center', perspective: '1200px', overflow: 'hidden', width: '100%', maxWidth: '1000px', margin: '0 auto' }}
                    onMouseEnter={() => setIsInteracting(true)}
                    onMouseLeave={() => setIsInteracting(false)}
                    onTouchStart={() => setIsInteracting(true)}
                    onTouchEnd={() => setIsInteracting(false)}
                >
                    <AnimatePresence initial={false}>
                        {pricingCardsData.map((card, index) => {
                            let position = "right";
                            if (index === activeIndex) position = "center";
                            else if (index === (activeIndex - 1 + 3) % 3) position = "left";

                            const variants = {
                                center: { x: "0%", scale: 0.95, rotateY: 0, zIndex: 10, opacity: 1 },
                                left: { x: "-48%", scale: 0.75, rotateY: 20, zIndex: 5, opacity: 0.6 },
                                right: { x: "48%", scale: 0.75, rotateY: -20, zIndex: 5, opacity: 0.6 }
                            };

                            return (
                                <motion.div
                                    key={card.id}
                                    className={`pricing-card ${card.isPopular ? 'popular' : ''} ${card.title.toLowerCase()}-tier`}
                                    style={{ position: 'absolute', cursor: 'grab' }}
                                    initial={false}
                                    animate={position}
                                    variants={variants}
                                    transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setActiveIndex(index);
                                    }}
                                    onMouseEnter={() => {
                                        setIsInteracting(true);
                                    }}
                                    onMouseLeave={() => {
                                        setIsInteracting(false);
                                    }}
                                    whileHover={{ scale: position === "center" ? 1.05 : 0.9 }}
                                    drag="x"
                                    dragConstraints={{ left: 0, right: 0 }}
                                    dragElastic={0.2}
                                    onDragEnd={handleDragEnd}
                                >
                                    {card.isPopular && <div className="tag">Most Popular</div>}
                                    <h3>
                                        {card.title === 'Bronze' && '\uD83E\uDD49 '}
                                        {card.title === 'Silver' && '\uD83E\uDD48 '}
                                        {card.title === 'Gold' && '\uD83E\uDD47 '}
                                        {false && (
                                            <>
                                                {card.title === 'Bronze' && '🥉 '}
                                                {card.title === 'Silver' && '🥈 '}
                                                {card.title === 'Gold' && '🥇 '}
                                            </>
                                        )}
                                        {card.title} Plan
                                    </h3>
                                    <h1>{isSuburban ? card.price : card.title === 'Bronze' ? '₹40' : card.title === 'Silver' ? '₹65' : '₹80'}<span style={{ fontWeight: '900' }}><strong><b>/Employee/Month</b></strong></span></h1>
                                    <b><p className="pricing-card-goal" style={{
                                        fontSize: '0.75rem',
                                        color: card.title === 'Bronze' ? '#9c4221' : card.title === 'Silver' ? '#475569' : '#b45309',
                                        marginBottom: '10px',
                                        backgroundColor: card.title === 'Bronze' ? '#fffcf0' : card.title === 'Silver' ? '#f8fafc' : '#fffdf2',
                                        padding: '5px 12px',
                                        borderRadius: '20px',
                                        display: 'inline-block',
                                        marginTop: '5px',
                                        border: `1px solid ${card.title === 'Bronze' ? '#fbd38d' : card.title === 'Silver' ? '#cbd5e1' : '#fef3c7'}`
                                    }}>
                                        👉 <strong style={{ fontWeight: '800' }}>Goal:</strong> <span style={{ fontWeight: '500' }}>{card.goal}</span>
                                    </p></b>
                                    <ul style={{ listStyle: 'none', padding: 0 }}>
                                        {card.features.map((f, i) => (
                                            <motion.li
                                                key={i}
                                                whileHover={{
                                                    textShadow: "0px 0px 10px rgba(0, 136, 255, 0.7)",
                                                    scale: 1.05,
                                                    x: 5,
                                                    color: "#0056b3"
                                                }}
                                                transition={{ duration: 0.2 }}
                                                style={{ cursor: 'pointer', originX: 0 }}
                                            >
                                                {f}
                                            </motion.li>
                                        ))}
                                    </ul>
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setSelectedPlan(card);
                                            setIsModalOpen(true);
                                        }}
                                    >
                                        View More
                                    </button>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>
            </section>

            {/* FEATURE COMPARISON TABLE */}
            <section className="comparison-section" id="comparison">
                <div className="comparison-header">
                    <h2>What's Included in <span>Each Plan</span></h2>
                    <p>See exactly what you get — no surprises.</p>
                </div>

                <div className="location-toggle-container">
                    <span className={`toggle-label ${isSuburban ? 'active' : ''}`}>Suburban</span>
                    <div
                        className={`framer-toggle ${isSuburban ? 'left' : 'right'}`}
                        onClick={() => setIsSuburban(!isSuburban)}
                        style={{
                            background: isSuburban
                                ? "linear-gradient(135deg, #1e40af, #3b82f6)"   // Left = Dark Blue
                                : "linear-gradient(135deg, #f8fafc, #cbd5e1)"   // Right = White Chromatic
                        }}
                    >
                        <motion.div
                            className="toggle-handle"
                            layout
                            initial={false}
                            animate={{
                                x: isSuburban ? 0 : 32
                            }}
                            transition={{ type: "spring", stiffness: 700, damping: 30 }}
                        />
                    </div>
                    <span className={`toggle-label ${!isSuburban ? 'active' : ''}`}>Urban</span>
                </div>

                <div className="comparison-wrapper">
                    {/* Sticky column headers */}
                    <div className="comparison-table">
                        <div className="comp-head-row">
                            <div className="comp-feature-label comp-logo-cell">
                                <span className="comp-features-text">FEATURES</span>
                            </div>
                            <div className="comp-tier comp-bronze">
                                <span className="comp-tier-icon">🥉</span>
                                <span className="comp-tier-name">Bronze</span>
                                <span className="comp-tier-price">{isSuburban ? '₹20' : '₹40'}<small>/User/Month</small></span>
                            </div>
                            <div className="comp-tier comp-silver popular-tier">
                                <div className="comp-popular-badge">Most Popular</div>
                                <span className="comp-tier-icon">🥈</span>
                                <span className="comp-tier-name">Silver</span>
                                <span className="comp-tier-price">{isSuburban ? '₹35' : '₹65'}<small>/User/Month</small></span>
                            </div>
                            <div className="comp-tier comp-gold">
                                <span className="comp-tier-icon">🥇</span>
                                <span className="comp-tier-name">Gold</span>
                                <span className="comp-tier-price">{isSuburban ? '₹50' : '₹80'}<small>User/Month</small></span>
                            </div>
                        </div>

                        {/* Category: Core */}
                        <div className="comp-category-row"><span>Core Management</span></div>
                        {[
                            ["Student Management", "Basic", "Advanced", "Advanced + App"],
                            ["Board Support (State/CBSE/ICSE/IGSE)", true, true, true],
                            ["Parent Module", "Basic View", "Notifications", "2-Way Comms"],
                            ["Staff Management", "Basic", "Attendance & Leave", "Payroll & Performance"],
                        ].map(([feat, b, s, g]) => (
                            <div className="comp-row" key={feat}>
                                <div className="comp-feature-label">{feat}</div>
                                <div className="comp-cell comp-cell-bronze">{b === true ? <span className="check">✓</span> : b === false ? <span className="cross">✕</span> : <span className="check-text">{b}</span>}</div>
                                <div className="comp-cell comp-cell-popular">{s === true ? <span className="check">✓</span> : s === false ? <span className="cross">✕</span> : <span className="check-text">{s}</span>}</div>
                                <div className="comp-cell comp-cell-gold">{g === true ? <span className="check">✓</span> : g === false ? <span className="cross">✕</span> : <span className="check-text">{g}</span>}</div>
                            </div>
                        ))}

                        {/* Category: Academics & Finance */}
                        <div className="comp-category-row"><span>Academics & Finance</span></div>
                        {[
                            ["Attendance", "Manual", "Bulk + Analytics", "AI / Biometric / Alerts"],
                            ["Fees Management", "Manual", "Online + Reminders", "Auto + Multi-Gateway"],
                            ["Academics (Exams/Marks)", false, true, "Advanced"],
                            ["Certificates & Activities", false, true, true],
                        ].map(([feat, b, s, g]) => (
                            <div className="comp-row" key={feat}>
                                <div className="comp-feature-label">{feat}</div>
                                <div className="comp-cell comp-cell-bronze">{b === true ? <span className="check">✓</span> : b === false ? <span className="cross">✕</span> : <span className="check-text">{b}</span>}</div>
                                <div className="comp-cell comp-cell-popular">{s === true ? <span className="check">✓</span> : s === false ? <span className="cross">✕</span> : <span className="check-text">{s}</span>}</div>
                                <div className="comp-cell comp-cell-gold">{g === true ? <span className="check">✓</span> : g === false ? <span className="cross">✕</span> : <span className="check-text">{g}</span>}</div>
                            </div>
                        ))}

                        {/* Category: Communication & Analytics */}
                        <div className="comp-category-row">
                            <span style={{ flexWrap: 'wrap', gap: '8px', height: 'auto', padding: '12px 24px' }}>
                                Communication & Analytics
                                <small style={{
                                    fontSize: '11px',
                                    textTransform: 'none',
                                    fontWeight: '700',
                                    color: '#ef4444',
                                    letterSpacing: '0',
                                    display: 'inline-block',
                                    lineHeight: '1.2'
                                }}>
                                    *Note: Extra charges applicable for third-party apps
                                </small>
                            </span>
                        </div>
                        {[
                            ["Communication", <>SMS (Manual)<span style={{ color: 'red' }}>*</span></>, <>Bulk SMS/Email<span style={{ color: 'red' }}>*</span></>, <>WhatsApp<span style={{ color: 'red' }}>*</span></>],
                            ["Reports & Dashboard", "Basic", "Detailed", "AI Insights"],
                            ["Data Backup & Security", "Basic", true, "Advanced"],
                        ].map(([feat, b, s, g]) => (
                            <div className="comp-row" key={feat}>
                                <div className="comp-feature-label">{feat}</div>
                                <div className="comp-cell comp-cell-bronze">{b === true ? <span className="check">✓</span> : b === false ? <span className="cross">✕</span> : <span className="check-text">{b}</span>}</div>
                                <div className="comp-cell comp-cell-popular">{s === true ? <span className="check">✓</span> : s === false ? <span className="cross">✕</span> : <span className="check-text">{s}</span>}</div>
                                <div className="comp-cell comp-cell-gold">{g === true ? <span className="check">✓</span> : g === false ? <span className="cross">✕</span> : <span className="check-text">{g}</span>}</div>
                            </div>
                        ))}

                        {/* Category: Advanced / Gold-only */}
                        <div className="comp-category-row"><span>Advanced Features</span></div>
                        {[
                            ["E-Learning / LMS", false, false, true],
                            ["AI Attendance", false, false, true],
                            ["Multi-Campus Management", false, false, true],
                            ["Alumni Management", false, false, true],
                            ["Transport Management", false, false, true],
                            ["Library Management", false, false, true],
                            ["Hostel Management", false, false, true],
                            ["Inventory & Assets", false, false, true],
                        ].map(([feat, b, s, g]) => (
                            <div className="comp-row" key={feat}>
                                <div className="comp-feature-label">{feat}</div>
                                <div className="comp-cell comp-cell-bronze">{b === true ? <span className="check">✓</span> : b === false ? <span className="cross">✕</span> : <span className="check-text">{b}</span>}</div>
                                <div className="comp-cell comp-cell-popular">{s === true ? <span className="check">✓</span> : s === false ? <span className="cross">✕</span> : <span className="check-text">{s}</span>}</div>
                                <div className="comp-cell comp-cell-gold">{g === true ? <span className="check">✓</span> : g === false ? <span className="cross">✕</span> : <span className="check-text">{g}</span>}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="cta-section">
                <div className="cta-overlay">
                    <h2>Ready to Transform Your HR?</h2>
                    <p>Join growing companies using Twite HRMS to simplify operations and scale faster.</p>

                    <div className="cta-btns">
                        <a href="https://twite.ai/" target="_blank" rel="noopener noreferrer" className="cta-btn">Book a Demo</a>
                        <a href="https://twite.ai/products/" target="_blank" rel="noopener noreferrer" className="cta-btn secondary-cta">Explore More Twite Products</a>
                    </div>
                </div>
            </section>


            {/* FOOTER */}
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
                            <a href="https://twitter.com/twiteschola" target="_blank" rel="noopener noreferrer" className="social-link">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
                                Twitter
                            </a>
                            <a href="https://www.instagram.com/twiteschola/" target="_blank" rel="noopener noreferrer" className="social-link">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                                Instagram
                            </a>
                            <a href="https://www.linkedin.com/company/twite-erp/" target="_blank" rel="noopener noreferrer" className="social-link">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                                Linkedin
                            </a>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>Copyright © 2025 - 2026 Twite AI Technologies | Powered by <span style={{ color: '#0088ff', fontWeight: 600 }}>Twite AI</span></p>
                </div>
            </footer>

            {/* PRICING DETAILS MODAL */}
            <AnimatePresence>
                {isModalOpen && selectedPlan && (
                    <motion.div
                        key="pricing-modal"
                        className="modal-backdrop"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsModalOpen(false)}
                    >
                        <motion.div
                            className={`modal-content ${selectedPlan?.title?.toLowerCase()}-modal`}
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            transition={{ duration: 0.2 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="modal-header">
                                <button
                                    type="button"
                                    className="modal-close-btn"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setIsModalOpen(false);
                                    }}
                                >
                                    ✕
                                </button>
                                <h2>
                                    {selectedPlan?.title === "Bronze" && "🥉 "}
                                    {selectedPlan?.title === "Silver" && "🥈 "}
                                    {selectedPlan?.title === "Gold" && "🥇 "}
                                    {selectedPlan?.title} Plan
                                </h2>

                                <span>
                                    {selectedPlan?.title === "Bronze" && "(Basic – Starter for All Schools/Colleges)"}
                                    {selectedPlan?.title === "Silver" && "(Standard – Growing Schools/Colleges)"}
                                    {selectedPlan?.title === "Gold" && "(Advanced – Premium Schools / Chains)"}
                                </span>
                            </div>

                            <div className="modal-body">
                                <p className="modal-goal">
                                    👉 <strong>Goal:</strong> {selectedPlan?.goal}
                                </p>

                                {selectedPlan?.content?.map((section, i) => (
                                    <div key={i} className="modal-feature-group">
                                        <h4>{section.title}</h4>
                                        <ul>
                                            {section.items.map((item, j) => (
                                                <li key={j}>{item}</li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                            <div className="modal-footer">
                                <a href="https://twite.ai/" target="_blank" rel="noopener noreferrer" className="btn-primary modal-get-started-btn" style={{ textDecoration: 'none', display: 'flex', justifyContent: 'center' }}>Get Started</a>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div >
    );
}

export default Home;
