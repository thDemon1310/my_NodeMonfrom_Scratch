import { spawn } from "child_process";
import { log } from "console";
let child = null;
const childServer = (cmd, arg = []) => {
  child = spawn(cmd, arg, {
    stdio: "inherit",
  });
  child.once("close", (code) => {
    log(`Processed with the code ${code}`);
    child = null;
  });
};

const restartChildServer = () => {};

export { childServer, restartChildServer };
