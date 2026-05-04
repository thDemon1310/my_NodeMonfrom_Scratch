import fs from "fs/promises";
import { watching_ext } from "../nodemon.js";
import filterFile from "./includedFile.js";
import debounce from "./debounce.js";

const debounceCallBack = (e, arr) => {
  filterFile(e.filename, arr);
};

const triggeringFuncAfterDelay = debounce(debounceCallBack, 500);

const rootWatching = async (dirPath) => {
  try {
    const content = fs.watch(dirPath, { recursive: true });
    for await (const event of content) {
      if (e.eventType == "change") {
        triggeringFuncAfterDelay(event, watching_ext);
      }
    }
  } catch (err) {
    console.error(err);
  }
};

export default rootWatching;
