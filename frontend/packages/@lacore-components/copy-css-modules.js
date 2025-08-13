const glob = require("glob");
const fs = require("fs-extra");
const path = require("path");

const sourceDir = "src"; // Папка, где находятся CSS модули
const outputDir = "dist"; // Папка, куда будут скопированы CSS модули

// Используем glob для поиска всех CSS модулей во вложенных папках
const cssFiles = glob.sync(`${sourceDir}/**/*.module.css`);

// Копируем каждый найденный CSS модуль в папку outputDir
cssFiles.forEach((file) => {
  const relativePath = path.relative(sourceDir, file);
  const outputPath = path.join(outputDir, relativePath);

  fs.copySync(file, outputPath);
});
