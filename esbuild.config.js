import esbuild from "esbuild";

esbuild
  .build({
    entryPoints: ["src/nodemon.js"],
    bundle: true,
    platform: "node",
    target: "es6",
    format: "esm",
    packages: "external",
    outfile: "dist/nodemonPackage.js",
  })
  .then(() => {
    console.log("Build sucessfull");
  })
  .catch(() => {
    console.log("build faild");
    return process.exit(1);
  });
