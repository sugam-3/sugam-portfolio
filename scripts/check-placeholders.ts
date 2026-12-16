import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

// Your checklist before deployment. It lists every placeholder still left
// in the content files in src/data. It exits with a failure code while any
// remain, so it can be used as a gate.

const dataFolder = path.join(process.cwd(), "src", "data");

const patterns: { label: string; pattern: RegExp }[] = [
  { label: "text in [square brackets]", pattern: /"[^"\n]*\[[^\]"\n]+\][^"\n]*"/ },
  { label: "the word 'placeholder'", pattern: /placeholder/i },
  { label: "a 'your-username' link", pattern: /your-username/i },
  { label: "an example.com address", pattern: /example\.com/i },
  { label: "a 'Tech A' style technology", pattern: /"Tech [A-Z]"/ },
];

const files = readdirSync(dataFolder).filter(
  (file) => file.endsWith(".ts") && !file.endsWith(".test.ts"),
);

let total = 0;

for (const file of files) {
  const lines = readFileSync(path.join(dataFolder, file), "utf8").split(/\r?\n/);

  lines.forEach((line, index) => {
    const trimmed = line.trim();

    // Comments explain how to use the files. They are not content.
    if (trimmed.startsWith("//") || trimmed.startsWith("/*") || trimmed.startsWith("*")) {
      return;
    }

    for (const { label, pattern } of patterns) {
      if (pattern.test(line)) {
        total += 1;
        console.log(`src/data/${file}:${index + 1}  (${label})`);
        console.log(`    ${trimmed}`);
        break;
      }
    }
  });
}

console.log("");
if (total === 0) {
  console.log("No placeholders found in src/data.");
} else {
  console.log(`${total} line(s) still contain placeholders. Replace them with real content.`);
}

// Reminders (these do not fail the check).
const profileText = readFileSync(path.join(dataFolder, "profile.ts"), "utf8");
if (!/^\s*photo:/m.test(profileText)) {
  console.log("Reminder: no photo is set in src/data/profile.ts.");
}
if (!/^\s*(email|githubUrl|linkedinUrl):/m.test(profileText)) {
  console.log("Reminder: no contact details are set in src/data/profile.ts.");
}
if (!existsSync(path.join(process.cwd(), "public", "documents", "Sugam-Resume.pdf"))) {
  console.log("Reminder: no resume PDF at public/documents/Sugam-Resume.pdf.");
}

process.exitCode = total > 0 ? 1 : 0;