import rootWatching from "./utility/watchingRoot.js";
const rootPath = process.cwd();
const watching_ext = [".js", ".ts", ".json", ".mjs", ".cjs"];
const nodemon = () => {
  console.log(`Watching ${watching_ext}`);
  rootWatching(rootPath);
};

nodemon();

export { watching_ext };
