
import {
  QrCode,
  Plus,
  Palette,
  LayoutTemplate,
  BookOpen,
  ArrowUpRight,
  Globe,
  Briefcase,
  UserRound,
  Share2,
  Sparkles,
  ArrowRight
} from "lucide-react";

import { Link } from "react-router-dom";
import "./DashboardHome.css";

function DashboardHome() {

  const quickActions = [
    {
      title: "Create QR",
      description: "Generate a new QR code",
      icon: QrCode,
      link: "/create",
      color: "purple"
    },
    {
      title: "Templates",
      description: "Explore ready-made designs",
      icon: LayoutTemplate,
      link: "/templates",
      color: "blue"
    }
  ];

  const templates = [
    {
      title: "Business QR",
      description: "Professional business design",
      icon: Briefcase,
      color: "purple"
    },
    {
      title: "Website QR",
      description: "Share your website easily",
      icon: Globe,
      color: "blue"
    },
    {
      title: "Social Media QR",
      description: "Connect your social profiles",
      icon: Share2,
      color: "pink"
    },
    {
      title: "Contact QR",
      description: "Share contact information",
      icon: UserRound,
      color: "green"
    }
  ];

  const designs = [
    { title: "Modern Dots", style: "dots" },
    { title: "Gradient Style", style: "gradient" },
    { title: "Classic Style", style: "classic" }
  ];

  const steps = [
    "Enter your website or link",
    "Generate your QR code",
    "Customize colors, shapes and logo",
    "Download your final QR code"
  ];

  return (
    <main className="dashboard-home">

      {/* WELCOME SECTION */}

      <section className="welcome-section">

        <div className="welcome-content">

          <span className="welcome-tag">
            <Sparkles size={15} />
            YOUR QR DESIGN STUDIO
          </span>

          <h1>Welcome to QR Studio Pro!</h1>

          <p>
            Create beautiful, customized and professional
            QR codes with just a few clicks.
          </p>

          <Link to="/create" className="create-main-btn">
            <Plus size={19} />
            Create New QR
            <ArrowUpRight size={18} />
          </Link>

        </div>

        <div className="welcome-visual">

          <div className="welcome-qr">
            <QrCode size={115} strokeWidth={1.5} />
          </div>

          <div className="floating-icon">
            <Palette size={25} />
          </div>

          <div className="floating-sparkle">
            <Sparkles size={22} />
          </div>

        </div>

      </section>

      {/* QUICK ACTIONS */}

      <section className="dashboard-section">

        <div className="section-heading">
          <div>
            <h2>Quick Actions</h2>
            <p>Access your favorite tools quickly.</p>
          </div>
        </div>

        <div className="quick-actions-grid">

          {quickActions.map((item) => {

            const Icon = item.icon;

            return (
              <Link
                to={item.link}
                className="quick-action-card"
                key={item.title}
              >
                <div className={`action-icon ${item.color}`}>
                  <Icon size={25} />
                </div>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                <ArrowUpRight
                  className="action-arrow"
                  size={19}
                />
              </Link>
            );

          })}

        </div>

      </section>

      {/* FEATURED TEMPLATES */}

      <section className="dashboard-section">

        <div className="section-heading">

          <div>
            <h2>Featured Templates</h2>
            <p>Choose a design for your next QR code.</p>
          </div>

          <Link to="/templates" className="view-all-link">
            View All
            <ArrowRight size={16} />
          </Link>

        </div>

        <div className="templates-grid">

          {templates.map((item) => {

            const Icon = item.icon;

            return (
              <Link
                to="/create"
                className="template-card"
                key={item.title}
              >

                <div className={`template-preview ${item.color}`}>

                  <div className="template-qr">
                    <QrCode size={75} />
                  </div>

                  <span className="template-label">
                    QR STUDIO
                  </span>

                </div>

                <div className="template-info">

                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>

                  <Icon size={21} />

                </div>

              </Link>
            );

          })}

        </div>

      </section>

      {/* DESIGN SHOWCASE */}

      <section className="dashboard-section">

        <div className="section-heading">
          <div>
            <h2>Design Showcase</h2>
            <p>Get inspiration from different QR styles.</p>
          </div>
        </div>

        <div className="showcase-grid">

          {designs.map((item) => (

            <div
              className="showcase-card"
              key={item.title}
            >

              <div className={`showcase-qr ${item.style}`}>
                <QrCode size={95} strokeWidth={1.7} />
              </div>

              <div className="showcase-info">
                <h3>{item.title}</h3>
                <span>Design Inspiration</span>
              </div>

            </div>

          ))}

        </div>

      </section>

      {/* QR GUIDE */}

      <section
        className="dashboard-section"
        id="qr-guide"
      >

        <div className="guide-section">

          <div className="guide-heading">

            <div>

              <span className="guide-tag">
                GETTING STARTED
              </span>

              <h2>How QR Studio Works</h2>

              <p>
                Create your customized QR code in four simple steps.
              </p>

            </div>

            <BookOpen size={45} />

          </div>

          <div className="guide-steps">

            {steps.map((step, index) => (

              <div
                className="guide-step"
                key={index}
              >

                <span className="step-number">
                  0{index + 1}
                </span>

                <p>{step}</p>

              </div>

            ))}

          </div>

          {/* START CREATING BUTTON */}

          <Link
            to="/create"
            className="guide-btn"
            onClick={() => window.scrollTo(0, 0)}
          >
            Start Creating
            <ArrowRight size={18} />
          </Link>

        </div>

      </section>

    </main>
  );
}

export default DashboardHome;
