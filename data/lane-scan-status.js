// Scan time is separate from card addition time.
const LANE_SCAN_STATUS = Object.freeze({
  "instagram": {
    "batch": "2026-12-19",
    "scannedAt": "2026-12-19T02:28:21Z",
    "labelZh": "本轮新增 0 条待核，差 5 条",
    "labelEn": "0 new pending / 5 below target",
    "detailZh": "公开 Reel 入口与外部发现路径未确认近期原帖。",
    "detailEn": "No recent original Reel could be confirmed."
  },
  "x": {
    "batch": "2026-12-19",
    "scannedAt": "2026-12-19T02:28:21Z",
    "labelZh": "本轮新增 5 条待核",
    "labelEn": "5 new pending",
    "detailZh": "原帖可定位；第三方快照不是平台实时指标，部分作品只核到选段。",
    "detailEn": "Creator posts found; third-party snapshots are not live native counts and only excerpts were checked for some."
  },
  "reddit": {
    "batch": "2026-12-19",
    "scannedAt": "2026-12-19T02:28:21Z",
    "labelZh": "本轮新增 5 条待核",
    "labelEn": "5 new pending",
    "detailZh": "社区原帖与存档快照对应；净分非实时，完整播放待核。",
    "detailEn": "Archive scores are not live counts; full playback remains unverified."
  },
  "youtube": {
    "batch": "2026-12-19",
    "scannedAt": "2026-12-19T02:28:21Z",
    "labelZh": "本轮新增 0 条待核，差 5 条",
    "labelEn": "0 new pending / 5 below target",
    "detailZh": "仅收已核横屏视频流，合集日期与封面比例不算。",
    "detailEn": "Only independently verified landscape streams; catalogue date and cover aspect do not count."
  },
  "douyin": {
    "batch": "2026-12-19",
    "scannedAt": "2026-12-19T02:28:21Z",
    "labelZh": "本轮新增 5 条待核",
    "labelEn": "5 new pending",
    "detailZh": "单条原帖可定位，发布日来自索引，原生数据和完整播放待核。",
    "detailEn": "Original item indexes are traceable; native metrics and full playback unverified."
  },
  "douyin_series": {
    "batch": "2026-12-19",
    "scannedAt": "2026-12-19T02:28:21Z",
    "labelZh": "本轮新增 5 条待核",
    "labelEn": "5 new pending",
    "detailZh": "红果官方热度与上线日可核，不是抖音数据；完整正片未核。",
    "detailEn": "Official Hongguo heat and availability, not Douyin metrics; full episodes not verified."
  },
  "tiktok": {
    "batch": "2026-12-19",
    "scannedAt": "2026-12-19T02:28:21Z",
    "labelZh": "本轮新增 4 条待核，差 1 条",
    "labelEn": "4 new pending / 1 below target",
    "detailZh": "第三方公开快照不当作原生指标，授权/改编性质按作者说明。",
    "detailEn": "Public mirrors do not establish native counts; derivative status stays labelled."
  },
  "bilibili": {
    "batch": "2026-12-19",
    "scannedAt": "2026-12-19T02:28:21Z",
    "labelZh": "本轮新增 5 条待核",
    "labelEn": "5 new pending",
    "detailZh": "原帖可定位，第三方播放快照独立标记，首发日与正片待核。",
    "detailEn": "Original IDs and artwork linked; third-party plays labelled, native dates and complete playback unverified."
  },
  "xhs": {
    "batch": "2026-12-19",
    "scannedAt": "2026-12-19T02:28:21Z",
    "labelZh": "本轮新增 0 条待核，差 5 条",
    "labelEn": "0 new pending / 5 below target",
    "detailZh": "公共入口与外部检索均未定位可追溯近期作品。",
    "detailEn": "No traceable recent work found via the public or alternative discovery routes."
  },
  "tutorials": {
    "batch": "2026-12-19",
    "scannedAt": "2026-12-19T02:28:21Z",
    "labelZh": "本轮新增 6 条待核",
    "labelEn": "6 new pending",
    "detailZh": "优先收作者实测和可复用步骤；不把纯展示当教学。",
    "detailEn": "Hands-on tests and reusable steps preferred over demo-only posts."
  },
  "filmmakers": {
    "batch": "2026-12-19",
    "scannedAt": "2026-12-19T02:28:21Z",
    "labelZh": "本轮新增 5 条待核",
    "labelEn": "5 new pending",
    "detailZh": "作者作品可追溯；原生粉丝数据和完整作品待核，不做正式排名。",
    "detailEn": "Representative work traceable; native follower counts and full playback unverified."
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
      img.addEventListener("error", () => { frame.hidden = true; }, {once:true});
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
