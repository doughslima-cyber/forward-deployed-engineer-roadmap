// Gera o site estático (public/) a partir de README.pt-BR.md.
// O Markdown continua sendo a fonte única: edite a tradução lá e rode `npm run build`.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { marked } from "marked";
import { createHash } from "node:crypto";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public");
// Cada página referencia os arquivos exatos do build, mesmo com versões antigas no cache.
const assets = {};
for (const file of ["firebase-config.js", "styles.css", "app.js", "sync.js", "favicon.svg"]) {
  let content = readFileSync(join(root, "site", file), "utf8");
  if (file === "sync.js") content = content.replace('"./firebase-config.js"', '"./' + assets["firebase-config.js"].name + '"');
  const hash = createHash("sha256").update(content).digest("hex").slice(0, 12);
  const name = file.replace(/(\.[^.]+)$/, "." + hash + "$1");
  assets[file] = { name, content };
}
// Normaliza CRLF (checkout no Windows) para as regex de seção funcionarem.
const md = readFileSync(join(root, "README.pt-BR.md"), "utf8").replace(/\r\n/g, "\n");

// Links externos abrem em nova aba.
marked.use({
  renderer: {
    link({ href, title, tokens }) {
      const text = this.parser.parseInline(tokens);
      const ext = /^https?:\/\//.test(href);
      const t = title ? ` title="${title}"` : "";
      return `<a href="${href}"${t}${ext ? ' target="_blank" rel="noopener"' : ""}>${text}</a>`;
    },
  },
});

// Quebra o documento em seções "### Título".
const sections = [];
let current = null;
for (const line of md.split("\n")) {
  const h = line.match(/^### (.+)$/);
  if (h) {
    current = { title: h[1].trim(), body: [] };
    sections.push(current);
  } else if (current) {
    current.body.push(line);
  }
}
const find = (prefix) => {
  const s = sections.find((x) => x.title.startsWith(prefix));
  if (!s) throw new Error(`Seção não encontrada no README.pt-BR.md: "${prefix}"`);
  return s;
};

const notice = md.match(/^> \*\*Sobre esta tradução:\*\*.*$/m)?.[0];
if (!notice) throw new Error("Nota de tradução não encontrada no README.pt-BR.md");

const intro = ["Quem é um Forward Deployed Engineer?", "O ciclo de um engajamento de FDE", "Como usar este roadmap"].map(find);
const steps = sections
  .filter((s) => /^Etapa \d+:/.test(s.title))
  .map((s) => {
    const [, num, name] = s.title.match(/^Etapa (\d+): (.+)$/);
    return { num: Number(num), name, body: s.body.join("\n").trim() };
  });
if (steps.length !== 15) throw new Error(`Esperava 15 etapas (0 a 14), encontrei ${steps.length}`);
const license = find("Licença");

// Separa o texto introdutório da etapa da lista de artigos, para numerar o progresso.
function renderStep(step) {
  const tokens = marked.lexer(step.body);
  let html = "";
  let items = 0;
  for (const tok of tokens) {
    if (tok.type === "list") {
      const lis = tok.items.map((it) => {
        const inner = marked.parseInline(it.text);
        const href = it.text.match(/\]\(([^)]+)\)/)?.[1];
        if (!href) return `<li class="plain">${inner}</li>`;
        items++;
        const isVideo = /\(Vídeo\)\s*$/.test(it.text);
        const label = inner.replace(/\s*\(Vídeo\)\s*$/, "");
        return `<li class="item${isVideo ? " video" : ""}">
          <label><input type="checkbox" data-id="${href}" aria-label="Marcar como concluído"></label>
          <span class="kind">${isVideo ? "Vídeo" : "Artigo"}</span>
          <span class="title">${label}</span>
        </li>`;
      });
      html += `<ul class="${items ? "items" : "plain-list"}">${lis.join("")}</ul>`;
    } else {
      html += marked.parser([tok]);
    }
  }
  return { html, items };
}

const stepHtml = steps
  .map((s) => {
    const { html, items } = renderStep(s);
    return `<section class="step" id="etapa-${s.num}" data-step="${s.num}">
      <header class="step-head">
        <span class="step-num">${String(s.num).padStart(2, "0")}</span>
        <div>
          <h2>${s.name}</h2>
          ${items ? `<div class="step-progress"><div class="bar"><span></span></div><small><b class="done">0</b>/${items} concluídos</small></div>` : ""}
        </div>
      </header>
      <div class="step-body">${html}</div>
    </section>`;
  })
  .join("\n");

const nav = steps
  .map((s) => `<li><a href="#etapa-${s.num}"><span class="n">${s.num}</span><span class="t">${s.name}</span><span class="pct" data-step-pct="${s.num}"></span></a></li>`)
  .join("");

const introHtml = intro
  .map((s) => `<section class="intro-block"><h2>${s.title}</h2>${marked.parse(s.body.join("\n"))}</section>`)
  .join("");

const noticeHtml = marked.parse(
  notice
    .replace(/^> /, "")
    .replace("](README.md)", "](https://github.com/amitshekhariitbhu/forward-deployed-engineer-roadmap/blob/main/README.md)"),
);
const licenseCode = license.body.join("\n").match(/```\n([\s\S]*?)```/)?.[1] ?? "";

const page = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Roadmap de Forward Deployed Engineer (pt-BR)</title>
<meta name="description" content="Tradução para o português do roteiro passo a passo para se tornar um Forward Deployed Engineer (FDE) em IA.">
<link rel="icon" href="${assets["favicon.svg"].name}" type="image/svg+xml">
<link rel="stylesheet" href="${assets["styles.css"].name}">
</head>
<body>
<header class="hero">
  <div class="wrap">
    <p class="eyebrow">Tradução não oficial · pt-BR</p>
    <h1>Roadmap de Forward Deployed Engineer</h1>
    <p class="lede">Um roteiro passo a passo para se tornar um Forward Deployed Engineer (FDE) em IA, com um artigo para cada tópico.</p>
    <div class="overall">
      <div class="bar"><span id="overall-bar"></span></div>
      <p><b id="overall-done">0</b> de <b id="overall-total">0</b> itens concluídos <button id="reset" type="button">Zerar progresso</button></p>
      <p class="account" id="account" hidden></p>
    </div>
    <div class="notice">${noticeHtml}</div>
  </div>
</header>

<div class="layout wrap">
  <nav class="toc" aria-label="Etapas">
    <p class="toc-title">Etapas</p>
    <ol>${nav}</ol>
  </nav>
  <main>
    ${introHtml}
    ${stepHtml}
  </main>
</div>

<footer class="footer">
  <div class="wrap">
    <p><strong>Créditos.</strong> Conteúdo original: <a href="https://github.com/amitshekhariitbhu/forward-deployed-engineer-roadmap" target="_blank" rel="noopener">Forward Deployed Engineer Roadmap</a>, criado e mantido por Amit Shekhar, fundador da <a href="https://outcomeschool.com" target="_blank" rel="noopener">Outcome School</a>. Os artigos e vídeos com link estão em inglês e pertencem aos seus autores.</p>
    <p><strong>Esta versão.</strong> Tradução para o português do Brasil por Douglas Lima: texto traduzido, títulos dos artigos traduzidos (links mantidos para os originais) e apresentação em formato de site. Não é oficial nem endossada pela Outcome School. Seu progresso fica salvo neste navegador e, se você entrar com Google, também na sua conta (só a lista de itens concluídos).</p>
    <details>
      <summary>Licença (Apache License 2.0)</summary>
      <pre>${licenseCode.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</pre>
      <p><a href="LICENSE.txt">Texto completo da licença</a></p>
    </details>
  </div>
</footer>
<script src="${assets["app.js"].name}"></script>
<script type="module" src="${assets["sync.js"].name}"></script>
</body>
</html>
`;

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "index.html"), page);
for (const asset of Object.values(assets)) writeFileSync(join(out, asset.name), asset.content);
copyFileSync(join(root, "LICENSE"), join(out, "LICENSE.txt"));

const total = (page.match(/data-id=/g) || []).length;
console.log(`public/index.html gerado: ${steps.length} etapas, ${total} itens.`);
