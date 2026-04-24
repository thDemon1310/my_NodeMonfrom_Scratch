import fs from "fs/promises";

const rootWatching = async (dirPath) => {
  try {
    const content = await fs.watch(dirPath, { recursive: true });
    for await (const event of content) {
      console.log(event);
    }
  } catch (err) {
    console.error(err);
  }
};

export default rootWatching;
