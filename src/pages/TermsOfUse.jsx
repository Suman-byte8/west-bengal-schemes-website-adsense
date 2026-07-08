import { Link } from "react-router-dom";
import SEO from "../components/SEO";

export default function TermsOfUse() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-12 md:py-16">
      <SEO title="Terms of Use" canonical="/terms-of-use" />

      <div className="space-y-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-600 mb-3">Terms and Conditions</div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">Terms of Use</h1>
          <p className="mt-3 text-sm text-slate-600 leading-relaxed">
            Last Updated: 08 July 2026
          </p>
          <p className="mt-4 text-sm text-slate-600 leading-relaxed">
            Welcome to <strong>SchemeBangla</strong>. These Terms and Conditions govern your use of <strong>schemebangla.com</strong>.
          </p>
          <p className="mt-4 text-sm text-slate-600 leading-relaxed">
            By accessing or using this website, you agree to follow these Terms. If you do not agree, please stop using the website.
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm space-y-6">
          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">1. Nature of the Website</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              SchemeBangla is an independent informational website that publishes details about government schemes, public welfare programs, eligibility criteria, documents required, application links, and related updates.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              SchemeBangla is <strong>not</strong> an official government website, a government department, a scheme implementing agency, an application processing center, a government-authorized agent, or a platform for submitting official scheme applications.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              We only provide information for reference and awareness purposes.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">2. No Government Affiliation</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              SchemeBangla is not affiliated with, endorsed by, sponsored by, or officially connected with the Government of West Bengal, Government of India, or any government department.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              All government names, scheme names, logos, department names, and official portal links belong to their respective government authorities and are used only for informational reference.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">3. Information Accuracy</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We try to provide accurate and updated information. However, government scheme details may change at any time.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              We do not guarantee that all information on the website is always complete, latest, error-free, or suitable for every user.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Before applying for any scheme, users must verify all details from the official government website, notification, department office, or authorized public service center.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">4. No Professional or Legal Advice</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              The content on SchemeBangla is for general information only. It should not be treated as legal, financial, professional, or government advice.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Users should consult official government sources or qualified professionals before making decisions based on scheme-related information.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">5. User Responsibility</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              By using SchemeBangla, you agree that:</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 list-disc list-inside leading-relaxed">
              <li>You will verify information from official sources before applying.</li>
              <li>You will not treat SchemeBangla as an official application portal.</li>
              <li>You will not submit sensitive personal documents to us.</li>
              <li>You will not share OTPs, passwords, government login credentials, or financial details.</li>
              <li>You will use external links at your own risk.</li>
              <li>You are responsible for checking eligibility before applying for any scheme.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">6. Application Links and External Websites</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              SchemeBangla may provide links to official government portals and other third-party websites.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              We are not responsible for external website availability, errors, incorrect or changed URLs, application rejection, portal downtime, payment issues, data submitted on external websites, or content or policies of third-party websites.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Users should carefully confirm that the external website is official before submitting any personal information.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">7. No Application Guarantee</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              SchemeBangla does not guarantee the approval of any government scheme application, eligibility confirmation, benefit amount, DBT transfer, application status, selection under any scheme, portal uptime, or government response time.</p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Final decisions are made only by the concerned government department or implementing authority.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">8. Advertisements</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              SchemeBangla may display advertisements through Google AdSense or other ad networks.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Advertisements help support the website. However, ads do not mean that we endorse the advertiser, product, service, or claim shown in the advertisement.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Users should use their own judgment before interacting with any advertisement.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">9. Prohibited Use</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Users must not use SchemeBangla for illegal activities, spamming or scraping, copying content in bulk without permission, uploading harmful code or malware, attempting to hack, damage, or disrupt the website, misrepresenting SchemeBangla as an official government service, publishing false or misleading information using our name, or collecting user data from the website without permission.</p>
            <p className="text-sm text-slate-600 leading-relaxed">
              We reserve the right to block or restrict access if misuse is detected.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">10. Intellectual Property</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              All original content, design, layout, branding, text formatting, graphics, and website structure of SchemeBangla are owned by or licensed to SchemeBangla, unless otherwise stated.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Users may read and share website links for personal and informational purposes, but may not copy, republish, reproduce, sell, or redistribute our content commercially without written permission.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Government scheme names and public information remain the property of their respective government authorities.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">11. Content Updates and Removal</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We may update, edit, remove, or modify any content at any time without prior notice.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              We may remove outdated, incorrect, duplicate, or misleading content whenever identified.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              If you find incorrect information, you may contact us with the official source for correction.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">12. Limitation of Liability</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              SchemeBangla, its owner, authors, contributors, or team members will not be liable for any direct, indirect, incidental, or consequential loss arising from use of information on the website, errors or omissions in content, outdated scheme information, rejected applications, external website issues, government portal downtime, loss of data, advertisement interactions, or user misunderstanding of scheme eligibility or process.</p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Users access and use the website at their own risk.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">13. Indemnity</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              You agree to indemnify and hold SchemeBangla harmless from any claims, losses, damages, liabilities, or expenses arising from your misuse of the website, violation of these Terms, or reliance on website content without official verification.</p>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">14. Privacy</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Use of this website is also governed by our Privacy Policy. By using SchemeBangla, you agree to the collection and use of information as described in the Privacy Policy.</p>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">15. Termination or Restriction of Access</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We may suspend, block, or restrict access to the website or any part of it if we believe a user is misusing the platform, violating these Terms, or harming the website’s security or operation.</p>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">16. Changes to These Terms</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We may update these Terms and Conditions at any time. Updated terms will be posted on this page with the revised “Last Updated” date.</p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Continued use of the website after updates means you accept the revised Terms.</p>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">17. Governing Law</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              These Terms shall be governed by the laws of India. Any disputes shall be subject to the jurisdiction of competent courts in West Bengal, India, unless otherwise required by applicable law.</p>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">18. Contact Us</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              For questions, corrections, complaints, or content removal requests, contact us at:</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 list-disc list-inside leading-relaxed">
              <li><strong>Website:</strong> schemebangla.com</li>
              <li><strong>Email:</strong> hellosocialbuzzmedia@gmail.com</li>
            </ul>
          </section>
        </div>
      </div>

      <div className="mt-8 text-sm text-slate-500">
        <Link to="/" className="text-orange-500 hover:underline">← Back to Home</Link>
      </div>
    </main>
  );
}
