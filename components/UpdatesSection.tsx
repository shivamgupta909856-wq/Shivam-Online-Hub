"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";

type Update = {
  id: number;
  title: string;
  organization: string;
  last_date: string;
  apply_link: string;
};

export default function UpdatesSection() {
  const [updates, setUpdates] = useState<Update[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const fetchUpdates = async () => {
      try {
        const supabase = createClient();
        const { data, error } = await supabase
          .from("updates")
          .select("*")
          .order("created_at", { ascending: false });
        if (error) throw error;
        if (active) setUpdates(data || []);
      } catch (error) {
        console.error("Updates fetch error:", error);
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchUpdates();
    return () => { active = false; };
  }, []);

  if (loading || updates.length === 0) return null;

  return (
    <section className="home-updates">
      <div className="updates-heading">
        <span>LATEST UPDATES</span>
        <h2>Opportunities &amp; <strong>Notices</strong></h2>
        <p>Stay informed about recent vacancies, admissions and important online updates.</p>
      </div>
      <div className="updates-grid">
        {updates.map((update) => (
          <article className="update-card" key={update.id}>
            <div className="update-top"><span className="update-badge">LATEST</span><span className="update-icon">↗</span></div>
            <h3>{update.title}</h3>
            <p className="update-org">{update.organization}</p>
            <div className="update-date">Application deadline: {new Date(update.last_date).toLocaleDateString("en-IN")}</div>
            <a href={update.apply_link} target="_blank" rel="noopener noreferrer" className="update-apply">View application details <span>↗</span></a>
          </article>
        ))}
      </div>
      <style jsx>{`
        .home-updates { width:100%; padding:10px 0; margin:0 auto; }
        .updates-heading { margin:0 0 30px; text-align:left; }
        .updates-heading>span { color:#147eaa; font-size:10px; font-weight:800; letter-spacing:2px; }
        .updates-heading h2 { margin:10px 0; color:#102b43; font:400 clamp(32px,4vw,48px)/1.1 Georgia,serif; letter-spacing:-1px; }
        .updates-heading h2 strong { color:#147eaa; font-weight:400; }
        .updates-heading p { margin:0; color:#667786; font-size:13px; }
        .updates-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:14px; }
        .update-card { padding:23px; background:#fff; border:1px solid rgba(16,43,67,.12); transition:transform .3s ease,box-shadow .3s ease; }
        .update-card:hover { transform:translateY(-5px); box-shadow:0 18px 40px rgba(16,43,67,.08); }
        .update-top { display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; }
        .update-badge { color:#147eaa; font-size:9px; font-weight:800; letter-spacing:1.5px; }
        .update-icon { color:#147eaa; font-size:18px; }
        .update-card h3 { margin:0 0 8px; color:#102b43; font:400 21px/1.35 Georgia,serif; }
        .update-org { margin:0 0 12px; color:#687987; font-size:12px; }
        .update-date { margin-bottom:20px; color:#987027; font-size:11px; font-weight:700; }
        .update-apply { display:flex; justify-content:space-between; padding-top:13px; border-top:1px solid rgba(16,43,67,.12); color:#147eaa; font-size:11px; font-weight:800; }
        @media(max-width:760px) { .updates-grid { grid-template-columns:1fr; } .updates-heading { margin-bottom:22px; } }
      `}</style>
    </section>
  );
}
