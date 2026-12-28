import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { schemes } from "../data/schemes";
import { findSchemes } from "../data/eligibility";

const WORK = [["unemployed", "Looking for work"], ["student", "Student"], ["farmer", "Farmer or sharecropper"], ["fisher", "Fisher or fish farmer"], ["construction", "Construction or transport worker"], ["informal", "Other daily or informal work"], ["artisan", "Artisan working by hand"], ["vendor", "Street vendor"], ["business", "Small business owner"], ["salaried", "Salaried, private sector"], ["govt", "Permanent government job"], ["home", "At home or retired"]];
const STUDY = [["5", "Classes V to VIII"], ["9", "Classes IX and X"], ["11", "Classes XI and XII"], ["15", "College, ITI or university"]];
const PASSED = [["0", "Below Class V"], ["5", "Class V"], ["8", "Class VIII"], ["10", "Madhyamik (Class X)"], ["12", "Higher Secondary (Class XII)"], ["15", "Graduate or above"]];
const INCOME = [["78000", "Up to ₹78,000 (₹6,500 a month)"], ["100000", "Up to ₹1 lakh"], ["120000", "Up to ₹1.2 lakh"], ["150000", "Up to ₹1.5 lakh"], ["200000", "Up to ₹2 lakh"], ["250000", "Up to ₹2.5 lakh"], ["99999999", "More than ₹2.5 lakh"]];
const TICKS = [
  ["You", [["tax", "Pays income tax"], ["pension", "Already gets a government pension"], ["disability", "Has a certified disability"], ["widow", "Is a widow"], ["marriage", "Is about to marry for the first time"], ["minority", "Belongs to a minority community (Muslim, Christian, Sikh, Buddhist, Jain or Parsi)"]]],
  ["Work and land", [["land", "Has farmland recorded in their name"], ["sharecrop", "Is a registered bargadar, patta holder or sharecropper"], ["migrant", "Works, or will soon work, outside West Bengal"], ["startbiz", "Wants to start a new business"], ["food", "Makes or processes food to sell"]]],
  ["Home and family", [["nohouse", "Family has no pucca house"], ["notoilet", "Home has no toilet"], ["nogas", "Home has no LPG connection"], ["nobank", "Has no bank account"], ["daughter", "Has a daughter under 10"]]],
];

// Kept in memory only, so going back from a scheme page does not lose the answers.
let kept = null;

const readAnswers = (form) => {
  const d = new FormData(form);
  return {
    age: Number(d.get("age")), gender: d.get("gender"), area: d.get("area"), work: d.get("work"),
    study: Number(d.get("study") || 0), passed: Number(d.get("passed") || 0),
    income: d.get("income") ? Number(d.get("income")) : null, caste: d.get("caste") || "", ticks: new Set(d.getAll("tick")),
  };
};

export default function EligibilityForm() {
  const [work, setWork] = useState(kept?.answers.work ?? "");
  const [result, setResult] = useState(kept?.result ?? null);
  const [round, setRound] = useState(0); // a new key clears every field
  const heading = useRef(null);
  const asked = useRef(false);
  const a = kept?.answers;

  useEffect(() => {
    if (asked.current && result) { heading.current?.focus({ preventScroll: true }); heading.current?.scrollIntoView(); }
    asked.current = false;
  }, [result]);

  const submit = (e) => {
    e.preventDefault();
    const answers = readAnswers(e.currentTarget);
    kept = { answers, result: findSchemes(schemes, answers) };
    asked.current = true;
    setResult(kept.result);
  };
  const clear = () => { kept = null; setWork(""); setResult(null); setRound(round + 1); };

  const select = (name, label, options, { required, empty = "Choose", value, ...rest } = {}) => (
    <label key={name} className="block font-semibold" htmlFor={`e-${name}`}>{label}
      <select id={`e-${name}`} name={name} required={required} defaultValue={value ?? ""} className="field mt-1 font-normal" {...rest}>
        <option value="">{empty}</option>
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </label>
  );

  return (
    <section id="check" className="wrap py-12">
      <h2 className="text-3xl">Which schemes can you apply for?</h2>
      <p className="mt-2 max-w-2xl text-lg text-soft">Answer for yourself or for someone in your family. Your answers stay on this page. We do not save them or send them to anyone.</p>

      <form key={round} onSubmit={submit} className="mt-6 rounded-lg bg-tint p-5 sm:p-7">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <label className="block font-semibold" htmlFor="e-age">Age
            <input id="e-age" name="age" type="number" inputMode="numeric" min="0" max="120" required autoComplete="off" defaultValue={a?.age} className="field mt-1 font-normal" />
          </label>
          {select("gender", "Gender", [["woman", "Woman or girl"], ["man", "Man or boy"], ["other", "Other"]], { required: true, value: a?.gender })}
          {select("area", "Lives in", [["rural", "Village (Gram Panchayat)"], ["urban", "Town or city"]], { required: true, value: a?.area })}
          {select("work", "Main work", WORK, { required: true, value: a?.work, onChange: (e) => setWork(e.target.value) })}
          {work === "student"
            ? select("study", "Studying in", STUDY, { required: true, value: a?.study || "" })
            : select("passed", "Highest class passed", PASSED, { required: true, value: a?.passed })}
          {select("income", "Family income a year", INCOME, { empty: "Not sure", value: a?.income })}
          {select("caste", "Caste certificate", [["SC", "Scheduled Caste"], ["ST", "Scheduled Tribe"], ["OBC", "OBC"]], { empty: "None, or prefer not to say", value: a?.caste })}
        </div>

        <p className="mt-7 text-lg font-bold">Tick everything that is true</p>
        <div className="mt-3 grid gap-x-8 gap-y-6 md:grid-cols-3">
          {TICKS.map(([title, items]) => (
            <fieldset key={title}>
              <legend className="font-semibold text-brand-deep">{title}</legend>
              {items.map(([v, l]) => (
                <label key={v} className="flex min-h-11 cursor-pointer items-start gap-3 py-2 leading-snug">
                  <input type="checkbox" name="tick" value={v} defaultChecked={a?.ticks.has(v)} className="mt-0.5 h-5 w-5 shrink-0 accent-brand" />{l}
                </label>
              ))}
            </fieldset>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="submit" className="btn">Show my schemes</button>
          {result && <button type="button" onClick={clear} className="btn btn-line">Clear answers</button>}
        </div>
      </form>

      {result && (
        <div className="mt-10">
          <h3 ref={heading} tabIndex={-1} className="scroll-mt-24 text-2xl outline-none">
            {result.fit.length === 0 ? "No scheme matches these answers closely" : `${result.fit.length} ${result.fit.length === 1 ? "scheme fits" : "schemes fit"} these answers`}
          </h3>
          <p className="mt-2 max-w-3xl text-soft">This is a guide, not a decision. The government office decides who qualifies, so read the scheme page and check the points listed before you apply.</p>
          {result.fit.length > 0 && <Matches items={result.fit} />}
          {result.wide.length > 0 && <><h3 className="mt-10 text-xl">Open to many households</h3><Matches items={result.wide} /></>}
        </div>
      )}
      <p className="mt-6"><Link className="link" to="/schemes">See all {schemes.length} schemes</Link></p>
    </section>
  );
}

const Matches = ({ items }) => (
  <ul className="mt-4 border-t-2 border-ink">
    {items.map(({ scheme: s, checks }) => (
      <li key={s.id} className="grid gap-x-8 gap-y-1 border-b border-rule py-4 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div>
          <h4 className="text-lg font-bold leading-snug"><Link className="text-brand underline-offset-4 hover:underline" to={`/scheme/${s.slug}`}>{s.name}</Link></h4>
          <p className="font-semibold">{s.amount}</p>
          {s.status !== "Active" && <p className="text-sm font-semibold text-leaf">{s.status}</p>}
        </div>
        {checks.length > 0 && (
          <div className="text-base"><p className="font-semibold">Also check</p>
            <ul className="list-disc pl-5 text-soft">{checks.map((c) => <li key={c}>{c}</li>)}</ul></div>
        )}
      </li>
    ))}
  </ul>
);
