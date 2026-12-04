// Lists every placeholder and empty list still left in src/content/siteContent.js.
// Run it before deploying:  npm run check
// It only reports; it never blocks a build.
import * as content from "../src/content/siteContent.js";

const found = [];

function walk(value, path) {
  if (typeof value === "string") {
    if (value.startsWith("[PLACEHOLDER")) found.push({ path, note: value });
  } else if (Array.isArray(value)) {
    value.forEach((v, i) => walk(v, `${path}[${i}]`));
  } else if (value && typeof value === "object") {
    Object.entries(value).forEach(([k, v]) => walk(v, path ? `${path}.${k}` : k));
  }
}

for (const [name, value] of Object.entries(content)) {
  if (typeof value !== "function") walk(value, name);
}

// Lists that show a placeholder on the site while empty.
const emptyLists = {
  "featuredProject.screenshots": content.featuredProject.screenshots,
  "featuredProject.stack": content.featuredProject.stack,
  "featuredProject.features": content.featuredProject.features,
  "featuredProject.architecture": content.featuredProject.architecture,
  "featuredProject.challenges": content.featuredProject.challenges,
  mlExperiments: content.mlExperiments,
  "about.interests": content.about.interests,
  skills: content.skills,
};
const empty = Object.entries(emptyLists).filter(([, v]) => v.length === 0);

console.log("\nPortfolio content check\n");
if (found.length === 0 && empty.length === 0) {
  console.log("No placeholders left. Remember to replace YOUR-DOMAIN in index.html after deploying.\n");
} else {
  if (found.length) {
    console.log(`Placeholder values still to replace (${found.length}):`);
    found.forEach((f) => console.log(`  - ${f.path}`));
  }
  if (empty.length) {
    console.log(`\nEmpty lists that show a placeholder on the site (${empty.length}):`);
    empty.forEach(([k]) => console.log(`  - ${k}`));
  }
  console.log("\nEdit src/content/siteContent.js, then run this again.");
  console.log("After deploying, also replace YOUR-DOMAIN in index.html (share image URL).\n");
}
