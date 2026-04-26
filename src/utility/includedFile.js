import path from "path";
const filterFile = async (filePath, ext_arr) => {
  const fileExt = path.extname(filePath);
  ext_arr.forEach((element) => {
    if (element == fileExt) {
      console.log(`Change dected Restarting`);
    }
  });
};

export default filterFile;
