// Scan time is separate from card addition time.
const LANE_SCAN_STATUS = Object.freeze({
  "instagram": {
    "batch": "2026-12-17",
    "scannedAt": "2026-12-17T02:44:17Z",
    "labelZh": "本轮新增 0 条待核，差 5 条",
    "labelEn": "0 new pending / 5 below target",
    "detailZh": "公开主页及作品报道未核到近窗原生 Reel。",
    "detailEn": "No recent original Reel verified from public profiles or independent leads."
  },
  "x": {
    "batch": "2026-12-17",
    "scannedAt": "2026-12-17T02:44:17Z",
    "labelZh": "本轮新增 6 条待核",
    "labelEn": "6 new pending",
    "detailZh": "原帖与配图已找到；第三方帖文指标不是视频播放，完整听核待补。",
    "detailEn": "Creator posts and artwork matched; figures are third-party post counts, full audio review pending."
  },
  "reddit": {
    "batch": "2026-12-17",
    "scannedAt": "2026-12-17T02:44:17Z",
    "labelZh": "本轮新增 5 条待核",
    "labelEn": "5 new pending",
    "detailZh": "已找到原帖与历史净分；存档不等于实时值，未完成全片听核。",
    "detailEn": "Verified posts and historical scores; not live counts, full audio review pending."
  },
  "youtube": {
    "batch": "2026-12-17",
    "scannedAt": "2026-12-17T02:44:17Z",
    "labelZh": "本轮新增 3 条待核，差 2 条",
    "labelEn": "3 new pending / 2 below target",
    "detailZh": "只收已核横屏流；其他候选是旧作、方屏或没有可核视频流。",
    "detailEn": "Only verified landscape streams were added. Other leads were old, square or had no verifiable video stream."
  },
  "douyin": {
    "batch": "2026-12-17",
    "scannedAt": "2026-12-17T02:44:17Z",
    "labelZh": "本轮新增 5 条待核",
    "labelEn": "5 new pending",
    "detailZh": "原帖索引能定位作品；原生播放、匹配封面和完整审片仍受限。",
    "detailEn": "Indexed original posts identify the works; native plays, matched covers and complete playback remain unverified."
  },
  "douyin_series": {
    "batch": "2026-12-17",
    "scannedAt": "2026-12-17T02:44:17Z",
    "labelZh": "本轮新增 5 条待核",
    "labelEn": "5 new pending",
    "detailZh": "红果官方榜与海报可核；热度是红果口径，具体首发日和正片待核。",
    "detailEn": "Verified official Hongguo chart and art. Heat is not Douyin reach; exact premiere and full episodes pending."
  },
  "tiktok": {
    "batch": "2026-12-17",
    "scannedAt": "2026-12-17T02:44:17Z",
    "labelZh": "本轮新增 5 条待核",
    "labelEn": "5 new pending",
    "detailZh": "第三方镜像有对应剧情与采样；原生数字、日期和同款封面未核。",
    "detailEn": "Matching public mirrors gave work details and snapshots. Native counts, upload dates and covers unverified."
  },
  "bilibili": {
    "batch": "2026-12-17",
    "scannedAt": "2026-12-17T02:44:17Z",
    "labelZh": "本轮新增 4 条待核，差 1 条",
    "labelEn": "4 new pending / 1 below target",
    "detailZh": "原帖索引与外部作品档案交叉找片；部分封面、原生指标或成片听核待补。",
    "detailEn": "Indexed originals and independent catalogue checked; some covers, native stats, or complete film/audio remain unverified."
  },
  "xhs": {
    "batch": "2026-12-17",
    "scannedAt": "2026-12-17T02:44:17Z",
    "labelZh": "本轮新增 0 条待核，差 5 条",
    "labelEn": "0 new pending / 5 below target",
    "detailZh": "站内公开搜索受限。其他平台出现的作品不冒充小红书原帖。",
    "detailEn": "Public search is limited; other-platform releases are not counted as Xiaohongshu posts."
  },
  "tutorials": {
    "batch": "2026-12-17",
    "scannedAt": "2026-12-17T02:44:17Z",
    "labelZh": "本轮新增 6 条待核",
    "labelEn": "6 new pending",
    "detailZh": "收实际分镜、连续性、草稿或失败点拆解；广告合作与原词限度按卡标明。",
    "detailEn": "Hands-on shot timing, continuity, draft and failure breakdowns; disclosures and prompt limits noted per card."
  },
  "filmmakers": {
    "batch": "2026-12-17",
    "scannedAt": "2026-12-17T02:44:17Z",
    "labelZh": "本轮新增 5 条待核",
    "labelEn": "5 new pending",
    "detailZh": "原生主页与代表作已对应；第三方作品播放不是粉丝，未进正式排名。",
    "detailEn": "Original profiles and references matched. Third-party film views are not follower counts or ranks."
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
