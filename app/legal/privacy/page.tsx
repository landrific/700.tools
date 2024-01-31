import React from 'react';
import './style.css'; // Import the CSS file for styling

const PrivacyPolicy = () => (
  <div className="privacy-container">
    <h1><strong style={{fontSize: '28px', marginBottom:'10px'}}>Privacy Policy</strong></h1>

    <p>
      Welcome to 700 tools. Your privacy is important to us. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our services.
    </p>

    <section>
      <h2><strong>1. Information We Collect</strong></h2>
      <p>
        <strong>Contact Information:</strong> We collect limited contact information, specifically email addresses and full names, provided voluntarily by users for the purpose of contacting us or seeking assistance.
      </p>
      <p>
        <strong>Product Information:</strong> In certain instances, we may collect the product name associated with user submissions for showcase or assistance purposes.
      </p>
    </section>

    <section>
      <h2><strong>2. How We Use Your Information</strong></h2>
      <p>
        We use the collected information for specific purposes, including:
      </p>
      <ul>
        <li><strong>Contact and Assistance:</strong> To respond to inquiries, provide assistance, and address user concerns related to our Services.</li>
      </ul>
    </section>

    <section>
      <h2><strong>3. Information Sharing</strong></h2>
      <p>
        We do not sell, trade, or otherwise transfer your personal information to outside parties. We use this information solely for communication and assistance purposes.
      </p>
    </section>

    <section>
      <h2><strong>4. Security</strong></h2>
      <p>
        We implement security measures to protect the limited personal information we collect. However, no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
      </p>
    </section>

    <section>
      <h2><strong>5. Cookies</strong></h2>
      <p>
        We may use cookies to enhance your experience on our website. You can set your browser to refuse all or some browser cookies, but this may affect functionality.
      </p>
    </section>

    <section>
      <h2><strong>6. Your Choices</strong></h2>
      <p>
        You can control certain data processing activities. Contact us if you wish to access, correct, or delete your limited personal information.
      </p>
    </section>

    <section>
      <h2><strong>7. Changes to This Policy</strong></h2>
      <p>
        We may update this Privacy Policy periodically. We will notify you of any changes by posting the updated policy on our website.
      </p>
    </section>

    <section>
      <h2><strong>8. Contact Us</strong></h2>
      <p>
        If you have any questions about this Privacy Policy, please contact us at support@700.tools.
      </p>
    </section>

    <p>
      By using our Services, you agree to the terms of this Privacy Policy.
    </p>
  </div>
);

const FullPrivacyPolicyPage = () => {
  return <PrivacyPolicy />;
};

export default FullPrivacyPolicyPage;
