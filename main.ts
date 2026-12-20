const fs = require("fs");
const path = require("path");

// One-line excuse: the job itself caused the lateness — over-diligence
// reframed as obedience, with the punchline on the final words.
const line = "Sorry I'm late — I read the employee handbook cover to cover, and page 47 said 'arrive refreshed,' so I obeyed and went back to bed.";

const charCount = [...line].length;
if (!line.trim() || /[\r\n]/.test(line) || charCount > 160) {
  throw new Error(
    `Entry must be one non-empty line of at most 160 characters (got ${charCount}).`
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), line + "\n", "utf8");
