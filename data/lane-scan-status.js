// Scan time is separate from card addition time.
const LANE_SCAN_STATUS = Object.freeze({
  "instagram": {
    "batch": "2026-12-22",
    "scannedAt": "2026-12-22T02:28:14Z",
    "labelZh": "本轮新增 0 条待核，差 5 条",
    "labelEn": "0 new pending / 5 below target",
    "detailZh": "查了创作者公开主页、索引和独立作品库，未能定位可核实的近期 Reel。",
    "detailEn": "Public profiles, indexed Reels and a separate film catalogue did not verify a recent original Reel."
  },
  "x": {
    "batch": "2026-12-22",
    "scannedAt": "2026-12-22T02:28:14Z",
    "labelZh": "本轮新增 5 条待核",
    "labelEn": "5 new pending",
    "detailZh": "对应作者原帖和图；转发、引用等为 FxTwitter 快照。",
    "detailEn": "Original creator posts and artwork matched; metrics are third-party snapshots."
  },
  "reddit": {
    "batch": "2026-12-22",
    "scannedAt": "2026-12-22T02:28:14Z",
    "labelZh": "本轮新增 5 条待核",
    "labelEn": "5 new pending",
    "detailZh": "核了社区周榜与独立原帖；不把周榜位置当作净分或播放。",
    "detailEn": "Checked community weekly chart and original posts; placement is not native score or views."
  },
  "youtube": {
    "batch": "2026-12-22",
    "scannedAt": "2026-12-22T02:28:14Z",
    "labelZh": "本轮新增 5 条待核",
    "labelEn": "5 new pending",
    "detailZh": "仅收已读到实际播放流的横屏作品；其他候选片源或画幅未核。",
    "detailEn": "Only cases with verified horizontal video-stream dimensions; source or dimensions missing for alternatives."
  },
  "douyin": {
    "batch": "2026-12-22",
    "scannedAt": "2026-12-22T02:28:14Z",
    "labelZh": "本轮新增 5 条待核",
    "labelEn": "5 new pending",
    "detailZh": "用原帖索引与雷达交叉查找，原生指标和完整播放尚未核齐。",
    "detailEn": "Matched individual sources and radar, but native metrics and full playback remain unverified."
  },
  "douyin_series": {
    "batch": "2026-12-22",
    "scannedAt": "2026-12-22T02:28:14Z",
    "labelZh": "本轮新增 5 条待核",
    "labelEn": "5 new pending",
    "detailZh": "红果热度与上架日可查，不代表抖音播放或已审片。",
    "detailEn": "Official Hongguo chart and listing dates confirmed, not Douyin metrics or playback review."
  },
  "tiktok": {
    "batch": "2026-12-22",
    "scannedAt": "2026-12-22T02:28:14Z",
    "labelZh": "本轮新增 1 条待核，差 4 条",
    "labelEn": "1 new pending / 4 below target",
    "detailZh": "品牌官网能核对同一系列；其他候选缺单条原帖或站内数据。",
    "detailEn": "Official brand page corroborates one series; other leads lacked individual original or native data."
  },
  "bilibili": {
    "batch": "2026-12-22",
    "scannedAt": "2026-12-22T02:28:14Z",
    "labelZh": "本轮新增 5 条待核",
    "labelEn": "5 new pending",
    "detailZh": "B 站单条与公开雷达两路核对；部分日期未知，播放为第三方快照。",
    "detailEn": "Matched individual Bilibili posts and radar snapshots; some release dates unavailable."
  },
  "xhs": {
    "batch": "2026-12-22",
    "scannedAt": "2026-12-22T02:28:14Z",
    "labelZh": "本轮新增 1 条待核，差 4 条",
    "labelEn": "1 new pending / 4 below target",
    "detailZh": "站外发现一条对应作品，但原生笔记页不可用，未核本周首发、原图或点赞。",
    "detailEn": "One work lead via external discovery; original note access did not confirm release, cover or native likes."
  },
  "tutorials": {
    "batch": "2026-12-22",
    "scannedAt": "2026-12-22T02:28:14Z",
    "labelZh": "本轮新增 5 条待核",
    "labelEn": "5 new pending",
    "detailZh": "优先有可复用操作的作者教程，公开简介和播放数据可核，不把模型预告当教程。",
    "detailEn": "Creator workflow tutorials with identifiable methods; launch demos alone excluded."
  },
  "filmmakers": {
    "batch": "2026-12-22",
    "scannedAt": "2026-12-22T02:28:14Z",
    "labelZh": "本轮新增 5 条待核",
    "labelEn": "5 new pending",
    "detailZh": "用 M.AI 官宣和导演原始主页对应作品；活动日期不冒充首映，粉丝数待核。",
    "detailEn": "Festival announcements matched to creators; event dates are not premieres, and follower counts remain unverified."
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
    const host = u.hostname.replace(/^(?:www\.|m\.)/,"");
    // A watch URL is per video, not per pathname. Ignore tracking parameters.
    if (host==="youtube.com" || host==="youtu.be") {
      const video = host==="youtu.be" ? p.split("/")[1] :
        p==="/watch" ? u.searchParams.get("v") : p.match(/^\/(?:shorts|live|embed)\/([^/]+)$/)?.[1];
      if (video && /^[\w-]{11}$/.test(video)) return "youtube:" + video;
    }
    return host + p + (u.searchParams.has("series_id") ? ":" + u.searchParams.get("series_id") : "");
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
