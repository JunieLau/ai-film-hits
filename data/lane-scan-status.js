// Scan time is separate from card addition time.
const LANE_SCAN_STATUS = Object.freeze({
  "instagram": {
    "batch": "2026-12-15",
    "scannedAt": "2026-12-15T02:26:43Z",
    "labelZh": "本轮新增 0 条待核，差 5 条",
    "labelEn": "0 new pending / 5 below target",
    "detailZh": "近窗搜索及创作者公开主页未核到新作品原帖。Higgsfield 上线公告是工具宣传；AI LIVE 的作品展示时间不能代替 IG 首发。",
    "detailEn": "Recent public searches yielded no attributable new native reel. The product announcement is not a film and the showcase date is not upload time."
  },
  "x": {
    "batch": "2026-12-15",
    "scannedAt": "2026-12-15T02:26:43Z",
    "labelZh": "本轮新增 6 条待核",
    "labelEn": "6 new pending",
    "detailZh": "创作者原帖、匹配作者视频封面及采样可追溯；节目和计数仍区分第三方快照及原生榜单，未把快照计入正式排行。",
    "detailEn": "Creator links, official-media covers and timestamped snapshots corroborate the clips; alternate counters do not enter the formal ranking."
  },
  "reddit": {
    "batch": "2026-12-15",
    "scannedAt": "2026-12-15T02:26:43Z",
    "labelZh": "本轮新增 6 条待核",
    "labelEn": "6 new pending",
    "detailZh": "社区新帖、原创作品与公开存档交叉检查；当前净分是档案采样，部分不足正式线，全片及声音待核。",
    "detailEn": "Community results plus archived snapshots; some entries fall below the formal score floor and full playback/audio were not confirmed."
  },
  "youtube": {
    "batch": "2026-12-15",
    "scannedAt": "2026-12-15T02:26:43Z",
    "labelZh": "本轮新增 5 条待核",
    "labelEn": "5 new pending",
    "detailZh": "回原站核验上传时间与视频流尺寸；逐一排除目录新收旧片和竖屏，不用封面猜画幅。正式门槛或听核仍有缺项。",
    "detailEn": "Verified source upload dates and actual stream dimensions; rejected late catalogue additions and vertical works. Formal reach or audio review is still missing."
  },
  "douyin": {
    "batch": "2026-12-15",
    "scannedAt": "2026-12-15T02:26:43Z",
    "labelZh": "本轮新增 5 条待核",
    "labelEn": "5 new pending",
    "detailZh": "抖音原帖与抖音精选分别走过；部分原站返回验证页，实际播放和完整审片待核。预告或商业小品卡面标明。",
    "detailEn": "Direct and curated routes were checked. Some sources returned verification gates; native plays and full review are unconfirmed. Teasers and commercial pieces are labelled."
  },
  "douyin_series": {
    "batch": "2026-12-15",
    "scannedAt": "2026-12-15T02:26:43Z",
    "labelZh": "本轮新增 5 条待核",
    "labelEn": "5 new pending",
    "detailZh": "红果官方 AI 新剧榜及剧页可定位同一条目；红果热度不等于抖音播放，同一季不重复。首集实审或抖音原帖仍待核。",
    "detailEn": "Hongguo’s official AI chart and show pages match each entry. Heat is not a Douyin view count; first-episode review or Douyin originals remain pending."
  },
  "tiktok": {
    "batch": "2026-12-15",
    "scannedAt": "2026-12-15T02:26:43Z",
    "labelZh": "本轮新增 3 条待核，差 2 条",
    "labelEn": "3 new pending / 2 below target",
    "detailZh": "单帖公开结构核到作品自身日期、播放、点赞等；排除更早及无清楚归属的转发，完整正片与 AI 制作归因未全核。",
    "detailEn": "Native single-post data established dates and counters. Older items and untraceable reposts were rejected; full footage and production attribution are incomplete."
  },
  "bilibili": {
    "batch": "2026-12-15",
    "scannedAt": "2026-12-15T02:26:43Z",
    "labelZh": "本轮新增 5 条待核",
    "labelEn": "5 new pending",
    "detailZh": "部分原帖物料页可读、可取站内数据；其余原页要求验证，第三方快照不写成原站数。未完成全片核验。",
    "detailEn": "Some originals exposed exact native data; others sent a verification page. Alternate radar measurements are not native figures. Full footage review is incomplete."
  },
  "xhs": {
    "batch": "2026-12-15",
    "scannedAt": "2026-12-15T02:26:43Z",
    "labelZh": "本轮新增 0 条待核，差 5 条",
    "labelEn": "0 new pending / 5 below target",
    "detailZh": "公开搜索须登录后查看；独立搜索只核到旧卡或媒体转述，未确认新原帖、首发与封面。",
    "detailEn": "Native search requested sign-in. Independent public coverage only identified old entries and secondary mentions, not a fresh attributable original."
  },
  "tutorials": {
    "batch": "2026-12-15",
    "scannedAt": "2026-12-15T02:26:43Z",
    "labelZh": "本轮新增 5 条待核",
    "labelEn": "5 new pending",
    "detailZh": "已定位运镜代码、多人预演、声音工作流等；有同作品原资料证据。没有把作者复做和原提示词混为一谈，部分首发时间／正片听核待补。",
    "detailEn": "Found reusable camera code, multi-character previs and sound workflows, with caveats for undated documentation, original prompts and full audio."
  },
  "filmmakers": {
    "batch": "2026-12-15",
    "scannedAt": "2026-12-15T02:26:43Z",
    "labelZh": "本轮新增 5 条待核",
    "labelEn": "5 new pending",
    "detailZh": "由新片反查作者主页，代表作与作品栏分开；部分粉丝仅取第三方快照或新作品首发待核，不进已核电影人榜。",
    "detailEn": "Creator profiles and representative works were cross-checked. Some audience figures are archived snapshots; recent releases for some profiles are still unconfirmed."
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
