#!/usr/bin/env python3
"""prod-dummy（確認用）を本番（サイトのトップ /）に書き出す。
- 画像などのパスを /prod-dummy/ 基準からトップ基準に直す
- みんなの箱（Firebase）を有効にする。箱の場所は kuji/box2（新しい枚数で作り直す）
- 保存のキーを本番用に分ける（確認用のデータが本番に混ざらない）
使い方: python3 tools/promote.py   （リポジトリのトップで）"""
import os, re, shutil
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC=os.path.join(R,"prod-dummy")
def rw(path, fn):
    s=open(path,encoding="utf-8").read(); t=fn(s)
    open(path,"w",encoding="utf-8").write(t)
def keys(s):
    return (s.replace("dummy_me_v1","kuji_me_v1").replace("kujiSeen_v1","kuji_seen_v1"))
# 1) 本体と景品データ
for name in ["index.html","prizes.js"]:
    s=open(os.path.join(SRC,name),encoding="utf-8").read()
    s=s.replace("../assets/","assets/").replace("../music-preview/","music-preview/")
    if name=="index.html":
        assert "async init(){return false;" in s
        s=s.replace("async init(){return false;","async init(){")
        s=s.replace('fs.doc(this.db,"kuji","box")','fs.doc(this.db,"kuji","box2")')
        s=s.replace('Store={key:"dummy_box_v9"','Store={key:"kuji_box_local_v1"')
    open(os.path.join(R,name),"w",encoding="utf-8").write(keys(s))
# 2) 景品画像と体験ページ
for d in ["p","exp"]:
    dst=os.path.join(R,d)
    if os.path.exists(dst): shutil.rmtree(dst)
    shutil.copytree(os.path.join(SRC,d),dst)
for root,_,files in os.walk(os.path.join(R,"exp")):
    for f in files:
        if f.endswith((".html",".js")) and not f.endswith(".min.js"):
            rw(os.path.join(root,f),keys)
print("promoted prod-dummy -> /")
