import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SearchBar({ initial = "" }) {
  const [q, setQ] = useState(initial);
  const navigate = useNavigate();
  useEffect(() => setQ(initial), [initial]);

  return (
    <form
      role="search"
      className="flex gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        navigate(q.trim() ? `/search?q=${encodeURIComponent(q.trim())}` : "/search");
      }}
    >
      <input
        id="scheme-search" type="search" className="field text-ink" value={q}
        onChange={(e) => setQ(e.target.value)}
        aria-label="Search schemes" placeholder="Scheme name, e.g. Krishak Bandhu"
      />
      <button className="btn bg-sun text-ink hover:bg-[#ffc844]" type="submit">Search</button>
    </form>
  );
}
