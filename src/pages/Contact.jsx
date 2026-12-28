import { Link } from "react-router-dom";
import SEO from "../components/SEO";

export default function Contact() {
  return (
    <div className="wrap py-10"><div className="prose">
      <SEO title="Contact and corrections" canonical="/contact" description="Report a mistake on Scheme Bangla, send us a government order, or ask about the site." />
      <h1>Contact and corrections</h1>
      <p>Email <a className="link" href="mailto:hellosocialbuzzmedia@gmail.com">hellosocialbuzzmedia@gmail.com</a>. We are Social Buzz Media, 732101 Malda, West Bengal, India.</p>
      <h2>Reporting a mistake</h2>
      <p>Please send:</p>
      <ul>
        <li>the address of the page</li>
        <li>what is wrong</li>
        <li>a link or photo of the notice that shows the correct information, if you have one</li>
      </ul>
      <h2>Do not send personal documents</h2>
      <p>We cannot process applications. Never email us an Aadhaar card, bank passbook, certificate, password or OTP. Submit those only on the official portal or at a government office. Each <Link className="link" to="/schemes">scheme page</Link> links to its official site.</p>
    </div></div>
  );
}
