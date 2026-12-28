import { Link } from "react-router-dom";
import SEO from "../components/SEO";

export default function About() {
  return (
    <div className="wrap py-10"><div className="prose">
      <SEO title="About us" canonical="/about" description="Who runs Scheme Bangla, what we publish about West Bengal government schemes, and what we cannot do for you." />
      <h1>About Scheme Bangla</h1>
      <p>Scheme Bangla explains government schemes open to people in West Bengal: what each one pays, who qualifies, which documents are needed and where the official form is.</p>
      <h2>Who runs it</h2>
      <p>The site is run by Social Buzz Media in Malda, West Bengal. It is a private website, paid for by <Link className="link" to="/advertising-disclosure">advertising</Link>. We are not a government office, and no government department pays us or approves our pages.</p>
      <h2>Why there is so much about renamed schemes</h2>
      <p>Several large state schemes were renamed or replaced in 2026. People still search for the old names and find old rules. We keep a <Link className="link" to="/scheme-status">list of renamed and ended schemes</Link> so that the old name leads to the current one.</p>
      <h2>What we cannot do</h2>
      <ul>
        <li>We cannot accept an application, check its status or correct a beneficiary record.</li>
        <li>We never charge for information or ask for your Aadhaar number, bank details or an OTP.</li>
      </ul>
      <p>For help with an application, go to your nearest Bangla Sahayata Kendra, BDO office or municipal office.</p>
      <h2>How we work</h2>
      <p>Our <Link className="link" to="/editorial-policy">editorial policy</Link> explains where facts come from and how we mark the ones we could not confirm. If something is wrong, <Link className="link" to="/contact">tell us</Link>.</p>
    </div></div>
  );
}
