// Scan time is separate from card addition time.
const LANE_SCAN_STATUS = Object.freeze({
  "instagram": {
    "batch": "2026-12-10",
    "scannedAt": "2026-12-10T02:58:08Z",
    "labelZh": "本轮未上架新卡，距 5 条差 5 条",
    "labelEn": "0 new pending / 5 below target",
    "detailZh": "公开索引及创作者主页未找到本轮可核的新 Reel 原帖。",
    "detailEn": "Public indexing and creator-page checks did not expose a qualifying new Reel permalink."
  },
  "x": {
    "batch": "2026-12-10",
    "scannedAt": "2026-12-10T02:58:08Z",
    "labelZh": "本轮新增 1 条待核卡，距 5 条差 4 条",
    "labelEn": "1 new pending / 4 below target",
    "detailZh": "已定位新作品；多数候选缺原作者、转发和引用数据。",
    "detailEn": "Native repost/quote counts and creator attribution remain incomplete."
  },
  "reddit": {
    "batch": "2026-12-10",
    "scannedAt": "2026-12-10T02:58:08Z",
    "labelZh": "本轮新增 4 条待核卡，距 5 条差 1 条",
    "labelEn": "4 new pending / 1 below target",
    "detailZh": "对照 r/aivideo 原帖和 Redlisten 快照；完整播放、首发仍待核，剔除重复与移除帖。",
    "detailEn": "Matched Reddit posts against Redlisten snapshots; full playback and first releases pending."
  },
  "youtube": {
    "batch": "2026-12-10",
    "scannedAt": "2026-12-10T02:58:08Z",
    "labelZh": "本轮未上架新卡，距 5 条差 5 条",
    "labelEn": "0 new pending / 5 below target",
    "detailZh": "核到多支横屏短片的实际视频流尺寸，但原页播放量明显低于爆款门槛；排除竖屏和重复。",
    "detailEn": "Verified actual landscape stream dimensions for several films but found far-below-threshold view counts; excluded vertical and repeat entries."
  },
  "douyin": {
    "batch": "2026-12-10",
    "scannedAt": "2026-12-10T02:58:08Z",
    "labelZh": "本轮新增 3 条待核卡，距 5 条差 2 条",
    "labelEn": "3 new pending / 2 below target",
    "detailZh": "取得带发布时间的原帖索引；原页未读取播放、原图和完整正片。",
    "detailEn": "Indexed dates available; native counters, art and playback remain unreadable."
  },
  "douyin_series": {
    "batch": "2026-12-10",
    "scannedAt": "2026-12-10T02:58:08Z",
    "labelZh": "本轮新增 3 条待核卡，距 5 条差 2 条",
    "labelEn": "3 new pending / 2 below target",
    "detailZh": "另查红果官方 AI 新剧榜及剧页；榜单数字是红果，不冒充抖音，完整播放待核。",
    "detailEn": "Checked the official Hongguo new-drama chart and title pages. Metrics are from Hongguo, not Douyin; full playback pending."
  },
  "tiktok": {
    "batch": "2026-12-10",
    "scannedAt": "2026-12-10T02:58:08Z",
    "labelZh": "本轮新增 5 条待核卡",
    "labelEn": "5 new pending / 0 below target",
    "detailZh": "有具体原帖和 12/09 第三方单条播放快照；原帖未能读出实时数字、首发或完整播放。",
    "detailEn": "Exact permalinks and dated per-video third-party snapshots located; native metrics, original dates and playback pending."
  },
  "bilibili": {
    "batch": "2026-12-10",
    "scannedAt": "2026-12-10T02:58:08Z",
    "labelZh": "本轮新增 1 条待核卡，距 5 条差 4 条",
    "labelEn": "1 new pending / 4 below target",
    "detailZh": "保留有单条播放证据的新线索，排除早期旧作、串集与重复候选；部分原页要求验证。",
    "detailEn": "Kept a traceable video lead; excluded older releases and duplicate/serial entries. Some native results hit a verification screen."
  },
  "xhs": {
    "batch": "2026-12-10",
    "scannedAt": "2026-12-10T02:58:08Z",
    "labelZh": "本轮未上架新卡，距 5 条差 5 条",
    "labelEn": "0 new pending / 5 below target",
    "detailZh": "公开搜索未取得可归属的近窗原帖、日期和封面；没有把别的平台作品搬到小红书栏。",
    "detailEn": "Could not tie public discovery to a reliable new RedNote permalink and cover; no cross-platform substitution."
  },
  "tutorials": {
    "batch": "2026-12-10",
    "scannedAt": "2026-12-10T02:58:08Z",
    "labelZh": "本轮新增 2 条待核卡，距 5 条差 3 条",
    "labelEn": "2 new pending / 3 below target",
    "detailZh": "有创作者制作说明和镜头拆解线索；完整流程和封面未核。",
    "detailEn": "Located creator workflow accounts; complete walkthroughs and covers pending."
  },
  "filmmakers": {
    "batch": "2026-12-10",
    "scannedAt": "2026-12-10T02:58:08Z",
    "labelZh": "本轮新增 4 条待核卡，距 5 条差 1 条",
    "labelEn": "4 new pending / 1 below target",
    "detailZh": "根据海影节获奖卡补了创作者线索；原生粉丝和完整播放待核。",
    "detailEn": "Added creator leads tied to Hainan Gala distinctions; native follower counts and playback pending."
  }
});

// BEGIN RADAR_PENDING_VIEW — pending works are interleaved in the real platform grid.
(() => {
  const script = document.currentScript;
  if (!script?.src) return;
  const lanes = {
    instagram:["grid","ig","page-hits"],x:["x-grid","x","page-x"],
    reddit:["reddit-grid","reddit","page-reddit"],youtube:["yt-grid","yt","page-youtube"],
    douyin:["dy-grid","dy","page-douyin"],douyin_series:["dy-series-grid","dys","page-douyin"],
    tiktok:["tt-grid","tt","page-tiktok"],bilibili:["bl-grid","bl","page-bilibili"],
    xhs:["xhs-grid","xhs","page-xiaohongshu"],tutorials:["tut-grid","tut","page-tutorials"],
    filmmakers:["fm-list",null,"page-filmmakers"],
  };
  function publicUrl(value) {
    try {
      const url = new URL(value);
      return url.protocol === "https:" && !url.username && !url.password ? url : null;
    } catch (_) { return null; }
  }
  function key(url) {
    const u = publicUrl(url);
    if (!u) return "";
    const p = u.pathname.replace(/^\/zh-Hans\//,"/").replace(/\/$/,"");
    return u.hostname.replace(/^www\./,"") + p + (u.searchParams.has("series_id") ? ":" + u.searchParams.get("series_id") : "");
  }
  function localized(node, zh, en) {
    node.textContent = zh;
    if (en) {
      const s = document.createElement("span");
      s.className = "en";
      s.textContent = en;
      node.append(s);
    }
    return node;
  }
  function card(row, index) {
    const a = document.createElement("a");
    a.className = "tile";
    a.dataset.pendingWork = "1";
    a.href = publicUrl(row.url).href;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    const cover = publicUrl(row.cover);
    if (cover) {
      const frame = document.createElement("div");
      frame.className = "cover";
      const img = document.createElement("img");
      img.src = cover.href;
      img.alt = row.titleZh;
      img.loading = "lazy";
      img.referrerPolicy = "no-referrer";
      img.addEventListener("error", () => frame.remove(), {once:true});
      frame.append(img);
      a.append(frame);
    }
    const meta = document.createElement("div");
    meta.className = "meta";
    const badge = localized(document.createElement("div"), "新增 · 待核验", "New · Verification pending");
    badge.style.cssText = "color:var(--gold);font-size:12px;margin-bottom:6px";
    const title = localized(document.createElement("div"), row.titleZh, row.titleEn);
    title.className = "handle";
    if (index === 0) title.dataset.newWorkFirst = "1";
    const note = localized(document.createElement("p"), row.noteZh, row.noteEn);
    note.className = "note";
    meta.append(badge, title, note);
    a.append(meta);
    return a;
  }
  function install(payload) {
    if (!payload || typeof payload !== "object") return;
    for (const [lane,[id,sort,pageId]] of Object.entries(lanes)) {
      const grid = document.getElementById(id);
      const page = document.getElementById(pageId);
      if (!grid || !page || !Array.isArray(payload[lane])) continue;
      const seen = new Set();
      const rows = payload[lane].filter(row => {
        const k = key(row?.url);
        const end = Date.parse(row?.validUntil), start = Date.parse(row?.seenAt), now = Date.now();
        if (!k || !row?.titleZh || !row?.noteZh || seen.has(k) ||
          !Number.isFinite(start) || !Number.isFinite(end) || start>now || end<=now || end-start>7*86400000) return false;
        seen.add(k);
        return true;
      }).sort((a,b) => Date.parse(b.seenAt)-Date.parse(a.seenAt)).slice(0,12);
      if (!rows.length) continue;
      const heading = lane==="douyin_series"
        ? page.querySelector('.dy-sub[data-sub="series"] .sec-head h2')
        : lane==="douyin" ? page.querySelector('.dy-sub[data-sub="hits"] h1') : page.querySelector("h1");
      const jump = document.createElement("button");
      jump.type = "button";
      jump.className = "pending-work-jump";
      jump.style.cssText = "cursor:pointer;background:var(--panel);border:1px solid var(--line);color:var(--gold);padding:6px 11px;margin:6px 0;border-radius:8px";
      if (heading) heading.after(jump);
      const defaultMode = () => sort && typeof getSort === "function" ? getSort(sort) : "new";
      function apply() {
        observer.disconnect();
        try {
          grid.querySelectorAll("[data-pending-work]").forEach(node=>node.remove());
          const ranked = new Set(Array.from(grid.querySelectorAll("a[href]")).map(a=>key(a.href)));
          const fresh = rows.filter(r=>!ranked.has(key(r.url)));
          jump.hidden = !fresh.length;
          localized(jump,"看本轮新增（"+fresh.length+" 条待核）","See new works ("+fresh.length+" pending)");
          if (!fresh.length) return;
          const cols = Array.from(grid.children).filter(el => el.classList.contains("col"));
          const newest = defaultMode()==="new";
          if (cols.length) {
            const buckets=cols.map(()=>document.createDocumentFragment());
            fresh.forEach((row,i)=>buckets[i%cols.length].append(card(row,i)));
            cols.forEach((col,i)=>newest?col.prepend(buckets[i]):col.append(buckets[i]));
          } else if (grid.classList.contains("grid")) {
            const w=innerWidth, n=w>1200?4:w>820?3:w>520?2:1;
            const created=Array.from({length:Math.min(n,fresh.length)},()=>{
              const col=document.createElement("div");col.className="col";col.dataset.pendingWork="column";return col;
            });
            fresh.forEach((row,i)=>created[i%created.length].append(card(row,i)));
            grid.prepend(...created);
          } else {
            for (const row of [...fresh].reverse()) grid.prepend(card(row,0));
          }
        } finally {
          observer.observe(grid,{childList:true,subtree:true});
        }
      }
      const observer = new MutationObserver(apply);
      jump.addEventListener("click",()=>{
        const first=grid.querySelector("a[data-pending-work]");
        (first||grid).scrollIntoView({behavior:"smooth",block:"start"});
      });
      apply();
    }
  }
  function boot() {
    fetch(new URL("lane-pending.json",script.src),{cache:"no-cache"})
      .then(res=>res.ok?res.json():null).then(install).catch(()=>{});
  }
  if (document.readyState==="loading") document.addEventListener("DOMContentLoaded",boot,{once:true});
  else boot();
})();
// END RADAR_PENDING_VIEW
