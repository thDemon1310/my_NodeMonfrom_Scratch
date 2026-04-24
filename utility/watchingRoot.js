import fs from "fs/promises";

const rootWatching = async (dirPath) => {
  try {
    const content = fs.watch(dirPath, { recursive: true });
    for await (const event of content) {
      if (event.eventType == "change") {
        console.log(event);
      }
    }
  } catch (err) {
    console.error(err);
  }
};

export default rootWatching;
