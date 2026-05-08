import rootWatching from "./utility/watchingRoot.js";
import { childServer } from "./utility/child_process_NodeServer.js";
const rootPath = process.cwd();
const watching_ext = [".js", ".ts", ".json", ".mjs", ".cjs"];

console.log(`Watching ${watching_ext}`);
const cmd = "node";
const serverPath = ["server.js"];

childServer(cmd, serverPath);

rootWatching(rootPath);

export { watching_ext, cmd, serverPath };
