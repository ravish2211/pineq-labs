class AppHeader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <style>
        .app-header {
          position: relative;
          top: 0;
          left: 0;
          width: 100%;
          background: #ffffff;
          z-index: 100;
          box-shadow: 0 2px 10px rgba(0,0,0,0.05);
        }
        .header-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 15px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .logo img {
          height: 60px;
          width: auto;
        }
        .desktop-nav {
          display: flex;
          gap: 25px;
          align-items: center;
        }
        .nav-item {
          position: relative;
          font-family: 'Open Sans', sans-serif;
          font-size: 14px;
          font-weight: 600;
          color: #333333;
          text-transform: uppercase;
          cursor: pointer;
        }
        .nav-item > a {
          color: inherit;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 5px;
          transition: color 0.3s ease;
        }
        .nav-item > a:hover, .nav-item:hover > a {
          color: #0381fd;
        }
        .dropdown {
          display: none;
          position: absolute;
          top: 100%;
          left: 0;
          background-color: #7b51fc;
          width: 250px;
          padding: 8px;
          border: 1px solid rgb(218, 218, 218);
          box-shadow: 0 0 0 rgba(0,0,0,0.5);
          list-style: none;
          margin: 0;
          z-index: 200;
        }
        .nav-item:hover .dropdown {
          display: block;
        }
        .dropdown-item {
          color: #ffffff;
          padding: 10px 15px;
          display: block;
          text-decoration: none;
          font-family: 'Open Sans', sans-serif;
          font-size: 14px;
          transition: background-color 0.2s ease;
          text-transform: none;
        }
        .dropdown-item:hover {
          background-color: rgba(255,255,255,0.1);
        }
        
        .mobile-toggle {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          padding: 10px;
        }
        .mobile-toggle span {
          display: block;
          width: 25px;
          height: 3px;
          background-color: #7b51fc;
          margin: 5px 0;
          transition: 0.3s;
        }

        .mobile-drawer {
          position: fixed;
          top: 0;
          right: -100%;
          width: 300px;
          height: 100vh;
          background: #ffffff;
          box-shadow: -2px 0 10px rgba(0,0,0,0.1);
          transition: right 0.3s ease;
          z-index: 1000;
          padding: 20px;
          overflow-y: auto;
        }
        .mobile-drawer.open {
          right: 0;
        }
        .close-drawer {
          background: none;
          border: none;
          font-size: 24px;
          cursor: pointer;
          float: right;
          color: #333333;
        }
        .mobile-nav-list {
          list-style: none;
          padding: 0;
          margin-top: 40px;
        }
        .mobile-nav-item {
          border-bottom: 1px solid #eee;
        }
        .mobile-nav-item > a {
          display: flex;
          justify-content: space-between;
          padding: 15px 0;
          color: #333333;
          text-decoration: none;
          font-weight: 600;
          font-size: 15px;
          text-transform: uppercase;
        }
        .mobile-dropdown {
          display: none;
          list-style: none;
          padding-left: 15px;
          padding-bottom: 15px;
        }
        .mobile-dropdown.open {
          display: block;
        }
        .mobile-dropdown-item {
          padding: 10px 0;
          color: #585858;
          text-decoration: none;
          display: block;
          font-size: 14px;
        }

        @media (max-width: 1023px) {
          .desktop-nav {
            display: none;
          }
          .mobile-toggle {
            display: block;
          }
        }
      </style>

      <header class="app-header">
        <div class="header-container">
          <a href="/" class="logo">
            <img src="/assets/images/Untitled-design-r9hfjo39hmmbfstkg8ai1jmsnecsdczjj5qvp33qio.png" alt="PineQ Lab Logo">
          </a>
          
          <div class="desktop-nav">
            <div class="nav-item"><a href="/about-us/">ABOUT US</a></div>
            <div class="nav-item">
              <a href="#">OFFERINGS ▾</a>
              <ul class="dropdown">
                <li><a class="dropdown-item" href="/strategic-it-non-it-hiring/">Strategic IT & Non-IT Hiring</a></li>
                <li><a class="dropdown-item" href="/recruitment-process-outsourcing-rpo/">Recruitment Process Outsourcing (RPO)</a></li>
                <li><a class="dropdown-item" href="/talent-consulting/">Talent Consulting & Managed Services</a></li>
                <li><a class="dropdown-item" href="/bgv/">Background Verification Services</a></li>
              </ul>
            </div>
            <div class="nav-item"><a href="/industry/">INDUSTRIES</a></div>
            <div class="nav-item">
              <a href="#">DIGITAL & BUSINESS TRANSFORMATION ▾</a>
              <ul class="dropdown">
                <li><a class="dropdown-item" href="/agile-transformation/">Agile Transformation</a></li>
                <li><a class="dropdown-item" href="/data-ai/">Data & AI</a></li>
                <li><a class="dropdown-item" href="/low-code/">Low Code</a></li>
                <li><a class="dropdown-item" href="/devops/">DevOps</a></li>
                <li><a class="dropdown-item" href="/cloud/">Cloud</a></li>
                <li><a class="dropdown-item" href="/microsoft/">Microsoft</a></li>
                <li><a class="dropdown-item" href="/data-architecture/">Data Architecture</a></li>
                <li><a class="dropdown-item" href="/application-innovation/">Application Innovation</a></li>
                <li><a class="dropdown-item" href="/ai-ml-mlops/">AI, ML, MLOps</a></li>
                <li><a class="dropdown-item" href="/business-intelligence/">Business Intelligence</a></li>
                <li><a class="dropdown-item" href="/middleware/">Middleware</a></li>
                <li><a class="dropdown-item" href="/it-infrastructure/">IT Infrastructure</a></li>
                <li><a class="dropdown-item" href="/rf-engineering-5g-solutions/">RF Engineering & 5G Solutions</a></li>
                <li><a class="dropdown-item" href="/pineq-academy/">PineQ Academy</a></li>
              </ul>
            </div>
            <div class="nav-item"><a href="/blogs/">BLOGS</a></div>
            <div class="nav-item"><a href="/careers/">CAREERS</a></div>
            <div class="nav-item"><a href="/contact-us/">CONTACT US</a></div>
          </div>

          <button class="mobile-toggle" aria-label="Open menu">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      <div class="mobile-drawer">
        <button class="close-drawer">&times;</button>
        <ul class="mobile-nav-list">
          <li class="mobile-nav-item"><a href="/about-us/">ABOUT US</a></li>
          <li class="mobile-nav-item">
            <a href="#" class="mobile-dropdown-toggle">OFFERINGS <span class="toggle-icon">+</span></a>
            <ul class="mobile-dropdown">
              <li><a class="mobile-dropdown-item" href="/strategic-it-non-it-hiring/">Strategic IT & Non-IT Hiring</a></li>
              <li><a class="mobile-dropdown-item" href="/recruitment-process-outsourcing-rpo/">Recruitment Process Outsourcing (RPO)</a></li>
              <li><a class="mobile-dropdown-item" href="/talent-consulting/">Talent Consulting & Managed Services</a></li>
              <li><a class="mobile-dropdown-item" href="/bgv/">Background Verification Services</a></li>
            </ul>
          </li>
          <li class="mobile-nav-item"><a href="/industry/">INDUSTRIES</a></li>
          <li class="mobile-nav-item">
            <a href="#" class="mobile-dropdown-toggle">DIGITAL & BUSINESS TRANSFORMATION <span class="toggle-icon">+</span></a>
            <ul class="mobile-dropdown">
              <li><a class="mobile-dropdown-item" href="/agile-transformation/">Agile Transformation</a></li>
              <li><a class="mobile-dropdown-item" href="/data-ai/">Data & AI</a></li>
              <li><a class="mobile-dropdown-item" href="/low-code/">Low Code</a></li>
              <li><a class="mobile-dropdown-item" href="/devops/">DevOps</a></li>
              <li><a class="mobile-dropdown-item" href="/cloud/">Cloud</a></li>
              <li><a class="mobile-dropdown-item" href="/microsoft/">Microsoft</a></li>
              <li><a class="mobile-dropdown-item" href="/data-architecture/">Data Architecture</a></li>
              <li><a class="mobile-dropdown-item" href="/application-innovation/">Application Innovation</a></li>
              <li><a class="mobile-dropdown-item" href="/ai-ml-mlops/">AI, ML, MLOps</a></li>
              <li><a class="mobile-dropdown-item" href="/business-intelligence/">Business Intelligence</a></li>
              <li><a class="mobile-dropdown-item" href="/middleware/">Middleware</a></li>
              <li><a class="mobile-dropdown-item" href="/it-infrastructure/">IT Infrastructure</a></li>
              <li><a class="mobile-dropdown-item" href="/rf-engineering-5g-solutions/">RF Engineering & 5G Solutions</a></li>
              <li><a class="mobile-dropdown-item" href="/pineq-academy/">PineQ Academy</a></li>
            </ul>
          </li>
          <li class="mobile-nav-item"><a href="/blogs/">BLOGS</a></li>
          <li class="mobile-nav-item"><a href="/careers/">CAREERS</a></li>
          <li class="mobile-nav-item"><a href="/contact-us/">CONTACT US</a></li>
        </ul>
      </div>
    `;

    this.querySelector('.mobile-toggle').addEventListener('click', () => {
      this.querySelector('.mobile-drawer').classList.add('open');
      document.body.style.overflow = 'hidden';
    });

    this.querySelector('.close-drawer').addEventListener('click', () => {
      this.querySelector('.mobile-drawer').classList.remove('open');
      document.body.style.overflow = '';
    });

    this.querySelectorAll('.mobile-dropdown-toggle').forEach(toggle => {
      toggle.addEventListener('click', (e) => {
        e.preventDefault();
        const dropdown = toggle.nextElementSibling;
        const icon = toggle.querySelector('.toggle-icon');
        dropdown.classList.toggle('open');
        icon.textContent = dropdown.classList.contains('open') ? '-' : '+';
      });
    });
  }
}

class AppFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <style>
        .app-footer {
          background-color: #000035; /* Dark navy */
          color: #ffffff;
          padding: 80px 20px 40px;
          font-family: 'Open Sans', sans-serif;
        }
        .footer-container {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1fr;
          gap: 40px;
        }
        .footer-logo img {
          max-width: 200px;
          margin-bottom: 20px;
        }
        .footer-heading {
          font-family: 'Inter Tight', sans-serif;
          font-size: 20px;
          font-weight: 500;
          margin-bottom: 25px;
          color: #ffffff;
        }
        .footer-links {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .footer-links li {
          margin-bottom: 15px;
        }
        .footer-links a {
          color: #cccccc;
          text-decoration: none;
          font-size: 15px;
          display: flex;
          align-items: center;
          gap: 10px;
          transition: color 0.3s;
        }
        .footer-links a::before {
          content: '›';
          font-size: 18px;
          color: #0381fd;
        }
        .footer-links a:hover {
          color: #0381fd;
        }
        .footer-contact li {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          color: #cccccc;
          font-size: 15px;
          margin-bottom: 20px;
          line-height: 1.5;
        }
        .footer-contact i {
          color: #ffffff;
          margin-top: 4px;
        }
        .social-icons {
          display: flex;
          gap: 15px;
          margin-top: 30px;
        }
        .social-icons a {
          color: #ffffff;
          font-size: 18px;
          text-decoration: none;
        }
        @media (max-width: 1023px) {
          .footer-container {
            grid-template-columns: 1fr 1fr;
          }
        }
        @media (max-width: 767px) {
          .footer-container {
            grid-template-columns: 1fr;
            padding-top: 50px;
          }
        }
      </style>
      <footer class="app-footer">
        <div class="footer-container">
          <div class="footer-col">
            <a href="/" class="footer-logo">
              <img src="/assets/images/Untitled-design-r9hfjo39hmmbfstkg8ai1jmsnecsdczjj5qvp33qio.png" alt="PineQ Lab Logo">
            </a>
          </div>
          <div class="footer-col">
            <h4 class="footer-heading">Quick Link</h4>
            <ul class="footer-links">
              <li><a href="/about-us/">About</a></li>
              <li><a href="/industry/">Industries</a></li>
              <li><a href="/blogs/">Blog</a></li>
              <li><a href="/careers/">Careers</a></li>
              <li><a href="/contact-us/">Contact</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4 class="footer-heading">Our Offerings</h4>
            <ul class="footer-links">
              <li><a href="/strategic-it-non-it-hiring/">Strategic IT & Non-IT Hiring</a></li>
              <li><a href="/recruitment-process-outsourcing-rpo/">Recruitment Process Outsourcing (RPO)</a></li>
              <li><a href="/talent-consulting/">Talent Consulting & Managed Services</a></li>
              <li><a href="/bgv/">Background Verification Services</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4 class="footer-heading">Contact Us</h4>
            <ul class="footer-contact">
              <li><i>📞</i> +91-9560097018</li>
              <li><i>✉️</i> mail@pineqlab.com</li>
              <li><i>📍</i> Suite 503, C-33, Floor-5, Sector-62, Noida, Uttar Pradesh - 201301</li>
            </ul>
            <div class="social-icons">
              <a href="#">f</a>
              <a href="#">𝕏</a>
              <a href="#">in</a>
            </div>
          </div>
        </div>
      </footer>
    `;
  }
}

customElements.define('app-header', AppHeader);
customElements.define('app-footer', AppFooter);
