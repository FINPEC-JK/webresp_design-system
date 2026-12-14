// Re-transpila componentes e substitui seus blocos em _ds_bundle.js.
// Uso: bun scripts/rebuild-bundle.ts . components/auth/LoginScreen.jsx components/navigation/Sidebar.jsx
const root = process.argv[2];
const paths = process.argv.slice(3);
const t = new Bun.Transpiler({ loader: "jsx", target: "browser", tsconfig: { compilerOptions: { jsx: "react", jsxFactory: "React.createElement", jsxFragmentFactory: "React.Fragment" } } as any });
let bundle = await Bun.file(root + "/_ds_bundle.js").text();
for (const p of paths) {
  let src = await Bun.file((process.env.SRC || root) + "/" + p).text();
  src = src.replace(/^import React from "react";\s*$/m, "");
  const names = [...src.matchAll(/^export function (\w+)/gm)].map((m) => m[1]);
  src = src.replace(/^export function/gm, "function");
  let out = t.transformSync(src);
  if (/\bimport\b.*from|\bexport\b/.test(out)) throw new Error("leftover import/export in " + p);
  if (out.includes("</script")) throw new Error("</script in " + p);
  const block = `// ${p}\ntry { (() => {\n${out.trim()}\nObject.assign(__ds_scope, { ${names.join(", ")} });\n})(); } catch (e) { __ds_ns.__errors.push({ path: "${p}", error: String((e && e.message) || e) }); }\n`;
  const start = bundle.indexOf(`// ${p}\ntry {`);
  if (start < 0) throw new Error("block not found " + p);
  const endMarker = `__ds_ns.__errors.push({ path: "${p}"`;
  const e1 = bundle.indexOf(endMarker, start);
  const end = bundle.indexOf("\n", e1) + 1;
  bundle = bundle.slice(0, start) + block + bundle.slice(end);
  console.log("spliced", p, names);
}
await Bun.write(root + "/_ds_bundle.js", bundle);
