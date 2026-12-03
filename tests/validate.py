"""Check the skill's own structure.  python3 tests/validate.py
Frontmatter, links between the guides, files the guides name, helpers and components they promise, version numbers,
and the house rule on punctuation. Exit code 1 on any finding."""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SK = os.path.join(ROOT, "skills", "present-to-me")
ST = os.path.join(SK, "assets", "starter")
bad = []
skill = open(os.path.join(SK, "SKILL.md"), encoding="utf-8").read()
fm = re.match(r"---\n([\s\S]*?)\n---\n", skill).group(1)
name = re.search(r"^name: (.+)$", fm, re.M).group(1).strip()
desc = re.search(r"^description: (.+)$", fm, re.M).group(1).strip()
version = re.search(r'version: "([^"]+)"', fm).group(1)
print(f"name {name} · version {version} · description {len(desc)} chars · SKILL.md {skill.count(chr(10))} lines")
if name != os.path.basename(SK): bad.append("the skill's name differs from its folder")
if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", name) or len(name) > 64: bad.append("name format")
if len(desc) > 1024: bad.append(f"description is {len(desc)} characters, over 1024")
extra = set(re.findall(r"^([a-z-]+):", fm, re.M)) - {"name", "description", "license", "compatibility", "metadata", "allowed-tools"}
if extra: bad.append(f"frontmatter keys outside the spec: {sorted(extra)}")
if json.load(open(os.path.join(ROOT, ".claude-plugin", "plugin.json")))["version"] != version: bad.append("plugin.json and SKILL.md give different versions")
json.load(open(os.path.join(ROOT, ".claude-plugin", "marketplace.json")))

SKIP = ("node_modules", os.sep + "dist", os.sep + "shots", os.sep + ".git", os.sep + "public-build", os.path.join("anatomy", "kit"), ".impeccable")
def files(exts):
    for d, _, fs in os.walk(ROOT):
        if any(x in d for x in SKIP): continue
        for f in fs:
            if f.endswith(exts): yield os.path.join(d, f)

# every relative link in a Markdown file leads to a file
for p in files((".md",)):
    text = open(p, encoding="utf-8").read()
    for link in re.findall(r"\[[^\]]*\]\(([^)]+)\)", text):
        if link.startswith(("http", "#", "mailto:")): continue
        if not os.path.exists(os.path.normpath(os.path.join(os.path.dirname(p), link.split("#")[0]))):
            bad.append(f"{os.path.relpath(p, ROOT)}: broken link {link}")

# every reference named in SKILL.md exists, and every reference is named there
refs = {f for f in os.listdir(os.path.join(SK, "references")) if f.endswith(".md")}
named = set(re.findall(r"references/([a-z0-9-]+\.md)", skill))
for f in sorted(refs - named): bad.append(f"references/{f} is not mentioned in SKILL.md")
for f in sorted(named - refs): bad.append(f"SKILL.md names references/{f}, which does not exist")

for f in ["tools/build.mjs", "tools/check.mjs", "tools/shot.mjs", "tools/dev.mjs", "tools/fonts.mjs", "tools/new-slide.mjs", "tools/scenes.mjs", "tools/pw.mjs",
          "src/js/engine.js", "src/js/kit.js", "src/js/kit-figure.js", "src/js/kit-film.js", "src/js/model.js", "src/js/sources.js", "styles/style.css", "styles/kit.css", "styles/lang-th.css",
          "anatomy/scenes/scene.mjs", "anatomy/scenes/presets.mjs", "anatomy/scenes/preview.mjs", "anatomy/KIT-LICENSE", "DECK.md", "README.md", "LICENSE", "deck.config.json", "package.json",
          "src/presenter/presenter.html", "assets/logos/README.md"]:
    if not os.path.exists(os.path.join(ST, f)): bad.append("the starter lacks " + f)
templates = set(re.findall(r"\\\|", "")) or set()
for t in ["cards", "drawing", "split", "versus", "film", "checklist"]:
    if not os.path.exists(os.path.join(ST, "src", "templates", t + ".html")): bad.append(f"the starter lacks the {t} template")
for f in ["scripts/new-deck.mjs", "assets/DECK.template.md", "LICENSE", "THIRD_PARTY_NOTICES.md", "assets/recipes/explainer/recipe.json", "assets/recipes/versus/recipe.json"]:
    if not os.path.exists(os.path.join(SK, f)): bad.append("the skill lacks " + f)

engine = open(os.path.join(ST, "src/js/engine.js"), encoding="utf-8").read()
for h in ["pressHook", "tracker", "svgEl", "txt", "tween", "loopOn", "drawPath", "smoothPath", "countUp", "niceStep", "fmtMoney", "fmtN", "bindTip", "placeScene", "explodeScene", "linear", "easeOut", "clamp", "lerp", "Morph"]:
    if not re.search(r"(function|const) " + h + r"\b", engine): bad.append("engine.js lacks " + h)
presets = open(os.path.join(ST, "anatomy/scenes/presets.mjs"), encoding="utf-8").read()
for one in ["laptop", "phone", "tower", "rack", "building", "box", "column", "stack"]:
    if not re.search(r"export function " + one + r"\b", presets): bad.append("presets.mjs lacks " + one)
kit = "".join(open(os.path.join(ST, "src/js", f), encoding="utf-8").read() for f in ["kit.js", "kit-figure.js", "kit-film.js"] if os.path.exists(os.path.join(ST, "src/js", f)))
for c in sorted(set(re.findall(r"Kit\.([a-z]+)", skill))):
    if not re.search(r"(function " + c + r"\b|\." + c + r"\s*=|\b" + c + r"\s*[:,}])", kit): bad.append("no kit file defines Kit." + c)

# the Story Bible headings the check requires are the ones the template gives
check = open(os.path.join(ST, "tools/check.mjs"), encoding="utf-8").read()
template = open(os.path.join(SK, "assets/DECK.template.md"), encoding="utf-8").read()
for h in re.findall(r'"([^"]+)"', re.search(r"const BIBLE = \[([^\]]+)\]", check).group(1)):
    if not re.search(r"(?m)^#{2,4} " + re.escape(h) + r"\s*$", template): bad.append(f"the check requires the section \"{h}\", and DECK.template.md has no such heading")
    for kind in ["explainer", "versus"]:
        d = open(os.path.join(SK, "assets/recipes", kind, "DECK.md"), encoding="utf-8").read()
        if not re.search(r"(?m)^#{2,4} " + re.escape(h) + r"\s*$", d): bad.append(f"recipes/{kind}/DECK.md has no section \"{h}\"")
    if not re.search(r"(?m)^#{2,4} " + re.escape(h) + r"\s*$", open(os.path.join(ST, "DECK.md"), encoding="utf-8").read()): bad.append(f"starter/DECK.md has no section \"{h}\"")

# every example bible names its analogy's fixed words, and its slide list is its deck's order, as the check requires
def slide_list(text):
    part = re.split(r"(?m)^#{2,4} Slide list\s*$", text)
    rows = [[c.strip() for c in l.split("|")[1:-1]] for l in re.split(r"(?m)^#{1,4} ", part[1])[0].splitlines() if l.strip().startswith("|")] if len(part) > 1 else []
    head = [c.lower() for c in rows[0]] if rows else []
    return [r[head.index("id")].strip("`") for r in rows[2:] if not re.search(r"appendix", r[head.index("chapter")], re.I)] if "id" in head else []
if not re.search(r"(?m)^- The words stay fixed:", template): bad.append("DECK.template.md has no line \"- The words stay fixed:\"")
for name, bible, cfg in [("decision", os.path.join(ST, "DECK.md"), os.path.join(ST, "deck.config.json"))] + [(k, os.path.join(SK, "assets/recipes", k, "DECK.md"), os.path.join(SK, "assets/recipes", k, "recipe.json")) for k in ["explainer", "versus"]]:
    text = open(bible, encoding="utf-8").read()
    if not re.search(r'(?m)^- The words stay fixed:.*"[^"]+"', text): bad.append(f"the {name} bible has no fixed analogy words in quotes")
    order = [s for c in json.load(open(cfg, encoding="utf-8"))["chapters"] if c.get("num") != "A" for s in c["slides"]]
    if slide_list(text) != order: bad.append(f"the {name} bible's slide list {slide_list(text)} is not its deck's order {order}")

# house punctuation: no long dashes, no curly quotes, in anything we wrote
MARKS = (("—", "em dash"), ("–", "en dash"), ("“", "curly quote"), ("”", "curly quote"), ("’", "curly apostrophe"))
for p in files((".md", ".html", ".js", ".mjs", ".css", ".json", ".py")):
    if p.endswith(".data.json") or os.path.abspath(p) == os.path.abspath(__file__): continue
    text = open(p, encoding="utf-8").read()
    for ch, label in MARKS:
        if ch in text: bad.append(f"{os.path.relpath(p, ROOT)}: {text.count(ch)} x {label}")

print("\n".join(bad) if bad else "VALID")
sys.exit(1 if bad else 0)
