#!/usr/bin/env python3
"""Correr depois de adicionar ou alterar receitas/fotos.
Atualiza a lista de fotos guardadas offline e a versão da app (sw.js),
para o iPhone e o iPad receberem as novidades."""
import json, os, re, time
here = os.path.dirname(os.path.abspath(__file__))
imgs = sorted(os.path.relpath(os.path.join(r, f), here).replace(os.sep, '/')
              for r, _, fs in os.walk(os.path.join(here, 'img')) for f in fs)
p = os.path.join(here, 'sw.js'); s = open(p, encoding='utf-8').read()
s = re.sub(r"var VER = '[^']*'", "var VER = 'v%d'" % int(time.time()), s, count=1)
s = re.sub(r"var ALL_IMGS = \[.*?\];", "var ALL_IMGS = " + json.dumps(imgs) + ";", s, count=1, flags=re.S)
open(p, 'w', encoding='utf-8').write(s)
print(len(imgs), 'fotos na lista offline')
