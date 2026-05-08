import fs from "fs/promises";
import filterFile from "./includedFile.js";
import debounce from "./debounce.js";

const debounceCallBack = (e) => {
  filterFile(e.filename);
};

const triggeringFuncAfterDelay = debounce(debounceCallBack, 500);

const rootWatching = async (dirPath) => {
  try {
    const content = fs.watch(dirPath, { recursive: true });
    for await (const event of content) {
      if (event.eventType == "change") {
        console.log(event);
        triggeringFuncAfterDelay(event);
      }
    }
  } catch (err) {
    console.error(err);
  }
};

export default rootWatching;
