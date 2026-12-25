import { readFileSync, writeFileSync } from "node:fs";
let s = readFileSync("gen5.mjs", "utf8");
const need = (a) => { if (!s.includes(a)) throw new Error("anchor missing: " + a.slice(0, 50)); };
need("const repoCard = (name, phone, folded) => {"); need("const repoList ="); need(".phone .addb { margin-left:auto; }");
s = s.replace("const repoCard = (name, phone, folded) => {", "const repoCardOld = (name, phone, folded) => {");
s = s.replace("const repoList =", readFileSync("ins.txt", "utf8") + "const repoList =");
s = s.replace(".phone .addb { margin-left:auto; }", ".phone .addb { margin-left:auto; }\n" + readFileSync("cssadd.txt", "utf8").trimEnd());
s = s.split("doc(390, 844").join("doc(360, 844");
writeFileSync("gen5.mjs", s); console.log("patched7");
