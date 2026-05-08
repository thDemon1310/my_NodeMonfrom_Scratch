import path from "path";
import { watching_ext } from "../nodemon.js";
const filterFile = async (filePath) => {
  const fileExt = path.extname(filePath);
  watching_ext.forEach((ext) => {
    if (ext == fileExt) {
      console.log(`Restaret the process`);
    }
  });
};

export default filterFile;
