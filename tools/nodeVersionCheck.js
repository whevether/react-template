const [major, minor] = process.versions.node.split(".").map(Number);
const supported =
  (major === 22 && minor >= 22) ||
  (major === 24 && minor >= 11) ||
  major > 24;

if (!supported) {
  throw new Error("当前项目需要 Node.js ^22.22.0 或 >=24.11.0。");
}
