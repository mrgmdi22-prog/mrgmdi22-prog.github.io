#!/usr/bin/env python3
"""Build share cards for Agora articles.

For every article this writes a tiny page at agora/a/<id>/ (and agora/a/<id>-en/
for the English edition) that carries its own title, teaser and picture, so
WhatsApp and other apps show a proper preview. Visitors are sent straight on to
the article inside the magazine. It also writes small preview pictures in
agora/a/og/. Run from the repository root:  python3 .github/scripts/agora_cards.py
"""
import html, json, os, re, shutil, subprocess, sys
from PIL import Image

ROOT = os.getcwd()
AG = os.path.join(ROOT, 'agora')
OUT = os.path.join(AG, 'a')
OG = os.path.join(OUT, 'og')
SITE = 'https://ahmedchoices.com/agora/'

JS = r"""
const fs=require('fs');
const A=new Function(fs.readFileSync('agora/articles.js','utf8')+';return ARTICLES')();
let E={};try{E=new Function(fs.readFileSync('agora/articles-en.js','utf8')+';return ARTICLES_EN')()}catch(e){}
console.log(JSON.stringify({A,E}));
"""
data = json.loads(subprocess.check_output(['node', '-e', JS], cwd=ROOT))
idx = open(os.path.join(AG, 'index.html'), encoding='utf-8').read()
SEC = {m[0]: (m[1], m[2]) for m in re.findall(r"\{id:'(\w+)'[^\n]*?img:'(\w+)'[^\n]*?pos:'([^']+)'", idx)}


def teaser(a, limit):
    """Sub-title aside, the opening of the body cut neatly near `limit` chars."""
    paras = [p.strip() for p in re.split(r'\n\s*\n', a.get('body', ''))]
    paras = [p for p in paras if p and not p.startswith('##') and not p.startswith('>>')]
    t = re.sub(r'\s+', ' ', ' '.join(paras)).strip()
    if len(t) <= limit:
        return t
    cut = t[:limit]
    m = max(cut.rfind(x) for x in '.؟!?؛')
    if m > limit * 0.55:
        return cut[:m + 1]
    return cut[:cut.rfind(' ')].rstrip('،,:؛ ') + '…'


def thumb(name, pos):
    src = os.path.join(AG, 'img', name + '.jpg')
    dst = os.path.join(OG, name + '.jpg')
    if not os.path.exists(src):
        return None
    if not os.path.exists(dst) or os.path.getmtime(dst) < os.path.getmtime(src):
        im = Image.open(src).convert('RGB')
        W, H = 1200, 630
        s = max(W / im.width, H / im.height)
        im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
        py = 0.35
        m = re.search(r'(\d+)%\s*$', pos or '')
        if m:
            py = int(m.group(1)) / 100
        x = (im.width - W) // 2
        y = round((im.height - H) * py)
        im.crop((x, y, x + W, y + H)).save(dst, 'JPEG', quality=78, progressive=True)
    return name


PAGE = """<!doctype html>
<html lang="{lang}" dir="{dir}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title} — {mag}</title>
<meta name="description" content="{desc}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="{mag}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{url}">
{img}<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="{url}">
<meta http-equiv="refresh" content="0;url={go}">
<script>location.replace({gojs})</script>
<style>body{{font-family:system-ui,sans-serif;background:#FBF6EA;color:#3A352C;text-align:center;padding:60px 20px;font-size:20px}}a{{color:#2F5F7A}}</style>
</head><body><p><a href="{go}">{open}</a></p></body></html>
"""


def write(slug, a, en):
    sec = SEC.get(a.get('sec'), ('cover', 'center 35%'))
    name = a.get('img') or sec[0]
    pos = a.get('pos') if a.get('img') else sec[1]
    im = thumb(name, pos) or thumb('cover', 'center 35%')
    sub = (a.get('sub') or '').strip()
    desc = teaser(a, 190)
    if sub:
        desc = sub + ' — ' + desc
    url = SITE + 'a/' + slug + '/'
    go = '../../?lang=' + ('en' if en else 'ar') + '#a-' + str(a['id'])
    img = ''
    if im:
        img = ('<meta property="og:image" content="{0}a/og/{1}.jpg">\n'
               '<meta property="og:image:width" content="1200">\n'
               '<meta property="og:image:height" content="630">\n').format(SITE, im)
    e = lambda s: html.escape(s, quote=True)
    d = os.path.join(OUT, slug)
    os.makedirs(d, exist_ok=True)
    with open(os.path.join(d, 'index.html'), 'w', encoding='utf-8') as f:
        f.write(PAGE.format(lang='en' if en else 'ar', dir='ltr' if en else 'rtl',
                            title=e(a['title']), mag='Agora' if en else 'مجلة أغورا',
                            desc=e(desc), url=url, img=img, go=go, gojs=json.dumps(go),
                            open='Open the essay' if en else 'افتح المقال'))


os.makedirs(OG, exist_ok=True)
keep = set()
for a in data['A']:
    write(str(a['id']), a, False); keep.add(str(a['id']))
    tr = data['E'].get(str(a['id']))
    if tr:
        b = dict(a); b.update(tr)
        write(str(a['id']) + '-en', b, True); keep.add(str(a['id']) + '-en')
# magazine cover card
thumb('cover', 'center 35%')
# remove cards of deleted articles
for n in os.listdir(OUT):
    if n != 'og' and n not in keep and os.path.isdir(os.path.join(OUT, n)):
        shutil.rmtree(os.path.join(OUT, n))
print('cards:', len(keep))
