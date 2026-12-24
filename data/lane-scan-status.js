// Scan time is separate from card addition time.
const LANE_SCAN_STATUS = Object.freeze({
  "instagram": {
    "batch": "2026-12-24",
    "scannedAt": "2026-12-24T02:20:00Z",
    "labelZh": "本轮新增 3 条待核，差 2 条",
    "labelEn": "3 new pending / 2 below target",
    "detailZh": "公开原帖受限，Vosscore 和 PicMany 仅作第三方定位及指标快照；宣传片与日期边界候选未收。",
    "detailEn": "Native post access limited; Vosscore and PicMany are third-party discovery/metric snapshots. Promotional and uncertain boundary cases omitted."
  },
  "x": {
    "batch": "2026-12-24",
    "scannedAt": "2026-12-24T02:20:00Z",
    "labelZh": "本轮新增 5 条待核",
    "labelEn": "5 new pending",
    "detailZh": "作者原帖、作品集和第三方同帖快照交叉定位；原生转发＋引用和片段复核未齐。",
    "detailEn": "Creator posts, portfolios and third-party post snapshots matched; native repost-plus-quote counts and footage review pending."
  },
  "reddit": {
    "batch": "2026-12-24",
    "scannedAt": "2026-12-24T02:20:00Z",
    "labelZh": "本轮新增 5 条待核",
    "labelEn": "5 new pending",
    "detailZh": "社区 Top Posts Bot 榜和具体原帖对应；分数非原生实时指标，封面 CDN 不可用。",
    "detailEn": "Community Top Posts Bot and specific posts matched; scores are not native live figures, and poster CDN denied access."
  },
  "youtube": {
    "batch": "2026-12-24",
    "scannedAt": "2026-12-24T02:20:00Z",
    "labelZh": "本轮新增 5 条待核",
    "labelEn": "5 new pending",
    "detailZh": "五条正片的原生播放数据和横屏流已核；未完成成片复核，暂不进正式排行。",
    "detailEn": "Native views and horizontal streams verified for five films; film review pending, so no formal ranking."
  },
  "douyin": {
    "batch": "2026-12-24",
    "scannedAt": "2026-12-24T02:20:00Z",
    "labelZh": "本轮新增 5 条待核",
    "labelEn": "5 new pending",
    "detailZh": "具体视频链接与创作者索引交叉定位，原生播放及成片未核齐。",
    "detailEn": "Individual video links and author indexing matched; native views and film review pending."
  },
  "douyin_series": {
    "batch": "2026-12-24",
    "scannedAt": "2026-12-24T02:20:00Z",
    "labelZh": "本轮新增 5 条待核",
    "labelEn": "5 new pending",
    "detailZh": "红果剧页上架日和单剧热度可核，不当抖音首发、播放或工艺审查。",
    "detailEn": "Hongguo series listing dates and series heat checked, not Douyin premiere, views or craft review."
  },
  "tiktok": {
    "batch": "2026-12-24",
    "scannedAt": "2026-12-24T02:20:00Z",
    "labelZh": "本轮新增 3 条待核，差 2 条",
    "labelEn": "3 new pending / 2 below target",
    "detailZh": "独立第三方同帖快照与封面可追溯；未取得原生指标，低于门槛的候选未凑数。",
    "detailEn": "Third-party exact-post snapshots and covers traceable; native metrics missing; lower-threshold leads omitted."
  },
  "bilibili": {
    "batch": "2026-12-24",
    "scannedAt": "2026-12-24T02:20:00Z",
    "labelZh": "本轮新增 5 条待核",
    "labelEn": "5 new pending",
    "detailZh": "单条作品与公开雷达交叉定位；原生指标、图与成片未核齐，未知首发只保留三天。",
    "detailEn": "Individual video IDs and public radar matched; native metrics, art and film review pending; unknown dates held for at most three days."
  },
  "xhs": {
    "batch": "2026-12-24",
    "scannedAt": "2026-12-24T02:20:00Z",
    "labelZh": "本轮新增 0 条待核，差 5 条",
    "labelEn": "0 new pending / 5 below target",
    "detailZh": "公开榜、行业报道和 Gary 雷达未找到可对应的新原帖；话题热度不是单片热度。缺 5 条。",
    "detailEn": "Public trends, industry coverage and Gary radar did not locate fresh individual posts; topic heat is not per-film engagement. Five short."
  },
  "tutorials": {
    "batch": "2026-12-24",
    "scannedAt": "2026-12-24T02:20:00Z",
    "labelZh": "本轮新增 5 条待核",
    "labelEn": "5 new pending",
    "detailZh": "实际横屏视频流及官方作者简介／章节确认有具体工作流；尚未完整复核。",
    "detailEn": "Horizontal streams and creator descriptions/chapters confirm distinct workflows; review pending."
  },
  "filmmakers": {
    "batch": "2026-12-24",
    "scannedAt": "2026-12-24T02:20:00Z",
    "labelZh": "本轮新增 5 条待核",
    "labelEn": "5 new pending",
    "detailZh": "五位创作者以近期作品与原始资料对应；Instagram 原生粉丝数未核，不进排序。",
    "detailEn": "Five creators matched to recent works and primary profiles; native Instagram followers not verified, unranked."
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
