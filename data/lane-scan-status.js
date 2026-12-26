// Scan time is separate from card addition time.
const LANE_SCAN_STATUS = Object.freeze({
  "instagram": {
    "batch": "2026-12-26",
    "scannedAt": "2026-12-26T02:55:29Z",
    "labelZh": "本轮新增 0 条已核、5 条待核",
    "labelEn": "0 verified + 5 pending",
    "detailZh": "vidIQ第三方快照，原帖打不开；未核实时原生指标、封面及成片。",
    "detailEn": "Third-party vidIQ snapshots; native posts unavailable; native counts, covers, film review pending."
  },
  "x": {
    "batch": "2026-12-26",
    "scannedAt": "2026-12-26T02:55:29Z",
    "labelZh": "本轮新增 0 条已核、5 条待核",
    "labelEn": "0 verified + 5 pending",
    "detailZh": "作者原帖及公开镜像快照；原生转发与引用未核，不把镜像数据当正式。",
    "detailEn": "Creator originals traced via public mirrors; native reposts and quotes not verified."
  },
  "reddit": {
    "batch": "2026-12-26",
    "scannedAt": "2026-12-26T02:55:29Z",
    "labelZh": "本轮新增 0 条已核、5 条待核",
    "labelEn": "0 verified + 5 pending",
    "detailZh": "社区原帖及作者链接缩略图；原生分数和完整审片未核。",
    "detailEn": "Community originals and creator-linked thumbnails; native scores and full film review pending."
  },
  "youtube": {
    "batch": "2026-12-26",
    "scannedAt": "2026-12-26T02:55:29Z",
    "labelZh": "本轮新增 0 条已核、5 条待核",
    "labelEn": "0 verified + 5 pending",
    "detailZh": "已核原生视频数据、日期及真实横屏尺寸；未完成的质量核验单列待核。",
    "detailEn": "Native video metrics, dates and landscape dimensions verified; unresolved craft review remains pending."
  },
  "douyin": {
    "batch": "2026-12-26",
    "scannedAt": "2026-12-26T02:55:29Z",
    "labelZh": "本轮新增 0 条已核、5 条待核",
    "labelEn": "0 verified + 5 pending",
    "detailZh": "原帖索引与精选入口核查；原生播放、封面、正片待核。",
    "detailEn": "Exact post index and official curated route; native metrics, covers and film review pending."
  },
  "douyin_series": {
    "batch": "2026-12-26",
    "scannedAt": "2026-12-26T02:55:29Z",
    "labelZh": "本轮新增 0 条已核、5 条待核",
    "labelEn": "0 verified + 5 pending",
    "detailZh": "红果官方单剧榜与剧页、原海报；热度非抖音播放，首发和工艺待核。",
    "detailEn": "Hongguo official title-level heat and posters; not Douyin views, premiere or craft proof."
  },
  "tiktok": {
    "batch": "2026-12-26",
    "scannedAt": "2026-12-26T02:55:29Z",
    "labelZh": "本轮新增 0 条已核、5 条待核",
    "labelEn": "0 verified + 5 pending",
    "detailZh": "vidIQ第三方同条快照；官方oEmbed未返回封面，原生指标及制作归属待核。",
    "detailEn": "Third-party vidIQ snapshots; official oEmbed lacked cover; native metrics and production attribution pending."
  },
  "bilibili": {
    "batch": "2026-12-26",
    "scannedAt": "2026-12-26T02:55:29Z",
    "labelZh": "本轮新增 0 条已核、5 条待核",
    "labelEn": "0 verified + 5 pending",
    "detailZh": "原条目索引和第三方雷达；原生实时指标与封面未核，不能列入正式榜。",
    "detailEn": "Exact BV IDs and third-party radar; native metrics and covers unavailable, unranked."
  },
  "xhs": {
    "batch": "2026-12-26",
    "scannedAt": "2026-12-26T02:55:29Z",
    "labelZh": "本轮新增 0 条已核、0 条待核，差 5 条",
    "labelEn": "0 verified + 0 pending / 5 below target",
    "detailZh": "公开搜索、话题榜与行业报道只有旧作或非单条话题，未找到新原帖。",
    "detailEn": "Public search, topic charts and coverage found old works or topics only; no new individual original."
  },
  "tutorials": {
    "batch": "2026-12-26",
    "scannedAt": "2026-12-26T02:55:29Z",
    "labelZh": "本轮新增 3 条已核、2 条待核",
    "labelEn": "3 verified + 2 pending",
    "detailZh": "原作者章节、说明及制作流程；合格正式卡与其余待核分开。",
    "detailEn": "Creator chapters and workflow descriptions; verified and pending entries kept separate."
  },
  "filmmakers": {
    "batch": "2026-12-26",
    "scannedAt": "2026-12-26T02:55:29Z",
    "labelZh": "本轮新增 0 条已核、5 条待核",
    "labelEn": "0 verified + 5 pending",
    "detailZh": "近期代表作与原始发布/主页对应；原生粉丝数未核，不作正式排名。",
    "detailEn": "Recent works linked to original creators; native followers unverified, unranked."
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
