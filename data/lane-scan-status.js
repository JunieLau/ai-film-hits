// Scan time is separate from card addition time.
const LANE_SCAN_STATUS = Object.freeze({
  "instagram": {
    "batch": "2026-12-08",
    "scannedAt": "2026-12-08T02:30:40Z",
    "labelZh": "新增 5 条待核卡",
    "labelEn": "5 new pending cards",
    "detailZh": "待核条目不占正式榜位；未完成正片或原帖数据核验。",
    "detailEn": "Public creator embeds exposed original counters and cover metadata."
  },
  "x": {
    "batch": "2026-12-08",
    "scannedAt": "2026-12-08T02:30:40Z",
    "labelZh": "新增 1 条待核卡，距 5 条还差 4 条",
    "labelEn": "1 new pending cards (4 below target)",
    "detailZh": "X 原帖量和完整播放验证不足。",
    "detailEn": "Public snapshot shows creator’s own award/work announcement; most X counters not readable."
  },
  "reddit": {
    "batch": "2026-12-08",
    "scannedAt": "2026-12-08T02:30:40Z",
    "labelZh": "新增 3 条待核卡，距 5 条还差 2 条",
    "labelEn": "3 new pending cards (2 below target)",
    "detailZh": "待核条目不占正式榜位；未完成正片或原帖数据核验。",
    "detailEn": "Public community weekly snapshot, last updated Dec 7; did not treat its counters as live."
  },
  "youtube": {
    "batch": "2026-12-08",
    "scannedAt": "2026-12-08T02:30:40Z",
    "labelZh": "新增 4 条待核卡，距 5 条还差 1 条",
    "labelEn": "4 new pending cards (1 below target)",
    "detailZh": "待核条目不占正式榜位；未完成正片或原帖数据核验。",
    "detailEn": "Creator watch page player responses checked for landscape dimensions; Shorts excluded."
  },
  "douyin": {
    "batch": "2026-12-08",
    "scannedAt": "2026-12-08T02:30:40Z",
    "labelZh": "新增 4 条待核卡，距 5 条还差 1 条",
    "labelEn": "4 new pending cards (1 below target)",
    "detailZh": "新原帖确认不足，原封面和数据未读到。",
    "detailEn": "Specific native permalink and indexed text/date; direct play/counter source inaccessible."
  },
  "douyin_series": {
    "batch": "2026-12-08",
    "scannedAt": "2026-12-08T02:30:40Z",
    "labelZh": "新增 5 条待核卡",
    "labelEn": "5 new pending cards",
    "detailZh": "待核条目不占正式榜位；未完成正片或原帖数据核验。",
    "detailEn": "Public Hongguo new AI drama chart, show heat as its own metric."
  },
  "tiktok": {
    "batch": "2026-12-08",
    "scannedAt": "2026-12-08T02:30:40Z",
    "labelZh": "新增 2 条待核卡，距 5 条还差 3 条",
    "labelEn": "2 new pending cards (3 below target)",
    "detailZh": "只找到两条不重复、有明确作品链接的第三方快照。",
    "detailEn": "Third-party snapshot matched to two specific TikTok permalinks; counts not reattributed as native."
  },
  "bilibili": {
    "batch": "2026-12-08",
    "scannedAt": "2026-12-08T02:30:40Z",
    "labelZh": "新增 4 条待核卡，距 5 条还差 1 条",
    "labelEn": "4 new pending cards (1 below target)",
    "detailZh": "待核条目不占正式榜位；未完成正片或原帖数据核验。",
    "detailEn": "Native metadata includes upload timestamp, work data and corresponding poster."
  },
  "xhs": {
    "batch": "2026-12-08",
    "scannedAt": "2026-12-08T02:30:40Z",
    "labelZh": "本次无新卡，距 5 条还差 5 条",
    "labelEn": "No new cards this scan (5 below target)",
    "detailZh": "无法找到有明确作品链接及时间、且不重复的新作。",
    "detailEn": "Public search redirected or withheld works; independent indexes did not provide additional specific recent posts without duplicating prior batches."
  },
  "tutorials": {
    "batch": "2026-12-08",
    "scannedAt": "2026-12-08T02:30:40Z",
    "labelZh": "新增 6 条待核卡",
    "labelEn": "6 new pending cards",
    "detailZh": "待核条目不占正式榜位；未完成正片或原帖数据核验。",
    "detailEn": "Native creator pages and an attributed public workflow snapshot; review and methodology fields tracked separately."
  },
  "filmmakers": {
    "batch": "2026-12-08",
    "scannedAt": "2026-12-08T02:30:40Z",
    "labelZh": "新增 4 条待核卡，距 5 条还差 1 条",
    "labelEn": "4 new pending cards (1 below target)",
    "detailZh": "确认了代表作，但未读到可核实的主页粉丝数。",
    "detailEn": "Public contest entry/project pages identify creators, representative works and artwork; external native follower counts not confirmed."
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
