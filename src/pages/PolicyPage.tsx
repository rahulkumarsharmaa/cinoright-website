import { useParams, Link } from 'react-router-dom';
import { FileText, Calendar, ArrowLeft } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

interface PolicyContent {
  title: string;
  lastUpdated: string;
  content: string;
}

const policies: Record<string, PolicyContent> = {
  terms: {
    title: 'Terms & Conditions',
    lastUpdated: 'June 05, 2026',
    content: `
      <h2>1. Acceptance of Terms</h2>
      <p>By accessing or using the services provided by <strong>Cinoright Software Pvt. Ltd.</strong> ("Cinoright", "we", "us", or "our"), you ("User", "Retailer", "Agent") agree to be legally bound by these Terms & Conditions. If you do not agree with any part of these terms, please discontinue use of the platform immediately.</p>

      <h2>2. Eligibility</h2>
      <p>To use our services, you must be at least 18 years of age, possess a valid Aadhaar-linked mobile number and PAN card, and complete the mandatory KYC verification process. Entities onboarded must be duly registered business operators or authorized retailers.</p>

      <h2>3. Services Offered</h2>
      <p>Cinoright provides B2B fintech services including but not limited to: AEPS (Aadhaar-Enabled Payment System) transactions, BBPS (Bharat Bill Payment System) utility bill payments, Domestic Money Transfer (DMT), Micro-ATM services, PAN Card services, and custom software solutions for financial enterprises.</p>

      <h2>4. User Responsibilities</h2>
      <p>Users are solely responsible for ensuring the accuracy of all transaction details entered on the platform. Cinoright shall not be held liable for any monetary loss arising from incorrect beneficiary details, wrong Aadhaar seeding, or unauthorized credential usage. Users must protect their login credentials and not share them with any third party.</p>

      <h2>5. Prohibited Activities</h2>
      <p>Users must not use the platform for any fraudulent, unlawful, or unauthorized purpose. Reverse engineering, unauthorized scraping, and misuse of APIs are strictly prohibited. Violations will result in immediate account suspension and may be reported to regulatory authorities including RBI and UIDAI.</p>

      <h2>6. Intellectual Property</h2>
      <p>All software, logos, content, and technology used on the Cinoright platform are the exclusive intellectual property of Cinoright Software Pvt. Ltd. Unauthorized reproduction or distribution is strictly prohibited.</p>

      <h2>7. Amendments</h2>
      <p>Cinoright reserves the right to modify these Terms & Conditions at any time without prior notice. Continued use of the platform after any changes constitutes your acceptance of the updated terms.</p>

      <h2>8. Governing Law</h2>
      <p>These terms shall be governed by and construed in accordance with the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts in Indore, Madhya Pradesh.</p>

      <p>For queries, contact us at <strong>cinorightsoftware@gmail.com</strong> or call <strong>+91 7678810714</strong>.</p>
    `,
  },
  privacy: {
    title: 'Privacy Policy',
    lastUpdated: 'June 05, 2026',
    content: `
      <h2>1. Introduction</h2>
      <p><strong>Cinoright Software Pvt. Ltd.</strong> is committed to protecting the privacy and personal data of all users who access our B2B fintech platform. This Privacy Policy outlines how we collect, process, store, and safeguard your information in compliance with applicable Indian data protection laws and regulatory guidelines issued by UIDAI, RBI, and NPCI.</p>

      <h2>2. Information We Collect</h2>
      <p>We may collect the following categories of personal information: full name, mobile number, email address, Aadhaar number (masked/encrypted as per UIDAI guidelines), PAN card number, bank account details, business address, transaction history, and device or IP data for security audit purposes. This information is collected at the time of onboarding and during regular platform usage.</p>

      <h2>3. How We Use Your Information</h2>
      <p>The data we collect is used exclusively to: verify your identity via KYC processes, process and reconcile financial transactions, provide customer support, comply with regulatory reporting obligations, improve platform functionality, and communicate important service updates. We do not use your data for third-party marketing purposes.</p>

      <h2>4. Data Sharing</h2>
      <p>We do not sell, rent, or trade your personal information. Data may be shared only with: banking partners and payment networks (NPCI, IMPS, BBPS) strictly for transaction processing, government agencies or regulators when legally required, and internal teams operating on a need-to-know basis under confidentiality obligations.</p>

      <h2>5. Data Security</h2>
      <p>Cinoright uses industry-standard AES-256 encryption, TLS/SSL protocols, and role-based access control to protect all stored and transmitted data. Our servers are hosted in secure, audited data centers. Regular penetration testing and security audits are conducted to minimize risks.</p>

      <h2>6. Data Retention</h2>
      <p>Transaction and personal data is retained as required by applicable laws and RBI compliance guidelines — typically for a minimum of 5 years from the date of the last transaction. Upon account termination, non-mandatory personal data is deleted within 90 days.</p>

      <h2>7. Your Rights</h2>
      <p>You have the right to access, correct, or request deletion of your personal data by contacting us. Requests are processed within 30 working days, subject to regulatory retention obligations.</p>

      <h2>8. Cookies</h2>
      <p>Our web platform uses essential cookies for session management and security. No third-party tracking cookies are deployed. You may disable cookies via your browser settings, although this may limit certain platform functionalities.</p>

      <p>For privacy-related queries, email us at <strong>cinorightsoftware@gmail.com</strong>.</p>
    `,
  },
  refund: {
    title: 'Refund & Cancellation Policy',
    lastUpdated: 'June 05, 2026',
    content: `
      <h2>1. Overview</h2>
      <p><strong>Cinoright Software Pvt. Ltd.</strong> is committed to ensuring transparent and fair handling of refunds and cancellations for all transactions processed through our B2B fintech platform. Please read this policy carefully before initiating any transaction or service request.</p>

      <h2>2. Successful Transactions</h2>
      <p>All successfully completed transactions — including AEPS withdrawals, BBPS utility bill payments, and DMT money transfers — are final and non-reversible once confirmed by the respective banking network, payment gateway, or biller. Cinoright does not offer refunds for successfully processed transactions.</p>

      <h2>3. Failed Transactions</h2>
      <p>In cases where a transaction fails due to a technical error, network timeout, or system outage, and the customer's account has been debited but the transaction has not been completed or reversed, the following process applies:</p>
      <ul>
        <li>A formal dispute must be raised by the agent or retailer within <strong>48 hours</strong> of the failed transaction.</li>
        <li>Cinoright will initiate a reconciliation check with the relevant banking or payment partner within <strong>3 working days</strong>.</li>
        <li>Confirmed failed transaction refunds will be credited to the initiating agent's registered wallet within <strong>5–7 working days</strong> from the date of confirmation.</li>
      </ul>

      <h2>4. Duplicate Transactions</h2>
      <p>If a transaction is accidentally processed twice for the same customer request, the duplicate transaction amount will be refunded to the agent's wallet within <strong>5–7 working days</strong>, subject to verification and bank reconciliation. Duplicate transaction disputes must be raised within <strong>24 hours</strong>.</p>

      <h2>5. Service Cancellations</h2>
      <p>Agents or distributors wishing to cancel their subscription or service agreement with Cinoright must submit a written cancellation request to <strong>cinorightsoftware@gmail.com</strong> with at least <strong>30 days' notice</strong>. Wallet balances remaining at the time of cancellation will be settled after deducting applicable outstanding dues and processing charges.</p>

      <h2>6. Commission & Settlement</h2>
      <p>Agent commissions earned on completed transactions are credited to the agent's Cinoright wallet on a <strong>T+1 basis</strong> (next business day). All KYC and compliance requirements must be fulfilled for settlement processing. Disputes related to commission credits must be reported within <strong>72 hours</strong> of the expected settlement date.</p>

      <h2>7. Non-Refundable Cases</h2>
      <p>Refunds will not be processed in the following scenarios: transactions that are successfully completed and confirmed by the banking network, customer-side errors such as incorrect beneficiary details or wrong Aadhaar numbers, delays caused by the customer's bank or third-party networks beyond Cinoright's control, or transactions flagged for fraud investigation.</p>

      <h2>8. Contact for Refunds</h2>
      <p>To raise a refund or cancellation request, please contact our support team at <strong>cinorightsoftware@gmail.com</strong> or call <strong>+91 7678810714</strong> during business hours (Mon–Sat, 9:00 AM – 6:00 PM IST). Please keep your transaction reference number and registered mobile number ready for faster resolution.</p>
    `,
  },
};

export default function PolicyPage() {
  const { type } = useParams<{ type: string }>();

  const policy = type ? policies[type] : null;

  if (!policy) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-black text-slate-900">Page Not Found</h1>
          <p className="text-slate-500 text-sm">The policy document you're looking for doesn't exist.</p>
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-brand-primary hover:underline">
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-16 md:py-20 font-sans text-slate-800 selection:bg-brand-primary/10 selection:text-brand-primary">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">

        {/* Back Link */}
        <div className="mb-8 flex justify-start">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-brand-primary transition-colors cursor-pointer group"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to Home
          </Link>
        </div>

        {/* Main Paper Card */}
        <div className="bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden flex flex-col">

          {/* Header Section */}
          <ScrollReveal direction="down-from-top" delay={50}>
            <div className="border-b border-slate-100 px-8 py-8 md:px-12 md:py-10 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-50/50 text-left">
              <div className="flex items-center gap-4">
                <div className="p-3.5 rounded-2xl bg-brand-primary/10 text-brand-primary shrink-0">
                  <FileText className="h-6 w-6" />
                </div>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
                    {policy.title}
                  </h1>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1.5 mt-1">
                    <Calendar className="h-3.5 w-3.5 text-slate-400" />
                    Last Updated: {policy.lastUpdated}
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Body Section */}
          <ScrollReveal direction="up-from-bottom" delay={150}>
            <div className="p-8 md:p-12">
              <div
                className="prose prose-slate max-w-none text-left text-sm md:text-base text-slate-700 leading-relaxed font-medium space-y-6 prose-h2:text-slate-900 prose-h2:font-extrabold prose-h2:text-lg prose-h2:mt-8 prose-h2:mb-3 prose-p:text-slate-600 prose-li:text-slate-600 prose-strong:text-slate-900"
                dangerouslySetInnerHTML={{ __html: policy.content }}
              />
            </div>
          </ScrollReveal>

        </div>

      </div>
    </div>
  );
}
