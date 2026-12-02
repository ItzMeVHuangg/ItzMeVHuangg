// Draws the contribution calendar as a dark, Aqua Splash-themed SVG.
// Usage: GITHUB_TOKEN=... node scripts/contributions.mjs [username] [output]
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const user = process.argv[2] || "ItzMeVHuangg";
const out = process.argv[3] || "assets/contributions.svg";
const token = process.env.GITHUB_TOKEN;
if (!token) throw new Error("GITHUB_TOKEN is not set");

const query = `query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount contributionLevel weekday } }
      }
    }
  }
}`;

const res = await fetch("https://api.github.com/graphql", {
  method: "POST",
  headers: { Authorization: `bearer ${token}`, "Content-Type": "application/json", "User-Agent": "profile-contributions" },
  body: JSON.stringify({ query, variables: { login: user } }),
});
const json = await res.json();
if (!res.ok || json.errors) throw new Error(JSON.stringify(json.errors || json));
const cal = json.data.user.contributionsCollection.contributionCalendar;

// Palette: GitHub dark background, Aqua Splash (Pantone 14-4812, #85CED1) levels.
const C = {
  bg: "#0D1117",
  label: "#8B949E",
  empty: "#161B22",
  levels: { NONE: "#161B22", FIRST_QUARTILE: "#173F42", SECOND_QUARTILE: "#2A6B6F", THIRD_QUARTILE: "#56A3A7", FOURTH_QUARTILE: "#85CED1" },
};

const cell = 11, gap = 3, step = cell + gap;
const left = 36, top = 56;
const weeks = cal.weeks;
const width = left + weeks.length * step + 16;
const height = top + 7 * step + 38;
const font = `font-family="-apple-system,'Segoe UI',Helvetica,Arial,sans-serif"`;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

let cells = "";
let months = "";
let lastMonth = -1;
let lastLabelX = -Infinity;
weeks.forEach((w, wi) => {
  const x = left + wi * step;
  w.contributionDays.forEach((d) => {
    const y = top + d.weekday * step;
    const fill = C.levels[d.contributionLevel] || C.empty;
    const n = d.contributionCount;
    cells += `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" rx="2" fill="${fill}"><title>${n} contribution${n === 1 ? "" : "s"} on ${d.date}</title></rect>`;
  });
  const first = new Date(w.contributionDays[0].date + "T00:00:00Z");
  const m = first.getUTCMonth();
  if (m !== lastMonth) {
    // Label a month only if there is room before the next label (avoids "NovDec" at the left edge).
    if (x - lastLabelX >= 3 * step && wi < weeks.length - 2) {
      const name = first.toLocaleString("en-US", { month: "short", timeZone: "UTC" });
      months += `<text x="${x}" y="${top - 8}" ${font} font-size="11" fill="${C.label}">${name}</text>`;
      lastLabelX = x;
    } else if (lastLabelX > -Infinity && x - lastLabelX < 3 * step && wi <= 3) {
      // The label just drawn was for a month with only 1-2 weeks shown: replace it with this one.
      const name = first.toLocaleString("en-US", { month: "short", timeZone: "UTC" });
      months = `<text x="${x}" y="${top - 8}" ${font} font-size="11" fill="${C.label}">${name}</text>`;
      lastLabelX = x;
    }
    lastMonth = m;
  }
});

const days = [["Mon", 1], ["Wed", 3], ["Fri", 5]]
  .map(([n, i]) => `<text x="${left - 8}" y="${top + i * step + 9}" ${font} font-size="10" fill="${C.label}" text-anchor="end">${n}</text>`)
  .join("");

const legendX = width - 16 - 5 * step - 34;
const legendY = top + 7 * step + 14;
const legend =
  `<text x="${legendX - 6}" y="${legendY + 9}" ${font} font-size="10" fill="${C.label}" text-anchor="end">Less</text>` +
  Object.values(C.levels).map((f, i) => `<rect x="${legendX + i * step}" y="${legendY}" width="${cell}" height="${cell}" rx="2" fill="${f}"/>`).join("") +
  `<text x="${legendX + 5 * step + 4}" y="${legendY + 9}" ${font} font-size="10" fill="${C.label}">More</text>`;

const total = cal.totalContributions;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
<rect width="${width}" height="${height}" rx="10" fill="${C.bg}" stroke="#21262D"/>
<text x="${left}" y="22" ${font} font-size="13" fill="#C9D1D9">${esc(String(total))} contributions in the last year</text>
${months}${days}${cells}${legend}
</svg>
`;

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, svg);
console.log(`Wrote ${out}: ${total} contributions, ${weeks.length} weeks`);
