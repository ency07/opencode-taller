"""Arma los textos del Taller a partir de las fuentes públicas (no corre en la web; se guarda para poder repetirlo).
Uso: python3 construir.py <carpeta con spa-vbl.xml, eng-web.usfx.xml, SpaRV.json> <carpeta de salida>"""
import re, json, sys, os
ent, sal = sys.argv[1], sys.argv[2]; os.makedirs(sal, exist_ok=True)
ORD = 'GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST JOB PSA PRO ECC SNG ISA JER LAM EZK DAN HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL MAT MRK LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI 2TI TIT PHM HEB JAS 1PE 2PE 1JN 2JN 3JN JUD REV'.split()
def limpio(t):
    t = re.sub(r'<[^>]+>', ' ', t).replace('&quot;', '"').replace('&amp;', '&').replace('&lt;', '').replace('&gt;', '')
    t = re.sub(r'\s+', ' ', t); t = re.sub(r'\s+([,.;:!?»”’)])', r'\1', t); t = re.sub(r'([¿¡«“‘(])\s+', r'\1', t)
    return t.strip()
def usfx(f):
    s = open(os.path.join(ent, f), encoding='utf8').read()
    s = re.sub(r'<(f|x|h|toc|id|s|r|mt|ms|d|rem|sup|cl|cp)\b[^>/]*>.*?</\1>', ' ', s, flags=re.S)
    d = {}
    for m in re.finditer(r'<book id="(\w+)"(.*?)</book>', s, re.S):
        if m.group(1) not in ORD: continue
        caps = []; b = m.group(2)
        for c in re.finditer(r'<c id="(\d+)"\s*/>(.*?)(?=<c id=|\Z)', b, re.S):
            vs = []
            for v in re.finditer(r'<v id="(\d+)[^"]*"[^>]*/>(.*?)(?=<v id=|\Z)', c.group(2), re.S):
                n = int(v.group(1))
                while len(vs) < n - 1: vs.append('')
                vs.append(limpio(v.group(2)))
            caps.append(vs)
        d[m.group(1)] = caps
    return [d[k] for k in ORD]
def moderna(t, primero=False):
    """RV1909: solo ortografía (á, ó, fué, dió…); ni una palabra cambia."""
    for a, b in ((r'\bá\b', 'a'), (r'\bó\b', 'o'), (r'\bé\b', 'e'), (r'\bú\b', 'u'), (r'\bÁ\b', 'A'), (r'\bÓ\b', 'O'), (r'\bÉ\b', 'E'), (r'\bÚ\b', 'U'),
                 (r'\b([Ff])ué\b', r'\1ue'), (r'\b([Ff])uí\b', r'\1ui'), (r'\b([Dd])ió\b', r'\1io'), (r'\b([Vv])ió\b', r'\1io'), (r'\b([Dd])í\b', r'\1i'), (r'\b([Vv])í\b', r'\1i')):
        t = re.sub(a, b, t)
    if primero:                                              # el capítulo arranca con su primera palabra en mayúsculas; antes va el título del salmo
        m = re.search(r'(?:^|(?<=[\s¿¡(]))([¿¡(]*)([A-ZÁÉÍÓÚÑ]{2,})(?=[\s,;:.!?])', t)
        if m: t = m.group(1) + m.group(2).capitalize() + t[m.end():]
    return limpio(t)
rv = json.load(open(os.path.join(ent, 'SpaRV.json'), encoding='utf8'))
VER = {
  'vbl': ('Versión Biblia Libre', 'es', 'CC BY-SA 4.0 · Jonathan Gallagher y Shelly Barrios de Avila', usfx('spa-vbl.xml')),
  'web': ('World English Bible', 'en', 'Dominio público', usfx('eng-web.usfx.xml')),
  'rv1909': ('Reina-Valera 1909', 'es', 'Dominio público', [[[moderna(v['text'], i == 0) for i, v in enumerate(c['verses'])] for c in b['chapters']] for b in rv['books']]),
}
for k, (n, l, lic, libros) in VER.items():
    tot = sum(1 for b in libros for c in b for v in c if v); vac = [(ORD[i], j + 1, x + 1) for i, b in enumerate(libros) for j, c in enumerate(b) for x, v in enumerate(c) if not v]
    print(k, len(libros), 'libros', sum(len(b) for b in libros), 'capítulos', tot, 'versículos; vacíos', len(vac), vac[:12])
    json.dump({'version': k, 'nombre': n, 'idioma': l, 'licencia': lic, 'libros': libros}, open(os.path.join(sal, k + '.json'), 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
