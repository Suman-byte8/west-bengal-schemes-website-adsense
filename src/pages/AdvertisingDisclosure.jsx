import { Link } from "react-router-dom";
import SEO from "../components/SEO";

export default function AdvertisingDisclosure() {
  return (
    <div className="wrap py-10"><div className="prose">
      <SEO title="Advertising on this site" canonical="/advertising-disclosure" description="How advertising works on Scheme Bangla and how to tell an ad from our own content." />
      <h1>Advertising on this site</h1>
      <p>Scheme Bangla is free to read and is supported by ads from Google AdSense.</p>
      <h2>Telling ads from our content</h2>
      <p>The ad spaces we place are labelled “Advertisement”. Google may also show its own formats, which carry Google’s label. Buttons marked “Open the official site” are ours and lead to a government or scheme website.</p>
      <h2>Be careful with scheme ads</h2>
      <p>We do not choose individual ads. An ad that promises scheme money, a job or a loan is not a recommendation from us. Check the address before you enter any details, using our <Link className="link" to="/guides/how-to-spot-a-fake-scheme-website">guide to fake portals</Link>.</p>
      <h2>Your choices</h2>
      <p>The <Link className="link" to="/privacy-policy">privacy policy</Link> explains advertising cookies and how to turn off personalised ads.</p>
    </div></div>
  );
}
