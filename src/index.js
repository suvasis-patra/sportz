import "./config/index.config.js";

import { app } from "./app.js";
import { loadConfig } from "./config/index.config.js";

async function main() {
  const config = loadConfig();

  if (config.env !== "local") {
    // run migrations
  }

  app.listen(config.port, () =>
    console.log(`app is runninng at ${config.port}`),
  );
}

main();
