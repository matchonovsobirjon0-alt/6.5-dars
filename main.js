const fs = require("fs");
const path = require("path");
const { add, subtract, displayResult } = require("./calculator");

const folders = ["html", "static"];

async function createFolder(folderName) {
  const folderPath = path.join(__dirname, folderName);
  await fs.promises.mkdir(folderPath, { recursive: true });
  console.log("Papka yaratildi:", folderPath);
}

async function main() {
  for (const folder of folders) {
    await createFolder(folder);
  }

  const firstNumber = 24;
  const secondNumber = 8;
  displayResult("Yig'indi", add(firstNumber, secondNumber));
  displayResult("Ayirma", subtract(firstNumber, secondNumber));

  const inputPath = path.join(__dirname, "input.txt");
  const text = fs.readFileSync(inputPath, "utf8");
  console.log("Fayldan o'qildi:", text);

  const greetingPath = path.join(__dirname, "salom.txt");
  fs.writeFileSync(greetingPath, "Salom, dunyo!", "utf8");
  console.log("Yangi faylga yozildi:", greetingPath);

  const randomNumbers = Array.from(
    { length: 10 },
    () => Math.floor(Math.random() * 10)
  );
  const numbersBuffer = Buffer.from(randomNumbers.join(", "), "utf8");
  const bufferPath = path.join(__dirname, "numbers-buffer.txt");
  fs.writeFileSync(bufferPath, numbersBuffer);

  const savedBuffer = fs.readFileSync(bufferPath);
  console.log("Tasodifiy sonlar:", savedBuffer.toString("utf8"));
}

main().catch((error) => {
  console.error("Dasturda xatolik:", error);
  process.exitCode = 1;
});

async function createTestingFolders() {
  for (const folder of ["__mocks__", "__tests__"]) {
    await createFolder(folder);
  }
}

createTestingFolders().catch((error) => {
  console.error("Test papkalarini yaratishda xatolik:", error);
  process.exitCode = 1;
});
