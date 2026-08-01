import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const RED = "#E50914";
const AMBER = "#E6B800";
const MUTED = "#9A9A94";
const SLICE_COLORS = ["#E50914", "#E6B800", "#B30710", "#8C7A00", "#7A0A10", "#5C5C56", "#3F3F3B", "#C4A600", "#D9444C", "#F2C744"];

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null;
  return (
    <div className="tooltip-box">
      <div>{label}</div>
      {payload.map((p) => (
        <div key={p.dataKey} style={{ color: p.color || p.fill }}>
          {p.name}: {p.value.toLocaleString()}
        </div>
      ))}
    </div>
  );
}

function SectionHead({ num, title, note }) {
  return (
    <div className="section-head">
      <span className="section-num">{num}</span>
      <h2 className="section-title">{title}</h2>
      {note && <span className="section-note">{note}</span>}
    </div>
  );
}

export default function App() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}data.json`)
      .then((r) => r.json())
      .then(setData)
      .catch(() => setData(null));
  }, []);

  if (!data) {
    return <div className="loading">LOADING REEL…</div>;
  }

  const { kpis, trend, releaseDist, genreDist, ratingDist, topDirectors, topCountries } = data;

  return (
    <div className="app">
      {/* HERO */}
      <header className="hero">
        <p className="hero-eyebrow">Data Analytics Portfolio · Reel 01</p>
        <h1 className="hero-title">
          NETFLIX <span>CONTENT</span> ANALYSIS
        </h1>
        <p className="hero-sub">
          A frame-by-frame look at {kpis.totalTitles.toLocaleString()} titles on Netflix's global
          catalog, spanning release years {kpis.startYear}–{kpis.endYear}. Rebuilt as an interactive
          web dashboard from the original Power BI report.
        </p>
        <p className="hero-credit">
          Built by <b>Jaishak J</b> · <a href="https://jaishakj.github.io/" target="_blank" rel="noreferrer">jaishakj.github.io</a> · Dataset via original analysis by varshni2003
        </p>
      </header>

      <div className="sprocket" />

      {/* KPI STRIP */}
      <div className="kpi-row">
        <div className="kpi">
          <p className="kpi-label">Total Titles</p>
          <p className="kpi-value red">{kpis.totalTitles.toLocaleString()}</p>
        </div>
        <div className="kpi">
          <p className="kpi-label">Start Year</p>
          <p className="kpi-value">{kpis.startYear}</p>
        </div>
        <div className="kpi">
          <p className="kpi-label">End Year</p>
          <p className="kpi-value">{kpis.endYear}</p>
        </div>
        <div className="kpi">
          <p className="kpi-label">Movies</p>
          <p className="kpi-value amber">{kpis.movies.toLocaleString()}</p>
        </div>
        <div className="kpi">
          <p className="kpi-label">TV Shows</p>
          <p className="kpi-value amber">{kpis.tvShows.toLocaleString()}</p>
        </div>
      </div>

      <main>
        {/* TREND */}
        <SectionHead num="01" title="Content Added Per Year" note="2008–2021, by type" />
        <div className="card">
          <p className="card-title">Movies vs TV Shows growth</p>
          <p className="card-desc">Titles added to the catalog per calendar year, split by format.</p>
          <ResponsiveContainer width="100%" height={320}>
            <AreaChart data={trend} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#262626" vertical={false} />
              <XAxis dataKey="year" stroke={MUTED} fontSize={12} fontFamily="JetBrains Mono" tickLine={false} axisLine={{ stroke: "#262626" }} />
              <YAxis stroke={MUTED} fontSize={12} fontFamily="JetBrains Mono" tickLine={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 12, fontFamily: "Inter" }} />
              <Area type="monotone" dataKey="Movie" name="Movies" stroke={RED} fill={RED} fillOpacity={0.25} strokeWidth={2} />
              <Area type="monotone" dataKey="TVShow" name="TV Shows" stroke={AMBER} fill={AMBER} fillOpacity={0.2} strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* RELEASE DIST */}
        <SectionHead num="02" title="Release Year Distribution" note="titles by original release year, 1990+" />
        <div className="card">
          <p className="card-title">When the content was made</p>
          <p className="card-desc">Count of titles by release year — most of the catalog skews recent.</p>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={releaseDist} margin={{ top: 4, right: 8, left: -18, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#262626" vertical={false} />
              <XAxis dataKey="year" stroke={MUTED} fontSize={10} fontFamily="JetBrains Mono" tickLine={false} axisLine={{ stroke: "#262626" }} interval={2} />
              <YAxis stroke={MUTED} fontSize={12} fontFamily="JetBrains Mono" tickLine={false} axisLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" name="Titles" fill={RED} radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* GENRE + RATING */}
        <SectionHead num="03" title="Content Breakdown" note="genres & ratings" />
        <div className="grid-2">
          <div className="card">
            <p className="card-title">Top 10 genres</p>
            <p className="card-desc">Most common categories across the catalog (multi-label).</p>
            <ResponsiveContainer width="100%" height={340}>
              <BarChart data={genreDist} layout="vertical" margin={{ top: 4, right: 24, left: 8, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#262626" horizontal={false} />
                <XAxis type="number" stroke={MUTED} fontSize={11} fontFamily="JetBrains Mono" tickLine={false} axisLine={{ stroke: "#262626" }} />
                <YAxis type="category" dataKey="genre" stroke={MUTED} fontSize={11} fontFamily="Inter" tickLine={false} axisLine={false} width={140} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="count" name="Titles" fill={AMBER} radius={[0, 2, 2, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="card">
            <p className="card-title">Rating classification</p>
            <p className="card-desc">Share of titles by content rating (top 10).</p>
            <ResponsiveContainer width="100%" height={340}>
              <PieChart>
                <Pie data={ratingDist} dataKey="count" nameKey="rating" cx="50%" cy="50%" outerRadius={110} innerRadius={58} paddingAngle={1}>
                  {ratingDist.map((_, i) => (
                    <Cell key={i} fill={SLICE_COLORS[i % SLICE_COLORS.length]} stroke="#0B0B0B" strokeWidth={2} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11, fontFamily: "Inter" }} layout="vertical" align="right" verticalAlign="middle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* DIRECTORS + COUNTRIES */}
        <SectionHead num="04" title="Directors & Geography" note="top 10 by title count" />
        <div className="grid-2">
          <div className="card">
            <p className="card-title">Top 10 directors</p>
            <p className="card-desc">Directors with the most credited titles.</p>
            <ResponsiveContainer width="100%" height={340}>
              <BarChart data={topDirectors} layout="vertical" margin={{ top: 4, right: 24, left: 8, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#262626" horizontal={false} />
                <XAxis type="number" stroke={MUTED} fontSize={11} fontFamily="JetBrains Mono" tickLine={false} axisLine={{ stroke: "#262626" }} />
                <YAxis type="category" dataKey="director" stroke={MUTED} fontSize={11} fontFamily="Inter" tickLine={false} axisLine={false} width={140} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="count" name="Titles" fill={RED} radius={[0, 2, 2, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="card">
            <p className="card-title">Top 10 countries</p>
            <p className="card-desc">Country-level content production (multi-label).</p>
            <ResponsiveContainer width="100%" height={340}>
              <BarChart data={topCountries} layout="vertical" margin={{ top: 4, right: 24, left: 8, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#262626" horizontal={false} />
                <XAxis type="number" stroke={MUTED} fontSize={11} fontFamily="JetBrains Mono" tickLine={false} axisLine={{ stroke: "#262626" }} />
                <YAxis type="category" dataKey="country" stroke={MUTED} fontSize={11} fontFamily="Inter" tickLine={false} axisLine={false} width={110} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="count" name="Titles" fill={AMBER} radius={[0, 2, 2, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </main>

      <div className="sprocket" />

      <footer>
        <span>© 2026 Jaishak J — built with React + Recharts</span>
        <span>
          Source data: Netflix Titles dataset (1925–2021) · Original Power BI analysis by varshni2003
        </span>
      </footer>
    </div>
  );
}
