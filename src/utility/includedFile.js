import path from "path";
import { cmd, serverPath, watching_ext } from "../nodemon.js";
import { restartChildServer } from "./child_process_NodeServer.js";
const filterFile = async (filePath) => {
  const fileExt = path.extname(filePath);
  watching_ext.forEach((ext) => {
    if (ext == fileExt) {
      // child process logic
      restartChildServer(cmd, serverPath);
    }
  });
};

export default filterFile;
