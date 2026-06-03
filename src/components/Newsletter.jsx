import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    if (email.includes("@")) {
      setDone(true);
      setEmail("");
      setTimeout(() => setDone(false), 4000);
    }
  };
  return (
    <section className="relative overflow-hidden rounded-3xl
                      bg-slate-100 border border-slate-200
                      px-6 sm:px-12 py-10 sm:py-14 text-slate-900">
      <div className="absolute -top-12 -right-12 w-48 h-48 bg-slate-200/50 rounded-full blur-3xl" />
      <div className="absolute -bottom-12 -left-12 w-56 h-56 bg-slate-200/50 rounded-full blur-3xl" />
      <div className="relative grid md:grid-cols-2 gap-6 items-center">
        <div>
          <h3 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight">
            Get scheme alerts in your inbox
          </h3>
          <p className="mt-2 text-slate-600 text-sm sm:text-base">
            Subscribe to receive the latest West Bengal Government scheme launches, deadlines and updates.
          </p>
        </div>
        <form onSubmit={submit} className="flex flex-col sm:flex-row gap-2">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            className="flex-1 rounded-full px-5 py-3 text-slate-900 bg-white border border-slate-300 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-400"
          />
          <button
            type="submit"
            className="rounded-full bg-slate-900 hover:bg-black text-white px-6 py-3 font-semibold transition"
          >
            {done ? "✓ Subscribed" : "Subscribe"}
          </button>
        </form>
      </div>
    </section>
  );
}
