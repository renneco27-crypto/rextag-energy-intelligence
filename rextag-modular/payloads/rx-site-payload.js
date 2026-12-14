window.__RX_SITE_PAYLOAD = {
  "css": `
    /* ==========================================================================
       DESIGN TOKENS & RESET
       ========================================================================== */
    :host {
      --orange: #F4791F;
      --orange-hover: #FF8B2E;
      --orange-bright: #FF7A00;
      --crimson: #C82829;
      --dark-bg: #0A0C0F;
      --stats-bg: rgba(11, 13, 17, 0.92);
      --card-bg: rgba(22, 25, 30, 0.95);
      --light-bg: #F3F4F6;
      --text-light: #FFFFFF;
      --text-muted: #D3D7DD;
      --text-dark: #141619;
      --max-w: 1440px;
      --transition: 0.25s cubic-bezier(0.22, 1, 0.36, 1);
    }

    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html {
      scroll-behavior: smooth;
      font-size: 16px;
    }

    :host {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
      background-color: var(--light-bg);
      color: var(--text-light);
      overflow-x: hidden;
      -webkit-font-smoothing: antialiased;
    }

    a {
      color: inherit;
      text-decoration: none;
    }

    button {
      font-family: inherit;
      cursor: pointer;
      border: none;
      background: none;
      color: inherit;
    }

    /* ==========================================================================
       HERO WRAPPER & BACKGROUND LIGHTING
       ========================================================================== */
    .hero {
      position: relative;
      background-color: var(--dark-bg);
      min-height: 676px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: hidden;
    }

    /* High-Res Refinery at Golden Sunset Background + Fallback */
    .hero-bg {
      position: absolute;
      inset: 0;
      z-index: 0;
      background:
        radial-gradient(circle at 72% 40%, rgba(255, 200, 70, 0.92) 0%, rgba(244, 121, 31, 0.65) 18%, rgba(65, 34, 15, 0.7) 42%, #0a0c0f 78%),
        linear-gradient(135deg, #090b0f 0%, #1b130d 55%, #2b1a0c 100%);
    }

    .hero-bg img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: 62% 42%;
      display: block;
      filter: contrast(1.08) saturate(1.18) brightness(0.88);
    }

    /* Left-to-right & top-to-bottom scrims */
    .hero-scrim {
      position: absolute;
      inset: 0;
      z-index: 1;
      pointer-events: none;
      background:
        linear-gradient(90deg, rgba(7, 9, 12, 0.94) 0%, rgba(7, 9, 12, 0.74) 34%, rgba(7, 9, 12, 0.16) 62%, rgba(7, 9, 12, 0.38) 100%),
        linear-gradient(180deg, rgba(7, 9, 12, 0.78) 0%, rgba(7, 9, 12, 0.25) 14%, transparent 28%),
        linear-gradient(0deg, rgba(7, 9, 12, 0.65) 0%, transparent 25%);
    }

    /* Signature Diagonal Translucent Slash Ribbons */
    .hero-slash {
      position: absolute;
      top: 0;
      bottom: 0;
      z-index: 2;
      pointer-events: none;
    }

    .hero-slash-1 {
      left: 34%;
      width: 24%;
      background: rgba(10, 12, 16, 0.48);
      clip-path: polygon(68% 0, 100% 0, 32% 100%, 0% 100%);
    }

    .hero-slash-2 {
      left: 61%;
      width: 22%;
      background: rgba(10, 12, 16, 0.58);
      clip-path: polygon(64% 0, 92% 0, 28% 100%, 0% 100%);
    }

    /* Subtle glowing sun bloom accent on right-center */
    .hero-sun-glow {
      position: absolute;
      right: 21%;
      top: 26%;
      width: 260px;
      height: 260px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(255, 224, 130, 0.35) 0%, rgba(244, 121, 31, 0.12) 45%, transparent 72%);
      z-index: 2;
      pointer-events: none;
    }

    /* ==========================================================================
       1. TOP NAVIGATION BAR
       ========================================================================== */
    .navbar {
      position: relative;
      z-index: 20;
      width: 100%;
      max-width: var(--max-w);
      margin: 0 auto;
      height: 84px;
      padding: 0 36px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
    }

    /* Official Rextag Logo */
    .brand {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      flex-shrink: 0;
      gap: 3px;
    }

    .brand-svg {
      width: 158px;
      height: auto;
      display: block;
    }

    .brand-tagline {
      font-family: 'Inter', sans-serif;
      font-size: 9.2px;
      font-weight: 400;
      color: #B8BEC6;
      letter-spacing: 0.25px;
      line-height: 1;
      padding-left: 2px;
    }

    /* Center Nav Links */
    .nav-links {
      display: flex;
      align-items: center;
      gap: 24px;
      list-style: none;
    }

    .nav-item {
      position: relative;
    }

    .nav-link {
      font-family: 'Barlow Condensed', sans-serif;
      font-size: 15px;
      font-weight: 500;
      letter-spacing: 0.45px;
      text-transform: uppercase;
      color: var(--text-light);
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 8px 0;
      transition: color var(--transition);
      white-space: nowrap;
    }

    .nav-link:hover,
    .nav-item.open > .nav-link {
      color: var(--orange);
    }

    .nav-link svg.chevron {
      width: 10px;
      height: 10px;
      stroke: currentColor;
      transition: transform var(--transition);
    }

    .nav-item:hover svg.chevron,
    .nav-item.open svg.chevron {
      transform: rotate(180deg);
    }

    /* Interactive Dropdown Menu */
    .dropdown-menu {
      position: absolute;
      top: calc(100% + 4px);
      left: 0;
      min-width: 215px;
      background: rgba(18, 21, 26, 0.97);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-top: 2px solid var(--orange);
      border-radius: 4px;
      padding: 8px 0;
      box-shadow: 0 14px 32px rgba(0, 0, 0, 0.55);
      opacity: 0;
      visibility: hidden;
      transform: translateY(8px);
      transition: opacity 0.2s ease, transform 0.2s ease, visibility 0.2s;
      z-index: 40;
      backdrop-filter: blur(8px);
    }

    .nav-item:hover .dropdown-menu,
    .nav-item.open .dropdown-menu {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
    }

    .dropdown-menu a {
      display: block;
      padding: 9px 18px;
      font-family: 'Inter', sans-serif;
      font-size: 13px;
      font-weight: 400;
      color: #D9DDE3;
      transition: background 0.15s ease, color 0.15s ease;
    }

    .dropdown-menu a:hover {
      background: rgba(244, 121, 31, 0.14);
      color: var(--orange);
    }

    /* Right Action Group */
    .nav-actions {
      display: flex;
      align-items: center;
      gap: 16px;
      flex-shrink: 0;
    }

    .btn-login {
      font-family: 'Barlow Condensed', sans-serif;
      font-size: 15px;
      font-weight: 500;
      letter-spacing: 0.4px;
      text-transform: uppercase;
      color: var(--text-light);
      display: inline-flex;
      align-items: center;
      gap: 7px;
      transition: color var(--transition);
      padding: 6px 4px;
    }

    .btn-login:hover {
      color: var(--orange);
    }

    .btn-trial {
      font-family: 'Barlow Condensed', sans-serif;
      font-size: 15px;
      font-weight: 700;
      letter-spacing: 0.6px;
      text-transform: uppercase;
      color: #FFFFFF;
      background-color: var(--orange);
      padding: 10px 22px;
      border-radius: 3px;
      transition: background-color var(--transition), transform 0.15s ease, box-shadow var(--transition);
      white-space: nowrap;
    }

    .btn-trial:hover {
      background-color: var(--orange-hover);
      box-shadow: 0 4px 14px rgba(244, 121, 31, 0.4);
      transform: translateY(-1px);
    }

    .btn-phone {
      font-family: 'Barlow Condensed', sans-serif;
      font-size: 15px;
      font-weight: 500;
      letter-spacing: 0.5px;
      color: #FFFFFF;
      background-color: rgba(10, 12, 15, 0.45);
      border: 1px solid var(--orange);
      padding: 9px 16px;
      border-radius: 3px;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      transition: background-color var(--transition), border-color var(--transition);
      white-space: nowrap;
    }

    .btn-phone:hover {
      background-color: rgba(244, 121, 31, 0.18);
    }

    /* Mobile Hamburger Button */
    .mobile-menu-btn {
      display: none;
      width: 40px;
      height: 40px;
      align-items: center;
      justify-content: center;
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 4px;
      color: #FFFFFF;
    }

    /* ==========================================================================
       2. HERO MAIN BODY + FLOATING CARD + BOTTOM STATS BAR
       ========================================================================== */
    .hero-lower-shell {
      position: relative;
      z-index: 10;
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
    }

    .hero-main-container {
      width: 100%;
      max-width: var(--max-w);
      margin: 0 auto;
      padding: 32px 48px 0;
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 32px;
      position: relative;
    }

    /* Left Hero Column */
    .hero-left {
      padding: 20px 0 54px 16px;
      max-width: 540px;
    }

    .hero-title {
      font-family: 'Oswald', sans-serif;
      font-weight: 700;
      font-size: 68px;
      line-height: 0.98;
      text-transform: uppercase;
      letter-spacing: -0.5px;
      color: var(--text-light);
    }

    .hero-title span {
      display: block;
    }

    .hero-title .accent {
      color: var(--orange);
    }

    .hero-subtitle {
      font-family: 'Inter', sans-serif;
      font-size: 19px;
      font-weight: 300;
      line-height: 1.45;
      color: #E4E7EB;
      max-width: 420px;
      margin-top: 20px;
    }

    .hero-cta-row {
      margin-top: 30px;
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 18px;
    }

    .btn-primary-hero {
      font-family: 'Barlow Condensed', sans-serif;
      font-size: 16px;
      font-weight: 700;
      letter-spacing: 0.7px;
      text-transform: uppercase;
      color: #FFFFFF;
      background-color: var(--orange);
      height: 48px;
      padding: 0 26px;
      border-radius: 3px;
      display: inline-flex;
      align-items: center;
      gap: 14px;
      transition: background-color var(--transition), transform 0.15s ease, box-shadow var(--transition);
    }

    .btn-primary-hero:hover {
      background-color: var(--orange-hover);
      box-shadow: 0 6px 20px rgba(244, 121, 31, 0.42);
      transform: translateY(-1px);
    }

    .btn-primary-hero svg {
      transition: transform var(--transition);
    }

    .btn-primary-hero:hover svg {
      transform: translateX(4px);
    }

    .btn-secondary-hero {
      font-family: 'Barlow Condensed', sans-serif;
      font-size: 16px;
      font-weight: 600;
      letter-spacing: 0.7px;
      text-transform: uppercase;
      color: #FFFFFF;
      background-color: rgba(10, 12, 15, 0.48);
      border: 1px solid rgba(255, 255, 255, 0.72);
      height: 48px;
      padding: 0 24px;
      border-radius: 3px;
      display: inline-flex;
      align-items: center;
      gap: 16px;
      transition: background-color var(--transition), border-color var(--transition), transform 0.15s ease;
    }

    .btn-secondary-hero:hover {
      background-color: rgba(255, 255, 255, 0.12);
      border-color: #FFFFFF;
      transform: translateY(-1px);
    }

    /* Right Floating Feature Card (Overlaps down into Stats Bar flush to bottom) */
    .floating-card {
      width: 268px;
      background: var(--card-bg);
      border: 1px solid rgba(255, 255, 255, 0.07);
      border-bottom: none;
      padding: 22px 22px 14px;
      position: relative;
      z-index: 15;
      margin-bottom: -126px; /* Extends flush down to the bottom edge of the 126px stats bar */
      height: 368px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      box-shadow: -8px 0 28px rgba(0, 0, 0, 0.45);
      flex-shrink: 0;
    }

    .card-accent-bar {
      width: 28px;
      height: 3px;
      background-color: var(--orange);
      margin-bottom: 12px;
    }

    .floating-card h3 {
      font-family: 'Oswald', sans-serif;
      font-size: 21px;
      font-weight: 600;
      line-height: 1.15;
      text-transform: uppercase;
      letter-spacing: 0.3px;
      color: #FFFFFF;
    }

    .floating-card h3 .accent {
      color: var(--orange);
      display: block;
    }

    .floating-card p {
      font-family: 'Inter', sans-serif;
      font-size: 13px;
      font-weight: 400;
      line-height: 1.5;
      color: #C9CFD6;
      margin-top: 12px;
    }

    .world-map-wrap {
      width: 100%;
      height: 142px;
      margin-top: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }

    .world-map-wrap svg {
      width: 100%;
      height: 100%;
      display: block;
    }

    /* ==========================================================================
       3. HERO BOTTOM STATS BAR
       ========================================================================== */
    .stats-bar {
      position: relative;
      z-index: 10;
      width: 100%;
      background: var(--stats-bg);
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      min-height: 126px;
      display: flex;
      align-items: center;
    }

    .stats-inner {
      width: 100%;
      max-width: var(--max-w);
      margin: 0 auto;
      padding: 0 340px 0 64px; /* Leaves exact room for 268px card + 48px right padding + gap */
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      align-items: center;
    }

    .stat-item {
      display: flex;
      align-items: flex-start;
      gap: 14px;
      padding: 6px 20px 6px 0;
      position: relative;
    }

    .stat-item:not(:last-child)::after {
      content: "";
      position: absolute;
      right: 16px;
      top: 50%;
      transform: translateY(-50%);
      width: 1px;
      height: 68px;
      background: rgba(255, 255, 255, 0.14);
    }

    .stat-icon {
      width: 36px;
      height: 36px;
      flex-shrink: 0;
      margin-top: 4px;
      color: var(--orange);
    }

    .stat-content {
      display: flex;
      flex-direction: column;
    }

    .stat-value {
      font-family: 'Oswald', sans-serif;
      font-weight: 700;
      font-size: 38px;
      line-height: 1.05;
      color: var(--orange);
      letter-spacing: -0.3px;
    }

    .stat-label {
      font-family: 'Barlow Condensed', sans-serif;
      font-size: 15px;
      font-weight: 400;
      line-height: 1.25;
      color: #E2E6EC;
      margin-top: 4px;
    }

    /* ==========================================================================
       4. INDUSTRIES WE SERVE SECTION
       ========================================================================== */
    .industries-section {
      background-color: var(--light-bg);
      color: var(--text-dark);
      width: 100%;
    }

    .industries-inner {
      max-width: var(--max-w);
      margin: 0 auto;
      padding: 34px 48px 56px;
    }

    .section-heading {
      font-family: 'Oswald', sans-serif;
      font-weight: 700;
      font-size: 32px;
      line-height: 1.1;
      color: #121417;
      text-transform: uppercase;
      letter-spacing: 0.2px;
    }

    .section-underline {
      width: 44px;
      height: 4px;
      background-color: var(--orange);
      margin-top: 6px;
    }

    .industries-grid {
      display: grid;
      grid-template-columns: repeat(6, 1fr);
      gap: 16px;
      margin-top: 22px;
    }

    .industry-card {
      position: relative;
      height: 210px;
      border-radius: 4px;
      overflow: hidden;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.16);
      cursor: pointer;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      align-items: center;
      text-align: center;
      padding: 18px 12px 20px;
      color: #FFFFFF;
      transition: transform var(--transition), box-shadow var(--transition);
      background-color: #1c2026;
    }

    .industry-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 12px 26px rgba(0, 0, 0, 0.26);
    }

    /* Bottom orange reveal bar */
    .industry-card::after {
      content: "";
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 4px;
      background-color: var(--orange);
      transform: scaleX(0);
      transform-origin: center;
      transition: transform var(--transition);
      z-index: 4;
    }

    .industry-card:hover::after {
      transform: scaleX(1);
    }

    .industry-bg {
      position: absolute;
      inset: 0;
      z-index: 0;
      transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .industry-card:hover .industry-bg {
      transform: scale(1.08);
    }

    .industry-bg img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    /* Tailored color grading per card to match screenshot */
    .card-upstream .industry-bg {
      background: linear-gradient(180deg, #b86c36 0%, #5e3116 60%, #1a110b 100%);
    }
    .card-upstream .industry-bg img {
      filter: sepia(0.35) saturate(1.35) brightness(0.88);
    }

    .card-midstream .industry-bg {
      background: linear-gradient(180deg, #566370 0%, #2a3138 65%, #121519 100%);
    }
    .card-midstream .industry-bg img {
      filter: saturate(0.45) contrast(1.12) brightness(0.85);
    }

    .card-downstream .industry-bg {
      background: linear-gradient(180deg, #c98d48 0%, #6e451d 60%, #19120b 100%);
    }
    .card-downstream .industry-bg img {
      filter: sepia(0.3) saturate(1.25) brightness(0.9);
    }

    .card-power .industry-bg {
      background: linear-gradient(180deg, #8b8568 0%, #3d3e34 60%, #131614 100%);
    }
    .card-power .industry-bg img {
      filter: saturate(0.85) contrast(1.08) brightness(0.86);
    }

    .card-telecom .industry-bg {
      background: linear-gradient(180deg, #647c99 0%, #33465e 60%, #111821 100%);
    }
    .card-telecom .industry-bg img {
      filter: saturate(0.95) brightness(0.85) hue-rotate(-5deg);
    }

    .card-other .industry-bg {
      background: linear-gradient(180deg, #7e725c 0%, #3b3326 60%, #14120e 100%);
    }
    .card-other .industry-bg img {
      filter: sepia(0.25) brightness(0.82) contrast(1.08);
    }

    /* Dark bottom gradient overlay */
    .industry-overlay {
      position: absolute;
      inset: 0;
      z-index: 1;
      background: linear-gradient(
        180deg,
        rgba(0, 0, 0, 0.08) 0%,
        rgba(0, 0, 0, 0.42) 52%,
        rgba(0, 0, 0, 0.88) 100%
      );
    }

    .industry-content {
      position: relative;
      z-index: 2;
      display: flex;
      flex-direction: column;
      align-items: center;
      width: 100%;
    }

    .industry-icon {
      width: 48px;
      height: 48px;
      margin-bottom: 12px;
      filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.55));
      transition: transform var(--transition);
    }

    .industry-card:hover .industry-icon {
      transform: translateY(-3px) scale(1.05);
    }

    .industry-title {
      font-family: 'Barlow Condensed', sans-serif;
      font-weight: 700;
      font-size: 18px;
      line-height: 1.12;
      text-transform: uppercase;
      letter-spacing: 0.4px;
      color: #FFFFFF;
    }

    .industry-sub {
      font-family: 'Barlow Condensed', sans-serif;
      font-weight: 500;
      font-size: 15.5px;
      line-height: 1.15;
      color: #E5E7EB;
      margin-top: 2px;
    }

    /* ==========================================================================
       5. FLOATING "ASK REXTAG ASSISTANT!" WIDGET
       ========================================================================== */
    .assistant-launcher-wrap {
      position: fixed;
      bottom: 18px;
      right: 18px;
      z-index: 50;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .assistant-prompt {
      background: #FFFFFF;
      color: #1A1D21;
      padding: 10px 16px;
      border-radius: 8px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.18);
      font-family: 'Inter', sans-serif;
      font-size: 13.5px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: transform var(--transition), box-shadow var(--transition);
    }

    .assistant-prompt:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 24px rgba(0, 0, 0, 0.24);
    }

    .assistant-fab {
      width: 48px;
      height: 48px;
      background-color: var(--orange);
      border-radius: 10px;
      box-shadow: 0 4px 14px rgba(244, 121, 31, 0.45);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background-color var(--transition), transform var(--transition);
    }

    .assistant-fab:hover {
      background-color: var(--orange-hover);
      transform: scale(1.06);
    }

    /* Mini Chat Panel */
    .chat-panel {
      position: fixed;
      bottom: 78px;
      right: 18px;
      width: 340px;
      max-width: calc(100vw - 36px);
      background: #FFFFFF;
      color: var(--text-dark);
      border-radius: 10px;
      box-shadow: 0 16px 42px rgba(0, 0, 0, 0.28);
      z-index: 55;
      overflow: hidden;
      display: none;
      flex-direction: column;
      border: 1px solid rgba(0, 0, 0, 0.08);
    }

    .chat-panel.open {
      display: flex;
      animation: popUp 0.22s ease-out;
    }

    @keyframes popUp {
      from { opacity: 0; transform: translateY(12px) scale(0.97); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    .chat-header {
      background: #12151A;
      color: #FFFFFF;
      padding: 14px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 2px solid var(--orange);
    }

    .chat-header-title {
      display: flex;
      align-items: center;
      gap: 10px;
      font-family: 'Barlow Condensed', sans-serif;
      font-size: 18px;
      font-weight: 700;
      letter-spacing: 0.4px;
      text-transform: uppercase;
    }

    .chat-messages {
      padding: 14px;
      height: 230px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 10px;
      background: #F8F9FA;
    }

    .chat-msg {
      padding: 9px 12px;
      border-radius: 8px;
      font-size: 13px;
      line-height: 1.45;
      max-width: 88%;
    }

    .chat-msg.bot {
      background: #FFFFFF;
      color: #1F242B;
      border: 1px solid #E5E7EB;
      align-self: flex-start;
    }

    .chat-msg.user {
      background: var(--orange);
      color: #FFFFFF;
      align-self: flex-end;
    }

    .chat-chips {
      padding: 8px 14px;
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      background: #FFFFFF;
      border-top: 1px solid #ECEEF2;
    }

    .chat-chip {
      font-size: 11.5px;
      font-weight: 500;
      padding: 5px 10px;
      border-radius: 20px;
      background: #F3F4F6;
      color: #374151;
      border: 1px solid #E5E7EB;
      transition: all 0.15s ease;
    }

    .chat-chip:hover {
      background: rgba(244, 121, 31, 0.12);
      border-color: var(--orange);
      color: var(--orange);
    }

    .chat-input-row {
      display: flex;
      border-top: 1px solid #E5E7EB;
      background: #FFFFFF;
    }

    .chat-input-row input {
      flex: 1;
      border: none;
      outline: none;
      padding: 11px 14px;
      font-size: 13px;
      font-family: 'Inter', sans-serif;
    }

    .chat-input-row button {
      background: var(--orange);
      color: #FFFFFF;
      padding: 0 16px;
      font-weight: 600;
      font-size: 13px;
      transition: background 0.15s ease;
    }

    .chat-input-row button:hover {
      background: var(--orange-hover);
    }

    /* ==========================================================================
       INTERACTIVE MODALS (Free Trial, Watch Demo, Industry Details)
       ========================================================================== */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(8, 10, 14, 0.78);
      backdrop-filter: blur(5px);
      z-index: 100;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }

    .modal-backdrop.open {
      display: flex;
      animation: fadeIn 0.2s ease-out;
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    .modal-box {
      background: #14171D;
      color: #FFFFFF;
      width: 100%;
      max-width: 520px;
      border-radius: 6px;
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-top: 3px solid var(--orange);
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
      overflow: hidden;
    }

    .modal-header {
      padding: 18px 22px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }

    .modal-header h3 {
      font-family: 'Oswald', sans-serif;
      font-size: 22px;
      text-transform: uppercase;
      letter-spacing: 0.4px;
    }

    .modal-close {
      width: 32px;
      height: 32px;
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #9CA3AF;
      transition: background 0.15s, color 0.15s;
    }

    .modal-close:hover {
      background: rgba(255, 255, 255, 0.1);
      color: #FFFFFF;
    }

    .modal-body {
      padding: 22px;
      font-size: 14px;
      line-height: 1.55;
      color: #D1D5DB;
    }

    .form-group {
      margin-bottom: 14px;
    }

    .form-group label {
      display: block;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: #9CA3AF;
      margin-bottom: 6px;
    }

    .form-group input,
    .form-group select {
      width: 100%;
      padding: 10px 12px;
      border-radius: 4px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: #0D0F14;
      color: #FFFFFF;
      font-size: 14px;
      outline: none;
    }

    .form-group input:focus,
    .form-group select:focus {
      border-color: var(--orange);
    }

    .modal-submit {
      width: 100%;
      padding: 12px;
      border-radius: 4px;
      background: var(--orange);
      color: #FFFFFF;
      font-family: 'Barlow Condensed', sans-serif;
      font-size: 16px;
      font-weight: 700;
      letter-spacing: 0.6px;
      text-transform: uppercase;
      margin-top: 6px;
      transition: background 0.15s;
    }

    .modal-submit:hover {
      background: var(--orange-hover);
    }

    .dataset-list {
      list-style: none;
      margin-top: 14px;
      display: grid;
      gap: 8px;
    }

    .dataset-list li {
      background: rgba(255, 255, 255, 0.04);
      border-left: 3px solid var(--orange);
      padding: 9px 12px;
      border-radius: 0 4px 4px 0;
      font-size: 13.5px;
      color: #E5E7EB;
    }

    /* Demo Video Placeholder */
    .demo-video-frame {
      background: linear-gradient(135deg, #0b0e14 0%, #1d222c 100%);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 6px;
      height: 240px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 12px;
      text-align: center;
      padding: 20px;
    }

    /* Mobile Drawer */
    .mobile-drawer {
      display: none;
      position: fixed;
      inset: 0;
      background: rgba(10, 12, 16, 0.98);
      z-index: 90;
      flex-direction: column;
      padding: 24px;
      overflow-y: auto;
    }

    .mobile-drawer.open {
      display: flex;
    }

    .mobile-drawer-links {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 14px;
      margin-top: 28px;
    }

    .mobile-drawer-links a {
      font-family: 'Barlow Condensed', sans-serif;
      font-size: 22px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      display: block;
      padding: 6px 0;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }

    /* ==========================================================================
       RESPONSIVE BREAKPOINTS
       ========================================================================== */
    @media (max-width: 1240px) {
      .navbar {
        padding: 0 24px;
      }
      .nav-links {
        gap: 16px;
      }
      .stats-inner {
        padding: 0 315px 0 36px;
      }
      .hero-main-container {
        padding: 24px 36px 0;
      }
      .industries-inner {
        padding: 32px 36px 52px;
      }
    }

    @media (max-width: 1080px) {
      .nav-links,
      .nav-actions {
        display: none;
      }
      .mobile-menu-btn {
        display: inline-flex;
      }
      .hero-main-container {
        flex-direction: column;
        align-items: flex-start;
        padding: 24px 28px 32px;
      }
      .hero-left {
        padding: 12px 0 16px;
      }
      .hero-title {
        font-size: 54px;
      }
      .floating-card {
        width: 100%;
        max-width: 420px;
        height: auto;
        margin-bottom: 0;
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      }
      .stats-inner {
        padding: 20px 28px;
        grid-template-columns: repeat(2, 1fr);
        gap: 20px;
      }
      .stat-item:not(:last-child)::after {
        display: none;
      }
      .industries-grid {
        grid-template-columns: repeat(3, 1fr);
      }
    }

    @media (max-width: 640px) {
      .hero-title {
        font-size: 42px;
      }
      .hero-subtitle {
        font-size: 16px;
      }
      .stats-inner {
        grid-template-columns: 1fr;
        gap: 16px;
      }
      .industries-inner {
        padding: 28px 20px 84px;
      }
      .industries-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 12px;
      }
      .industry-card {
        height: 185px;
      }
      .assistant-prompt {
        display: none;
      }
    }
  

    /* Compact ~72% zoomed-out reference proportions so Navbar + Hero + Stats + 6 Industries fit in 1 viewport */
    :host {
      --max-w: 1220px;
    }
    .navbar {
      height: 62px !important;
      padding: 0 28px !important;
    }
    .brand-svg { width: 128px !important; }
    .brand-tagline { font-size: 7.5px !important; }
    .nav-links { gap: 18px !important; }
    .nav-link { font-size: 12.5px !important; letter-spacing: 0.4px !important; }
    .btn-login { font-size: 12.5px !important; }
    .btn-trial { font-size: 12.5px !important; padding: 8px 16px !important; }
    .btn-phone { font-size: 12.5px !important; padding: 7px 13px !important; }

    .hero {
      min-height: 492px !important;
    }
    .hero-bg img {
      object-position: 64% 44% !important;
      filter: contrast(1.06) saturate(1.12) brightness(0.94) !important;
    }

    /* BOX 1: Full left dark diagonal wedge (0..56% top -> 0..37% bottom) + subtle dotted constellation texture */
    .hero-scrim {
      background:
        linear-gradient(180deg, rgba(7, 9, 13, 0.82) 0%, rgba(7, 9, 13, 0.20) 14%, transparent 26%),
        linear-gradient(90deg, rgba(7, 9, 13, 0.45) 0%, rgba(7, 9, 13, 0.18) 32%, transparent 56%) !important;
    }
    .hero-slash-1 {
      left: 0 !important;
      width: 100% !important;
      background:
        
        linear-gradient(110deg, rgba(6, 9, 14, 0.62) 0%, rgba(8, 12, 18, 0.44) 55%, rgba(10, 14, 20, 0.24) 100%) !important;
      
      clip-path: polygon(0 0, 56% 0, 36.5% 100%, 0 100%) !important;
    }

    /* BOX 2: Right dark translucent diagonal architectural ribbon between sunset sun and floating card */
    .hero-slash-2 {
      left: 0 !important;
      width: 100% !important;
      background: linear-gradient(180deg, rgba(8, 10, 14, 0.38) 0%, rgba(8, 10, 14, 0.46) 100%) !important;
      clip-path: polygon(78.5% 0, 84.5% 0, 62.5% 100%, 56.5% 100%) !important;
    }

    .hero-main-container {
      padding: 18px 14px 0 36px !important;
    }
    .hero-left {
      padding: 12px 0 34px 8px !important;
      max-width: 460px !important;
    }
    .hero-title {
      font-size: 52px !important;
      line-height: 0.96 !important;
    }
    .hero-subtitle {
      font-size: 14.5px !important;
      line-height: 1.42 !important;
      max-width: 330px !important;
      margin-top: 14px !important;
    }
    .hero-cta-row {
      margin-top: 20px !important;
      gap: 14px !important;
    }
    .btn-primary-hero, .btn-secondary-hero {
      height: 39px !important;
      font-size: 13px !important;
      padding: 0 18px !important;
    }

    /* BOX 3: Right Floating Card (GLOBAL COVERAGE. LOCAL INSIGHT.) flush right & bottom */
    .floating-card {
      width: 268px !important;
      height: 316px !important;
      margin-bottom: -98px !important;
      margin-right: -12px !important;
      padding: 16px 14px 8px !important;
      background: rgba(18, 21, 27, 0.95) !important;
      border-top: 1px solid rgba(255, 255, 255, 0.1) !important;
    }
    .card-accent-bar { width: 22px !important; height: 2.5px !important; margin-bottom: 8px !important; }
    .floating-card h3 { font-size: 16.5px !important; line-height: 1.12 !important; }
    .floating-card p { font-size: 10.8px !important; line-height: 1.42 !important; margin-top: 8px !important; }
    .world-map-wrap {
      height: 162px !important;
      width: 108% !important;
      margin-left: -4% !important;
      margin-top: 6px !important;
      position: relative !important;
    }

    /* Compact 4-Stat KPI Strip */
    .stats-bar { min-height: 98px !important; }
    .stats-inner { padding: 0 305px 0 44px !important; }
    .stat-icon { width: 28px !important; height: 28px !important; }
    .stat-value { font-size: 30px !important; }
    .stat-label { font-size: 12px !important; }
    .stat-item:not(:last-child)::after { height: 50px !important; }

    /* Compact INDUSTRIES WE SERVE 6-Card Section */
    .industries-inner { padding: 22px 36px 26px !important; }
    .section-heading { font-size: 24px !important; }
    .section-underline { width: 34px !important; height: 3px !important; margin-top: 4px !important; }
    .industries-grid { gap: 12px !important; margin-top: 16px !important; }
    .industry-card { height: 158px !important; padding: 12px 10px 14px !important; }
    .industry-bg img { filter: none !important; }
    .industry-icon { width: 36px !important; height: 36px !important; margin-bottom: 8px !important; }
    .industry-title { font-size: 14.5px !important; }
    .industry-sub { font-size: 12.5px !important; }
  
:host {
  display: block;
  width: 100%;
  background: #0b0d12;
  color: #1A1F28;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  line-height: 1.5;
  overflow-x: hidden;
  padding-top: 68px;
}
/* Hide duplicate inner navbar — main obsidian black Kx navbar stays pinned at top */
.navbar, .mobile-drawer { display: none !important; }
/* Hide floating assistant widget completely while user is still in 3D scenes s1-s4 */
:host(:not([data-site-active="true"])) .assistant-launcher-wrap,
:host(:not([data-site-active="true"])) .assistant-dock,
:host(:not([data-site-active="true"])) .assistant-widget,
:host(:not([data-site-active="true"])) .chat-panel,
:host(:not([data-site-active="true"])) #chatPanel,
:host(:not([data-site-active="true"])) #chatFab {
  display: none !important;
  opacity: 0 !important;
  pointer-events: none !important;
  visibility: hidden !important;
}
:host([data-site-active="true"]) .assistant-launcher-wrap {
  display: flex !important;
  opacity: 1 !important;
  visibility: visible !important;
  transition: opacity 0.35s ease;
}

/* RX_INTERACTIVE_MAP_DRAWER_START */
.world-map-wrap {
  position: relative;
  cursor: pointer;
  border-radius: 2px;
  transition: filter 0.25s ease;
}
.world-map-wrap:hover img {
  filter: brightness(1.18) contrast(1.06);
}
.rx-map-hint {
  position: absolute;
  bottom: 4px;
  right: 4px;
  font-size: 9px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.65);
  background: rgba(10,12,16,0.72);
  border: 1px solid rgba(255,255,255,0.12);
  padding: 2px 6px;
  pointer-events: none;
  transition: color 0.2s ease, border-color 0.2s ease;
}
.world-map-wrap:hover .rx-map-hint {
  color: #FF8A3D;
  border-color: rgba(244,121,31,0.55);
}
.rx-map-zone {
  position: absolute;
  border: none;
  background: transparent;
  cursor: pointer;
  padding: 0;
  border-radius: 50%;
  outline: none;
  z-index: 4;
}
.rx-map-zone::before {
  content: "";
  position: absolute;
  inset: 14%;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(244,121,31,0.82) 0%, rgba(244,121,31,0.28) 45%, rgba(244,121,31,0) 75%);
  opacity: 0;
  transform: scale(0.7);
  transition: opacity 0.18s ease, transform 0.18s ease;
}
.rx-map-zone::after {
  content: "";
  position: absolute;
  left: 50%;
  top: 50%;
  width: 6px;
  height: 6px;
  margin: -3px 0 0 -3px;
  border-radius: 50%;
  background: #F4791F;
  box-shadow: 0 0 8px rgba(244,121,31,0.85);
  opacity: 0.55;
  transition: transform 0.18s ease, opacity 0.18s ease, background 0.18s ease;
}
.rx-map-zone:hover::before,
.rx-map-zone.is-active::before {
  opacity: 1;
  animation: rxMapBlink 0.72s ease-in-out infinite;
}
.rx-map-zone:hover::after,
.rx-map-zone.is-active::after {
  opacity: 1;
  background: #FFB26B;
  transform: scale(1.45);
  box-shadow: 0 0 14px #F4791F, 0 0 26px rgba(244,121,31,0.9);
}
.rx-map-zone-tip {
  position: absolute;
  left: 6px;
  top: 6px;
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #fff;
  background: rgba(200, 75, 17, 0.92);
  padding: 2px 7px;
  pointer-events: none;
  opacity: 0;
  transform: translateY(-2px);
  transition: opacity 0.18s ease, transform 0.18s ease;
  z-index: 6;
}
.rx-map-zone-tip.show {
  opacity: 1;
  transform: translateY(0);
}
@keyframes rxMapBlink {
  0%, 100% { opacity: 0.95; transform: scale(1.08); }
  50% { opacity: 0.18; transform: scale(0.76); }
}

/* Split-Overlap Side Map Drawer (matches wireframe: full-height dark right rail + straddling orange-header card) */
.rx-map-drawer {
  position: fixed;
  top: 68px;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1200;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.28s ease;
}
.rx-map-drawer.open {
  pointer-events: auto;
  opacity: 1;
}
.rx-map-backdrop {
  position: absolute;
  inset: 0;
  background: rgba(8, 10, 14, 0.32);
  backdrop-filter: blur(2px);
}
.rx-map-rail {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: clamp(230px, 24vw, 340px);
  background: #4e5053;
  border-left: 1px solid #1c242b;
  transform: translateX(100%);
  transition: transform 0.34s cubic-bezier(0.22, 1, 0.36, 1);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: 24px 22px;
  box-shadow: -14px 0 36px rgba(0, 0, 0, 0.38);
}
.rx-map-drawer.open .rx-map-rail {
  transform: translateX(0);
}
.rx-map-rail-meta {
  border-top: 1px solid rgba(255,255,255,0.16);
  padding-top: 14px;
  color: rgba(255,255,255,0.78);
  font-size: 11px;
  line-height: 1.5;
  letter-spacing: 0.04em;
}
.rx-map-rail-meta strong {
  display: block;
  color: #ffffff;
  font-size: 10px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  margin-bottom: 4px;
}
.rx-map-card {
  position: absolute;
  top: 50%;
  right: clamp(56px, 9.5vw, 136px);
  width: clamp(320px, 34vw, 456px);
  transform: translate(36px, -50%);
  opacity: 0;
  transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.28s ease;
  border: 1.5px solid #162028;
  background: #76787b;
  box-shadow: -18px 24px 54px rgba(0, 0, 0, 0.42);
  overflow: hidden;
  z-index: 3;
}
.rx-map-drawer.open .rx-map-card {
  transform: translate(0, -50%);
  opacity: 1;
}
.rx-map-card-head {
  background: #c84b11;
  border-bottom: 1.5px solid #162028;
  padding: 14px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.rx-map-card-title {
  margin: 0;
  font-family: 'Oswald', sans-serif;
  font-size: 18px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #ffffff;
}
.rx-map-card-sub {
  display: block;
  font-family: 'Inter', sans-serif;
  font-size: 10px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.84);
  margin-top: 2px;
}
.rx-map-close {
  background: rgba(0,0,0,0.22);
  border: 1px solid rgba(255,255,255,0.28);
  color: #ffffff;
  width: 30px;
  height: 30px;
  font-size: 18px;
  line-height: 1;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: background 0.18s ease;
}
.rx-map-close:hover {
  background: rgba(0,0,0,0.45);
}
.rx-map-card-body {
  padding: 18px;
  color: #f4f5f6;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.rx-map-stage {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  background: #14171c;
  border: 1px solid rgba(22, 32, 40, 0.7);
  overflow: hidden;
}
.rx-map-stage img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}
.rx-map-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}
.rx-map-stat {
  background: rgba(20, 23, 28, 0.34);
  border: 1px solid rgba(255, 255, 255, 0.16);
  padding: 10px 10px 8px;
}
.rx-map-stat-v {
  display: block;
  font-family: 'Oswald', sans-serif;
  font-size: 19px;
  font-weight: 600;
  color: #ffffff;
  line-height: 1.1;
}
.rx-map-stat-k {
  display: block;
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.78);
  margin-top: 3px;
}
.rx-map-desc {
  margin: 0;
  font-size: 12.5px;
  line-height: 1.5;
  color: rgba(255,255,255,0.92);
}
.rx-map-cta {
  align-self: flex-start;
  background: #161a1f;
  color: #ffffff;
  border: 1px solid rgba(255,255,255,0.22);
  padding: 10px 16px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  cursor: pointer;
  transition: background 0.18s ease, border-color 0.18s ease;
}
.rx-map-cta:hover {
  background: #c84b11;
  border-color: #c84b11;
}
/* RX_INTERACTIVE_MAP_DRAWER_END */



/* RX_2026_DESIGN_SYSTEM_START */
/* ==========================================================================
   REXTAG 2026 DESIGN SYSTEM (Exosat Onest + Geist Mono · M3 Expressive · MWG)
   ========================================================================== */
:host {
  display: block;
  font-family: 'Onest', 'IBM Plex Sans', system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;

  --rx-font-display: 'Onest', 'IBM Plex Sans', system-ui, sans-serif;
  --rx-font-mono: 'Geist Mono', 'IBM Plex Mono', monospace;

  /* Exosat fluid rem scale (max <= 2.5x min per WCAG 1.4.4) */
  --rx-size-h1: clamp(2.5rem, 1.55rem + 3.2vw, 4.75rem);
  --rx-size-h2: clamp(1.85rem, 1.35rem + 1.6vw, 2.85rem);
  --rx-size-lead: clamp(1rem, 0.92rem + 0.35vw, 1.2rem);
  --rx-size-body: 0.9375rem;
  --rx-size-mono: 0.72rem;

  /* Strict 3-tone architectural palette */
  --rx-paper: #F5F4F0;
  --rx-surface: #FFFFFF;
  --rx-obsidian: #080A0E;
  --rx-ink: #111318;
  --rx-ink-muted: #5A5F6B;
  --rx-accent: #D94E0F;
  --rx-accent-bright: #F05E1B;
  --rx-line: rgba(17, 19, 24, 0.11);

  /* Material 3 Expressive Motion Physics (Spatial Springs vs No-Bounce Effects) */
  --rx-spring-spatial-fast: 420ms linear(0, 0.011 1.1%, 0.044 2.2%, 0.175 4.9%, 0.892 15.8%, 1.044 20.6%, 1.097 24.4%, 1.096 27.6%, 1.008 42.3%, 0.99 49.4%, 1.001 66.2%, 1);
  --rx-spring-spatial-default: 580ms linear(0, 0.008 1.2%, 0.034 2.5%, 0.141 5.4%, 0.785 16.5%, 1.028 23.6%, 1.076 28.4%, 1.061 33.4%, 1.005 49.2%, 0.994 58.6%, 1.001 76%, 1);
  --rx-spring-effect-fast: 160ms cubic-bezier(0.2, 0, 0, 1);
  --rx-spring-effect-default: 260ms cubic-bezier(0.2, 0, 0, 1);
}

.navbar,
.hero-slash,
.hero-sun-glow,
.card-accent-bar,
.stat-icon,
.assistant-prompt {
  display: none !important;
}

/* 1. HERO — Exosat Editorial Typography & Placement + Crisp High-Res Architecture */
.hero {
  background-color: var(--rx-obsidian) !important;
  min-block-size: min(92svh, 820px) !important;
  padding-top: 96px !important;
  display: flex !important;
  flex-direction: column !important;
  justify-content: space-between !important;
  position: relative !important;
  overflow: hidden !important;
}
.hero-bg img {
  opacity: 0.78 !important;
  filter: contrast(1.06) saturate(0.92) !important;
  object-fit: cover !important;
  object-position: center !important;
}
.hero-scrim {
  background:
    linear-gradient(90deg, rgba(8, 10, 14, 0.92) 0%, rgba(8, 10, 14, 0.68) 44%, rgba(8, 10, 14, 0.18) 100%),
    linear-gradient(180deg, rgba(8, 10, 14, 0.65) 0%, transparent 28%, rgba(8, 10, 14, 0.85) 100%) !important;
}
.hero-lower-shell {
  position: relative !important;
  z-index: 10 !important;
  display: flex !important;
  flex-direction: column !important;
  flex: 1 1 auto !important;
  justify-content: space-between !important;
}
.hero-main-container {
  max-width: 1380px !important;
  width: 100% !important;
  margin: auto !important;
  padding: 28px 48px 40px !important;
  display: flex !important;
  align-items: flex-end !important;
  justify-content: space-between !important;
  gap: 48px !important;
}
.hero-left {
  max-width: 680px !important;
}
.hero-title {
  font-family: var(--rx-font-display) !important;
  font-size: var(--rx-size-h1) !important;
  font-weight: 500 !important;
  line-height: 1.02 !important;
  letter-spacing: -0.035em !important;
  text-transform: none !important;
  text-wrap: balance !important;
  text-box: trim-both cap alphabetic;
  color: #FFFFFF !important;
  margin: 0 0 22px !important;
}
.hero-title span {
  display: block !important;
  color: #FFFFFF !important;
}
.hero-title span.accent {
  color: var(--rx-accent-bright) !important;
}
.hero-subtitle {
  font-family: var(--rx-font-display) !important;
  font-size: var(--rx-size-lead) !important;
  font-weight: 400 !important;
  line-height: 1.5 !important;
  letter-spacing: -0.01em !important;
  color: rgba(245, 244, 240, 0.76) !important;
  max-width: 46ch !important;
  text-wrap: pretty !important;
  margin: 0 0 30px !important;
}
.hero-cta-row {
  display: flex !important;
  align-items: center !important;
  gap: 14px !important;
  flex-wrap: wrap !important;
}
.btn-primary-hero {
  font-family: var(--rx-font-mono) !important;
  font-size: 0.78rem !important;
  font-weight: 500 !important;
  letter-spacing: 0.08em !important;
  text-transform: uppercase !important;
  text-box: trim-both cap alphabetic;
  border-radius: 999px !important;
  background: var(--rx-paper) !important;
  color: var(--rx-obsidian) !important;
  border: 1px solid var(--rx-paper) !important;
  padding: 14px 26px !important;
  min-block-size: 46px !important;
  height: auto !important;
  display: inline-flex !important;
  align-items: center !important;
  gap: 10px !important;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.32) !important;
  transition:
    transform var(--rx-spring-spatial-fast),
    background-color var(--rx-spring-effect-fast),
    color var(--rx-spring-effect-fast),
    border-color var(--rx-spring-effect-fast) !important;
}
.btn-primary-hero:hover {
  background: var(--rx-accent-bright) !important;
  border-color: var(--rx-accent-bright) !important;
  color: #FFFFFF !important;
  transform: translateY(-2px) scale(1.03) !important;
}
.btn-primary-hero:active {
  transform: scale(0.96) !important;
}
.btn-secondary-hero {
  font-family: var(--rx-font-mono) !important;
  font-size: 0.76rem !important;
  font-weight: 400 !important;
  letter-spacing: 0.08em !important;
  text-transform: uppercase !important;
  text-box: trim-both cap alphabetic;
  border-radius: 999px !important;
  background: rgba(255, 255, 255, 0.07) !important;
  backdrop-filter: blur(12px) !important;
  color: rgba(255, 255, 255, 0.92) !important;
  border: 1px solid rgba(255, 255, 255, 0.24) !important;
  padding: 13px 22px !important;
  min-block-size: 46px !important;
  height: auto !important;
  display: inline-flex !important;
  align-items: center !important;
  gap: 8px !important;
  transition:
    transform var(--rx-spring-spatial-fast),
    background-color var(--rx-spring-effect-fast),
    border-color var(--rx-spring-effect-fast) !important;
}
.btn-secondary-hero:hover {
  background: rgba(255, 255, 255, 0.16) !important;
  border-color: rgba(255, 255, 255, 0.55) !important;
  transform: translateY(-2px) !important;
}

/* 2. SCULPTED FLOATING MAP MODULE (Chamfered Folder Tab + Crisp 2K World Map) */
.floating-card {
  width: 344px !important;
  height: auto !important;
  min-block-size: 310px !important;
  margin-bottom: 0 !important;
  background: rgba(11, 13, 18, 0.88) !important;
  backdrop-filter: blur(16px) !important;
  border: 1px solid rgba(255, 255, 255, 0.16) !important;
  border-radius: 0 22px 22px 22px !important;
  padding: 22px 22px 18px !important;
  position: relative !important;
  box-shadow: 0 24px 64px rgba(0, 0, 0, 0.55) !important;
  transition: transform var(--rx-spring-spatial-default), border-color var(--rx-spring-effect-fast) !important;
}
.floating-card::before {
  content: "LIVE GIS · 120+ COUNTRIES";
  position: absolute;
  top: -28px;
  left: -1px;
  height: 28px;
  padding: 0 24px 0 14px;
  display: inline-flex;
  align-items: center;
  background: var(--rx-paper);
  color: var(--rx-obsidian);
  font-family: var(--rx-font-mono);
  font-size: 0.65rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  text-box: trim-both cap alphabetic;
  clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 100%, 0 100%);
  border-top-left-radius: 8px;
}
.floating-card:hover {
  border-color: rgba(240, 94, 27, 0.55) !important;
  transform: translateY(-4px) !important;
}
.floating-card h3 {
  font-family: var(--rx-font-display) !important;
  font-size: 1.15rem !important;
  font-weight: 600 !important;
  letter-spacing: -0.02em !important;
  line-height: 1.2 !important;
  text-wrap: balance !important;
  margin: 0 0 6px !important;
  color: #FFFFFF !important;
}
.floating-card p {
  font-family: var(--rx-font-display) !important;
  font-size: 0.8125rem !important;
  line-height: 1.45 !important;
  color: rgba(245, 244, 240, 0.68) !important;
  text-wrap: pretty !important;
  margin: 0 0 14px !important;
}
.world-map-wrap {
  height: 164px !important;
  border-radius: 14px !important;
  background: #05070B !important;
  border: 1px solid rgba(255, 255, 255, 0.12) !important;
  padding: 6px !important;
}
.world-map-wrap img {
  mix-blend-mode: normal !important;
  object-fit: cover !important;
  border-radius: 10px !important;
}

/* 3. SCULPTED BOTTOM CORNER STATS DOCK */
.stats-bar {
  background: transparent !important;
  border: none !important;
  padding: 0 !important;
  display: flex !important;
  justify-content: flex-start !important;
}
.stats-inner {
  background: var(--rx-paper) !important;
  color: var(--rx-ink) !important;
  border-top-right-radius: 32px !important;
  padding: 20px 36px 20px 48px !important;
  margin: 0 !important;
  max-width: none !important;
  width: auto !important;
  display: inline-flex !important;
  align-items: stretch !important;
  gap: 12px !important;
  box-shadow: 0 -10px 36px rgba(0, 0, 0, 0.25) !important;
}
.stat-item {
  background: var(--rx-surface) !important;
  border: 1px solid var(--rx-line) !important;
  border-radius: 16px !important;
  padding: 14px 18px !important;
  min-width: 152px !important;
  gap: 0 !important;
  transition: transform var(--rx-spring-spatial-fast), border-color var(--rx-spring-effect-fast) !important;
}
.stat-item:hover {
  transform: translateY(-3px) !important;
  border-color: rgba(217, 78, 15, 0.45) !important;
}
.stat-value {
  font-family: var(--rx-font-display) !important;
  font-size: 1.5rem !important;
  font-weight: 600 !important;
  color: var(--rx-ink) !important;
  line-height: 1.05 !important;
  letter-spacing: -0.03em !important;
}
.stat-label {
  font-family: var(--rx-font-mono) !important;
  font-size: 0.68rem !important;
  font-weight: 400 !important;
  line-height: 1.38 !important;
  color: var(--rx-ink-muted) !important;
  margin-top: 6px !important;
}

/* 4. INDUSTRIES SECTION — Warm Editorial Paper + Crisp 3:2 Architectural Cards */
.industries-section {
  background-color: var(--rx-paper) !important;
  color: var(--rx-ink) !important;
  padding: 64px 0 48px !important;
}
.industries-inner {
  max-width: 1380px !important;
  padding: 0 48px 48px !important;
}
.section-heading {
  font-family: var(--rx-font-display) !important;
  font-size: var(--rx-size-h2) !important;
  font-weight: 500 !important;
  line-height: 1.1 !important;
  letter-spacing: -0.03em !important;
  text-transform: none !important;
  text-wrap: balance !important;
  color: var(--rx-ink) !important;
  margin: 0 !important;
}
.section-underline {
  width: 48px !important;
  height: 3px !important;
  background: var(--rx-accent) !important;
  border-radius: 999px !important;
  margin-top: 12px !important;
}
.industries-grid {
  margin-top: 34px !important;
  display: grid !important;
  grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
  gap: 22px !important;
}
@container (max-width: 900px) {
  .industries-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
  }
}
@container (max-width: 580px) {
  .industries-grid {
    grid-template-columns: 1fr !important;
  }
}
.industry-card {
  position: relative !important;
  min-block-size: 256px !important;
  height: auto !important;
  border-radius: 26px !important;
  overflow: hidden !important;
  border: none !important;
  background: var(--rx-obsidian) !important;
  /* True boolean subtraction cutout via CSS mask-image (zero overlay div!) */
  -webkit-mask-image: radial-gradient(circle 18px at 100% 50%, transparent 17.5px, #000 18.2px);
  mask-image: radial-gradient(circle 18px at 100% 50%, transparent 17.5px, #000 18.2px);
  filter: drop-shadow(0 12px 24px rgba(17, 19, 24, 0.12));
  transition:
    transform var(--rx-spring-spatial-fast),
    filter var(--rx-spring-effect-default) !important;
}
.industry-card::after {
  display: none !important;
  content: none !important;
}
.industry-card:hover {
  transform: translateY(-7px) scale(1.015) !important;
  border-color: rgba(217, 78, 15, 0.55) !important;
  box-shadow: 0 24px 48px rgba(17, 19, 24, 0.16) !important;
}
.industry-card:hover {
  filter: drop-shadow(0 22px 36px rgba(17, 19, 24, 0.22));
}
.industry-card:active {
  transform: scale(0.98) !important;
}
.industry-bg img {
  filter: grayscale(0.42) contrast(1.06) brightness(0.9) !important;
  transition: transform var(--rx-spring-spatial-default), filter var(--rx-spring-effect-default) !important;
}
.industry-card:hover .industry-bg img {
  filter: grayscale(0) contrast(1.08) brightness(0.98) !important;
  transform: scale(1.06) !important;
}
.industry-overlay {
  background: linear-gradient(180deg, rgba(8, 10, 14, 0.08) 0%, rgba(8, 10, 14, 0.84) 100%) !important;
}
.industry-content {
  align-items: flex-start !important;
  justify-content: flex-end !important;
  text-align: left !important;
  padding: 24px 28px !important;
}
.industry-icon {
  width: 28px !important;
  height: 28px !important;
  margin-bottom: 12px !important;
  opacity: 0.92 !important;
}
.industry-title {
  font-family: var(--rx-font-display) !important;
  font-size: 1.25rem !important;
  font-weight: 500 !important;
  letter-spacing: -0.02em !important;
  text-transform: none !important;
  text-align: left !important;
}
.industry-subtitle {
  font-family: var(--rx-font-mono) !important;
  font-size: 0.72rem !important;
  color: rgba(245, 244, 240, 0.74) !important;
  text-align: left !important;
  margin-top: 3px !important;
}

/* 5. MINIMAL CHAT LAUNCHER (Zero emoji bubble) */
.assistant-fab {
  background: var(--rx-obsidian) !important;
  border: 1px solid rgba(255, 255, 255, 0.2) !important;
  border-radius: 999px !important;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.28) !important;
  transition: transform var(--rx-spring-spatial-fast), background-color var(--rx-spring-effect-fast) !important;
}
.assistant-fab:hover {
  background: var(--rx-accent) !important;
  transform: scale(1.08) !important;
}

/* 6. SPLIT-OVERLAP SIDE MAP DRAWER (Exosat Typography + M3 Expressive Springs) */
.rx-map-rail {
  transition: transform var(--rx-spring-spatial-default) !important;
}
.rx-map-rail-meta {
  font-family: var(--rx-font-display) !important;
}
.rx-map-rail-meta strong {
  font-family: var(--rx-font-mono) !important;
}
.rx-map-card {
  border-radius: 0 20px 20px 20px !important;
  transition: transform var(--rx-spring-spatial-default), opacity var(--rx-spring-effect-default) !important;
}
.rx-map-card-title {
  font-family: var(--rx-font-display) !important;
  font-size: 1.25rem !important;
  font-weight: 600 !important;
  letter-spacing: -0.02em !important;
  text-transform: none !important;
}
.rx-map-card-sub {
  font-family: var(--rx-font-mono) !important;
  font-size: 0.68rem !important;
}
.rx-map-stage img {
  object-fit: cover !important;
}
.rx-map-stat-v {
  font-family: var(--rx-font-display) !important;
  font-weight: 600 !important;
}
.rx-map-stat-k {
  font-family: var(--rx-font-mono) !important;
}
.rx-map-desc {
  font-family: var(--rx-font-display) !important;
  text-wrap: pretty !important;
}
.rx-map-cta {
  font-family: var(--rx-font-mono) !important;
  border-radius: 999px !important;
  text-box: trim-both cap alphabetic;
  transition: transform var(--rx-spring-spatial-fast), background-color var(--rx-spring-effect-fast) !important;
}
.rx-map-cta:hover {
  transform: translateY(-2px) scale(1.02) !important;
}
@media (prefers-reduced-motion: no-preference) {
  .rx-map-zone:hover::before,
  .rx-map-zone.is-active::before {
    animation: rxMapBlink 1.15s ease-in-out infinite !important;
  }
}
@media (prefers-reduced-motion: reduce) {
  .rx-map-zone:hover::before,
  .rx-map-zone.is-active::before {
    animation: none !important;
    opacity: 0.85 !important;
  }
}

/* Modern Web Guidance: Native Scroll-Driven Card Entry Reveal */
@media (prefers-reduced-motion: no-preference) {
  @supports ((animation-timeline: view()) and (animation-range: entry)) {
    @keyframes rxCardRise {
      from {
        opacity: 0.25;
        transform: translateY(28px) scale(0.96);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }
    .industry-card {
      animation: rxCardRise auto linear both;
      animation-timeline: view();
      animation-range: entry 0% entry 32%;
    }
  }
}

/* 7. ARCHITECTURAL FOOTER */
.rx-min-footer {
  background: var(--rx-paper);
  color: var(--rx-ink);
  border-top: 1px solid var(--rx-line);
  padding: 56px 48px 42px;
}
.rx-min-footer-inner {
  max-width: 1380px;
  margin: 0 auto;
}
.rx-min-footer-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  font-family: var(--rx-font-mono);
  font-size: 0.75rem;
  color: var(--rx-ink-muted);
  padding-bottom: 28px;
  border-bottom: 1px solid var(--rx-line);
}
.rx-min-footer-links {
  display: flex;
  gap: 24px;
  flex-wrap: wrap;
}
.rx-min-footer-links a {
  color: var(--rx-ink);
  text-decoration: none;
  font-weight: 500;
  transition: color var(--rx-spring-effect-fast);
}
.rx-min-footer-links a:hover {
  color: var(--rx-accent);
}
.rx-min-wordmark {
  font-family: var(--rx-font-display);
  font-weight: 600;
  font-size: clamp(4.2rem, 14vw, 12.5rem);
  line-height: 0.9;
  letter-spacing: -0.05em;
  color: var(--rx-ink);
  margin: 28px 0 24px;
  user-select: none;
}
.rx-min-wordmark span.dot {
  color: var(--rx-accent);
}
.rx-min-footer-bot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  padding-top: 20px;
  border-top: 1px solid var(--rx-line);
  font-family: var(--rx-font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--rx-ink-muted);
}
/* RX_2026_DESIGN_SYSTEM_END */

/* RX_DRAWER_2026_POLISH_START */
/* High-craft 2026 Split-Overlap Side Map Drawer (Obsidian Rail + Architectural Card, Zero Overlap) */
.rx-map-backdrop {
  background: rgba(6, 8, 12, 0.56) !important;
  backdrop-filter: blur(6px) !important;
}
.rx-map-rail {
  width: clamp(220px, 22vw, 320px) !important;
  background: #0B0D12 !important;
  border-left: 1px solid rgba(255, 255, 255, 0.10) !important;
  box-shadow: -20px 0 60px rgba(0, 0, 0, 0.55) !important;
  align-items: flex-end !important;
  justify-content: flex-end !important;
  padding: 20px 22px !important;
}
.rx-map-rail-meta {
  border: none !important;
  padding: 0 !important;
  text-align: right !important;
}
.rx-map-rail-meta strong {
  font-family: var(--rx-font-mono) !important;
  font-size: 0.65rem !important;
  letter-spacing: 0.2em !important;
  color: rgba(245, 244, 240, 0.36) !important;
  margin: 0 !important;
}
.rx-map-card {
  right: clamp(48px, 8.5vw, 124px) !important;
  width: clamp(340px, 34vw, 460px) !important;
  max-height: calc(100vh - 112px) !important;
  background: #12151C !important;
  border: 1px solid rgba(255, 255, 255, 0.14) !important;
  border-radius: 22px !important;
  box-shadow: -24px 28px 72px rgba(0, 0, 0, 0.65) !important;
}
.rx-map-card-head {
  background: linear-gradient(135deg, #D94E0F 0%, #B83D08 100%) !important;
  border-bottom: 1px solid rgba(0, 0, 0, 0.22) !important;
  padding: 16px 20px !important;
}
.rx-map-card-title {
  font-family: var(--rx-font-display) !important;
  font-size: 1.25rem !important;
  font-weight: 600 !important;
  letter-spacing: -0.02em !important;
  color: #FFFFFF !important;
}
.rx-map-card-sub {
  font-family: var(--rx-font-mono) !important;
  font-size: 0.65rem !important;
  letter-spacing: 0.14em !important;
  color: rgba(255, 255, 255, 0.85) !important;
  margin-top: 3px !important;
}
.rx-map-close {
  border-radius: 999px !important;
  width: 32px !important;
  height: 32px !important;
  background: rgba(8, 10, 14, 0.22) !important;
  border: 1px solid rgba(255, 255, 255, 0.28) !important;
  transition: transform var(--rx-spring-spatial-fast), background-color var(--rx-spring-effect-fast) !important;
}
.rx-map-close:hover {
  background: rgba(8, 10, 14, 0.48) !important;
  transform: scale(1.08) !important;
}
.rx-map-card-body {
  padding: 18px 20px 20px !important;
  gap: 16px !important;
  background: #12151C !important;
}
.rx-map-stage {
  border-radius: 14px !important;
  background: #04060A !important;
  border: 1px solid rgba(255, 255, 255, 0.10) !important;
}
/* Zero card-in-card nesting: clean hairline-divided architectural metric strip */
.rx-map-stats {
  display: grid !important;
  grid-template-columns: repeat(3, 1fr) !important;
  gap: 0 !important;
  border-top: 1px solid rgba(255, 255, 255, 0.10) !important;
  border-bottom: 1px solid rgba(255, 255, 255, 0.10) !important;
  padding: 12px 0 !important;
}
.rx-map-stat {
  background: transparent !important;
  border: none !important;
  border-right: 1px solid rgba(255, 255, 255, 0.08) !important;
  padding: 0 12px !important;
}
.rx-map-stat:first-child {
  padding-left: 0 !important;
}
.rx-map-stat:last-child {
  border-right: none !important;
  padding-right: 0 !important;
}
.rx-map-stat-v {
  font-family: var(--rx-font-display) !important;
  font-size: 1.3rem !important;
  font-weight: 600 !important;
  letter-spacing: -0.02em !important;
  color: #FFFFFF !important;
}
.rx-map-stat-k {
  font-family: var(--rx-font-mono) !important;
  font-size: 0.62rem !important;
  letter-spacing: 0.1em !important;
  color: rgba(245, 244, 240, 0.56) !important;
  margin-top: 4px !important;
}
.rx-map-desc {
  font-family: var(--rx-font-display) !important;
  font-size: 0.85rem !important;
  line-height: 1.5 !important;
  color: rgba(245, 244, 240, 0.74) !important;
}
.rx-map-cta {
  background: var(--rx-paper) !important;
  color: var(--rx-obsidian) !important;
  border: 1px solid var(--rx-paper) !important;
  border-radius: 999px !important;
  padding: 12px 20px !important;
  font-family: var(--rx-font-mono) !important;
  font-size: 0.72rem !important;
  font-weight: 500 !important;
  letter-spacing: 0.08em !important;
}
.rx-map-cta:hover {
  background: var(--rx-accent-bright) !important;
  border-color: var(--rx-accent-bright) !important;
  color: #FFFFFF !important;
}
/* RX_DRAWER_2026_POLISH_END */

/* RX_RESEARCH_SECTIONS_CSS_START */
.rx-kicker {
  display: inline-block;
  font-family: var(--rx-font-mono);
  font-size: 0.7rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--rx-accent);
  margin-bottom: 10px;
}
.rx-kicker-light {
  color: #FF8747;
}

/* PANEL 01: STICKY HORIZONTAL BLURRED-GLASS SHOWCASE (Scrolls L->R while scrolling down!) */
.rx-hscroll-stage {
  position: relative !important;
  background: var(--rx-paper) !important;
  height: 235vh !important;
  padding: 0 !important;
  overflow: visible !important;
}
.rx-hscroll-sticky {
  position: sticky;
  top: 68px;
  height: calc(100vh - 68px);
  min-height: 620px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 40px 0 32px;
  overflow: hidden;
}
.rx-hscroll-head {
  max-width: 1380px;
  width: 100%;
  margin: 0 auto;
  padding: 0 48px;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
}
.rx-hscroll-controls {
  display: flex;
  align-items: center;
  gap: 18px;
}
.rx-hscroll-hint {
  font-family: var(--rx-font-mono);
  font-size: 0.68rem;
  letter-spacing: 0.14em;
  color: var(--rx-ink-muted);
}
.rx-hscroll-nav {
  display: flex;
  gap: 8px;
}
.rx-nav-circle {
  width: 40px;
  height: 40px;
  border-radius: 999px;
  border: 1px solid var(--rx-line);
  background: var(--rx-surface);
  color: var(--rx-ink);
  font-size: 16px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform var(--rx-spring-spatial-fast), background-color var(--rx-spring-effect-fast), color var(--rx-spring-effect-fast);
}
.rx-nav-circle:hover {
  background: var(--rx-obsidian);
  color: #FFFFFF;
  transform: scale(1.08);
}

.rx-hscroll-viewport {
  width: 100%;
  overflow: hidden;
  padding: 18px 0;
  perspective: 1200px;
}
.rx-hscroll-track {
  display: flex;
  gap: 24px;
  transform-style: preserve-3d;
  padding-left: max(48px, calc((100vw - 1380px) / 2 + 48px));
  padding-right: 96px;
  will-change: transform;
  transform: translate3d(0, 0, 0);
}

/* Google Labs Blurred-Glass Tall Showcase Card + True Subtracted Top Notch */
.rx-glass-card {
  position: relative;
  flex: 0 0 clamp(320px, 29vw, 410px);
  height: clamp(390px, 52vh, 470px);
  border-radius: 28px;
  overflow: hidden;
  background: #0B0D12;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 20px;
  /* True boolean subtraction notch at top-center (inspired by csc_hero_fixed) */
  -webkit-mask-image: radial-gradient(circle 16px at 50% 0%, transparent 15.5px, #000 16.2px);
  mask-image: radial-gradient(circle 16px at 50% 0%, transparent 15.5px, #000 16.2px);
  filter: drop-shadow(0 18px 34px rgba(17, 19, 24, 0.15));
  transition: transform var(--rx-spring-spatial-fast), filter var(--rx-spring-effect-default);
}
.rx-glass-card:hover {
  transform: translateY(-10px) scale(1.02);
  filter: drop-shadow(0 28px 48px rgba(17, 19, 24, 0.25));
}
.rx-glass-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: saturate(0.75) contrast(1.06) brightness(0.84);
  transition: transform var(--rx-spring-spatial-default), filter var(--rx-spring-effect-default);
}
.rx-glass-card:hover .rx-glass-bg {
  transform: scale(1.07);
  filter: saturate(1.05) contrast(1.08) brightness(0.92);
}
.rx-glass-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(8, 10, 14, 0.34) 0%, rgba(8, 10, 14, 0.08) 40%, rgba(8, 10, 14, 0.88) 100%);
  pointer-events: none;
}
.rx-glass-pills {
  position: relative;
  z-index: 2;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
}
.rx-pill-frosted {
  display: inline-flex;
  align-items: center;
  padding: 7px 13px;
  border-radius: 999px;
  background: rgba(15, 18, 24, 0.46);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border: 1px solid rgba(255, 255, 255, 0.22);
  color: #FFFFFF;
  font-family: var(--rx-font-mono);
  font-size: 0.66rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-box: trim-both cap alphabetic;
}
.rx-pill-accent {
  background: rgba(217, 78, 15, 0.72);
  border-color: rgba(255, 165, 110, 0.42);
}
.rx-glass-foot {
  position: relative;
  z-index: 2;
  background: rgba(10, 12, 17, 0.52);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 20px;
  padding: 18px 20px;
}
.rx-glass-foot h3 {
  font-family: var(--rx-font-display);
  font-size: 1.35rem;
  font-weight: 500;
  letter-spacing: -0.025em;
  color: #FFFFFF;
  margin: 0 0 6px;
}
.rx-glass-foot p {
  font-family: var(--rx-font-display);
  font-size: 0.82rem;
  line-height: 1.48;
  color: rgba(245, 244, 240, 0.78);
  text-wrap: pretty;
  margin: 0;
}

.rx-hscroll-foot {
  max-width: 1380px;
  width: 100%;
  margin: 0 auto;
  padding: 0 48px;
  display: flex;
  align-items: center;
  gap: 18px;
}
.rx-hscroll-bar {
  flex: 1;
  height: 2px;
  background: rgba(17, 19, 24, 0.12);
  border-radius: 999px;
  overflow: hidden;
}
.rx-hscroll-fill {
  display: block;
  height: 100%;
  width: 16%;
  background: var(--rx-accent);
  border-radius: 999px;
  transition: width 120ms linear;
}
.rx-hscroll-count {
  font-family: var(--rx-font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.14em;
  color: var(--rx-ink-muted);
}

/* SHARED RESEARCH SECTION SHELL */
.rx-sec {
  container-type: inline-size;
  background: var(--rx-paper);
  color: var(--rx-ink);
  padding: 72px 0;
  border-top: 1px solid var(--rx-line);
}
.rx-sec-inner {
  max-width: 1380px;
  margin: 0 auto;
  padding: 0 48px;
}
.rx-sec-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 32px;
  flex-wrap: wrap;
  margin-bottom: 36px;
}
.rx-sec-lead {
  max-width: 44ch;
  font-family: var(--rx-font-display);
  font-size: 0.95rem;
  line-height: 1.55;
  color: var(--rx-ink-muted);
  text-wrap: pretty;
  margin: 0;
}

/* PANEL 02: 5 FLAGSHIP SOLUTIONS BENTO */
.rx-sol-bento {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}
.rx-sol-card {
  background: var(--rx-surface);
  border: 1px solid var(--rx-line);
  border-radius: 24px;
  padding: 26px 26px 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
  transition: transform var(--rx-spring-spatial-fast), border-color var(--rx-spring-effect-fast), box-shadow var(--rx-spring-effect-default);
}
.rx-sol-card:hover {
  transform: translateY(-5px);
  border-color: rgba(217, 78, 15, 0.42);
  box-shadow: 0 18px 38px rgba(17, 19, 24, 0.08);
}
.rx-sol-featured {
  grid-column: span 2;
  background: radial-gradient(circle at 88% 18%, rgba(217, 78, 15, 0.24), transparent 46%), #0C0F15;
  color: #FFFFFF;
  border-color: rgba(255, 255, 255, 0.12);
}
.rx-sol-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.rx-sol-num {
  font-family: var(--rx-font-mono);
  font-size: 0.72rem;
  color: var(--rx-ink-muted);
}
.rx-sol-featured .rx-sol-num {
  color: rgba(245, 244, 240, 0.45);
}
.rx-sol-card h3 {
  font-family: var(--rx-font-display);
  font-size: 1.35rem;
  font-weight: 500;
  letter-spacing: -0.025em;
  line-height: 1.18;
  margin: 0;
}
.rx-sol-featured h3 {
  font-size: 1.75rem;
}
.rx-sol-card p {
  font-family: var(--rx-font-display);
  font-size: 0.875rem;
  line-height: 1.55;
  color: var(--rx-ink-muted);
  text-wrap: pretty;
  margin: 0;
}
.rx-sol-featured p {
  color: rgba(245, 244, 240, 0.76);
  max-width: 54ch;
}
.rx-sol-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 6px;
}
.rx-sol-meta span {
  font-family: var(--rx-font-mono);
  font-size: 0.66rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 5px 10px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: rgba(245, 244, 240, 0.85);
}
.rx-sol-btn {
  align-self: flex-start;
  margin-top: 6px;
  background: var(--rx-paper);
  color: var(--rx-obsidian);
  border: none;
  border-radius: 999px;
  padding: 11px 20px;
  font-family: var(--rx-font-mono);
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  transition: transform var(--rx-spring-spatial-fast), background-color var(--rx-spring-effect-fast), color var(--rx-spring-effect-fast);
}
.rx-sol-btn:hover {
  background: var(--rx-accent-bright);
  color: #FFFFFF;
  transform: translateY(-2px) scale(1.02);
}

/* PANEL 03: 8 CORE DATASETS FILTERABLE ARCHITECTURAL LIST */
.rx-filter-row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.rx-filter-pill {
  font-family: var(--rx-font-mono);
  font-size: 0.7rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 9px 16px;
  border-radius: 999px;
  border: 1px solid var(--rx-line);
  background: var(--rx-surface);
  color: var(--rx-ink-muted);
  cursor: pointer;
  transition: transform var(--rx-spring-spatial-fast), background-color var(--rx-spring-effect-fast), color var(--rx-spring-effect-fast);
}
.rx-filter-pill.is-active,
.rx-filter-pill:hover {
  background: var(--rx-obsidian);
  border-color: var(--rx-obsidian);
  color: #FFFFFF;
}
.rx-ds-list {
  border-top: 1px solid var(--rx-line);
}
.rx-ds-row {
  display: grid;
  grid-template-columns: 56px 260px 1fr;
  align-items: baseline;
  gap: 20px;
  padding: 20px 12px;
  border-bottom: 1px solid var(--rx-line);
  transition: background-color var(--rx-spring-effect-fast), padding-left var(--rx-spring-spatial-fast);
}
.rx-ds-row:hover {
  background: rgba(255, 255, 255, 0.72);
  padding-left: 20px;
}
.rx-ds-row.is-hidden {
  display: none;
}
.rx-ds-idx {
  font-family: var(--rx-font-mono);
  font-size: 0.75rem;
  color: var(--rx-accent);
}
.rx-ds-row strong {
  font-family: var(--rx-font-display);
  font-size: 1.05rem;
  font-weight: 500;
  color: var(--rx-ink);
}
.rx-ds-row span:last-child {
  font-family: var(--rx-font-display);
  font-size: 0.88rem;
  line-height: 1.5;
  color: var(--rx-ink-muted);
}

/* PANEL 04: ENERGY DATALINK DELIVERY SHELL */
.rx-delivery-shell {
  background: #0A0C10;
  color: #FFFFFF;
  border-radius: 32px;
  padding: 48px;
  border: 1px solid rgba(255, 255, 255, 0.10);
}
.rx-delivery-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
  padding-bottom: 32px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.10);
}
.rx-delivery-head h2 {
  font-family: var(--rx-font-display);
  font-size: var(--rx-size-h2);
  font-weight: 500;
  letter-spacing: -0.03em;
  line-height: 1.08;
  margin: 0;
  color: #FFFFFF;
}
.rx-delivery-cta-row {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}
.rx-delivery-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 20px;
  margin-top: 32px;
}
.rx-del-item {
  border-top: 1px solid rgba(255, 255, 255, 0.14);
  padding-top: 16px;
}
.rx-del-tag {
  display: inline-block;
  font-family: var(--rx-font-mono);
  font-size: 0.62rem;
  letter-spacing: 0.14em;
  color: #FF8747;
  margin-bottom: 8px;
}
.rx-del-item h4 {
  font-family: var(--rx-font-display);
  font-size: 1.05rem;
  font-weight: 500;
  color: #FFFFFF;
  margin: 0 0 8px;
}
.rx-del-item p {
  font-family: var(--rx-font-display);
  font-size: 0.8rem;
  line-height: 1.5;
  color: rgba(245, 244, 240, 0.66);
  margin: 0;
}

@container (max-width: 980px) {
  .rx-sol-bento { grid-template-columns: 1fr 1fr; }
  .rx-sol-featured { grid-column: span 2; }
  .rx-delivery-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .rx-ds-row { grid-template-columns: 44px 1fr; }
  .rx-ds-row span:last-child { grid-column: 2; }
}
/* RX_RESEARCH_SECTIONS_CSS_END */

/* RX_FINAL_POLISH_START */
/* A. EXACT EXOSAT TYPOGRAPHY SCALE (Onest + Geist Mono — regular/medium big display, small crisp subtext) */
:host {
  --rx-font-display: 'Onest', Arial, sans-serif !important;
  --rx-font-mono: 'Geist Mono', monospace !important;
  --rx-size-h1: clamp(3.25rem, 1.8rem + 3.4vw, 6.25rem) !important;
  --rx-size-h2: clamp(2.35rem, 1.8rem + 1.4vw, 3.15rem) !important;
  --rx-size-lead: clamp(1rem, 0.95rem + 0.25vw, 1.15rem) !important;
}
.hero-title {
  font-family: 'Onest', Arial, sans-serif !important;
  font-size: var(--rx-size-h1) !important;
  font-weight: 400 !important;
  line-height: 1.0 !important;
  letter-spacing: -0.045em !important;
}
.hero-subtitle {
  font-family: 'Onest', Arial, sans-serif !important;
  font-size: 1rem !important;
  font-weight: 400 !important;
  line-height: 1.5 !important;
  max-width: 44ch !important;
}
.section-heading,
.rx-exo-h2,
.rx-delivery-head h2 {
  font-family: 'Onest', Arial, sans-serif !important;
  font-size: var(--rx-size-h2) !important;
  font-weight: 400 !important;
  line-height: 1.08 !important;
  letter-spacing: -0.035em !important;
  text-wrap: balance !important;
  margin: 0 !important;
}
.rx-exo-sub,
.rx-sec-lead {
  font-family: 'Onest', Arial, sans-serif !important;
  font-size: 0.92rem !important;
  font-weight: 400 !important;
  line-height: 1.55 !important;
  color: var(--rx-ink-muted) !important;
  max-width: 46ch !important;
  text-wrap: pretty !important;
  margin: 14px 0 0 !important;
}

/* B. ZERO PILLS ANYWHERE — Crisp Architectural Buttons & Hairline Tabs */
.btn-primary-hero,
.btn-secondary-hero,
.rx-sol-btn,
.rx-map-cta,
.rx-filter-pill,
.rx-nav-circle,
.rx-loop-top {
  border-radius: 8px !important;
}
.rx-filter-pill {
  background: transparent !important;
  border: 1px solid var(--rx-line) !important;
  padding: 8px 14px !important;
}
.rx-filter-pill.is-active {
  background: var(--rx-obsidian) !important;
  border-color: var(--rx-obsidian) !important;
  color: #FFFFFF !important;
}

/* C. EDGE-BLUR HORIZONTAL SHOWCASE (Inspired by Edge blur marquee hero + fixed sticky!) */
.rx-hscroll-stage {
  height: 200vh !important;
}
.rx-hscroll-sticky {
  position: sticky !important;
  top: 68px !important;
  height: calc(100vh - 68px) !important;
  min-height: 580px !important;
  justify-content: center !important;
  gap: 24px !important;
  padding: 28px 0 24px !important;
}
.rx-hscroll-viewport {
  position: relative !important;
  overflow: hidden !important;
  /* Progressive soft edge melt on left & right (Edge Blur Marquee feel) */
  -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 6%, #000 94%, transparent 100%);
  mask-image: linear-gradient(90deg, transparent 0%, #000 6%, #000 94%, transparent 100%);
}
.rx-glass-meta {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 14px;
  border-radius: 12px;
  background: rgba(10, 12, 17, 0.45);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border: 1px solid rgba(255, 255, 255, 0.14);
  font-family: 'Geist Mono', monospace;
  font-size: 0.66rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.9);
}
.rx-glass-meta span:last-child {
  color: #FF8747;
}

/* D. FROSTED LIQUID GLASS SIDE MAP DRAWER + EXACT 2:1 EQUIRECTANGULAR MAP */
.world-map-wrap {
  aspect-ratio: 2 / 1 !important;
  height: auto !important;
  padding: 0 !important;
}
.world-map-wrap img,
.rx-map-stage img {
  width: 100% !important;
  height: 100% !important;
  object-fit: contain !important;
}
.rx-map-stage {
  aspect-ratio: 2 / 1 !important;
  background: #04060A !important;
}
.rx-map-rail {
  background: rgba(10, 12, 17, 0.72) !important;
  backdrop-filter: blur(28px) saturate(160%) !important;
  -webkit-backdrop-filter: blur(28px) saturate(160%) !important;
}
.rx-map-card {
  background: rgba(14, 17, 24, 0.74) !important;
  backdrop-filter: blur(32px) saturate(170%) !important;
  -webkit-backdrop-filter: blur(32px) saturate(170%) !important;
  border: 1px solid rgba(255, 255, 255, 0.18) !important;
}
.rx-map-card-head {
  background: linear-gradient(135deg, rgba(217, 78, 15, 0.88) 0%, rgba(184, 61, 8, 0.84) 100%) !important;
  backdrop-filter: blur(14px) !important;
}
.rx-map-card-body {
  background: transparent !important;
}

/* E. 3D STACKED GIS LAYERS WHITE/PAPER PANEL */
.rx-layers3d-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
  gap: 56px;
  align-items: center;
}
.rx-layer-legend {
  margin-top: 28px;
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--rx-line);
}
.rx-layer-btn {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 14px 10px;
  background: transparent;
  border: none;
  border-bottom: 1px solid var(--rx-line);
  text-align: left;
  cursor: pointer;
  transition: background-color var(--rx-spring-effect-fast), padding-left var(--rx-spring-spatial-fast);
}
.rx-layer-btn span {
  font-family: 'Geist Mono', monospace;
  font-size: 0.72rem;
  color: var(--rx-accent);
  width: 28px;
}
.rx-layer-btn strong {
  font-family: 'Onest', Arial, sans-serif;
  font-size: 0.96rem;
  font-weight: 500;
  color: var(--rx-ink);
}
.rx-layer-btn:hover,
.rx-layer-btn.is-active {
  background: rgba(255, 255, 255, 0.8);
  padding-left: 18px;
}
.rx-layers3d-stage {
  position: relative;
  height: 430px;
  background: var(--rx-surface);
  border: 1px solid var(--rx-line);
  border-radius: 28px;
  display: grid;
  place-items: center;
  perspective: 1100px;
  overflow: hidden;
}
.rx-iso-stack {
  position: relative;
  width: 340px;
  height: 220px;
  transform-style: preserve-3d;
  transform: rotateX(56deg) rotateZ(-30deg);
}
.rx-iso-plate {
  position: absolute;
  inset: 0;
  border-radius: 20px;
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: rgba(14, 17, 24, 0.82);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border: 1px solid rgba(255, 255, 255, 0.22);
  box-shadow: -14px 22px 34px rgba(10, 12, 16, 0.16);
  color: #FFFFFF;
  cursor: pointer;
  transition: transform var(--rx-spring-spatial-default), border-color var(--rx-spring-effect-fast), background-color var(--rx-spring-effect-fast);
}
.rx-iso-plate span {
  font-family: 'Geist Mono', monospace;
  font-size: 0.68rem;
  letter-spacing: 0.14em;
  color: rgba(245, 244, 240, 0.72);
}
.rx-iso-plate b {
  font-family: 'Onest', Arial, sans-serif;
  font-size: 1.65rem;
  font-weight: 500;
  letter-spacing: -0.03em;
}
.rx-iso-0 { transform: translateZ(96px); }
.rx-iso-1 { transform: translateZ(36px); background: rgba(24, 29, 40, 0.78); }
.rx-iso-2 { transform: translateZ(-24px); background: rgba(34, 41, 54, 0.74); }
.rx-iso-3 { transform: translateZ(-84px); background: rgba(46, 54, 68, 0.70); }
.rx-iso-plate.is-active {
  border-color: #F05E1B;
  background: linear-gradient(135deg, rgba(217, 78, 15, 0.92), rgba(18, 21, 28, 0.92));
}
.rx-iso-0.is-active { transform: translateZ(124px) translateX(-14px); }
.rx-iso-1.is-active { transform: translateZ(64px) translateX(-14px); }
.rx-iso-2.is-active { transform: translateZ(4px) translateX(-14px); }
.rx-iso-3.is-active { transform: translateZ(-56px) translateX(-14px); }

/* F. LOOP-TO-START FOOTER ROW */
.rx-min-wordmark-row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
}
.rx-loop-top {
  margin-bottom: 34px;
  background: var(--rx-obsidian);
  color: #FFFFFF;
  border: 1px solid var(--rx-obsidian);
  padding: 13px 22px;
  font-family: 'Geist Mono', monospace;
  font-size: 0.74rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  cursor: pointer;
  transition: transform var(--rx-spring-spatial-fast), background-color var(--rx-spring-effect-fast);
}
.rx-loop-top:hover {
  background: var(--rx-accent);
  border-color: var(--rx-accent);
  transform: translateY(-3px);
}
/* RX_FINAL_POLISH_END */

/* RX_MASTER_2026_START */
/* 1. CRITICAL STICKY FIX: overflow-x: clip preserves position: sticky inside Shadow DOM! */
:host {
  overflow-x: clip !important;
}

/* 2. OLD BOTTOM-DOCKED FLOATING MAP CARD (Extends flush across stats-bar to bottom edge of Hero / next panel!) */
.hero-lower-shell {
  justify-content: flex-end !important;
}
.hero-main-container {
  padding-bottom: 0 !important;
  margin: 0 auto !important;
  align-items: flex-end !important;
}
.hero-left {
  padding-bottom: 44px !important;
}
.floating-card {
  border-radius: 22px 22px 0 0 !important;
  border-bottom: none !important;
  margin-bottom: -116px !important;
  z-index: 25 !important;
  align-self: flex-end !important;
  padding: 24px 22px 22px !important;
  background: rgba(11, 13, 18, 0.96) !important;
}
@media (max-width: 1080px) {
  .floating-card { margin-bottom: 0 !important; }
}
.floating-card::before {
  display: none !important;
}
.floating-card:hover {
  transform: none !important;
}

/* 3. FIX FROSTED GLASS SIDE MAP DRAWER Z-INDEX (Never behind .floating-card!) */
.rx-map-drawer {
  z-index: 9999 !important;
}
.rx-map-drawer.open {
  z-index: 9999 !important;
}

/* 4. TRUE STICKY SCROLL-LOCK HORIZONTAL SHOWCASE + ZERO DIV-IN-DIV + NO SIDE BLUR FADE */
.rx-hscroll-stage {
  height: 260vh !important;
  overflow: visible !important;
}
.rx-hscroll-sticky {
  position: sticky !important;
  top: 68px !important;
  height: calc(100vh - 68px) !important;
  min-height: 580px !important;
  overflow: hidden !important;
  background: var(--rx-paper) !important;
}
.rx-hscroll-viewport {
  -webkit-mask-image: none !important;
  mask-image: none !important;
  overflow: visible !important;
}
/* Zero div-on-div inside each industry card: clean flat photo + direct typography */
.rx-glass-card {
  -webkit-mask-image: none !important;
  mask-image: none !important;
  padding: 26px !important;
  border-radius: 24px !important;
  border: 1px solid rgba(17, 19, 24, 0.08) !important;
}
.rx-glass-meta {
  background: transparent !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
  border: none !important;
  padding: 0 !important;
}
.rx-glass-foot {
  background: transparent !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
  border: none !important;
  border-radius: 0 !important;
  padding: 0 !important;
}
.rx-glass-scrim {
  background: linear-gradient(180deg, rgba(8, 10, 14, 0.42) 0%, rgba(8, 10, 14, 0.06) 38%, rgba(8, 10, 14, 0.88) 100%) !important;
}

/* 5. REAL 3-ROW CURVED EDGE-BLUR MARQUEE STAGE (From Edge blur marquee hero.html) */
.rx-marquee-stage {
  position: relative;
  width: 100%;
  height: clamp(460px, 66vh, 620px);
  border-radius: 28px;
  overflow: hidden;
  background: #FFFFFF;
  border: 1px solid var(--rx-line);
  cursor: grab;
  user-select: none;
  touch-action: pan-y;
  isolation: isolate;
}
.rx-marquee-stage.drag {
  cursor: grabbing;
}
.rx-marquee-stage canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
}
.rx-marquee-overlay-card {
  position: absolute;
  z-index: 3;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: min(88%, 540px);
  padding: 36px 40px;
  border-radius: 26px;
  background: rgba(245, 244, 240, 0.78);
  backdrop-filter: blur(24px) saturate(160%);
  -webkit-backdrop-filter: blur(24px) saturate(160%);
  border: 1px solid rgba(255, 255, 255, 0.65);
  box-shadow: 0 24px 60px rgba(10, 12, 16, 0.14);
  text-align: center;
  pointer-events: none;
}
.rx-marquee-overlay-card h2 {
  font-family: 'Onest', Arial, sans-serif;
  font-size: clamp(2rem, 3.6vw, 3rem);
  font-weight: 500;
  line-height: 1.04;
  letter-spacing: -0.035em;
  color: #111318;
  margin: 4px 0 12px;
  text-wrap: balance;
}
.rx-marquee-overlay-card p {
  font-family: 'Onest', Arial, sans-serif;
  font-size: 0.92rem;
  line-height: 1.5;
  color: #464B55;
  max-width: 38ch;
  margin: 0 auto 20px;
  text-wrap: pretty;
}
.rx-marquee-overlay-card button {
  pointer-events: auto;
  background: #0A0C10;
  color: #FFFFFF;
  margin: 0 auto;
}
.rx-edgeblur-sec {
  background: var(--rx-paper) !important;
  padding: 56px 0 !important;
}
.rx-eb-links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}
.rx-eb-links button {
  pointer-events: auto;
  margin: 0 !important;
  padding: 9px 14px;
  border-radius: 8px;
  border: 1px solid rgba(17, 19, 24, 0.14);
  background: #0A0C10;
  color: #FFFFFF;
  font-family: 'Geist Mono', monospace;
  font-size: 0.7rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
  transition: transform var(--rx-spring-spatial-fast), background-color var(--rx-spring-effect-fast);
}
.rx-eb-links button:hover {
  background: var(--rx-accent);
  border-color: var(--rx-accent);
  transform: translateY(-2px);
}

/* 6. BIG BE VIETNAM PRO 800 BACKGROUND NUMERALS ON FLAGSHIP SOLUTIONS CARDS */
.rx-sol-card {
  position: relative !important;
  overflow: hidden !important;
}
.rx-sol-card > * {
  position: relative;
  z-index: 2;
}
.rx-sol-num {
  position: absolute !important;
  top: 6px !important;
  right: 18px !important;
  z-index: 1 !important;
  font-family: 'Be Vietnam Pro', sans-serif !important;
  font-weight: 800 !important;
  font-size: clamp(5.5rem, 8.5vw, 8.2rem) !important;
  line-height: 0.88 !important;
  letter-spacing: -0.05em !important;
  color: rgba(17, 19, 24, 0.065) !important;
  pointer-events: none !important;
  user-select: none !important;
}
.rx-sol-featured .rx-sol-num {
  color: rgba(255, 255, 255, 0.085) !important;
}
/* RX_MASTER_2026_END */
`,
  "html": `

  <!-- ========================================================================
       HERO SECTION (INCLUDES TRANSPARENT NAVBAR, HERO BODY, FLOATING CARD & STATS)
       ======================================================================== -->
  <section class="hero" id="top">
    <!-- Background Refinery Photo at Golden Sunset -->
    <div class="hero-bg">
      <img
        src="/assets/images/rextag/hero-refinery.webp"
        alt="Industrial oil refinery at golden sunset"
        onerror="this.style.display='none'"
      />
    </div>
    <div class="hero-scrim"></div>
    <div class="hero-sun-glow"></div>
    <div class="hero-slash hero-slash-1"></div>
    <div class="hero-slash hero-slash-2"></div>

    <!-- 1. TOP NAVIGATION BAR -->
    <header class="navbar">
      <!-- Official Rextag SVG Logo (Dark-Mode Adapted with Crimson X Notch) -->
      <a href="#top" class="brand" aria-label="Rextag Home">
        <svg class="brand-svg" viewBox="0 0 280 56" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Outer skewed rounded white frame -->
          <path
            d="M24 4H265C272.5 4 276 9.5 274 16.5L266.5 43C264.5 49.5 258.5 52 251.5 52H68C63.5 52 60 50 57.5 46.5L46 31"
            stroke="#FFFFFF"
            stroke-width="3.6"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
          <!-- R -->
          <path
            d="M8 51L19.5 6H51C62 6 67 12 64.5 21.5C62.5 29 56.5 33.5 47 34.5L58 51H43L33.5 35.5H25L21 51H8ZM27.5 25.5H42.5C47.5 25.5 50.5 23.5 51.5 19.5C52.5 15.8 50 14 45 14H30.5L27.5 25.5Z"
            fill="#FFFFFF"
          />
          <!-- E -->
          <path
            d="M72 44L80 14H113L110.8 22H89.5L87.8 28.5H106L104 36H85.8L84.2 42H106.5L104.3 44H72Z"
            fill="#FFFFFF"
          />
          <path d="M72 44L80 14H111L109 21.5H89.2L87.6 27.5H105L103.2 34.5H85.8L84.1 40.5H105.5L103.5 44H72Z" fill="#FFFFFF"/>
          <!-- X (Main white strokes) -->
          <path
            d="M111 44L130.5 28L125.5 21L136.5 28L149 14H161.5L140.5 30L151.5 44H139L132 34.5L120.5 44H111Z"
            fill="#FFFFFF"
          />
          <!-- Distinctive Crimson Red angled top-left stroke notch on X -->
          <path d="M119.5 14H131.5L136.8 23.5L128.5 28.5L119.5 14Z" fill="#C82829" />
          <!-- T -->
          <path d="M159 21.5L161 14H196L194 21.5H182.5L176.5 44H165.5L171.5 21.5H159Z" fill="#FFFFFF" />
          <!-- A -->
          <path
            d="M189 44L207.5 14H220.5L225 44H214L213.2 38H202.5L199 44H189ZM206.5 31H212.5L211.5 22.5L206.5 31Z"
            fill="#FFFFFF"
          />
          <!-- G -->
          <path
            d="M245.5 44.5C234 44.5 228.5 38.5 231.5 28.5C234.5 18.5 243 13.5 254.5 13.5H264.5L262.3 21H253.5C247.5 21 243.5 23.8 242 29C240.5 34.2 243 37 248.5 37H253L254.5 31.5H247.5L249.3 25H264.5L259.5 43C255.5 44 250.5 44.5 245.5 44.5Z"
            fill="#FFFFFF"
          />
        </svg>
        <span class="brand-tagline">Comprehensive Energy Data Intelligence</span>
      </a>

      <!-- Center Navigation -->
      <nav aria-label="Primary Navigation">
        <ul class="nav-links">
          <li class="nav-item"><a href="#industries" class="nav-link">GIS Data</a></li>
          <li class="nav-item has-dropdown">
            <button type="button" class="nav-link" aria-expanded="false">
              Analytics
              <svg class="chevron" viewBox="0 0 12 12" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4l4 4 4-4"/></svg>
            </button>
            <div class="dropdown-menu">
              <a href="#industries">Pipeline Capacity Analytics</a>
              <a href="#industries">Basin Production Intelligence</a>
              <a href="#industries">Power Grid &amp; Renewables</a>
              <a href="#industries">Market Forecasting</a>
            </div>
          </li>
          <li class="nav-item"><a href="#industries" class="nav-link">Energy Datalink</a></li>
          <li class="nav-item"><a href="#industries" class="nav-link">Printed Products</a></li>
          <li class="nav-item has-dropdown">
            <button type="button" class="nav-link" aria-expanded="false">
              Services
              <svg class="chevron" viewBox="0 0 12 12" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4l4 4 4-4"/></svg>
            </button>
            <div class="dropdown-menu">
              <a href="#industries">Custom GIS Mapping</a>
              <a href="#industries">Enterprise API Integration</a>
              <a href="#industries">Data Consulting &amp; Audits</a>
            </div>
          </li>
          <li class="nav-item has-dropdown">
            <button type="button" class="nav-link" aria-expanded="false">
              About Us
              <svg class="chevron" viewBox="0 0 12 12" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4l4 4 4-4"/></svg>
            </button>
            <div class="dropdown-menu">
              <a href="#top">Company Overview</a>
              <a href="#industries">Data Methodology</a>
              <a href="#top">Careers &amp; Newsroom</a>
            </div>
          </li>
          <li class="nav-item"><a href="#top" class="nav-link" onclick="openModal('trialModal'); return false;">Contact</a></li>
        </ul>
      </nav>

      <!-- Right Action Group -->
      <div class="nav-actions">
        <button type="button" class="btn-login" onclick="openModal('loginModal')">
          <svg width="16" height="17" viewBox="0 0 20 22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="10" cy="6.5" r="4.2"/>
            <path d="M2 20.5c0-4.4 3.4-7.5 8-7.5s8 3.1 8 7.5"/>
          </svg>
          Login
        </button>
        <button type="button" class="btn-trial" onclick="openModal('trialModal')">Free Trial</button>
        <a href="tel:2819389721" class="btn-phone">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
            <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24 11.36 11.36 0 003.58.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.36 11.36 0 00.57 3.58 1 1 0 01-.25 1.01l-2.2 2.2z"/>
          </svg>
          (281) 938-9721
        </a>
      </div>

      <!-- Mobile Hamburger -->
      <button type="button" class="mobile-menu-btn" aria-label="Open menu" onclick="toggleMobileDrawer()">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <line x1="3" y1="6" x2="21" y2="6"/>
          <line x1="3" y1="12" x2="21" y2="12"/>
          <line x1="3" y1="18" x2="21" y2="18"/>
        </svg>
      </button>
    </header>

    <!-- 2. HERO BODY + FLOATING CARD + STATS BAR -->
    <div class="hero-lower-shell">
      <div class="hero-main-container">
        <!-- Left Hero Copy -->
        <div class="hero-left">
          <h1 class="hero-title">
            <span>YOUR GATEWAY TO</span>
            <span class="accent">COMPREHENSIVE</span>
            <span>ENERGY DATA</span>
          </h1>
          <p class="hero-subtitle">
            Actionable intelligence. Global coverage.<br />
            Better decisions across the energy lifecycle.
          </p>
          <div class="hero-cta-row">
            <a href="#industries" class="btn-primary-hero">
              Explore Our Data
              <svg width="18" height="14" viewBox="0 0 20 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M1 8h17M12 2l6 6-6 6"/>
              </svg>
            </a>
            <button type="button" class="btn-secondary-hero" onclick="openModal('demoModal')">
              Watch Demo
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <circle cx="12" cy="12" r="10"/>
                <polygon points="10,8 16.5,12 10,16" fill="currentColor" stroke="none"/>
              </svg>
            </button>
          </div>
        </div>

        <!-- Right Floating Feature Card -->
        <aside class="floating-card" aria-label="Global Coverage Local Insight">
          <div>
            <div class="card-accent-bar"></div>
            <h3>
              GLOBAL COVERAGE.
              <span class="accent">LOCAL INSIGHT.</span>
            </h3>
            <p>
              Powering the energy industry with trusted data and innovative technology.
            </p>
          </div>
          <!-- Dotted-Matrix World Map (Populated cleanly by JS) -->
          <div class="world-map-wrap"><img src="/assets/images/rextag/world-map.webp" alt="Global Energy Coverage World Map" style="width:100%;height:100%;object-fit:contain;display:block;mix-blend-mode:lighten;" />
            <span class="rx-map-zone-tip" id="rxMiniMapTip">NORTH AMERICA</span>
            <button type="button" class="rx-map-zone" data-region="na" aria-label="North America" style="left:15.8%;top:22.8%;width:14%;height:20%;"></button>
            <button type="button" class="rx-map-zone" data-region="sa" aria-label="South America" style="left:30.8%;top:52.2%;width:14%;height:20%;"></button>
            <button type="button" class="rx-map-zone" data-region="eu" aria-label="Europe & North Sea" style="left:44.1%;top:9.4%;width:14%;height:20%;"></button>
            <button type="button" class="rx-map-zone" data-region="mea" aria-label="Middle East & Africa" style="left:56.9%;top:25.6%;width:14%;height:20%;"></button>
            <button type="button" class="rx-map-zone" data-region="ap" aria-label="Asia-Pacific" style="left:75.8%;top:23.3%;width:14%;height:20%;"></button>
            <button type="button" class="rx-map-zone" data-region="au" aria-label="Australia & LNG" style="left:76.9%;top:52.2%;width:14%;height:20%;"></button>
            <span class="rx-map-hint">CLICK MAP</span></div>
        </aside>
      </div>

      <!-- 3. HERO BOTTOM STATS BAR -->
      <div class="stats-bar">
        <div class="stats-inner">
          <!-- Stat 1: 95% -->
          <div class="stat-item">
            <svg class="stat-icon" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <ellipse cx="18" cy="8" rx="12" ry="4.5"/>
              <path d="M6 8v20c0 2.5 5.4 4.5 12 4.5s12-2 12-4.5V8"/>
              <path d="M6 15c0 2.5 5.4 4.5 12 4.5s12-2 12-4.5"/>
              <path d="M6 21.5c0 2.5 5.4 4.5 12 4.5s12-2 12-4.5"/>
            </svg>
            <div class="stat-content">
              <span class="stat-value">95%</span>
              <span class="stat-label">of the major U.S. Energy<br/>Companies</span>
            </div>
          </div>

          <!-- Stat 2: 19 -->
          <div class="stat-item">
            <svg class="stat-icon" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <rect x="4" y="7" width="28" height="25" rx="3"/>
              <line x1="4" y1="14" x2="32" y2="14"/>
              <line x1="11" y1="3.5" x2="11" y2="9.5"/>
              <line x1="25" y1="3.5" x2="25" y2="9.5"/>
              <rect x="9.5" y="18.5" width="3" height="3" fill="currentColor" stroke="none"/>
              <rect x="16.5" y="18.5" width="3" height="3" fill="currentColor" stroke="none"/>
              <rect x="23.5" y="18.5" width="3" height="3" fill="currentColor" stroke="none"/>
              <rect x="9.5" y="24.5" width="3" height="3" fill="currentColor" stroke="none"/>
              <rect x="16.5" y="24.5" width="3" height="3" fill="currentColor" stroke="none"/>
            </svg>
            <div class="stat-content">
              <span class="stat-value">19</span>
              <span class="stat-label">Years in<br/>Operation</span>
            </div>
          </div>

          <!-- Stat 3: Millions -->
          <div class="stat-item">
            <svg class="stat-icon" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <rect x="5" y="20" width="6" height="12" rx="1"/>
              <rect x="15" y="13" width="6" height="19" rx="1"/>
              <rect x="25" y="5" width="6" height="27" rx="1"/>
            </svg>
            <div class="stat-content">
              <span class="stat-value">Millions</span>
              <span class="stat-label">of Data<br/>Records</span>
            </div>
          </div>

          <!-- Stat 4: Global -->
          <div class="stat-item">
            <svg class="stat-icon" viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="18" cy="18" r="13.5"/>
              <ellipse cx="18" cy="18" rx="6" ry="13.5"/>
              <line x1="4.5" y1="18" x2="31.5" y2="18"/>
              <path d="M7.5 11.5h21"/>
              <path d="M7.5 24.5h21"/>
            </svg>
            <div class="stat-content">
              <span class="stat-value">Global</span>
              <span class="stat-label">Coverage in 120+<br/>Countries</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ========================================================================
       4. "INDUSTRIES WE SERVE" SECTION
       ======================================================================== -->
  <section class="industries-section rx-edgeblur-sec" id="industries" aria-label="Industries We Serve" style="padding:0 !important;">
  <iframe id="rxMarqueeFrame" title="Curved 3D Edge-Blur Sector Marquee" style="width:100%;height:clamp(540px,78vh,740px);border:none;border-radius:0;display:block;background:#FFFFFF;"></iframe>
</section>



<!-- RX_RESEARCH_SECTIONS_HTML_START -->
<!-- PANEL 02: 5 FLAGSHIP SOLUTIONS (From Rextag Sitemap & Product Overview) -->

<!-- RX_3D_LAYERS_START -->
<section class="rx-sec rx-layers3d-sec" id="layers3d" aria-label="3D Infrastructure Layers">
  <div class="rx-sec-inner">
    <div class="rx-layers3d-grid">
      <div class="rx-layers3d-copy">
        <span class="rx-kicker">02.5 · SPATIAL STACK</span>
        <h2 class="rx-exo-h2">One continent.<br/>Every network layered.</h2>
        <p class="rx-exo-sub">Hover any layer to peel the continental GIS stack — 5,000,000+ wells, 4,000,000+ pipeline miles, high-voltage substations, and long-haul fiber aligned to the same coordinate truth.</p>
        <div class="rx-layer-legend">
          <button type="button" class="rx-layer-btn is-active" data-layer="0"><span>L1</span><strong>5,000,000+ Wells &amp; Pads</strong></button>
          <button type="button" class="rx-layer-btn" data-layer="1"><span>L2</span><strong>4,000,000+ Pipeline Miles</strong></button>
          <button type="button" class="rx-layer-btn" data-layer="2"><span>L3</span><strong>High-Voltage Grid &amp; BESS</strong></button>
          <button type="button" class="rx-layer-btn" data-layer="3"><span>L4</span><strong>Fiber &amp; Data Center Corridors</strong></button>
        </div>
      </div>
      <div class="rx-layers3d-stage" id="rxLayersStage">
        <div class="rx-iso-stack">
          <div class="rx-iso-plate rx-iso-0 is-active" data-layer="0"><span>L1 · UPSTREAM WELLS</span><b>5,000,000+</b></div>
          <div class="rx-iso-plate rx-iso-1" data-layer="1"><span>L2 · PIPELINE NETWORKS</span><b>4,000,000+ MI</b></div>
          <div class="rx-iso-plate rx-iso-2" data-layer="2"><span>L3 · POWER &amp; SUBSTATIONS</span><b>GRID + SOLAR</b></div>
          <div class="rx-iso-plate rx-iso-3" data-layer="3"><span>L4 · TELECOM &amp; FIBER</span><b>DATA SITING</b></div>
        </div>
      </div>
    </div>
  </div>
</section>
<!-- RX_3D_LAYERS_END -->

<section class="rx-sec rx-solutions-sec" id="solutions" aria-label="Flagship Solutions">
  <div class="rx-sec-inner">
    <div class="rx-sec-head">
      <div>
        <span class="rx-kicker">02 · FLAGSHIP SOLUTIONS</span>
        <h2 class="section-heading">Built for high-stakes siting &amp; capital decisions.</h2>
      </div>
      <p class="rx-sec-lead">Field-verified geospatial workflows powering developers, midstream engineers, and energy investors.</p>
    </div>

    <div class="rx-sol-bento">
      <article class="rx-sol-card rx-sol-featured">
        <div class="rx-sol-top">
          <span class="rx-kicker rx-kicker-light" style="margin:0;">01 · AI &amp; DATA CENTER SITING</span>
          <span class="rx-sol-num">01</span>
        </div>
        <h3>Gas Siting for Data Centers</h3>
        <p>Evaluate co-located natural gas transmission tie-ins, MMcf/d capacity headroom, high-voltage substation proximity, and fiber corridors in one unified GIS view.</p>
        
        <button type="button" class="rx-sol-btn" onclick="openModal('demoModal')">Explore Siting Workflow &rarr;</button>
      </article>

      <article class="rx-sol-card">
        <div class="rx-sol-top"><span class="rx-kicker">MIDSTREAM</span><span class="rx-sol-num">02</span></div>
        <h3>Gas Infrastructure Tie-In Planning</h3>
        <p>Map interstate &amp; intrastate pipelines, compressor stations, receipt/delivery meters, and unofficial gas informational postings.</p>
      </article>

      <article class="rx-sol-card">
        <div class="rx-sol-top"><span class="rx-kicker">RENEWABLES</span><span class="rx-sol-num">03</span></div>
        <h3>Solar Farm &amp; BESS Siting</h3>
        <p>Screen land parcels against transmission voltage, substation capacity, floodways, wetlands, and elevation contours.</p>
      </article>

      <article class="rx-sol-card">
        <div class="rx-sol-top"><span class="rx-kicker">E&amp;P</span><span class="rx-sol-num">04</span></div>
        <h3>Upstream Asset Evaluation</h3>
        <p>Analyze 5M+ oil &amp; gas wells, directional surveys, rig permits, production histories, and basin gathering systems.</p>
      </article>

      <article class="rx-sol-card">
        <div class="rx-sol-top"><span class="rx-kicker">M&amp;A · PRIVATE EQUITY</span><span class="rx-sol-num">05</span></div>
        <h3>Infrastructure Investment Analysis</h3>
        <p>Track operator ownership, processing capacities, planned projects, and 5M+ Energy Library A&amp;D/M&amp;A filings.</p>
      </article>
    </div>
  </div>
</section>

<!-- PANEL 03: ALL 8 CORE INFRASTRUCTURE DATASETS + AUXILIARY LAYERS -->
<section class="rx-sec rx-datasets-sec" id="datasets" aria-label="Core Infrastructure Datasets">
  <div class="rx-sec-inner">
    <div class="rx-sec-head">
      <div>
        <span class="rx-kicker">03 · DATA TAXONOMY · MONTHLY UPDATES</span>
        <h2 class="section-heading">8 Core Datasets. One Continent.</h2>
      </div>
      <div class="rx-filter-row" role="tablist" aria-label="Filter datasets">
        <button type="button" class="rx-filter-pill is-active" data-ds-filter="all">All (8)</button>
        <button type="button" class="rx-filter-pill" data-ds-filter="hydro">Hydrocarbons</button>
        <button type="button" class="rx-filter-pill" data-ds-filter="grid">Power &amp; Fiber</button>
        <button type="button" class="rx-filter-pill" data-ds-filter="aux">Auxiliary</button>
      </div>
    </div>

    <div class="rx-ds-list" id="rxDsList">
      <div class="rx-ds-row" data-cat="hydro"><span class="rx-ds-idx">01</span><strong>Upstream Oil &amp; Gas</strong><span>Wells (5M+), acreages, directionals, permits, completions &amp; basin production (Permian, Appalachian, Williston, Gulf).</span></div>
      <div class="rx-ds-row" data-cat="hydro"><span class="rx-ds-idx">02</span><strong>Natural Gas Infrastructure</strong><span>Interstate &amp; intrastate pipelines, compressor stations, processing plants, storage, LNG terminals &amp; gas postings.</span></div>
      <div class="rx-ds-row" data-cat="hydro"><span class="rx-ds-idx">03</span><strong>Crude Oil Infrastructure</strong><span>Gathering &amp; trunk pipelines, pump stations, storage terminals &amp; refinery feed networks.</span></div>
      <div class="rx-ds-row" data-cat="hydro"><span class="rx-ds-idx">04</span><strong>Other Liquids (NGL / LPG / HVL)</strong><span>Fractionators, NGL &amp; LPG pipelines, underground cavern storage &amp; filling stations.</span></div>
      <div class="rx-ds-row" data-cat="hydro"><span class="rx-ds-idx">05</span><strong>Refined Products</strong><span>Product pipelines, rail &amp; truck loading terminals, marine docks &amp; petrochemical complexes.</span></div>
      <div class="rx-ds-row" data-cat="grid"><span class="rx-ds-idx">06</span><strong>Power &amp; Renewables</strong><span>Transmission lines, substations, wind, solar, BESS, geothermal, hydrogen plants &amp; RNG biorefineries.</span></div>
      <div class="rx-ds-row" data-cat="grid"><span class="rx-ds-idx">07</span><strong>Telecommunications Infrastructure</strong><span>Long-haul &amp; metro fiber-optic cables, towers &amp; data-center-adjacent corridors.</span></div>
      <div class="rx-ds-row" data-cat="aux"><span class="rx-ds-idx">08</span><strong>CO₂ / H₂ / Water &amp; Auxiliary Layers</strong><span>CO₂, H₂, N₂ &amp; Ammonia pipelines, Parcel Owners' Data, Live Weather, Wetlands/Elevation &amp; 5M+ Energy Library docs.</span></div>
    </div>
  </div>
</section>

<!-- PANEL 04: ENERGY DATALINK & 5 DELIVERY FORMATS (Obsidian Sculpted Showcase) -->
<section class="rx-sec rx-delivery-sec" id="delivery" aria-label="Energy DataLink Delivery Formats">
  <div class="rx-sec-inner">
    <div class="rx-delivery-shell">
      <div class="rx-delivery-head">
        <div>
          <span class="rx-kicker rx-kicker-light">04 · ENERGY DATALINK™ &amp; DELIVERY</span>
          <h2>Deploy Rextag data in your exact stack.</h2>
        </div>
        <div class="rx-delivery-cta-row">
          <button type="button" class="btn-primary-hero" onclick="openModal('trialModal')">Start Free Trial &rarr;</button>
          <button type="button" class="btn-secondary-hero" onclick="openModal('demoModal')">Schedule Demo</button>
        </div>
      </div>

      <div class="rx-delivery-grid">
        <div class="rx-del-item"><span class="rx-del-tag">WEB SAAS</span><h4>Energy DataLink™</h4><p>Browser-based GIS mapping, dynamic queries, and monthly dataset updates.</p></div>
        <div class="rx-del-item"><span class="rx-del-tag">DESKTOP GIS</span><h4>Dynamic GIS Databases</h4><p>Downloadable ESRI File Geodatabases (.gdb) and Shapefiles ready for ArcGIS &amp; QGIS.</p></div>
        <div class="rx-del-item"><span class="rx-del-tag">LIVE STREAMS</span><h4>API Mapping Services</h4><p>Direct WMS, WFS, and REST vector endpoints for custom internal apps.</p></div>
        <div class="rx-del-item"><span class="rx-del-tag">ENTERPRISE</span><h4>SQL Server Connections</h4><p>Direct enterprise SQL feeds synced with ownership, capacity &amp; A&amp;D tables.</p></div>
        <div class="rx-del-item"><span class="rx-del-tag">EXECUTIVE PRINT</span><h4>Printed Wall Maps</h4><p>U.S. Wall Maps, Permian/Louisiana Basin Maps &amp; American Gas Data &amp; Map Book.</p></div>
      </div>
    </div>
  </div>
</section>
<!-- RX_RESEARCH_SECTIONS_HTML_END -->
<section class="rx-sec rx-rig-sec" id="rigDisassembly" aria-label="Oil Rig Disassembly Physics" style="padding:0 !important;">
  <iframe id="rxRigFrame" title="Interactive 3D Oil Rig Exploded-View Disassembly" style="width:100%;height:clamp(560px,80vh,760px);border:none;border-radius:0;display:block;background:#FFFFFF;"></iframe>
</section>




  <!-- ========================================================================
       5. FLOATING "ASK REXTAG ASSISTANT!" WIDGET
       ======================================================================== -->
  <div class="assistant-launcher-wrap">
    <button type="button" class="assistant-prompt" onclick="toggleChatPanel()">
      Ask Rextag Assistant! <span aria-hidden="true"></span>
    </button>
    <button type="button" class="assistant-fab" aria-label="Open Rextag Assistant" onclick="toggleChatPanel()">
      <!-- Cute White Robot/Assistant Head SVG -->
      <svg width="30" height="30" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <line x1="18" y1="4" x2="18" y2="9" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="18" cy="3.8" r="2.2" fill="#FFFFFF"/>
        <rect x="5" y="9" width="26" height="20" rx="9.5" fill="#FFFFFF"/>
        <rect x="2.5" y="15.5" width="3" height="7" rx="1.5" fill="#FFFFFF"/>
        <rect x="30.5" y="15.5" width="3" height="7" rx="1.5" fill="#FFFFFF"/>
        <circle cx="13.5" cy="18.5" r="2.4" fill="#F4791F"/>
        <circle cx="22.5" cy="18.5" r="2.4" fill="#F4791F"/>
        <path d="M14.5 23.5c1 1.4 2.2 2 3.5 2s2.5-.6 3.5-2" stroke="#F4791F" stroke-width="2" stroke-linecap="round"/>
      </svg>
    </button>
  </div>

  <!-- Mini Rextag Assistant Chat Panel -->
  <div class="chat-panel" id="chatPanel" role="dialog" aria-label="Rextag Assistant Chat" style="width:320px;border-radius:12px;border:none;box-shadow:0 16px 48px rgba(0,0,0,0.28);background:#FFFFFF;">
    <div class="chat-header" style="background:#F26700;border-bottom:none;padding:13px 16px;">
      <div class="chat-header-title" style="font-family:'Inter',sans-serif;font-size:14.5px;font-weight:600;text-transform:none;letter-spacing:0;color:#FFFFFF;">
        Rextag Assistant
      </div>
      <button type="button" aria-label="Reset chat" title="Reset conversation" onclick="if(window.__rxWelcomeHtml)document.getElementById('chatMessages').innerHTML=window.__rxWelcomeHtml" style="color:rgba(255,255,255,0.92);display:inline-flex;align-items:center;padding:2px;">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
      </button>
    </div>
    <div class="chat-messages" id="chatMessages" style="background:#FFFFFF;height:290px;padding:20px 16px;gap:10px;">
      <div style="margin-bottom:4px;">
        <div style="font-family:'Inter',sans-serif;font-size:17px;font-weight:700;color:#1E293B;line-height:1.25;">Welcome <span aria-hidden="true"></span></div>
        <div style="font-family:'Inter',sans-serif;font-size:12.5px;color:#475569;margin-top:4px;">Your guide to energy data &amp; infrastructure.</div>
      </div>
      <div style="display:flex;flex-direction:column;align-items:flex-start;gap:9px;margin-top:4px;">
        <button type="button" onclick="sendQuickChat('What data does Rextag provide?')" style="background:#FFFFFF;color:#334155;font-family:'Inter',sans-serif;font-size:12.5px;font-weight:500;padding:10px 16px;border-radius:9999px;border:1px solid rgba(15,23,42,0.06);box-shadow:0 3px 12px rgba(15,23,42,0.08);text-align:left;transition:transform .15s ease,box-shadow .15s ease;" onmouseover="this.style.transform='translateY(-1px)';this.style.boxShadow='0 5px 16px rgba(15,23,42,0.12)'" onmouseout="this.style.transform='';this.style.boxShadow='0 3px 12px rgba(15,23,42,0.08)'">What data does Rextag provide?</button>
        <button type="button" onclick="sendQuickChat('How can Rextag improve my workflow?')" style="background:#FFFFFF;color:#334155;font-family:'Inter',sans-serif;font-size:12.5px;font-weight:500;padding:10px 16px;border-radius:9999px;border:1px solid rgba(15,23,42,0.06);box-shadow:0 3px 12px rgba(15,23,42,0.08);text-align:left;transition:transform .15s ease,box-shadow .15s ease;" onmouseover="this.style.transform='translateY(-1px)';this.style.boxShadow='0 5px 16px rgba(15,23,42,0.12)'" onmouseout="this.style.transform='';this.style.boxShadow='0 3px 12px rgba(15,23,42,0.08)'">How can Rextag improve my workflow?</button>
        <button type="button" onclick="sendQuickChat('What is the Energy DataLink platform?')" style="background:#FFFFFF;color:#334155;font-family:'Inter',sans-serif;font-size:12.5px;font-weight:500;padding:10px 16px;border-radius:9999px;border:1px solid rgba(15,23,42,0.06);box-shadow:0 3px 12px rgba(15,23,42,0.08);text-align:left;transition:transform .15s ease,box-shadow .15s ease;" onmouseover="this.style.transform='translateY(-1px)';this.style.boxShadow='0 5px 16px rgba(15,23,42,0.12)'" onmouseout="this.style.transform='';this.style.boxShadow='0 3px 12px rgba(15,23,42,0.08)'">What is the Energy DataLink platform?</button>
      </div>
    </div>
    <form class="chat-input-row" onsubmit="handleChatSubmit(event)" style="display:flex;align-items:center;gap:10px;padding:10px 12px;background:#FFFFFF;border-top:1px solid #EEF1F5;">
      <input type="text" id="chatInput" placeholder="Type your message..." autocomplete="off" style="flex:1;border:1px solid #E2E8F0;border-radius:10px;padding:10px 13px;font-family:'Inter',sans-serif;font-size:12.5px;color:#1E293B;outline:none;background:#FFFFFF;" />
      <button type="submit" aria-label="Send message" style="background:transparent;color:#475569;padding:6px;display:inline-flex;align-items:center;justify-content:center;border-radius:8px;transition:color .15s ease;" onmouseover="this.style.color='#F26700'" onmouseout="this.style.color='#475569'">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
      </button>
    </form>
  </div>
  

  <!-- ========================================================================
       MOBILE NAVIGATION DRAWER
       ======================================================================== -->
  <div class="mobile-drawer" id="mobileDrawer">
    <div style="display:flex;justify-content:space-between;align-items:center;">
      <span style="font-family:'Oswald',sans-serif;font-size:24px;font-weight:700;color:#fff;">REXTAG</span>
      <button type="button" class="modal-close" onclick="toggleMobileDrawer()" style="font-size:22px;">✕</button>
    </div>
    <ul class="mobile-drawer-links">
      <li><a href="#industries" onclick="toggleMobileDrawer()">GIS Data</a></li>
      <li><a href="#industries" onclick="toggleMobileDrawer()">Analytics</a></li>
      <li><a href="#industries" onclick="toggleMobileDrawer()">Energy Datalink</a></li>
      <li><a href="#industries" onclick="toggleMobileDrawer()">Printed Products</a></li>
      <li><a href="#industries" onclick="toggleMobileDrawer()">Services</a></li>
      <li><a href="#industries" onclick="toggleMobileDrawer()">About Us</a></li>
      <li><a href="#top" onclick="toggleMobileDrawer(); openModal('trialModal');">Contact / Free Trial</a></li>
    </ul>
  </div>

  <!-- ========================================================================
       MODALS (FREE TRIAL, WATCH DEMO, LOGIN, INDUSTRY DETAILS)
       ======================================================================== -->
  <!-- Free Trial Modal -->
  <div class="modal-backdrop" id="trialModal" onclick="closeModalBackdrop(event, 'trialModal')">
    <div class="modal-box">
      <div class="modal-header">
        <h3>Start Your Free Trial</h3>
        <button type="button" class="modal-close" onclick="closeModal('trialModal')">✕</button>
      </div>
      <div class="modal-body">
        <p style="margin-bottom:16px;">Get full access to Rextag's Energy DataLink and global GIS infrastructure layers for 14 days.</p>
        <form onsubmit="handleTrialSubmit(event)">
          <div class="form-group">
            <label for="trialName">Full Name</label>
            <input type="text" id="trialName" placeholder="Jordan Taylor" required />
          </div>
          <div class="form-group">
            <label for="trialEmail">Work Email</label>
            <input type="email" id="trialEmail" placeholder="jordan@energycorp.com" required />
          </div>
          <div class="form-group">
            <label for="trialSector">Primary Sector</label>
            <select id="trialSector">
              <option>Upstream Oil &amp; Gas</option>
              <option>Midstream Transportation</option>
              <option>Downstream Refining &amp; Marketing</option>
              <option>Power &amp; Renewables</option>
              <option>Telecommunications Infrastructure</option>
            </select>
          </div>
          <button type="submit" class="modal-submit">Request Free Trial Access</button>
        </form>
        <div id="trialFeedback" style="display:none;margin-top:12px;padding:10px;border-radius:4px;background:rgba(34,197,94,0.15);color:#86EFAC;font-size:13px;">
          Thank you! Your Rextag Free Trial credentials are being provisioned and will arrive shortly.
        </div>
      </div>
    </div>
  </div>

  <!-- Watch Demo Modal -->
  <div class="modal-backdrop" id="demoModal" onclick="closeModalBackdrop(event, 'demoModal')">
    <div class="modal-box" style="max-width:600px;">
      <div class="modal-header">
        <h3>Rextag Platform Demo</h3>
        <button type="button" class="modal-close" onclick="closeModal('demoModal')">✕</button>
      </div>
      <div class="modal-body">
        <div class="demo-video-frame">
          <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#F4791F" stroke-width="1.6">
            <circle cx="12" cy="12" r="10"/>
            <polygon points="10,8 16.5,12 10,16" fill="#F4791F" stroke="none"/>
          </svg>
          <div style="font-family:'Oswald',sans-serif;font-size:20px;text-transform:uppercase;color:#fff;">
            Interactive Energy GIS Walkthrough
          </div>
          <p style="max-width:420px;font-size:13px;color:#9CA3AF;">
            Explore how 95% of major U.S. energy companies query millions of pipeline, refinery, power, and telecom asset records in real time.
          </p>
        </div>
      </div>
    </div>
  </div>

  <!-- Login Modal -->
  <div class="modal-backdrop" id="loginModal" onclick="closeModalBackdrop(event, 'loginModal')">
    <div class="modal-box" style="max-width:420px;">
      <div class="modal-header">
        <h3>Energy DataLink Login</h3>
        <button type="button" class="modal-close" onclick="closeModal('loginModal')">✕</button>
      </div>
      <div class="modal-body">
        <form onsubmit="handleLoginSubmit(event)">
          <div class="form-group">
            <label for="loginEmail">Email Address</label>
            <input type="email" id="loginEmail" placeholder="name@company.com" required />
          </div>
          <div class="form-group">
            <label for="loginPass">Password</label>
            <input type="password" id="loginPass" placeholder="••••••••" required />
          </div>
          <button type="submit" class="modal-submit">Sign In</button>
        </form>
        <div id="loginFeedback" style="display:none;margin-top:12px;padding:10px;border-radius:4px;background:rgba(244,121,31,0.16);color:#FDBA74;font-size:13px;">
          Demo mode: Single Sign-On portal connection verified.
        </div>
      </div>
    </div>
  </div>

  <!-- Industry Details Modal -->
  <div class="modal-backdrop" id="industryModal" onclick="closeModalBackdrop(event, 'industryModal')">
    <div class="modal-box">
      <div class="modal-header">
        <h3 id="indModalTitle">Industry Datasets</h3>
        <button type="button" class="modal-close" onclick="closeModal('industryModal')">✕</button>
      </div>
      <div class="modal-body">
        <p id="indModalDesc"></p>
        <ul class="dataset-list" id="indModalList"></ul>
        <button type="button" class="modal-submit" style="margin-top:18px;" onclick="closeModal('industryModal'); openModal('trialModal');">
          Request Sample GIS Layer
        </button>
      </div>
    </div>
  </div>

  <!-- ========================================================================
       JAVASCRIPT: DOTTED WORLD MAP GENERATOR + INTERACTIVITY
       ======================================================================== -->
  

<!-- RX_MAP_DRAWER_START -->
<div class="rx-map-drawer" id="rxMapDrawer" aria-hidden="true">
  <div class="rx-map-backdrop" id="rxMapBackdrop"></div>
  <aside class="rx-map-rail" aria-label="Regional Coverage Rail">
    <div class="rx-map-rail-meta" aria-hidden="true">
      <strong>REXTAG · GIS</strong>
    </div>
  </aside>
  <div class="rx-map-card" role="dialog" aria-modal="true" aria-labelledby="rxMapCardTitle">
    <div class="rx-map-card-head">
      <div>
        <h3 class="rx-map-card-title" id="rxMapCardTitle">NORTH AMERICA</h3>
        <span class="rx-map-card-sub" id="rxMapCardSub">PERMIAN · APPALACHIAN · GULF COAST</span>
      </div>
      <button type="button" class="rx-map-close" id="rxMapClose" aria-label="Close map panel">&times;</button>
    </div>
    <div class="rx-map-card-body">
      <div class="rx-map-stage" id="rxMapStage">
        <img src="/assets/images/rextag/world-map.webp" alt="Interactive Global Energy Coverage Map" />
        <span class="rx-map-zone-tip" id="rxStageMapTip">NORTH AMERICA</span>
        <button type="button" class="rx-map-zone is-active" data-region="na" aria-label="North America" style="left:15.8%;top:22.8%;width:14%;height:20%;"></button>
        <button type="button" class="rx-map-zone" data-region="sa" aria-label="South America" style="left:30.8%;top:52.2%;width:14%;height:20%;"></button>
        <button type="button" class="rx-map-zone" data-region="eu" aria-label="Europe & North Sea" style="left:44.1%;top:9.4%;width:14%;height:20%;"></button>
        <button type="button" class="rx-map-zone" data-region="mea" aria-label="Middle East & Africa" style="left:56.9%;top:25.6%;width:14%;height:20%;"></button>
        <button type="button" class="rx-map-zone" data-region="ap" aria-label="Asia-Pacific" style="left:75.8%;top:23.3%;width:14%;height:20%;"></button>
        <button type="button" class="rx-map-zone" data-region="au" aria-label="Australia & LNG" style="left:76.9%;top:52.2%;width:14%;height:20%;"></button>
      </div>
      <div class="rx-map-stats" id="rxMapStats">
        <div class="rx-map-stat"><span class="rx-map-stat-v" id="rxStat1">2.6M+</span><span class="rx-map-stat-k" id="rxStat1K">Pipeline Miles</span></div>
        <div class="rx-map-stat"><span class="rx-map-stat-v" id="rxStat2">48K+</span><span class="rx-map-stat-k" id="rxStat2K">Facilities</span></div>
        <div class="rx-map-stat"><span class="rx-map-stat-v" id="rxStat3">95%</span><span class="rx-map-stat-k" id="rxStat3K">Major Operators</span></div>
      </div>
      <p class="rx-map-desc" id="rxMapDesc">Field-verified crude, natural gas, NGL, and high-voltage transmission networks across U.S., Canadian, and Mexican basins.</p>
      <button type="button" class="rx-map-cta" id="rxMapDemoBtn">Request Regional GIS Sample &rarr;</button>
    </div>
  </div>
</div>
<!-- RX_MAP_DRAWER_END -->
`,
  "js": `(function(S){
S.querySelectorAll('img[src^="/assets/"]').forEach(function(i){var s=i.getAttribute("src");i.style.display="";i.src=s;});

window.__rxWelcomeHtml=S.getElementById('chatMessages').innerHTML;

    /**
     * 1. Generate a crisp dotted-matrix World Map inside #dottedWorldMap SVG
     * Uses normalized continent bounding polygons checked on a clean dot grid.
     */
    (function renderDottedWorldMap() {
      const svg = S.getElementById('dottedWorldMap');
      if (!svg) return;

      // Simplified recognizable continent polygons in 240x130 coordinate space
      const continents = [
        // North America
        [[14,22],[32,14],[62,14],[76,22],[82,32],[68,44],[58,48],[52,60],[44,62],[36,52],[26,42],[18,32]],
        // Greenland
        [[84,8],[98,7],[103,16],[94,24],[85,20]],
        // South America
        [[56,66],[70,66],[82,78],[78,94],[68,114],[60,118],[56,102],[52,82]],
        // Europe
        [[106,18],[126,14],[140,20],[142,34],[128,42],[112,42],[104,34]],
        // Africa
        [[106,46],[126,44],[144,52],[152,66],[144,86],[134,104],[122,102],[114,82],[102,64]],
        // Asia
        [[142,16],[178,14],[212,20],[222,34],[212,50],[194,62],[178,66],[164,58],[150,52],[142,38]],
        // SE Asia / Indonesia
        [[184,70],[204,70],[208,78],[186,78]],
        // Australia
        [[192,84],[216,84],[224,96],[218,110],[198,110],[190,98]]
      ];

      // Key global energy hub coordinates for subtle orange accent dots
      const energyHubs = [
        [44, 42], // Houston / Gulf Coast
        [68, 78], // Brazil
        [116, 28], // North Sea / Europe
        [152, 48], // Middle East
        [196, 44], // East Asia
        [208, 96]  // Australia
      ];

      function pointInPoly(x, y, poly) {
        let inside = false;
        for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
          const xi = poly[i][0], yi = poly[i][1];
          const xj = poly[j][0], yj = poly[j][1];
          const intersect = ((yi > y) !== (yj > y)) &&
            (x < (xj - xi) * (y - yi) / (yj - yi) + xi);
          if (intersect) inside = !inside;
        }
        return inside;
      }

      const ns = 'http://www.w3.org/2000/svg';
      const step = 4.6;
      const frag = document.createDocumentFragment();

      for (let y = 6; y <= 124; y += step) {
        for (let x = 8; x <= 232; x += step) {
          let onLand = false;
          for (let c = 0; c < continents.length; c++) {
            if (pointInPoly(x, y, continents[c])) {
              onLand = true;
              break;
            }
          }
          if (!onLand) continue;

          // Check proximity to an energy hub for orange accent dot
          let isHub = false;
          for (let h = 0; h < energyHubs.length; h++) {
            const dx = x - energyHubs[h][0];
            const dy = y - energyHubs[h][1];
            if (dx * dx + dy * dy < 20) {
              isHub = true;
              break;
            }
          }

          const circle = document.createElementNS(ns, 'circle');
          circle.setAttribute('cx', x.toFixed(1));
          circle.setAttribute('cy', y.toFixed(1));
          circle.setAttribute('r', isHub ? '1.55' : '1.2');
          circle.setAttribute('fill', isHub ? '#F4791F' : '#5C636E');
          if (isHub) circle.setAttribute('opacity', '0.92');
          frag.appendChild(circle);
        }
      }
      svg.appendChild(frag);
    })();

    /**
     * 2. Industry Modal Data & Handlers
     */
    const industryData = {
      upstream: {
        title: 'Upstream — Oil & Gas',
        desc: 'Comprehensive spatial datasets covering global exploration, production basins, well pads, and gathering systems.',
        layers: [
          'Active & Permitted Oil/Gas Wells & Rig Locations',
          'Shale Plays, Producing Basins & Lease Boundaries',
          'Field Gathering Pipelines & Processing Plants',
          'Offshore Platforms, Blocks & Subsea Infrastructure'
        ]
      },
      midstream: {
        title: 'Midstream — Transportation',
        desc: 'Industry-standard pipeline and logistics intelligence across North America and 120+ countries.',
        layers: [
          'Crude Oil, Natural Gas, NGL & Refined Products Pipelines',
          'Compressor Stations, Pump Stations & Interconnects',
          'Rail Terminals, Crude-by-Rail & Barge Docks',
          'Underground Storage Caverns & Tank Farms'
        ]
      },
      downstream: {
        title: 'Downstream — Refining & Marketing',
        desc: 'Detailed facility-level data for refineries, petrochemical complexes, and distribution terminals.',
        layers: [
          'Refineries with CDU Capacity & Ownership Attributes',
          'Petrochemical & Gas-to-Liquids (GTL) Facilities',
          'Bulk Product Terminals & Distribution Racks',
          'LNG Liquefaction & Regasification Terminals'
        ]
      },
      power: {
        title: 'Power & Renewables',
        desc: 'Complete electric grid and clean energy infrastructure intelligence for generation and transmission planning.',
        layers: [
          'High-Voltage Transmission Lines & Substations',
          'Utility-Scale Solar, Wind, Hydro & Geothermal Plants',
          'Battery Energy Storage Systems (BESS)',
          'Hydrogen Hubs & Carbon Capture (CCUS) Corridors'
        ]
      },
      telecom: {
        title: 'Telecommunications Infrastructure',
        desc: 'High-precision fiber, tower, and data center GIS layers powering network expansion and site selection.',
        layers: [
          'Long-Haul & Metro Fiber Optic Routes',
          'Cell Towers, Macro Sites & Microwave Backhaul',
          'Hyperscale & Colocation Data Centers',
          'Submarine Cable Landing Stations'
        ]
      },
      other: {
        title: 'Other Industries',
        desc: 'Cross-sector infrastructure intelligence supporting engineering, finance, government, and logistics teams.',
        layers: [
          'Mining, Minerals & Critical Materials Assets',
          'Water & Industrial Pipeline Networks',
          'Railroads, Ports & Intermodal Freight Corridors',
          'Environmental & Regulatory Overlay Boundaries'
        ]
      }
    };

    function openIndustryModal(key) {
      const data = industryData[key];
      if (!data) return;
      S.getElementById('indModalTitle').textContent = data.title;
      S.getElementById('indModalDesc').textContent = data.desc;
      const list = S.getElementById('indModalList');
      list.innerHTML = data.layers.map(item => \`<li>\${item}</li>\`).join('');
      openModal('industryModal');
    }

    /**
     * 3. Modal & Drawer Controls
     */
    function openModal(id) {
      const el = S.getElementById(id);
      if (el) el.classList.add('open');
    }

    function closeModal(id) {
      const el = S.getElementById(id);
      if (el) el.classList.remove('open');
    }

    function closeModalBackdrop(e, id) {
      if (e.target.id === id) closeModal(id);
    }

    function toggleMobileDrawer() {
      S.getElementById('mobileDrawer').classList.toggle('open');
    }

    function handleTrialSubmit(e) {
      e.preventDefault();
      S.getElementById('trialFeedback').style.display = 'block';
      e.target.reset();
    }

    function handleLoginSubmit(e) {
      e.preventDefault();
      S.getElementById('loginFeedback').style.display = 'block';
    }

    /**
     * 4. Interactive Rextag Assistant Chat Widget
     */
    function toggleChatPanel() {
      S.getElementById('chatPanel').classList.toggle('open');
    }

    function appendChatMessage(text, sender) {
      const container = S.getElementById('chatMessages');
      const div = document.createElement('div');
      div.className = \`chat-msg \${sender}\`;
      div.textContent = text;
      container.appendChild(div);
      container.scrollTop = container.scrollHeight;
    }

    function getBotReply(msg) {
      const q = msg.toLowerCase();
      if (q.includes('pipeline') || q.includes('coverage')) {
        return 'Rextag maintains millions of verified pipeline, facility, and grid records spanning 120+ countries, updated continuously.';
      }
      if (q.includes('price') || q.includes('pricing') || q.includes('trial')) {
        return 'We offer flexible enterprise licenses and a 14-day Free Trial of Energy DataLink. Click "Free Trial" in the top bar to get started!';
      }
      if (q.includes('gis') || q.includes('dataset')) {
        return 'Our GIS layers cover Upstream, Midstream, Downstream, Power & Renewables, and Telecom in Shapefile, Geodatabase, GeoJSON, and API formats.';
      }
      return 'Thanks for reaching out! You can call our data specialists directly at (281) 938-9721 or start a Free Trial for instant access.';
    }

    function sendQuickChat(text) {
      appendChatMessage(text, 'user');
      setTimeout(() => appendChatMessage(getBotReply(text), 'bot'), 350);
    }

    function handleChatSubmit(e) {
      e.preventDefault();
      const input = S.getElementById('chatInput');
      const val = input.value.trim();
      if (!val) return;
      input.value = '';
      sendQuickChat(val);
    }

    // Close modals with Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        ['trialModal', 'demoModal', 'loginModal', 'industryModal'].forEach(closeModal);
        S.getElementById('chatPanel').classList.remove('open');
        S.getElementById('mobileDrawer').classList.remove('open');
      }
    });
  
if(typeof appendChatMessage==='function')window.appendChatMessage=appendChatMessage;
if(typeof closeModal==='function')window.closeModal=closeModal;
if(typeof closeModalBackdrop==='function')window.closeModalBackdrop=closeModalBackdrop;
if(typeof getBotReply==='function')window.getBotReply=getBotReply;
if(typeof handleChatSubmit==='function')window.handleChatSubmit=handleChatSubmit;
if(typeof handleLoginSubmit==='function')window.handleLoginSubmit=handleLoginSubmit;
if(typeof handleTrialSubmit==='function')window.handleTrialSubmit=handleTrialSubmit;
if(typeof openIndustryModal==='function')window.openIndustryModal=openIndustryModal;
if(typeof openModal==='function')window.openModal=openModal;
if(typeof pointInPoly==='function')window.pointInPoly=pointInPoly;
if(typeof renderDottedWorldMap==='function')window.renderDottedWorldMap=renderDottedWorldMap;
if(typeof sendQuickChat==='function')window.sendQuickChat=sendQuickChat;
if(typeof toggleChatPanel==='function')window.toggleChatPanel=toggleChatPanel;
if(typeof toggleMobileDrawer==='function')window.toggleMobileDrawer=toggleMobileDrawer;
window.resetChat=function(){const m=S.getElementById('chatMessages');if(m){m.innerHTML='<div class="chat-welcome"><div class="chat-welcome-title">Welcome &#128075;</div><div class="chat-welcome-sub">How can we help you explore Rextag energy data today?</div></div>';}};


/* RX_MAP_JS_START */
(function initInteractiveWorldMap() {
  const REGIONS = {
    na: {
      title: 'North America',
      sub: 'Permian · Appalachian · Gulf Coast',
      stats: [['2.6M+', 'Pipeline Miles'], ['48K+', 'Facilities'], ['95%', 'Major Operators']],
      desc: 'Field-verified crude, natural gas, NGL, and high-voltage transmission networks across U.S., Canadian, and Mexican basins.'
    },
    sa: {
      title: 'South America',
      sub: 'Pre-Salt · Vaca Muerta · Guyana',
      stats: [['142K', 'Pipeline Miles'], ['4.8K', 'Assets'], ['14', 'Countries']],
      desc: 'Offshore pre-salt blocks, LNG export corridors, refineries, and regional natural gas trunklines across Latin America.'
    },
    eu: {
      title: 'Europe & North Sea',
      sub: 'North Sea · Baltic · Continental Grid',
      stats: [['390K', 'Pipeline Miles'], ['11.2K', 'Substations'], ['34', 'Countries']],
      desc: 'Subsea interconnectors, regasification terminals, offshore wind arrays, and high-voltage cross-border transmission.'
    },
    mea: {
      title: 'Middle East & Africa',
      sub: 'Arabian Basin · East Med · West Africa',
      stats: [['285K', 'Pipeline Miles'], ['9.4K', 'Facilities'], ['41', 'Countries']],
      desc: 'Major upstream producing fields, export terminals, petrochemical complexes, and trans-continental pipeline corridors.'
    },
    ap: {
      title: 'Asia-Pacific',
      sub: 'East China Sea · SE Asia · India',
      stats: [['410K', 'Pipeline Miles'], ['14.6K', 'Facilities'], ['22', 'Countries']],
      desc: 'High-growth LNG import terminals, refining hubs, industrial power grids, and subsea energy infrastructure.'
    },
    au: {
      title: 'Australia & LNG',
      sub: 'NW Shelf · Gladstone · Cooper Basin',
      stats: [['64K', 'Pipeline Miles'], ['2.1K', 'Facilities'], ['10', 'LNG Trains']],
      desc: 'Liquefaction hubs, coal seam gas gathering networks, offshore platforms, and utility-scale renewable zones.'
    }
  };

  const wrap = S.querySelector('.world-map-wrap');
  const miniTip = S.getElementById('rxMiniMapTip');
  const stageTip = S.getElementById('rxStageMapTip');
  const drawer = S.getElementById('rxMapDrawer');
  const backdrop = S.getElementById('rxMapBackdrop');
  const closeBtn = S.getElementById('rxMapClose');
  const titleEl = S.getElementById('rxMapCardTitle');
  const subEl = S.getElementById('rxMapCardSub');
  const descEl = S.getElementById('rxMapDesc');
  const demoBtn = S.getElementById('rxMapDemoBtn');
  if (!wrap || !drawer) return;

  function setRegion(key) {
    const r = REGIONS[key] || REGIONS.na;
    titleEl.textContent = r.title;
    subEl.textContent = r.sub;
    descEl.textContent = r.desc;
    r.stats.forEach((st, idx) => {
      const v = S.getElementById('rxStat' + (idx + 1));
      const k = S.getElementById('rxStat' + (idx + 1) + 'K');
      if (v) v.textContent = st[0];
      if (k) k.textContent = st[1];
    });
    drawer.querySelectorAll('.rx-map-zone').forEach(z => {
      z.classList.toggle('is-active', z.getAttribute('data-region') === key);
    });
  }

  function openDrawer(key) {
    setRegion(key || 'na');
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
  }

  function closeDrawer() {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
  }

  function bindZones(container, tipEl, onSelect) {
    container.querySelectorAll('.rx-map-zone').forEach(btn => {
      const key = btn.getAttribute('data-region');
      btn.addEventListener('mouseenter', () => {
        if (tipEl && REGIONS[key]) {
          tipEl.textContent = REGIONS[key].title;
          tipEl.classList.add('show');
        }
      });
      btn.addEventListener('mouseleave', () => {
        if (tipEl) tipEl.classList.remove('show');
      });
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        onSelect(key);
      });
    });
  }

  bindZones(wrap, miniTip, (key) => openDrawer(key));
  bindZones(drawer, stageTip, (key) => setRegion(key));

  wrap.addEventListener('click', () => openDrawer('na'));
  if (backdrop) backdrop.addEventListener('click', closeDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (demoBtn) demoBtn.addEventListener('click', () => {
    closeDrawer();
    const dm = S.getElementById('demoModal');
    if (dm) dm.classList.add('open');
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) closeDrawer();
  });
})();
/* RX_MAP_JS_END */



/* RX_RESEARCH_SECTIONS_JS_START */
(function initResearchSections() {
  // A. Vertical Scroll -> Smooth Left-to-Right Horizontal Glide on #industries
  const stage = S.getElementById('industries');
  const track = S.getElementById('rxIndTrack');
  const fill  = S.getElementById('rxIndFill');
  const count = S.getElementById('rxIndCount');
  const prevB = S.getElementById('rxIndPrev');
  const nextB = S.getElementById('rxIndNext');
  let manualOffset = 0;

  function updateHScroll() {
    if (!stage || !track) return;
    const rect = stage.getBoundingClientRect();
    const scrollable = Math.max(stage.offsetHeight - window.innerHeight, 1);
    const rawP = Math.max(0, Math.min(1, (-rect.top + 68) / scrollable));
    const maxShift = Math.max(track.scrollWidth - window.innerWidth + 48, 0);
    const p = Math.max(0, Math.min(1, rawP + manualOffset));
    const tx = -(p * maxShift);
    track.style.transform = 'translate3d(' + tx.toFixed(1) + 'px, 0, 0)';
    const vw = window.innerWidth, midX = vw * 0.5;
    track.querySelectorAll('.rx-glass-card').forEach(card => {
      const r = card.getBoundingClientRect();
      const cx = r.left + r.width * 0.5;
      const d = Math.max(-1.4, Math.min(1.4, (cx - midX) / (vw * 0.45)));
      const rotY = (-d * 24).toFixed(2);
      const tz = (-Math.abs(d) * 70).toFixed(1);
      const sc = (1 - Math.abs(d) * 0.08).toFixed(3);
      card.style.transform = 'perspective(1100px) rotateY(' + rotY + 'deg) translateZ(' + tz + 'px) scale(' + sc + ')';
    });
    if (fill) fill.style.width = (16 + p * 84).toFixed(1) + '%';
    if (count) {
      const idx = Math.min(6, Math.max(1, Math.round(1 + p * 5)));
      count.textContent = '0' + idx + ' / 06';
    }
  }

  if (prevB) prevB.addEventListener('click', () => { manualOffset = Math.max(-0.5, manualOffset - 0.22); updateHScroll(); });
  if (nextB) nextB.addEventListener('click', () => { manualOffset = Math.min(0.5, manualOffset + 0.22); updateHScroll(); });
  window.addEventListener('scroll', updateHScroll, { passive: true });
  window.addEventListener('resize', updateHScroll);
  setTimeout(updateHScroll, 150);

  // B. Filterable 8 Core Datasets
  const pills = S.querySelectorAll('.rx-filter-pill');
  const rows  = S.querySelectorAll('.rx-ds-row');
  pills.forEach(btn => {
    btn.addEventListener('click', () => {
      const f = btn.getAttribute('data-ds-filter');
      pills.forEach(b => b.classList.toggle('is-active', b === btn));
      rows.forEach(r => {
        const c = r.getAttribute('data-cat');
        r.classList.toggle('is-hidden', f !== 'all' && c !== f);
      });
    });
  });
})();
/* RX_RESEARCH_SECTIONS_JS_END */



/* RX_FINAL_POLISH_JS_START */
(function initLayersAndLoop() {
  const btns = S.querySelectorAll('.rx-layer-btn');
  const plates = S.querySelectorAll('.rx-iso-plate');
  function setLayer(idx) {
    btns.forEach(b => b.classList.toggle('is-active', b.getAttribute('data-layer') === idx));
    plates.forEach(p => p.classList.toggle('is-active', p.getAttribute('data-layer') === idx));
  }
  btns.forEach(b => {
    b.addEventListener('mouseenter', () => setLayer(b.getAttribute('data-layer')));
    b.addEventListener('click', () => setLayer(b.getAttribute('data-layer')));
  });
  plates.forEach(p => {
    p.addEventListener('mouseenter', () => setLayer(p.getAttribute('data-layer')));
    p.addEventListener('click', () => setLayer(p.getAttribute('data-layer')));
  });

  const loopBtn = S.getElementById('rxLoopTop');
  if (loopBtn) {
    loopBtn.addEventListener('click', () => {
      if (window.__lenis && typeof window.__lenis.scrollTo === 'function') {
        window.__lenis.scrollTo(0, { duration: 1.8 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }
})();
/* RX_FINAL_POLISH_JS_END */



/* RX_MASTER_2026_JS_START */
(function initMaster2026() {
  // 1. Keep .floating-card tucked cleanly out of sight while frosted glass map drawer is open
  const drawer = S.getElementById('rxMapDrawer');
  const fCard  = S.querySelector('.floating-card');
  if (drawer && fCard) {
    const syncCard = () => {
      const open = drawer.classList.contains('open');
      fCard.style.opacity = open ? '0' : '1';
      fCard.style.pointerEvents = open ? 'none' : 'auto';
    };
    new MutationObserver(syncCard).observe(drawer, { attributes: true, attributeFilter: ['class'] });
  }

  // 2. Mount standalone 3D Curved WebGL Edge-Blur Marquee iframe (assets/marquee_industries.html)
  const mFrame = S.getElementById('rxMarqueeFrame');
  if (mFrame) {
    mFrame.src = new URL('assets/marquee_industries.html', window.location.href).href;
    let lastSY = window.scrollY;
    window.addEventListener('scroll', () => {
      const dy = window.scrollY - lastSY; lastSY = window.scrollY;
      const b = mFrame.getBoundingClientRect();
      if (b.top < window.innerHeight && b.bottom > 0 && mFrame.contentWindow) {
        try { mFrame.contentWindow.postMessage({ type: 'RX_SCROLL_DELTA', dy }, '*'); } catch (_) {}
      }
    }, { passive: true });
    window.addEventListener('message', ev => {
      if (ev.data && ev.data.type === 'RX_OPEN_INDUSTRY' && typeof openIndustryModal === 'function') {
        openIndustryModal(ev.data.id);
      }
      if (ev.data && ev.data.type === 'RX_MARQUEE_READY' && mFrame.contentWindow) {
        const keys = ['/assets/images/rextag/ind-upstream.webp','/assets/images/rextag/ind-midstream.webp','/assets/images/rextag/ind-downstream.webp','/assets/images/rextag/ind-power.webp','/assets/images/rextag/ind-telecom.webp','/assets/images/rextag/ind-other.webp','/assets/images/rextag/hero-refinery.webp','/assets/images/rextag/world-map.webp'];
        const imgs = keys.map(k => { const im = new Image(); im.src = k; return im.src; });
        try { mFrame.contentWindow.postMessage({ type: 'RX_MARQUEE_IMGS', imgs }, '*'); } catch (_) {}
      }
    });
  }
  const rFrame = S.getElementById('rxRigFrame');
  if (rFrame) {
    rFrame.src = new URL('assets/rig_disassembly.html', window.location.href).href;
    window.addEventListener('message', ev => {
      if (ev.data && ev.data.type === 'RX_RIG_READY' && rFrame.contentWindow) {
        const envImg = new Image(); envImg.src = '/assets/textures/pbr/env_workshop.jpg';
        fetch('/assets/models/oil-well-opt.glb').then(r => r.arrayBuffer()).then(buf => {
          try { rFrame.contentWindow.postMessage({ type: 'RX_RIG_GLB', buf, env: envImg.src }, '*', [buf]); } catch (_) {}
        }).catch(() => {});
      }
    });
    const sendRigScroll = () => {
      if (!rFrame.contentWindow) return;
      const b = rFrame.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (window.innerHeight * 0.65 - b.top) / Math.max(1, b.height)));
      try { rFrame.contentWindow.postMessage({ type: 'RX_RIG_SCROLL', p }, '*'); } catch (_) {}
    };
    window.addEventListener('scroll', sendRigScroll, { passive: true });
  }

  // 3. Anti-scroll-trap bridge: never get stuck inside standalone iframes during fast scrolling
  const rxFrames = [mFrame, rFrame].filter(Boolean);
  if (rxFrames.length) {
    let scrollShieldTimer = 0;
    const engageScrollShield = () => {
      rxFrames.forEach(f => { f.style.pointerEvents = 'none'; });
      clearTimeout(scrollShieldTimer);
      scrollShieldTimer = setTimeout(() => {
        rxFrames.forEach(f => { f.style.pointerEvents = 'auto'; });
      }, 140);
    };
    window.addEventListener('wheel', engageScrollShield, { passive: true });
    window.addEventListener('message', ev => {
      if (ev.data && ev.data.type === 'RX_IFRAME_WHEEL') {
        engageScrollShield();
        const dy = Number(ev.data.deltaY) || 0;
        const dx = Number(ev.data.deltaX) || 0;
        if (window.__lenis) {
          try {
            window.dispatchEvent(new WheelEvent('wheel', { deltaY: dy, deltaX: dx, deltaMode: 0, bubbles: true, cancelable: true }));
          } catch (_) {
            window.scrollBy(0, dy);
          }
        } else {
          window.scrollBy(0, dy);
        }
      }
    });
  }
})();
/* RX_MASTER_2026_JS_END */

})(window.__rxSiteShadow);`
};
