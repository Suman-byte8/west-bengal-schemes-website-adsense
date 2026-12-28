import { Link } from "react-router-dom";

const SITE = [["/schemes", "All schemes"], ["/categories", "Categories"], ["/guides", "Guides"], ["/updates", "Updates and source checks"], ["/scheme-status", "Renamed or ended schemes"]];
const ABOUT = [["/about", "About"], ["/contact", "Contact and corrections"], ["/editorial-policy", "Editorial policy"], ["/advertising-disclosure", "Advertising"], ["/privacy-policy", "Privacy"], ["/terms-of-use", "Terms"], ["/disclaimer", "Disclaimer"]];
const GOV = [["https://wb.gov.in/government-schemes.aspx", "West Bengal scheme list"], ["https://bsk.wb.gov.in/", "Bangla Sahayata Kendra"], ["https://www.myscheme.gov.in/", "myScheme"], ["https://cybercrime.gov.in/", "Report cyber fraud (1930)"]];

export default function Footer() {
  return (
    <footer className="mt-16 bg-brand-deep text-white">
      <div className="wrap grid gap-10 py-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <p className="text-xl font-bold">Scheme Bangla</p>
          <p className="mt-3 max-w-sm text-white/85">
            A private information site run by Social Buzz Media, Malda 732101. We are not part of any government and cannot accept applications.
          </p>
          <p className="mt-3"><a className="underline underline-offset-4" href="mailto:hellosocialbuzzmedia@gmail.com">hellosocialbuzzmedia@gmail.com</a></p>
          <p className="mt-3 flex gap-5">
            <a className="underline underline-offset-4" href="https://www.facebook.com/profile.php?id=61591929744171" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a className="underline underline-offset-4" href="https://www.instagram.com/schemebanglaofficial/" target="_blank" rel="noopener noreferrer">Instagram</a>
          </p>
        </div>
        <Column title="Find a scheme" items={SITE} />
        <Column title="About this site" items={ABOUT} />
        <Column title="Government sites" items={GOV} external />
      </div>
    </footer>
  );
}

function Column({ title, items, external }) {
  return (
    <nav aria-label={title}>
      <h2 className="text-base">{title}</h2>
      <ul className="mt-3 text-base text-white/85">
        {items.map(([to, label]) => (
          <li key={to} className="py-1">
            {external ? <a className="hover:underline" href={to} target="_blank" rel="noopener noreferrer">{label}</a> : <Link className="hover:underline" to={to}>{label}</Link>}
          </li>
        ))}
      </ul>
    </nav>
  );
}
