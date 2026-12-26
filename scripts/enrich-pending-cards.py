#!/usr/bin/env python3
"""Materialize independently sourced card fields; never guess a publication date or metric."""
import datetime as dt, json, re, sys
from pathlib import Path
from urllib.parse import urlparse
from zoneinfo import ZoneInfo
BASE=Path(__file__).resolve().parents[1]
ZH=ZoneInfo("Asia/Shanghai")
def datefmt(s, precise=True):
    if not s or not isinstance(s,str):return None
    if re.fullmatch(r"\d{4}-\d{2}-\d{2}",s):return s
    try:
        x=dt.datetime.fromisoformat(s.replace("Z","+00:00"))
        if x.tzinfo is None:return s[:10]
        return x.astimezone(ZH).strftime("%Y-%m-%d %H:%M") if precise else x.astimezone(ZH).strftime("%Y-%m-%d")
    except ValueError:return None
# Curator categories describe the work (not proof of production or an official platform category).
TYPES=[
(r"幕后|制作流程|教程|tutorial|workflow|previs|previsual|prompt|运镜|工作流|预演|设定表|how to","制作教程","Production tutorial"),
(r"恐怖|怪谈|horror|zombie|haunted|僵尸|丧尸|惊悚|地狱","恐怖 / 惊悚","Horror / thriller"),
(r"科幻|sci.fi|science fiction|space|宇宙|火星|太空|机器人|cyber|星际","科幻","Sci-fi"),
(r"武术|武打|打斗|武侠|动作|对战|大战|combat|martial|fight|action|battle|追逐|特工","动作","Action"),
(r"灾难|disaster|坠落|海洋消失","灾难","Disaster"),
(r"奇幻|fantasy|魔法|龙蛋|怪兽|妖魔|神话|guardian|creature","奇幻","Fantasy"),
(r"亲情|家庭|family|mother|母亲|奶粉|母子|父亲|妈妈|mom|亲子","亲情 / 家庭","Family"),
(r"爱情|恋爱|romance|love story|婚礼|情书|相恋","爱情","Romance"),
(r"喜剧|搞笑|恶搞|comedy|parody|satire|funny","喜剧","Comedy"),
(r"悬疑|mystery|crime|犯罪|纸扎铺","悬疑 / 犯罪","Mystery / crime"),
(r"动画|anime|animation|animated|动漫|纸艺|卡纸","动画","Animation"),
(r"音乐|music|\bMV\b","音乐影像","Music film"),
(r"剧情|drama|情感|story|日常","剧情","Drama")
]
# Explicit titles/types confirmed against the supplied original metadata.
MANUAL={
"2135374102181626022":("怀旧 / 代码构建短片","Nostalgia / code-built short"),
"DhIzv8vyATG":("节日温情短片","Holiday heartwarming short"),
"DhJsQ23BLGr":("动物救援动画","Animal rescue animation"),
"BV1XDUJzSEvg":("江南家庭奇幻动画","Jiangnan family fantasy animation"),
"7720186393309219864":("民俗探险短剧","Folklore adventure series"),
"7720556375754935321":("女性家庭剧情短剧","Women-led family drama series"),
"1yoe19k":("奇幻武士短片","Fantasy warrior film"),

"gSfurNvT0gQ":("科幻灾难短片","Sci-fi disaster short"),
"93vMNeJNzTI":("奇幻动作短片","Fantasy action short"),
"TEeTJx1kcvE":("奇幻恐怖短片","Fantasy horror short"),
"66fBwdUaNNc":("科幻灾难短片","Sci-fi disaster short"),
"QO-zfwiJFio":("科幻短片","Sci-fi short"),
"7723125619797544243":("纸艺变形动画短片","Paper-craft transformation animation"),
"7723257287317781737":("原创动画短片","Original animated short"),
"7722549437733653810":("职场反转剧情短片","Workplace twist drama"),
"7722920679478714249":("情感动画短片","Emotional animated short"),
"7722320119841574198":("原创剧情短片 · 题材待核","Original narrative short · genre pending"),
"7722108608174886159":("特工动作短片","Spy action short"),
"7721776715072064783":("黑暗奇幻动画","Dark fantasy animation"),
"7721739795294434730":("原创悬疑短片","Original suspense short"),
"7722478588691221566":("爱情 / 情感短剧","Romance drama"),
"7721600999374195737":("奇幻 / 回档短剧","Fantasy time-reset series"),
"7718238602416622654":("古装修道奇幻短剧","Historical fantasy series"),
"7720559147246160920":("家庭喜剧 / 奇幻短剧","Family fantasy comedy series"),
"7719777553078029337":("家庭情感 / 悬疑短剧","Family mystery series"),
"DhWR3lht-tv":("亲情动画短片","Family animation"),
"DhV6uoCSErm":("亲情黏土风动画","Family clay-style animation"),
"DhSMdkPN8aO":("幻想动作短片","Fantasy action short"),
"DhTHf-FgJWY":("雪景奇幻剧情短片","Snowy fantasy drama"),
"DhRpkEcPZSL":("动物亲情动画","Animal family animation"),
"2135967652145496541":("武术动作段落","Martial arts action sequence"),
"2135389997549175286":("科幻恐怖剧集","Sci-fi horror series"),
"2136543010812997968":("宗教题材动画长片","Religious animated feature"),
"2136169214058897858":("跨IP同人动画","Unofficial crossover animation"),
"2135123602265502152":("星战同人动作短片","Unofficial sci-fi action short"),
"7722210588461370646":("暗黑奇幻短片","Dark fantasy short"),
"7722421864026410254":("奇幻动画剧集片段","Fantasy animated episode"),
"7722158738731273486":("科幻剧情短片","Sci-fi drama short"),
"7721957726040968479":("悬疑拟人动画合集","Anthropomorphic mystery anthology"),
"BV1umUoz7EnH":("续集剧情 · 题材待核","Narrative sequel · genre pending"),
"BV1fyU2zBEQC":("动漫同人动作","Anime fan action"),
"BV1DCUezDE3g":("AI 短片 · 题材待核","AI short · genre pending"),
"BV1J4UfzzETm":("同人动画 · 题材待核","Fan animation · genre pending"),
"BV1PmS4zfESM":("动漫同人动画","Anime fan animation"),
"1ythaca":("音乐叙事短片","Music narrative short"),
"1ytozju":("科幻动画选段","Sci-fi animation excerpt"),
"1yr4bnr":("节日同人喜剧","Holiday parody comedy"),
"1ytdn1o":("圣诞奇幻动画短片","Christmas fantasy animated short"),
"1yskzpz":("奇幻同人短片","Fantasy fan short"),
"massivestudios.ai/about":("动画导演 / 制作公司","Animation director / studio"),
"instagram.com/solo.aifilms":("怪诞动画电影人","Surreal animation filmmaker"),
"x.com/meysamderees":("科幻电影导演","Sci-fi filmmaker"),
"hub.machinecinema.ai/p/chris-capel":("奇幻动画导演 / 剪辑","Fantasy animation director / editor"),
"mx.linkedin.com/in/rodrozc":("叙事喜剧导演","Narrative comedy filmmaker"),
}
AUTHORS={
 "7722108608174886159":"JustinAIGC","7721739795294434730":"JQ剧场",
 "BV1JvSAzSE7a":"哼我超凶的哦","BV1zymSzGEaZ":"人群当中钻出壹个光头","BV1XDUJzSEvg":"令狐本狐ovo","BV1umUoz7EnH":"CZKP",
 "1ythaca":"原帖作者（身份待核）","1ytozju":"SealProtocolAnime","1yr4bnr":"MandelDuck","1ytdn1o":"Sentient_Clockwork","1yskzpz":"KurHzm",
}
def ident(x):
    u=urlparse(x["url"]); path=u.path.strip("/")
    if "youtube.com" in u.netloc:
        from urllib.parse import parse_qs
        return parse_qs(u.query).get("v",[path.split("/")[-1]])[0]
    if "reddit.com" in u.netloc:
        m=re.search(r"/comments/([^/]+)",u.path)
        if m:return m.group(1)
    if "hongguo" in u.netloc:
        from urllib.parse import parse_qs
        return parse_qs(u.query).get("series_id",[path.split("/")[-1]])[0]
    return path.split("/")[-1]
def tags(x,lane):
    key=ident(x); rowid=str(x.get("id",""))
    if key in MANUAL:return MANUAL[key]
    if rowid in MANUAL:return MANUAL[rowid]
    t=" ".join([x.get("titleZh",""),x.get("titleEn","")])
    n=t+" "+x.get("noteZh","")+" "+x.get("noteEn","")
    if lane=="tutorials":return ("AI制作教程","AI production tutorial")
    if lane=="filmmakers":return ("AI电影人 / 代表作","AI filmmaker / selected work")
    for pattern,z,e in TYPES:
        if re.search(pattern,t,re.I):
            return (z+("短剧" if lane=="douyin_series" else ""),e+(" series" if lane=="douyin_series" else ""))
    if lane=="douyin_series":return ("AI短剧 · 题材待核","AI series · genre pending")
    for pattern,z,e in TYPES:
        if re.search(pattern,n,re.I):return z,e
    return ("作品类型待核","Genre pending")
def author(x,lane):
    m=x.get("metricsEvidence") or {}
    if not isinstance(m,dict):m={}
    if lane=="filmmakers":return x.get("titleEn","").split("｜")[0].split(" | ")[0]
    a=m.get("channel") or x.get("handle")
    if a:return a
    if lane=="tutorials" and "｜" in x.get("titleZh",""):return x["titleZh"].split("｜")[0]
    if lane=="youtube" and "JACKED" in x.get("titleZh",""):return "Joma Tech"
    if lane=="youtube" and "STONEHOLD" in x.get("titleZh",""):return "Blackwick Film Studios"
    key=ident(x)
    if key in AUTHORS:return AUTHORS[key]
    p=urlparse(x["url"]).path.strip("/").split("/")
    if lane=="x" and p:return "@"+p[0]
    if lane=="tiktok" and p and p[0].startswith("@"):return p[0]
    for n in (x.get("noteZh",""),x.get("noteEn","")):
        if lane=="instagram":
            a=re.search(r"@([A-Za-z0-9_.]{1,30})",n)
            if a:return "@"+a.group(1)
        if lane=="reddit":
            a=re.search(r"u/([A-Za-z0-9_-]+)",n)
            if a:return "u/"+a.group(1)
    return "作者待核"
def metric_items(x,lane):
    m=x.get("metricsEvidence") or {}
    if not isinstance(m,dict):m={}
    note=x.get("noteZh","")
    fields={}
    specs=[("views","播放" if lane!="x" else "浏览","Views"),("likes","点赞","Likes"),("comments","评论","Comments"),("shares","分享","Shares"),("reposts","转发","Reposts"),("quotes","引用","Quotes"),("heat","红果热度" if lane=="douyin_series" else "热度","Heat"),("karma","社区榜分数","Community chart score"),("score","分数","Score"),("danmaku","弹幕","Danmaku"),("favorites","收藏","Saves"),("episodeCount","集数","Episodes")]
    if isinstance(m.get("nativeViews"),(int,float)):fields["views"]=m["nativeViews"]
    for key,z,e in specs:
        v=m.get(key)
        if isinstance(v,(int,float)) and not isinstance(v,bool):fields[key]=v
    # Extract explicit snapshot numbers from already sourced notes only. Treat 万/亿 as rounded observations.
    if lane in ("x","bilibili","youtube","tutorials","douyin_series","instagram","tiktok","reddit","douyin"):
        for key,z,e in specs:
            if key in fields or key=="episodeCount":continue
            label={"views":r"(?:次观看|次帖文浏览|次浏览|浏览|播放|观看)","likes":r"(?:点赞|赞)","comments":r"(?:评论)","reposts":r"(?:转发)","quotes":r"(?:引用)","shares":r"(?:分享)","heat":"热度","danmaku":"弹幕","favorites":"收藏","karma":"karma","score":"分数"}.get(key)
            if not label:continue
            matches=list(re.finditer(r"(?<![\d.])([\d,]+(?:\.\d+)?)(万|亿|[KkMm])?\s*"+label,note))
            if not matches:continue
            t=matches[-1]; v=float(t.group(1).replace(",",""))*{"万":10000,"亿":100000000,"K":1000,"k":1000,"M":1000000,"m":1000000,None:1}[t.group(2)]
            fields[key]=int(v)
    # Do not mistake cross-platform metric for same-platform metric.
    if lane=="douyin_series":fields.pop("views",None)
    if lane=="filmmakers":return []
    out=[]
    for key,z,e in specs:
        if key in fields:out.append({"labelZh":z,"labelEn":e,"value":fields[key]})
    return out
def extended(x,lane):
    m=x.get("metricsEvidence") or {}; m=m if isinstance(m,dict) else {}
    pub=x.get("publishedAt") or x.get("publishedDate")
    precise=x.get("datePrecision") not in ("date","day","day-only","date-only")
    date=datefmt(pub,precise)
    basis="published" if date else "unknown"
    if lane=="douyin_series":
        date=datefmt(m.get("hongguoFirstVisible")) or date
        basis="hongguo" if date else "unknown"
    if lane=="filmmakers":basis="representative" if date else "unknown"
    typ,en=tags(x,lane)
    src=str(m.get("source") or "")
    n=x.get("noteZh","")
    if lane=="douyin_series" and ("Hongguo" in src or "红果" in n):source="红果官方热度（非抖音播放）";sourceEn="Hongguo official heat, not Douyin views"
    elif "third" in src.lower() or "mirror" in src.lower() or "第三方" in n or "镜像" in n:
        if "nativeViews" in m:source="YouTube原页数据";sourceEn="YouTube native public data"
        else:source="第三方快照（非实时原生）";sourceEn="Third-party snapshot, not native live"
    elif "native" in src.lower() or "YouTube 原生" in n or "原生公开数据" in n or "原页" in n and lane=="youtube":
        source="原平台公开数据";sourceEn="Original public platform metrics"
    elif "indexed" in src.lower() or "索引" in n:source="原帖索引 / 数字待核";sourceEn="Original-post index / metrics pending"
    else:source="来源及指标见说明";sourceEn="See source and verification notes"
    check=datefmt(m.get("observedAt") or m.get("observedDate") or x.get("seenAt"),False)
    return {"date":date,"dateBasis":basis,"checkedDate":check,"typeZh":typ,"typeEn":en,"author":author(x,lane),"metrics":metric_items(x,lane),"sourceZh":source,"sourceEn":sourceEn,"duration":m.get("duration"),"dimensions":m.get("videoOrientation") or (("×".join(map(str,x["dimensions"]))) if isinstance(x.get("dimensions"),list) else None)}
if __name__=="__main__":
    p=Path(sys.argv[1]) if len(sys.argv)>1 else BASE/"data/lane-pending.json"
    data=json.loads(p.read_text())
    for lane,rows in data.items():
        for x in rows:x["cardMeta"]={**extended(x,lane),**(x.get("cardMeta") or {})}
    p.write_text(json.dumps(data,ensure_ascii=False,indent=2)+"\n")
