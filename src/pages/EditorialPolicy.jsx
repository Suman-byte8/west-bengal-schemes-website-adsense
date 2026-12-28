import { Link } from "react-router-dom";
import SEO from "../components/SEO";

export default function EditorialPolicy() {
  return (
    <div className="wrap py-10"><div className="prose">
      <SEO title="Editorial policy" canonical="/editorial-policy" description="Where Scheme Bangla gets its facts, how unconfirmed details are marked, and how pages are kept up to date." />
      <h1>Editorial policy</h1>
      <p>Updated 28 December 2026.</p>
      <h2>Where facts come from</h2>
      <p>We look first for a government notification, then the official scheme page or portal. When neither gives an answer we may use a news report or a published guide. Every scheme page lists its sources and says whether its main facts are official or reported.</p>
      <h2>What we do when we are not sure</h2>
      <p>We say so. If we could not confirm that an older scheme continues, it goes on the <Link className="link" to="/scheme-status">renamed or ended list</Link> as “not confirmed”. We do not guess future amounts or dates.</p>
      <h2>Automatic source checks</h2>
      <p>A program is set to read a list of official pages every day and tell us when their text changes. It cannot understand a rule or change a scheme page. A person reads the source and edits the page. The <Link className="link" to="/updates">updates page</Link> shows when each source was last read.</p>
      <h2>Dates on pages</h2>
      <p>The date on a scheme page is the day its facts were last compared with the sources. We do not change it for small wording edits.</p>
      <h2>Advertising</h2>
      <p>Advertisers do not choose, review or pay for our articles. See <Link className="link" to="/advertising-disclosure">advertising on this site</Link>.</p>
      <h2>Corrections</h2>
      <p>Send corrections through the <Link className="link" to="/contact">contact page</Link>.</p>
    </div></div>
  );
}
