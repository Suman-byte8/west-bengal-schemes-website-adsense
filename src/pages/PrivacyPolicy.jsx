import { Link } from "react-router-dom";
import SEO from "../components/SEO";

export default function PrivacyPolicy() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-12 md:py-16">
      <SEO title="Privacy Policy" canonical="/privacy-policy" />

      <div className="space-y-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="text-sm font-semibold uppercase tracking-[0.24em] text-orange-600 mb-3">Privacy Policy</div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">Privacy Policy</h1>
          <p className="mt-3 text-sm text-slate-600 leading-relaxed">
            Last Updated: 08 July 2026
          </p>
          <p className="mt-4 text-sm text-slate-600 leading-relaxed">
            Welcome to <strong>SchemeBangla</strong>. This Privacy Policy explains how <strong>schemebangla.com</strong> collects, uses, stores, and protects user information when visitors access our website.
          </p>
          <p className="mt-4 text-sm text-slate-600 leading-relaxed">
            By using this website, you agree to the terms of this Privacy Policy. If you do not agree with this policy, please discontinue use of the website.
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm space-y-6">
          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">1. About SchemeBangla</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              SchemeBangla is a third-party informational platform that provides reference content about government schemes, benefits, eligibility, documents, application links, and related public information.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              We are <strong>not an official government website</strong>, government department, scheme implementing agency, or application processing authority. Users must always verify scheme details on the respective official government website before applying.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">2. Information We Collect</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We may collect the following types of information:
            </p>

            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-slate-900">2.1 Information Automatically Collected</h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-600 list-disc list-inside leading-relaxed">
                  <li>IP address</li>
                  <li>Browser type and version</li>
                  <li>Device type</li>
                  <li>Operating system</li>
                  <li>Pages visited</li>
                  <li>Time spent on pages</li>
                  <li>Referring website</li>
                  <li>Approximate location based on IP address</li>
                  <li>Cookies and similar tracking data</li>
                </ul>
                <p className="mt-2">This information is used for analytics, security, performance improvement, and website optimization.</p>
              </div>

              <div>
                <h3 className="font-semibold text-slate-900">2.2 Information You Voluntarily Provide</h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  If you contact us through email, forms, comments, or any other communication method, we may collect:
                </p>
                <ul className="mt-3 space-y-2 text-sm text-slate-600 list-disc list-inside leading-relaxed">
                  <li>Name</li>
                  <li>Email address</li>
                  <li>Message content</li>
                  <li>Any other information voluntarily submitted by you</li>
                </ul>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Please do <strong>not</strong> submit sensitive documents such as Aadhaar number, bank account details, voter ID, caste certificate, income certificate, health records, or scheme application documents through our website unless specifically requested through an official government portal.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">3. How We Use Your Information</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 list-disc list-inside leading-relaxed">
              <li>To improve website content and user experience</li>
              <li>To respond to user queries or feedback</li>
              <li>To monitor website traffic and performance</li>
              <li>To detect technical errors, spam, misuse, or security issues</li>
              <li>To display relevant advertisements</li>
              <li>To comply with applicable legal obligations</li>
              <li>To update, improve, or correct scheme-related information</li>
            </ul>
            <p className="text-sm text-slate-600 leading-relaxed">We do not sell users’ personal information.</p>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">4. Cookies and Tracking Technologies</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              SchemeBangla may use cookies, browser storage, analytics tools, and similar technologies to improve website functionality and understand visitor behavior.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Cookies may be used for website analytics, remembering basic preferences, improving loading and performance, serving advertisements, and measuring ad performance.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              You may disable cookies through your browser settings. However, some parts of the website may not function properly if cookies are disabled.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">5. Google AdSense and Third-Party Advertising</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              SchemeBangla may display advertisements through Google AdSense or other advertising networks.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Third-party advertising partners may use cookies or similar technologies to show ads based on a user’s visit to this website or other websites. These advertising partners may collect non-personal data such as browser type, device information, ad interactions, and general usage behavior.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              We do not control the cookies or tracking technologies used by third-party advertisers. Users should review the privacy policies of those advertising providers for more information.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">6. Analytics Tools</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We may use analytics tools such as Google Analytics, Search Console, or similar services to understand website traffic, page performance, search visibility, and user behavior.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              These tools may collect anonymized or aggregated information, including pages visited, time spent on website, device and browser information, search queries leading to the website, and country, region, or city-level approximate location.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              This information helps us improve the website and publish more useful content.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">7. External Links</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              SchemeBangla contains links to official government portals and third-party websites.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Once you leave schemebangla.com and visit another website, their privacy policy and terms apply. We are not responsible for the privacy practices, content, accuracy, availability, or security of external websites.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Users should carefully verify that they are visiting an official government domain before submitting any personal or scheme-related documents.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">8. Government Scheme Information</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              The scheme information provided on SchemeBangla is collected from public sources, official portals, government notifications, and other reference materials.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Although we try to keep information accurate and updated, government scheme details may change without prior notice. This may include eligibility rules, benefit amount, application deadline, required documents, portal URL, application process, scheme status, and department guidelines.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Users must verify all details from the official government website before applying.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">9. Data Security</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We take reasonable technical and organizational measures to protect user information from unauthorized access, misuse, loss, alteration, or disclosure.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              However, no internet-based platform can guarantee complete security. Users are responsible for using the website carefully and avoiding submission of sensitive personal information through unofficial forms or pages.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">10. Children’s Privacy</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              SchemeBangla is intended for general informational use. We do not knowingly collect personal information from children.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              If a parent or guardian believes that a child has submitted personal information to us, they may contact us and request deletion of such information.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">11. Data Retention</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We retain personal information only for as long as necessary for the purpose for which it was collected, including communication, legal compliance, security, analytics, and website improvement.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Non-personal analytics data may be stored for a longer period in aggregated or anonymized form.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">12. User Rights</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Depending on applicable law, users may request access to personal information shared with us, correction of inaccurate information, deletion of personal information, withdrawal of consent where applicable, or information about how their data is used.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              To make such a request, users may contact us using the contact details provided below.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">13. Do Not Submit Sensitive Documents</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              SchemeBangla does not process official scheme applications. Users should not upload or send sensitive documents to us, including:</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 list-disc list-inside leading-relaxed">
              <li>Aadhaar card</li>
              <li>PAN card</li>
              <li>Bank passbook</li>
              <li>Voter ID</li>
              <li>Caste certificate</li>
              <li>Income certificate</li>
              <li>Disability certificate</li>
              <li>Health records</li>
              <li>Ration card</li>
              <li>Government login credentials</li>
              <li>OTPs or passwords</li>
            </ul>
            <p className="text-sm text-slate-600 leading-relaxed">
              Such documents should only be submitted through official government portals or authorized government offices.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">14. Changes to This Privacy Policy</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated “Last Updated” date.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Continued use of the website after changes means you accept the updated Privacy Policy.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-slate-900">15. Contact Us</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              For privacy-related questions, corrections, or deletion requests, you may contact us at:</p>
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
