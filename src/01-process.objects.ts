// env variables
// command line arguments
// exit code
// process lifecycle events
// read backend port from env variable
// read secrets
// read CLI arguments

// to import process from "node:process", add to tsconfig.json:
// "types": ["node"],
import process from "node:process";

// dotenv

const nodeEnv = process.env.NODE_ENV ?? "development";

// process.env values are always strings or undefined

// const port = process.env.PORT ? parseInt(process.env.PORT) : 3000;
const port = Number(process.env.PORT) ?? 3000;

console.log(`NODE_ENV: ${nodeEnv} and port: ${port}`);

console.log("process.argv:", process.argv);

// to see arguments, run:
// node dist/index.js arg1 arg2 arg3
// or npx tsx src/01-process.objects.ts arg1 arg2 arg3
const args = process.argv.slice(0);
console.log("args:", args);

console.log("========");
args.map((arg, index) => {
  console.log(`arg ${index + 1}:`, arg);
});

console.log("========");

const command = process.argv[2] ?? "start";
//fail flag
//crash flag
const shouldFail = process.argv.includes("--fail");

const shouldCrash = process.argv.includes("--crash");

const shouldWhack = process.argv.includes("--whack");

process.on("exit", (code) => {
  console.log(`Process is exiting with code: ${code}`);
});

function runApp(): void {
  console.log({ command });
  if (shouldFail) {
    console.error("Manual Failing...with --fail flag");
    process.exit(1);
  }
  if (shouldCrash) {
    console.error("Manual Crashing...with --crash flag");
    process.exit(1);
  }
  if (shouldWhack) {
    console.error("Manual Whacking...with --whack flag");
    process.exit(1);
  }
}

runApp();
