#!/usr/bin/env python3
"""Bygger ljud/lines.js + mp3 för alla repliker appen faktiskt säger.

  python3 gen_ljud.py

Läser data.js via node (så att det är appens egen tabell som röstas), skriver
rader.json, kör fixa_ljud.py (Shipholms speak, röst omni) och skriver lines.js.
"""
import hashlib
import json
import os
import subprocess
import sys

HAR = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HAR, "public")
FIXA = "/opt/data/projects/skolappar-tools/rost/fixa_ljud.py"

kod = """
const fs=require('fs');
const w={};
new Function('window', fs.readFileSync('public/data.js','utf8'))(w);
const G=w.BO;
const ut=[];
Object.keys(G.fraser).forEach(k=>ut.push(G.fraser[k]));
G.rundor.forEach(r=>{ r.ord.forEach(o=>ut.push(o)); ut.push(r.forklaring); });
console.log(JSON.stringify(ut));
"""
rader = json.loads(subprocess.check_output(["node", "-e", kod], cwd=HAR).decode())
sedda = []
for r in rader:
    if r not in sedda:
        sedda.append(r)
print("repliker:", len(sedda))


def fil_id(text):
    return hashlib.sha1(text.encode("utf-8")).hexdigest()[:10]


json_path = os.path.join(HAR, "rader.json")
with open(json_path, "w", encoding="utf-8") as f:
    json.dump({r: fil_id(r) for r in sedda}, f, ensure_ascii=False, indent=1)

subprocess.run([sys.executable, FIXA, json_path, os.path.join(PUB, "ljud")], check=True)

with open(json_path, encoding="utf-8") as f:
    karta = json.load(f)

with open(os.path.join(PUB, "ljud", "lines.js"), "w", encoding="utf-8") as f:
    f.write("window.__ROST = ")
    json.dump(karta, f, ensure_ascii=False, indent=1)
    f.write(";\n")
print("lines.js:", len(karta), "nycklar")
