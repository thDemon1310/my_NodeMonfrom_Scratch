import path from "path";
import { watching_ext } from "../nodemon.js";
const filterFile = async (filePath) => {
  const fileExt = path.extname(filePath);
  watching_ext.forEach((ext) => {
    if (ext == fileExt) {
      // child process logic
    }
  });
};

export default filterFile;
