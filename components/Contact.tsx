import React, { useState } from "react";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [result, setResult] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSubmitted(false);
    setResult("");

    const payload = {
      access_key: "4b7a7f9a-a82a-4e82-9e59-3e1f91bca59d",
      subject: "New Contact Form Submission",
      from_name: "Website Contact Form",
      name,
      email,
      message,
      // optional: makes reply button go to the sender
      replyto: email,
    };

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      console.log("Web3Forms response:", data);

      if (data.success) {
        setResult("Success! Your message has been sent.");
        setSubmitted(true);

        // reset fields
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setResult(data.message || "Oops, something went wrong. Try again.");
      }
    } catch (err) {
      console.error(err);
      setResult("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 md:px-8">
      <div className="grid lg:grid-cols-2 gap-20 items-center">
        {/* LEFT SIDE (keep yours) */}
        <div>
          <h2 className="text-yellow-400 font-black uppercase tracking-[0.3em] text-sm mb-6">
            Connect With Us
          </h2>
          <h3 className="text-5xl font-black mb-10 leading-tight">
            Find your place in <br />the community.
          </h3>
          <div className="mt-6 rounded-[2.5rem] overflow-hidden shadow-xl border border-blue-100">
  <iframe
    title="VST Location Map"
    src="https://www.google.com/maps?q=Vancouver+School+of+Theology&output=embed"
    width="100"
    height="380"
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
    className="w-full h-[380px] border-0"
  />
</div>

<div className="mt-4 flex gap-3">
  <a
    href="https://www.google.com/maps/search/?api=1&query=Vancouver+School+of+Theology"
    target="_blank"
    rel="noreferrer"
    className="inline-flex items-center justify-center px-6 py-3 rounded-2xl font-black text-sm uppercase tracking-widest bg-yellow-400 text-slate-900 hover:brightness-95 transition"
  >
    Open in Google Maps
  </a>

  <a
    href="https://www.google.com/maps/dir/?api=1&destination=Vancouver+School+of+Theology"
    target="_blank"
    rel="noreferrer"
    className="inline-flex items-center justify-center px-6 py-3 rounded-2xl font-black text-sm uppercase tracking-widest bg-blue-700 text-white hover:bg-blue-800 transition"
  >
    Get Directions
  </a>
</div>


          {/* ...your left content... */}
        </div>

        {/* FORM */}
        <div className="bg-white p-12 rounded-[3.5rem] shadow-2xl border border-blue-100">
          <form onSubmit={onSubmit} className="space-y-8">
            <h4 className="text-3xl font-black text-blue-900 mb-2">
              Send a Message
            </h4>

            <div className="space-y-6">
              <div>
                <label className="block text-slate-400 text-xs font-black uppercase tracking-widest mb-2">
                  Full Name
                </label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-50 border-0 rounded-2xl py-4 px-6 text-slate-900 focus:ring-4 focus:ring-blue-100 outline-none transition-all placeholder:text-slate-300"
                  placeholder="Your Name"
                />
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-black uppercase tracking-widest mb-2">
                  Email
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 border-0 rounded-2xl py-4 px-6 text-slate-900 focus:ring-4 focus:ring-blue-100 outline-none transition-all placeholder:text-slate-300"
                  placeholder="hello@example.com"
                />
              </div>

              <div>
                <label className="block text-slate-400 text-xs font-black uppercase tracking-widest mb-2">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-slate-50 border-0 rounded-2xl py-4 px-6 text-slate-900 focus:ring-4 focus:ring-blue-100 outline-none transition-all placeholder:text-slate-300 resize-none"
                  placeholder="I'd love to join your next meeting!"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full font-black py-5 rounded-2xl transition-all shadow-xl text-lg uppercase tracking-widest ${
                  submitted
                    ? "bg-green-500 text-white shadow-green-500/20"
                    : "bg-blue-700 hover:bg-blue-800 text-white shadow-blue-700/20"
                }`}
              >
                {loading ? "SENDING..." : submitted ? "MESSAGE SENT!" : "SEND MESSAGE"}
              </button>

              {result && (
                <p
                  className={`font-bold text-center text-sm ${
                    submitted ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {result}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
