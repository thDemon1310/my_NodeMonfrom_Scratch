import rootWatching from "./utility/watchingRoot.js";
import { childServer } from "./utility/child_process_NodeServer.js";
const rootPath = process.cwd();
const watching_ext = [".js", ".ts", ".json", ".mjs", ".cjs"];
const nodemon = () => {
  console.log(`Watching ${watching_ext}`);
  let cmd = "node";
  let serverPath = ["server.js"];
  childServer(cmd, serverPath);
  rootWatching(rootPath);
};

nodemon();

export { watching_ext };
