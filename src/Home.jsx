import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { hover, animate } from 'motion';
import './App.css';
import { useCurrency } from './CurrencyContext';

const pricingCardsData = [
    {
        id: 0,
        title: "Bronze",
        price: "₹45",
        strikePrice: "₹79",
        goal: "Build a strong HR base with essential tools to manage employees efficiently.",
        features: [
            "✔ Onboarding & Offboarding",
            "✔ Employee Database Management",
            "✔ Document Management",
            "✔ Time-Off Management",
            "✔ Basic Attendance Management",
            "✔ HR Reports",
            "✔ Employee Self-Service Portal"
        ],
        content: [
            {
                title: "👤 Onboarding & Offboarding",
                items: [
                    "New Employee Registration",
                    "Digital Joining Process",
                    "Resignation & Exit Tracking",
                    "Final Settlement Workflow"
                ]
            },
            {
                title: "📁 Employee Database Management",
                items: [
                    "Centralized Employee Records",
                    "Department & Role Mapping",
                    "Employee ID Generation",
                    "Personal & Professional Details"
                ]
            },
            {
                title: "📄 Document Management",
                items: [
                    "Secure Document Storage",
                    "ID & Certificate Uploads",
                    "Offer Letter Access",
                    "Document Expiry Alerts"
                ]
            },
            {
                title: "🕒 Time-Off Management",
                items: [
                    "Leave Policy Setup",
                    "Leave Requests & Approvals",
                    "Holiday Calendar Management",
                    "Leave Balance Tracking"
                ]
            },
            {
                title: "⏱️ Basic Attendance Management",
                items: [
                    "Daily Attendance Tracking",
                    "Clock-In / Clock-Out Records",
                    "Shift Scheduling",
                    "Attendance Reports"
                ]
            },
            {
                title: "📈 HR Reports",
                items: [
                    "Employee Headcount Reports",
                    "Attendance Summary",
                    "Leave Reports",
                    "Attrition Analysis"
                ]
            },
            {
                title: "💻 Employee Self-Service Portal",
                items: [
                    "Employee Login Access",
                    "Profile Updates",
                    "Leave Applications",
                    "Payslip & Document Access"
                ]
            }
        ],
        isPopular: false
    },
    {
        id: 1,
        title: "Silver",
        price: "₹75",
        strikePrice: "₹129",
        goal: "Scale HR operations with hiring, payroll, and performance systems.",
        features: [
            "✔ All Bronze Features +",
            "✔ Recruitment & Applicant Tracking System (ATS)",
            "✔ Performance Management",
            "✔ Roster Management",
            "✔ Expense Management",
            "✔ Core HR Compensation Management",
            "✔ Basic Payroll Management",
            "✔ HR Help Desk"
        ],
        content: [
            {
                title: "🎯 Recruitment & Applicant Tracking System (ATS)",
                items: [
                    "Job Posting & Vacancy Management",
                    "Candidate Application Tracking",
                    "Interview Scheduling",
                    "Hiring Pipeline Monitoring"
                ]
            },
            {
                title: "📊 Performance Management",
                items: [
                    "Goal Setting & KPI Tracking",
                    "Employee Performance Reviews",
                    "Appraisal Management",
                    "Feedback & Evaluation Reports"
                ]
            },
            {
                title: "📅 Roster Management",
                items: [
                    "Shift Planning & Scheduling",
                    "Employee Shift Allocation",
                    "Weekly / Monthly Rosters",
                    "Shift Change Management"
                ]
            },
            {
                title: "💳 Expense Management",
                items: [
                    "Expense Claim Submission",
                    "Reimbursement Tracking",
                    "Approval Workflow",
                    "Expense Reports"
                ]
            },
            {
                title: "💼 Core HR Compensation Management",
                items: [
                    "Salary Structure Setup",
                    "Bonus & Incentive Tracking",
                    "Compensation Planning",
                    "CTC Management"
                ]
            },
            {
                title: "💵 Basic Payroll Management",
                items: [
                    "Salary Processing",
                    "Payslip Generation",
                    "Tax & Deduction Tracking",
                    "Payroll Reports"
                ]
            },
            {
                title: "🛠️ HR Help Desk",
                items: [
                    "Employee Query Management",
                    "Ticket Raising System",
                    "HR Support Tracking",
                    "Issue Resolution Dashboard"
                ]
            }
        ],
        isPopular: true
    },
    {
        id: 2,
        title: "Gold",
        price: "₹95",
        strikePrice: "₹199",
        goal: "Transform HR into a data-driven, AI-powered function.",
        features: [
            "✔ All Silver Features +",
            "✔ AI Bot",
            "✔ Advanced Core HR",
            "✔ Advanced Payroll Management",
            "✔ Advanced HR Help desk",
            "✔ AI Attendance with Geo-Fencing",
            "✔ Security & Compliance",
            "✔ Employee Portal (Web & Mobile)",
            "✔ Advanced HR Analytics"

        ],
        content: [
            {
                title: "🤖 AI Bot",
                items: [
                    "24/7 Employee Query Assistance",
                    "Instant HR Policy Support",
                    "Automated Task Guidance",
                    "Smart Workflow Assistance"
                ]
            },
            {
                title: "💸 Advanced Payroll Management",
                items: [
                    "Automated Salary Processing",
                    "Tax & Compliance Automation",
                    "Multi-Component Salary Management",
                    "Advanced Payroll Reports"
                ]
            },
            {
                title: "📍 AI Attendance with Geo-Fencing",
                items: [
                    "Location-Based Attendance Tracking",
                    "Geo-Fenced Clock-In / Clock-Out",
                    "Remote Workforce Monitoring",
                    "AI-Powered Attendance Accuracy"
                ]
            },
            {
                title: "🔒 Security & Compliance",
                items: [
                    "Role-Based Access Control",
                    "Data Encryption & Protection",
                    "Compliance Monitoring",
                    "Audit Trails & Reporting"
                ]
            },
            {
                title: "📡 Advanced HR Analytics",
                items: [
                    "Predictive Workforce Insights",
                    "Advanced Performance Metrics",
                    "Attrition & Retention Analysis",
                    "Custom Executive Dashboards"
                ]
            }
        ],
        isPopular: false
    }
];





function Home() {
    const { formatPrice } = useCurrency();
    const [activeIndex, setActiveIndex] = useState(1);
    const [featIndex, setFeatIndex] = useState(0);
    const [isInteracting, setIsInteracting] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState(null);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isVisible, setIsVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const videoRef = useRef(null);
    const featuresScrollRef = useRef(null);
    const [isHoveringFeatures, setIsHoveringFeatures] = useState(false);

    // AUTO-SCROLL FOR FEATURES GRID
    useEffect(() => {
        const scrollContainer = featuresScrollRef.current;
        if (!scrollContainer || isHoveringFeatures) return;

        const scrollSpeed = 1; // pixels per frame
        let animationFrameId;

        const scroll = () => {
            if (scrollContainer) {
                scrollContainer.scrollLeft += scrollSpeed;

                // Reset to beginning if we reached the end (for seamless look)
                if (scrollContainer.scrollLeft >= (scrollContainer.scrollWidth - scrollContainer.clientWidth)) {
                    scrollContainer.scrollLeft = 0;
                }
            }
            animationFrameId = requestAnimationFrame(scroll);
        };

        animationFrameId = requestAnimationFrame(scroll);

        return () => cancelAnimationFrame(animationFrameId);
    }, [isHoveringFeatures]);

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
        }, 3000);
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
                        Starts at just {formatPrice(20)} <strong>per Student/Month</strong>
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
                                Smarter <span className="highlight-accent">HR</span><br />
                                Starts <span className="highlight-accent">Here.</span>
                            </h1>

                            <p className="hero-description">
                                Manage your entire workforce — from hiring to payroll — in one intelligent platform.<br />
                                No complexity. No hidden costs. Just results.
                            </p>
                            {/* Removed Carousel */}
                        </div>
                    </div>



                    <div className="hero-stats-capsule">
                        <div className="stats-left-text">
                            <h3>A Perfect Fit for Every Enterprise</h3>
                            <p>From small startups to the global corporates.</p>
                        </div>

                        <div className="stats-grid">
                            <div className="stat-card">
                                <div className="stat-card-icon">
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" ry="2" /><line x1="9" y1="22" x2="9" y2="22" /><line x1="15" y1="22" x2="15" y2="22" /><line x1="8" y1="6" x2="8" y2="6" /><line x1="12" y1="6" x2="12" y2="6" /><line x1="16" y1="6" x2="16" y2="6" /><line x1="8" y1="10" x2="8" y2="10" /><line x1="12" y1="10" x2="12" y2="10" /><line x1="16" y1="10" x2="16" y2="10" /><line x1="8" y1="14" x2="8" y2="14" /><line x1="12" y1="14" x2="12" y2="14" /><line x1="16" y1="14" x2="16" y2="14" /><line x1="8" y1="18" x2="8" y2="18" /><line x1="12" y1="18" x2="12" y2="18" /><line x1="16" y1="18" x2="16" y2="18" /></svg>
                                </div>
                                <div className="stat-card-text">
                                    <span className="stat-num">100+</span>
                                    <span className="stat-label">Enterprises <br />Trust Us</span>
                                </div>
                            </div>
                            <div className="stat-divider"></div>
                            <div className="stat-card">
                                <div className="stat-card-icon">
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="8.5" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M18 7a4 4 0 1 0 0 8" /></svg>
                                </div>
                                <div className="stat-card-text">
                                    <span className="stat-num">50K+</span>
                                    <span className="stat-label">Employees <br />Managed</span>
                                </div>
                            </div>
                            <div className="stat-divider"></div>
                            <div className="stat-card">
                                <div className="stat-card-icon">
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" /><path d="m9 12 2 2 4-4" /></svg>
                                </div>
                                <div className="stat-card-text">
                                    <span className="stat-num">5K+</span>
                                    <span className="stat-label">Payrolls <br />Processed</span>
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

            {/* NEW 12 FEATURES GRID SECTION */}
            <section className="features-section" id="features">
                <div className="features-container">
                    <div className="section-header">
                        <h2>Everything You Need to Manage Your Workforce</h2>
                        <p>A comprehensive suite of AI-powered tools designed for modern HR operations.</p>
                    </div>

                    <div
                        className="hero-feature-grid"
                        ref={featuresScrollRef}
                        onMouseEnter={() => setIsHoveringFeatures(true)}
                        onMouseLeave={() => setIsHoveringFeatures(false)}
                    >
                        {[
                            {
                                title: "Ease of Use",
                                desc: "Zero learning curve. An intuitive interface designed for maximum productivity and effortless HR management.",
                                icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></svg>
                            },
                            {
                                title: "All-in-One Platform",
                                desc: "No more juggling systems. Core HR, Payroll, Recruitment, and Analytics — all connected. Everything simple.",
                                icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /></svg>
                            },
                            {
                                title: "Go Live in Days",
                                desc: "Designed for speed. Quick onboarding and easy setup mean you start managing HR operations almost instantly.",
                                icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.71-2.13 0-3-.5-.6-1.27-1.01-2-1z" /><path d="M12 12l-3 3" /><path d="M16 8l-3 3" /><path d="M19.07 4.93a10 10 0 0 0-14.14 0l1.41 1.41a8 8 0 0 1 11.32 0l1.41-1.41z" /><path d="M12 2v3" /><path d="M22 12h-3" /><path d="M2 12h3" /><path d="M12 22v-3" /></svg>
                            },
                            {
                                title: "Cost Effective",
                                desc: "Enterprise-grade power at a fraction of the cost. Pay only for what you need, with no hidden implementation fees.",
                                icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
                            },
                            {
                                title: "White Label",
                                desc: "Your brand, your identity. Complete custom domain and logo integration for a fully white-labeled experience.",
                                icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" /></svg>
                            },
                            {
                                title: "AI - Attendance",
                                desc: "Twite brings real intelligence into HR: AI Attendance with Geo-fencing, Chatbots, and Smart Workforce Insights.",
                                icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 8v4l3 3" /></svg>
                            },
                            {
                                title: "Powerful Insights",
                                desc: "Make better decisions with real-time data: Advanced analytics, attendance trends, and actionable reports.",
                                icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18" /><path d="M18 17l-6-6-4 4-5-5" /></svg>
                            },
                            {
                                title: "Built for Modern Teams",
                                desc: "Mobile & web access with a self-service portal. HR that your employees will actually enjoy using.",
                                icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                            },
                            {
                                title: "Competitive Edge",
                                desc: "Modern like Keka, simpler than Darwinbox, and more complete than Zoho. The perfect balance of power.",
                                icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="7" /><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" /></svg>
                            },
                            // Duplicate for seamless infinite scroll
                            {
                                title: "Ease of Use",
                                desc: "Zero learning curve. An intuitive interface designed for maximum productivity and effortless HR management.",
                                icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></svg>
                            },
                        ].map((feat, index) => (
                            <div key={index} className="grid-feat-card">
                                <div className="feat-card-header-row">
                                    <div className="feat-card-icon-circle">
                                        {feat.icon}
                                    </div>
                                    <h4>{feat.title}</h4>
                                </div>
                                <div className="feat-card-content">
                                    <p>{feat.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* STILL MANAGING MANUALLY SECTION */}
            <section className="manual-headaches-section" id="video">
                <div className="section-header">
                    <h2>AI-Powered HRMS Built for Growing Businesses.
                    </h2>
                    <p>Discover how one powerful platform simplifies employee management from hiring to automated payroll.</p>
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
                <p>Choose a plan that fits your company's workforce and scale</p>

                <div className="limited-offer-banner">
                    <div className="offer-tag">✨ LIMITED TIME OFFER</div>
                    <div className="offer-items">
                        <div className="offer-pill"><span>🎁</span> FREE Implementation ({formatPrice(0)} cost)</div>
                        <div className="offer-pill"><span>🎓</span> FREE Training & Onboarding</div>
                        <div className="offer-pill"><span>💎</span> Up to 20% Renewal Discount</div>
                    </div>
                </div>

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
                                    <h1 style={{ whiteSpace: 'nowrap', display: 'flex', justifyContent: 'center', alignItems: 'baseline' }}>
                                        <span style={{ fontSize: '1.5rem', textDecoration: 'line-through', color: 'black', marginRight: '8px' }}>{formatPrice(card.strikePrice)}</span>
                                        {formatPrice(card.price)}
                                        <span style={{ fontSize: '13px', fontWeight: '800', marginLeft: '4px' }}>/Employee/Month</span>
                                    </h1>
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
                                                style={{ cursor: 'pointer', originX: 0, fontSize: card.title === 'Gold' ? '13.5px' : card.title === 'Bronze' ? '14px' : '13px' }}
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

                {/* INTEGRATED ADD-ONS STRIP */}
                <div className="pricing-addons-wrapper">
                    <div className="addon-offer-box flagship">
                        <div className="addon-offer-badge">FLAGSHIP ADD-ON</div>
                        <div className="addon-offer-content">
                            <div className="addon-offer-main">
                                <h4>AI Pack</h4>
                                <div className="price-tag">{formatPrice(15)}<span>/Emp/Mo</span></div>
                            </div>
                            <ul className="addon-offer-details">
                                <li>AI Attendance with Geo-fencing</li>
                                <li>Smart anomaly & proxy detection</li>
                                <li>Auto alerts & AI-driven insights</li>
                            </ul>
                        </div>
                    </div>

                    <div className="addon-offer-box flagship">
                        <div className="addon-offer-badge">FLAGSHIP ADD-ON</div>
                        <div className="addon-offer-content">
                            <div className="addon-offer-main">
                                <h4>Compliance & Payroll Pro</h4>
                                <div className="price-tag">{formatPrice(20)}<span>/Emp/Mo</span></div>
                            </div>
                            <ul className="addon-offer-details">
                                <li>PF, ESI & TDS automation</li>
                                <li>Statutory filings & Form 16</li>
                                <li>Audit-ready compliance reports</li>
                            </ul>
                        </div>
                    </div>

                    <div className="addon-offer-box flagship">
                        <div className="addon-offer-badge">FLAGSHIP ADD-ON</div>
                        <div className="addon-offer-content">
                            <div className="addon-offer-main">
                                <h4>Advanced Analytics</h4>
                                <div className="price-tag">{formatPrice(15)}<span>/Emp/Mo</span></div>
                            </div>
                            <ul className="addon-offer-details">
                                <li>Attrition & Turnover insights</li>
                                <li>Hiring funnel & pipeline data</li>
                                <li>Department performance trends</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* FEATURE COMPARISON TABLE */}
            <section className="comparison-section" id="comparison">
                <div className="comparison-header">
                    <h2>What's Included in <span>Each Plan</span></h2>
                    <p>See exactly what you get — no surprises.</p>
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
                                <span className="comp-tier-price">
                                    <span style={{ textDecoration: 'line-through', fontSize: '1.1rem', color: 'black' }}>{formatPrice(79)}</span><br />
                                    {formatPrice(45)}<small style={{ fontSize: '0.75rem', color: 'black' }}>/Employee/Month</small>
                                </span>
                            </div>
                            <div className="comp-tier comp-silver popular-tier">
                                <div className="comp-popular-badge">Most Popular</div>
                                <span className="comp-tier-icon">🥈</span>
                                <span className="comp-tier-name">Silver</span>
                                <span className="comp-tier-price">
                                    <span style={{ textDecoration: 'line-through', fontSize: '1.1rem', color: 'black' }}>{formatPrice(129)}</span><br />
                                    {formatPrice(75)}<small style={{ fontSize: '0.75rem', color: 'black' }}>/Employee/Month</small>
                                </span>
                            </div>
                            <div className="comp-tier comp-gold">
                                <span className="comp-tier-icon">🥇</span>
                                <span className="comp-tier-name">Gold</span>
                                <span className="comp-tier-price">
                                    <span style={{ textDecoration: 'line-through', fontSize: '1.1rem', color: 'black' }}>{formatPrice(199)}</span><br />
                                    {formatPrice(95)}<small style={{ fontSize: '0.75rem', color: 'black' }}>/Employee/Month</small>
                                </span>
                            </div>
                        </div>

                        {/* Category: Core HR */}
                        <div className="comp-category-row"><span>Core HR</span></div>
                        {[
                            ["Onboarding & Offboarding", true, true, true],
                            ["Employee Database Manage", true, true, true],
                            ["Document Management", true, true, true],
                            ["Time-off Management (Leave)", true, true, true],
                            ["Attendance", "Basic", "Advanced", "AI + Geo-fencing"],
                        ].map(([feat, b, s, g]) => (
                            <div className="comp-row" key={feat}>
                                <div className="comp-feature-label">{feat}</div>
                                <div className="comp-cell comp-cell-bronze">{b === true ? <span className="check">✓</span> : b === false ? <span className="cross">✕</span> : <span className="check-text">{b}</span>}</div>
                                <div className="comp-cell comp-cell-popular">{s === true ? <span className="check">✓</span> : s === false ? <span className="cross">✕</span> : <span className="check-text">{s}</span>}</div>
                                <div className="comp-cell comp-cell-gold">{g === true ? <span className="check">✓</span> : g === false ? <span className="cross">✕</span> : <span className="check-text">{g}</span>}</div>
                            </div>
                        ))}

                        {/* Category: Talent & Workflow */}
                        <div className="comp-category-row"><span>Talent & Workflow</span></div>
                        {[
                            ["Recruitment (ATS)", false, true, true],
                            ["Performance Management", false, true, true],
                            ["Roster Management", false, true, true],
                            ["Expense Management", false, true, true],
                            ["Compensation Management", false, true, true],
                        ].map(([feat, b, s, g]) => (
                            <div className="comp-row" key={feat}>
                                <div className="comp-feature-label">{feat}</div>
                                <div className="comp-cell comp-cell-bronze">{b === true ? <span className="check">✓</span> : b === false ? <span className="cross">✕</span> : <span className="check-text">{b}</span>}</div>
                                <div className="comp-cell comp-cell-popular">{s === true ? <span className="check">✓</span> : s === false ? <span className="cross">✕</span> : <span className="check-text">{s}</span>}</div>
                                <div className="comp-cell comp-cell-gold">{g === true ? <span className="check">✓</span> : g === false ? <span className="cross">✕</span> : <span className="check-text">{g}</span>}</div>
                            </div>
                        ))}

                        {/* Category: Finance & Operations */}
                        <div className="comp-category-row"><span>Finance & Operations</span></div>
                        {[
                            ["Payroll", false, "Basic", "Advanced"],
                            ["HR Help Desk", false, true, true],
                            ["Analytics", "Basic Reports", "Standard", "Advanced"],
                        ].map(([feat, b, s, g]) => (
                            <div className="comp-row" key={feat}>
                                <div className="comp-feature-label">{feat}</div>
                                <div className="comp-cell comp-cell-bronze">{b === true ? <span className="check">✓</span> : b === false ? <span className="cross">✕</span> : <span className="check-text">{b}</span>}</div>
                                <div className="comp-cell comp-cell-popular">{s === true ? <span className="check">✓</span> : s === false ? <span className="cross">✕</span> : <span className="check-text">{s}</span>}</div>
                                <div className="comp-cell comp-cell-gold">{g === true ? <span className="check">✓</span> : g === false ? <span className="cross">✕</span> : <span className="check-text">{g}</span>}</div>
                            </div>
                        ))}

                        {/* Category: Security & Intelligence */}
                        <div className="comp-category-row"><span>Security & Intelligence</span></div>
                        {[
                            ["AI Bot", false, false, true],
                            ["Security & Compliance", false, "Partial", "Full"],
                            ["Employee Portal (Web & Mobile)", true, true, true],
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
                                    {selectedPlan?.title === "Bronze" && "(Basic – Starter for All Growing Businesses)"}
                                    {selectedPlan?.title === "Silver" && "(Standard – Scaling Enterprises & Teams)"}
                                    {selectedPlan?.title === "Gold" && "(Advanced – Premium AI-Powered Enterprise Solution)"}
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
