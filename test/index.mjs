import "./config/setup.mjs";

import { run } from "worker-testbed";
import { glob } from "glob";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const files = await glob("**/*.test.mjs", {
  cwd: __dirname,
  ignore: ["node_modules/**", "index.mjs", "spec/optimizer.test.mjs"],
});

files.sort(); // Ensure deterministic order

for (const file of files) {
  try {
    await import(`./${file}`);
  } catch (e) {
    console.error(`\n❌ Failed to import test file: ${file}`);
    console.error(e);
    process.exit(1);
  }
}

run(import.meta.url, () => {
  console.log("All workers finished.");
});
