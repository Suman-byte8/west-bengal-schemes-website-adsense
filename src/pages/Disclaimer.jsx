import SEO from "../components/SEO";

export default function Disclaimer() {
  return (
    <div className="wrap py-10"><div className="prose">
      <SEO title="Disclaimer" canonical="/disclaimer" />

      <div>
        <div>
          <h1>Disclaimer</h1>
          <p>
            Last Updated: 08 July 2026
          </p>
          <p>
            SchemeBangla is an informational reference website for government schemes. We are not an official government agency, department, or application processing service.
          </p>
        </div>

        <div>
          <section>
            <h2>No Official Status</h2>
            <p>
              The information provided on this site is for general awareness only. SchemeBangla does not represent, endorse, or guarantee any government scheme, program, or application process.
            </p>
          </section>

          <section>
            <h2>Accuracy of Information</h2>
            <p>
              We aim to keep scheme details updated, but we do not guarantee that all information is complete, accurate, or current. Government scheme information may change without notice.
            </p>
            <p>
              Users must verify all eligibility, benefits, deadlines, required documents, portal URLs, and application procedures with official government sources before taking action.</p>
          </section>

          <section>
            <h2>External Links</h2>
            <p>
              This website may link to official government portals and third-party sites. We are not responsible for the content, availability, or practices of those external websites.</p>
            <p>
              Use external links at your own risk and verify the destination before submitting any personal information.</p>
          </section>

          <section>
            <h2>No Liability</h2>
            <p>
              SchemeBangla and its contributors will not be liable for any loss, damage, or inconvenience arising from use of the website, reliance on its content, or interaction with third-party links and advertisements.</p>
          </section>

          <section>
            <h2>Contact</h2>
            <p>
              For questions or concerns about this disclaimer, contact us at <strong>hellosocialbuzzmedia@gmail.com</strong>.</p>
          </section>
        </div>
      </div>
    </div></div>
  );
}
