const Privacy = () => {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Privacy Policy</h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto prose prose-lg">
            <p className="text-muted-foreground">Last updated: March 2025</p>

            <h2>Introduction</h2>
            <p>
              Senska Jean O'Donnell ("I", "me", or "my") respects your privacy and is committed to 
              protecting your personal information. This Privacy Policy explains how I collect, use, 
              and safeguard your information when you visit my website or engage with my services.
            </p>

            <h2>Information I Collect</h2>
            <p>I may collect the following types of information:</p>
            <ul>
              <li>
                <strong>Personal Information:</strong> Name, email address, company/organization name, 
                and any other information you provide through contact forms or consultations.
              </li>
              <li>
                <strong>Usage Data:</strong> Information about how you interact with my website, 
                including IP address, browser type, and pages visited.
              </li>
            </ul>

            <h2>How I Use Your Information</h2>
            <p>I use the information I collect to:</p>
            <ul>
              <li>Respond to your inquiries and provide requested services</li>
              <li>Send you updates, newsletters, and relevant information (with your consent)</li>
              <li>Improve my website and services</li>
              <li>Comply with legal obligations</li>
            </ul>

            <h2>Information Sharing</h2>
            <p>
              I do not sell, trade, or rent your personal information to third parties. I may share 
              your information only in the following circumstances:
            </p>
            <ul>
              <li>With service providers who assist in operating my website or conducting my business</li>
              <li>When required by law or to protect my rights</li>
              <li>With your explicit consent</li>
            </ul>

            <h2>Data Security</h2>
            <p>
              I implement appropriate security measures to protect your personal information. However, 
              no method of transmission over the internet is 100% secure, and I cannot guarantee absolute security.
            </p>

            <h2>Your Rights</h2>
            <p>You have the right to:</p>
            <ul>
              <li>Access the personal information I hold about you</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your personal information</li>
              <li>Opt-out of marketing communications</li>
            </ul>

            <h2>Cookies</h2>
            <p>
              My website may use cookies to enhance your experience. You can choose to disable cookies 
              through your browser settings, though this may affect website functionality.
            </p>

            <h2>Third-Party Links</h2>
            <p>
              My website may contain links to third-party websites. I am not responsible for the privacy 
              practices of these external sites.
            </p>

            <h2>Changes to This Policy</h2>
            <p>
              I may update this Privacy Policy from time to time. Any changes will be posted on this page 
              with an updated revision date.
            </p>

            <h2>Contact Me</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact me at:{" "}
              <a href="mailto:self@senska.onmy.cloud" className="text-primary hover:underline">
                self@senska.onmy.cloud
              </a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Privacy;
