const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const [book, build, pandoc = 'pandoc', pdftoppm = 'pdftoppm'] = process.argv.slice(2);
if (!book || !build) {
  throw new Error('Uso: node scripts/import-book.cjs <pasta do livro> <pasta compilada> [pandoc] [pdftoppm]');
}

const output = path.resolve(__dirname, '../content/imported');
const figuresDir = path.join(output, 'figures');
const bibliography = path.join(path.resolve(book), 'includes/bibliography.bib');
const chapterTwoIds = ['axiomas', 'extensao-compreensao', 'par', 'uniao-intersecao', 'classes',
  'potencia-substituicao', 'relacoes', 'funcoes', 'equivalencia', 'ordens'];
const names = {
  axiom: 'Axioma', claim: 'Afirmação', convention: 'Convenção', corollary: 'Corolário',
  definition: 'Definição', discussion: 'Discussão', displayaxiom: 'Axioma', example: 'Exemplo',
  exercise: 'Exercício', lemma: 'Lema', metacorollary: 'Metacorolário', metadefinition: 'Metadefinição',
  metalemma: 'Metalema', metaproposition: 'Metaproposição', metatheorem: 'Metateorema',
  metaTheoremDisplay: 'Metateorema', proposition: 'Proposição', pseudoargument: 'Pseudoargumento',
  theorem: 'Teorema', theoremDisplay: 'Teorema'
};
const descriptions = [
  'Sintaxe, dedução e os recursos da lógica de primeira ordem.',
  'Um percurso pelos axiomas de ZFC e pelas construções que dão origem a relações, funções e ordens.',
  'A construção de ω e as primeiras aplicações da indução e da recursão.',
  'Bijeções, conjuntos finitos e diferentes formas de enumerar.',
  'Boas ordens, ordinais e recursão transfinita.',
  'Cardinais iniciais, a função de Hartogs e operações cardinais básicas.',
  'Funções de escolha, boa-ordenação, lema de Zorn e aplicações.',
  'Somas, produtos, exponenciação cardinal e cofinalidade.',
  'Regularidade, recursão bem-fundada, hierarquia cumulativa e colapso de Mostowski.',
  'Interpretações, consistência relativa e fórmulas absolutas.',
  'Estruturas, satisfação, elementaridade e reflexão.',
  'Definibilidade e a construção do universo L.',
  'Noções de topologia, pré-ordens e abertos regulares.',
  'Ideais, filtros, conjuntos clube, ∆-sistemas e álgebras booleanas.',
  'Filtros genéricos, nomes, relação de forcing e preservação.',
  'Imersões completas, produtos e iterações de forcing.',
  'Construções dos inteiros, racionais e reais a partir dos naturais.'
];

function readSource(file) {
  return fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n').replace(/(?<!\\)%[^\n]*(?:\n[ \t]*|$)/g, '');
}

function group(source, start, open = '{', close = '}') {
  const index = start + source.slice(start).match(/^\s*/)[0].length;
  if (source[index] !== open) throw new Error(`Esperava ${open} perto de ${source.slice(start, start + 75)}`);
  let depth = 1;
  let braces = 0;
  for (let end = index + 1; end < source.length; end++) {
    if (source[end] === '\\') { end++; continue; }
    if (open !== '{' && source[end] === '{') braces++;
    if (open !== '{' && source[end] === '}') braces--;
    if (braces === 0 && source[end] === open) depth++;
    if (braces === 0 && source[end] === close && --depth === 0) {
      return { text: source.slice(index + 1, end), end: end + 1 };
    }
  }
  throw new Error(`Grupo aberto perto de ${source.slice(index, index + 75)}`);
}

function importFiles(file, source) {
  return [...source.matchAll(/\\subimport\s*\{([^}]*)\}\s*\{([^}]+)\}/g)].map((match) => {
    const name = match[2].trim().replace(/\.tex$/, '');
    return { path: path.resolve(path.dirname(file), match[1], `${name}.tex`), directive: match[0] };
  });
}

function expandFigures(file, source) {
  for (const child of importFiles(file, source)) {
    source = source.replace(child.directive, () => expandFigures(child.path, readSource(child.path)));
  }
  return source;
}

function plainTitle(title) {
  return title.replace(/\\texorpdfstring\{[^}]*\}\{([^}]*)\}/g, '$1').replace(/~/g, ' ').trim();
}

function namedHeading(source, name) {
  const match = new RegExp(`^\\\\${name}\\b`, 'm').exec(source);
  if (!match) throw new Error(`Sem \\${name}: ${source.slice(0, 75)}`);
  const start = match.index + match[0].length;
  const short = /^\s*\[/.test(source.slice(start)) ? group(source, start, '[', ']') : null;
  return group(source, short?.end ?? start);
}

function labels(source) {
  return [...source.matchAll(/\\label\s*\{([^}]+)\}/g)].map((match) => match[1]);
}

const chapterFiles = ['mainmatter/mainmatter.tex', 'appendix/appendix.tex'].flatMap((name) => {
  const file = path.join(book, name);
  return importFiles(file, readSource(file));
});
const targetByLabel = new Map();
const chapters = chapterFiles.map((file, index) => {
  const id = index >= 16 ? 'A' : String(index + 1);
  const source = readSource(file.path);
  const heading = namedHeading(source, 'chapter');
  const imported = importFiles(file.path, source);
  const intro = source.slice(heading.end, source.indexOf(imported[0].directive));
  for (const label of labels(intro)) targetByLabel.set(label, { chapter: id });
  const sections = imported.map((section, sectionIndex) => {
    const contents = expandFigures(section.path, readSource(section.path));
    const sectionHeading = namedHeading(contents, 'section');
    const slug = path.basename(section.path, '.tex').replace(/^(chap\d+|numbers)-/, '').toLowerCase();
    const noteId = id === '2' ? chapterTwoIds[sectionIndex] : `c${id.toLowerCase()}-${slug}`;
    const number = `${id}.${sectionIndex + 1}`;
    for (const label of labels(contents)) targetByLabel.set(label, { id: noteId, number, chapter: id });
    return { id: noteId, title: plainTitle(sectionHeading.text), number, source: contents.slice(sectionHeading.end) };
  });
  return { id, title: plainTitle(heading.text), description: descriptions[index], intro, sections };
});

const aux = fs.readFileSync(path.join(build, 'main.aux'), 'utf8');
const referenceNumbers = new Map([...aux.matchAll(/^\\newlabel\{([^}]+)\}/gm)].map((match) => {
  const payload = group(aux, match.index + match[0].length).text;
  return [match[1], group(payload, 0).text.replace(/^\{([\w.]+)\}$/, '$1')];
}));
const macroText = readSource(path.join(book, 'includes/math-commands.tex'));
const macros = macroText.split('\n').filter((line) => /^\\(?:newcommand|DeclareMathOperator)\b/.test(line)).join('\n');
const theoremStyles = readSource(path.join(book, 'includes/theorems.tex'));
const boxStyles = new Map([...theoremStyles.matchAll(/\\tcolorboxenvironment\{(\w+)\}\{\s*(definition|result)Style\b/g)]
  .map(([, environment, style]) => [environment, style]));
boxStyles.set('displayaxiom', boxStyles.get('displayaxiominner'));
boxStyles.set('example', 'example');
const missingReferences = new Map();
const conversionWarnings = [];
const convertedFigures = new Set();

function call(executable, args, options) {
  const result = spawnSync(executable, args, { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024, ...options });
  if (result.error || result.status !== 0) throw new Error(result.error || result.stderr || result.stdout);
  return result;
}

function figureImage(name) {
  if (!/^[\w-]+$/.test(name)) throw new Error(`Nome de figura inesperado: ${name}`);
  if (!convertedFigures.has(name)) {
    const pdf = path.join(build, 'figures', `${name}.pdf`);
    call(pdftoppm, ['-f', '1', '-l', '1', '-scale-to', '1500', '-png', '-singlefile', pdf, path.join(figuresDir, name)]);
    convertedFigures.add(name);
  }
  return `content/imported/figures/${name}.png`;
}

function preserveLists(source) {
  const stack = [];
  const formats = [];
  const series = new Map();
  const texLists = /\\(?:begin\{(enumerate|itemize)\}(?:[ \t]*\[([^\]]+)\])?|end\{(enumerate|itemize)\}|(item)\b)/g;
  const text = source.replace(texLists, (directive, begin, options, end) => {
    if (begin) {
      const option = options?.match(/\blabel\s*=\s*\(([A-Za-z]*)\\(roman|alph|arabic)\*('?)\)/);
      const saved = options?.match(/\b(?:series|resume)\s*=\s*(\w+)/)?.[1];
      const start = saved && /\bresume\s*=/.test(options) ? (series.get(saved) || 1) : 1;
      stack.push({ saved, next: start });
      if (!option) return directive;
      const [, prefix, style, suffix] = option;
      const type = { roman: 'i', alph: 'a', arabic: '1' }[style];
      const index = formats.push({ type, prefix, suffix, start }) - 1;
      return `\n\n\\hypertarget{web-list-${index}}{}\n\n\\begin{enumerate}`;
    }
    if (end) {
      const list = stack.pop();
      if (list?.saved) series.set(list.saved, list.next);
    } else if (stack.length) stack.at(-1).next++;
    return directive;
  });
  return { text, formats };
}

function renderSource(section) {
  let source = section.source;
  const coloredVariables = source.includes('\\textcolor{red}{x_1}');
  source = source.replace(/\\mathbbm\b/g, '\\mathbb').replace(/\\centernot\b/g, '\\not')
    .replace(/\\textcolor\{red\}\{x_1\}/g, '\\mathbf{x_1}')
    .replace(/\\qedhere\b/g, '');
  // Keep mathematics and emphasized text separate inside aligned examples.
  for (const text of [...source.matchAll(/\\text(?=\{)/g)].reverse()) {
    const argument = group(source, text.index + text[0].length);
    if (!/\$[^$]+\$|\\emph\{[^{}]+\}/.test(argument.text)) continue;
    const parts = argument.text.split(/(\$[^$]+\$|\\emph\{[^{}]+\})/).filter(Boolean);
    const replaced = parts.map((part) => {
      if (part.startsWith('$')) return ` ${part.slice(1, -1)} `;
      if (part.startsWith('\\emph{')) return `\\textit{${part.slice(6, -1)}}`;
      return `\\text{${part}}`;
    }).join('');
    source = source.slice(0, text.index) + replaced + source.slice(argument.end);
  }
  const figures = [];
  source = source.replace(/\\tikzsetnextfilename\{([^}]+)\}\s*\\begin\{tikzpicture\}[\s\S]*?\\end\{tikzpicture\}/g,
    (_, name) => `\\includegraphics{${figureImage(name)}}`);
  source = source.replace(/\\begin\{figure\}(?:\[[^\]]*\])?([\s\S]*?)\\end\{figure\}/g, '$1');
  source = source.replace(/\\begin\{center\}([\s\S]*?)\\end\{center\}/g, '$1');
  source = source.replace(/\\captionsetup\{[^}]*\}|\\centering\b/g, '');

  // Pair figure imports with the source's numbered label and its caption.
  source = source.replace(/\\includegraphics\{(content\/imported\/figures\/[^}]+)\}\s*\\caption(?:of\{figure\})?\s*(?=\{)/g,
    (directive, image, offset) => {
      figures.push({ image, offset, caption: group(source, offset + directive.length) });
      return directive;
    });
  for (const figure of figures.reverse()) {
    const rest = source.slice(figure.caption.end);
    const label = rest.match(/^\s*\\label\s*\{([^}]+)\}/);
    const number = label && referenceNumbers.get(label[1]);
    const anchor = label ? `\\hypertarget{${label[1]}}{}` : '';
    const caption = `\\textbf{Figura${number ? ` ${number}` : ''}.} ${figure.caption.text}`;
    const content = `\n\n\\begin{quote}\n${anchor}\\includegraphics{${figure.image}}\n\n${caption}\n\\end{quote}\n\n`;
    source = source.slice(0, figure.offset) + content + rest.slice(label?.[0].length || 0);
  }

  source = source.replace(/\\index\s*\{(?:[^{}]|\{[^{}]*\})*\}/g, '');
  source = source.replace(/\\section\*\{/g, '\\subsection*{');
  source = source.replace(/\\(?:begin|end)\{multicols\}(?:\{\d+\})?/g, '');
  source = source.replace(/\\(begin|end)\{(?:align|alignat|gather|equation)(?:\*)?\}[\s\S]*?\\end\{(?:align|alignat|gather|equation)(?:\*)?\}/g,
    (formula) => {
      const anchors = labels(formula).map((label) => `\\hypertarget{${label}}{}`).join('');
      const cleaned = formula.replace(/\\label\s*\{[^}]+\}/g, '');
      return anchors ? `\n\n${anchors}\n\n${cleaned}\n\n` : cleaned;
    });

  let theoremNumber = 0;
  let exerciseNumber = 0;
  let cursor = 0;
  let wrapped = '';
  for (const match of source.matchAll(/\\(begin|end)\{(\w+)\}/g)) {
    const [, boundary, environment] = match;
    if (!Object.hasOwn(names, environment) || match.index < cursor) continue;
    wrapped += source.slice(cursor, match.index);
    cursor = match.index + match[0].length;
    if (boundary === 'end') {
      wrapped += '\n\\end{quote}\n';
      continue;
    }
    const option = source.slice(cursor).match(/^[ \t]*\[/) ? group(source, cursor, '[', ']') : null;
    if (option) cursor = option.end;
    const title = source.slice(cursor).match(/^[ \t]*\(/) ? group(source, cursor, '(', ')') : null;
    if (title) cursor = title.end;
    const unnumbered = ['discussion', 'displayaxiom', 'theoremDisplay', 'metaTheoremDisplay'].includes(environment);
    const label = source.slice(cursor).match(/^\s*\\label\s*\{([^}]+)\}/)?.[1];
    const computed = unnumbered ? '' : `${section.number}.${environment === 'exercise' ? ++exerciseNumber : ++theoremNumber}`;
    const number = referenceNumbers.get(label) || computed;
    const suffix = option ? ` (${option.text})` : '';
    const text = `\\textbf{${names[environment]}${number ? ` ${number}` : ''}.}${suffix}${title ? ` \\emph{${title.text}.}` : ''}`;
    const style = boxStyles.get(environment);
    const marker = style ? `\\hypertarget{web-box-${style}}{}\n\n` : '';
    wrapped += `\n\\begin{quote}\n${marker}${text} `;
  }
  source = wrapped + source.slice(cursor);
  // Leave heading labels for Pandoc. Other labels become explicit jump targets.
  source = source.replace(/(^[^\n]*\\(?:subsection|subsubsection)\*?\{[^\n]*)(\\label\s*\{[^}]+\})|\\label\s*\{([^}]+)\}/gm,
    (_, heading, existing, label) => heading ? heading + existing : `\\hypertarget{${label}}{}`);
  source = source.replace(/\\(eqref|ref)\s*\{([^}]+)\}/g, (_, type, label) => {
    const target = targetByLabel.get(label);
    const number = referenceNumbers.get(label) || target?.number || target?.chapter;
    if (!target || !number) missingReferences.set(label, section.id);
    if (!target) return number || '?';
    const location = target.id ? `#notas/${target.id}${target.chapter === '2' ? '' : `~${label}`}`
      : target.chapter === '2' ? '#roteiro' : `#capitulos/${target.chapter}`;
    return `\\href{${location}}{${type === 'eqref' ? `(${number})` : number}}`;
  });
  const lists = preserveLists(source);
  let prepared = lists.text;
  for (const item of [...prepared.matchAll(/\\item[ \t]*(?=\[)/g)].reverse()) {
    const label = group(prepared, item.index + item[0].length, '[', ']');
    prepared = prepared.slice(0, item.index) + '\\item \\hypertarget{web-custom-item}{}'
      + `\\textbf{${label.text}} ` + prepared.slice(label.end);
  }

  const args = ['--from=latex+latex_macros+raw_tex', '--to=html5', '--math-method=mathml', '--shift-heading-level-by=1',
    '--wrap=none', '--metadata=lang:pt-BR'];
  if (/\\cite\b/.test(source)) args.push('--citeproc', '--bibliography', bibliography, '--metadata=reference-section-title:Referências');
  const input = `${macros}\n${prepared}`;
  let result;
  try {
    result = call(pandoc, args, { input });
  } catch (error) {
    const diagnostic = path.join(os.tmpdir(), `set-theory-${section.id}.tex`);
    fs.writeFileSync(diagnostic, input);
    const line = Number(error.message.match(/line (\d+)/)?.[1]);
    const excerpt = line ? input.split('\n').slice(Math.max(0, line - 13), line + 3).join('\n') : '';
    throw new Error(`${section.id} (${diagnostic})\n${error.message}\n${excerpt}`);
  }
  if (result.stderr) conversionWarnings.push({ id: section.id, warnings: result.stderr.trim() });
  const rendered = coloredVariables ? result.stdout.replaceAll('<msub><mi mathvariant="bold">𝐱</mi><mn mathvariant="bold">𝟏</mn></msub>',
    '<mstyle mathcolor="#a12c24"><msub><mi>x</mi><mn>1</mn></msub></mstyle>') : result.stdout;
  return rendered.replace(/<em>Proof\.<\/em>/g, '<em>Demonstração.</em>')
    .replace(/<math[^>]*display="block">[\s\S]*?<\/math>/g, '<span class="display-math">$&</span>')
    .replace(/<blockquote>\s*<div id="web-box-(definition|result|example)">\s*<\/div>/g, '<blockquote class="book-$1">')
    .replace(/<div id="web-list-(\d+)">\s*<\/div>\s*<ol[^>]*>/g, (_, index) => {
      const { type, prefix, suffix, start } = lists.formats[Number(index)];
      return `<ol class="book-list" type="${type}" start="${start}" data-prefix="${prefix}" style="--list-prefix: &quot;${prefix}&quot;; --list-suffix: &quot;${suffix}&quot;">`;
    })
    .replace(/<li>\s*<div id="web-custom-item">\s*<\/div>/g, '<li class="book-named-item">')
    .replace(/<blockquote>(\s*<div id="fig:[^"]+">\s*<\/div>)?\s*<p>(<img [^>]+>)<\/p>\s*<p>([\s\S]*?)<\/p>\s*<\/blockquote>/g,
      '<figure class="book-figure">$1$2<figcaption>$3</figcaption></figure>')
    .replace(/<img src="(content\/imported\/figures\/[^\"]+)"\s*\/>/g, '<img src="$1" alt="" loading="lazy">')
    .trim();
}

fs.mkdirSync(figuresDir, { recursive: true });
const catalog = [];
for (const chapter of chapters) {
  const { intro, sections, ...info } = chapter;
  const noteIndex = sections.map(({ source, ...note }) => note);
  const introHtml = chapter.id === '2' ? '' : renderSource({ id: `chapter-${info.id}`, number: info.id, source: intro });
  catalog.push({ ...info, introHtml, notes: noteIndex });
  if (chapter.id !== '2') {
    const notes = Object.fromEntries(sections.map((section) => [section.id, renderSource(section)]));
    fs.writeFileSync(path.join(output, `chapter-${chapter.id}.js`), `bookText.set(${JSON.stringify(chapter.id)}, ${JSON.stringify(notes, null, 2)});\n`);
  }
  console.log(`${chapter.id} ${chapter.title} · ${sections.length} seções`);
}
fs.writeFileSync(path.join(output, 'catalog.js'), `const bookCatalog = ${JSON.stringify(catalog, null, 2)};\nconst bookText = new Map();\n`);
console.log(`Figuras: ${convertedFigures.size}. Referências com problemas: ${missingReferences.size}.`);
if (missingReferences.size) console.warn(JSON.stringify(Object.fromEntries(missingReferences)));
if (conversionWarnings.length) console.warn(JSON.stringify(conversionWarnings));
