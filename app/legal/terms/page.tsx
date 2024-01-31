import React from 'react';
import './style.css'; // Import the CSS file for styling

const TermsOfService = () => (
  <div className="terms-container">
    <h1><strong style={{fontSize: '28px', marginBottom:'10px'}}>Terms of Service</strong></h1>

    <p>
      Welcome to 700 Tools. By using our website and services, you agree to comply with and be bound by the following terms and conditions of use. Please review these terms carefully. If you do not agree to these terms, you should not use our Services.
    </p>

    <section>
      <h2><strong>1. Acceptance of Terms</strong></h2>
      <p>
        By accessing or using the Services, you agree to be bound by these Terms of Service and any additional terms and conditions that may apply to specific features of the Services.
      </p>
    </section>

    <section>
      <h2><strong>2. Use of Services</strong></h2>
      <p>
        You agree to use the Services for lawful purposes only and in a manner consistent with all applicable laws and regulations.
      </p>
    </section>

    <section>
      <h2><strong>3. User Accounts</strong></h2>
      <p>
        In order to access certain features of the Services, you may be required to create a user account. You are responsible for maintaining the confidentiality of your account information.
      </p>
    </section>

    <section>
      <h2><strong>4. User Submissions</strong></h2>
      <p>
        Users may submit content, including tools and product information, for showcase on the Services. By submitting content, you grant us a non-exclusive, worldwide, revocable license to display, reproduce, and distribute the content solely for the purpose of operating and improving the Services.
      </p>
      <p>
        We reserve the right to review, accept, reject, or remove any content submitted by users, at our discretion and without prior notice.
      </p>
    </section>

    <section>
      <h2><strong>5. Prohibited Activities</strong></h2>
      <p>
        You agree not to engage in any activities that may disrupt or interfere with the proper functioning of the Services or violate these Terms of Service.
      </p>
    </section>

    <section>
      <h2><strong>6. Intellectual Property</strong></h2>
      <p>
        700 Tools acts as a platform for showcasing tools and products developed by third-party founders. All content and materials available on the Services, including but not limited to text, graphics, logos, icons, images, and software, belong to the respective founders or licensors and are protected by applicable intellectual property laws.
      </p>
      <p>
        700 Tools does not claim ownership of the showcased tools or their intellectual property. Each founder is responsible for their own tool and associated intellectual property rights.
      </p>
      <p>
        If you believe that any content on the platform infringes on intellectual property rights, please contact the respective founder directly. We encourage founders to showcase their tools while respecting the intellectual property of others.
      </p>
    </section>

    <section>
      <h2><strong>7. Privacy</strong></h2>
      <p>
        Your use of the Services is also governed by our Privacy Policy. By using the Services, you consent to the terms of our Privacy Policy.
      </p>
    </section>

    <section>
      <h2><strong>8. Limitation of Liability</strong></h2>
      <p>
        To the fullest extent permitted by applicable law, 700 Tools and its affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues.
      </p>
    </section>

    <section>
      <h2><strong>9. Termination</strong></h2>
      <p>
        We reserve the right to terminate or suspend your account and access to the Services, with or without cause, at any time and without notice. Termination may occur, specifically if a user has posted content that goes against our policy and rules. We will take appropriate action to maintain the integrity of our platform and uphold our community standards.
      </p>
    </section>

    <section>
      <h2><strong>10. Changes to Terms</strong></h2>
      <p>
        We may update or modify these Terms of Service at any time. The date of the last update will be indicated at the beginning of this document.
      </p>
    </section>

    <section>
      <h2><strong>11. Contact Us</strong></h2>
      <p>
        If you have any questions about these Terms of Service, please contact us at support@700.tools.
      </p>
    </section>
    
    <p>
    By using our Services, you agree to comply with these Terms of Service.
    </p>
  </div>
);

const FullTermsOfServicePage = () => {
  return <TermsOfService />;
};

export default FullTermsOfServicePage;
