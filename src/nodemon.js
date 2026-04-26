import rootWatching from "./utility/watchingRoot.js";
const rootPath = process.cwd();

const nodemon = async () => {
  try {
    await rootWatching(rootPath);
  } catch (err) {
    console.error(err);
  }
const watching_ext = [".js", ".ts", ".json", ".mjs", ".cjs"];
};

nodemon();

export { watching_ext };
