import fs from "fs/promises";
import { watching_ext } from "../nodemon.js";
import filterFile from "./includedFile.js";
const rootWatching = async (dirPath) => {
  try {
    const content = fs.watch(dirPath, { recursive: true });
    for await (const event of content) {
      if (event.eventType == "change") {
        filterFile(event.filename, watching_ext);
      }
    }
  } catch (err) {
    console.error(err);
  }
};

export default rootWatching;
