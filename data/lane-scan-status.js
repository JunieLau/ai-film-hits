// Scan time is separate from card addition time.
const LANE_SCAN_STATUS = Object.freeze({
  "instagram": {
    "batch": "2027-01-02",
    "scannedAt": "2027-01-02T02:58:27Z",
    "labelZh": "本轮新增 0 条已核、7 条有封面待核",
    "labelEn": "0 verified + 7 illustrated pending + 0 cover-missing leads",
    "detailZh": "仍缺原生热度或独立审片；仅待核。（可看新增距5条差0）",
    "detailEn": "New candidates have linked sources; verify outstanding original metrics and review as indicated on each card. Gap to five: 0.",
    "formalAdded": 0,
    "formalUrls": []
  },
  "x": {
    "batch": "2027-01-02",
    "scannedAt": "2027-01-02T02:58:27Z",
    "labelZh": "本轮新增 0 条已核、5 条有封面待核",
    "labelEn": "0 verified + 5 illustrated pending + 0 cover-missing leads",
    "detailZh": "仍缺原生热度或独立审片；仅待核。（可看新增距5条差0）",
    "detailEn": "New candidates have linked sources; verify outstanding original metrics and review as indicated on each card. Gap to five: 0.",
    "formalAdded": 0,
    "formalUrls": []
  },
  "reddit": {
    "batch": "2027-01-02",
    "scannedAt": "2027-01-02T02:58:27Z",
    "labelZh": "本轮新增 0 条已核、0 条有封面待核、4 条封面待补",
    "labelEn": "0 verified + 0 illustrated pending + 4 cover-missing leads",
    "detailZh": "Redlisten weekly snapshots 12 communities available, archive 14 HTTP500. Direct external-preview.redd.it covers returned HTTP403 for five candidates, no retry; one author YouTube same-work still independently recovered. Other four remain HOLD, no native cover. Creator date and complete film review pending. Excluded re-edits/transpositions of existing scenes: Where Is A-A-Ron? and Bad Boys: Star Wars; Touches the Heart repeatedly reposted, premiere unclear; other explicit/recycled clips excluded.（可看新增距5条差5）",
    "detailEn": "New candidates have linked sources; verify outstanding original metrics and review as indicated on each card. Gap to five: 5.",
    "formalAdded": 0,
    "formalUrls": []
  },
  "youtube": {
    "batch": "2027-01-02",
    "scannedAt": "2027-01-02T02:58:27Z",
    "labelZh": "本轮新增 0 条已核、0 条有封面待核",
    "labelEn": "0 verified + 0 illustrated pending + 0 cover-missing leads",
    "detailZh": "0 qualifying; candidate watch pages login required, stream formats withheld, independent public official embed returned no player response. No thumbnail used as dimensions. Glu.tv recent additions also included older source uploads; original date check rejected them.（可看新增距5条差5）",
    "detailEn": "New candidates have linked sources; verify outstanding original metrics and review as indicated on each card. Gap to five: 5.",
    "formalAdded": 0,
    "formalUrls": []
  },
  "douyin": {
    "batch": "2027-01-02",
    "scannedAt": "2027-01-02T02:58:27Z",
    "labelZh": "本轮新增 0 条已核、5 条有封面待核",
    "labelEn": "0 verified + 5 illustrated pending + 0 cover-missing leads",
    "detailZh": "平台原生播放与独立审片未核，第三方点赞不能替代播放。仅待核卡。（可看新增距5条差0）",
    "detailEn": "New candidates have linked sources; verify outstanding original metrics and review as indicated on each card. Gap to five: 0.",
    "formalAdded": 0,
    "formalUrls": []
  },
  "douyin_series": {
    "batch": "2027-01-02",
    "scannedAt": "2027-01-02T02:58:27Z",
    "labelZh": "本轮新增 0 条已核、5 条有封面待核",
    "labelEn": "0 verified + 5 illustrated pending + 0 cover-missing leads",
    "detailZh": "制作团队未披露、抖音原生上线和热度及完整独立审片未核；红果数据不作抖音播放，待核。（可看新增距5条差0）",
    "detailEn": "New candidates have linked sources; verify outstanding original metrics and review as indicated on each card. Gap to five: 0.",
    "formalAdded": 0,
    "formalUrls": []
  },
  "tiktok": {
    "batch": "2027-01-02",
    "scannedAt": "2027-01-02T02:58:27Z",
    "labelZh": "本轮新增 0 条已核、5 条有封面待核",
    "labelEn": "0 verified + 5 illustrated pending + 0 cover-missing leads",
    "detailZh": "原平台热度及精确首发/审片待核，第三方播放仅两条超过50万，其他低于门槛，均不作已核实爆款。（可看新增距5条差0）",
    "detailEn": "New candidates have linked sources; verify outstanding original metrics and review as indicated on each card. Gap to five: 0.",
    "formalAdded": 0,
    "formalUrls": []
  },
  "bilibili": {
    "batch": "2027-01-02",
    "scannedAt": "2027-01-02T02:58:27Z",
    "labelZh": "本轮新增 0 条已核、5 条有封面待核",
    "labelEn": "0 verified + 5 illustrated pending + 0 cover-missing leads",
    "detailZh": "三条原生逐片数据、两条第三方公开快照；全片独立审片待核。（可看新增距5条差0）",
    "detailEn": "Three native per-video records, two third-party snapshots. Full independent film review pending. Gap to five illustrated: 0.",
    "formalAdded": 0,
    "formalUrls": []
  },
  "xhs": {
    "batch": "2027-01-02",
    "scannedAt": "2027-01-02T02:58:27Z",
    "labelZh": "本轮新增 0 条已核、0 条有封面待核",
    "labelEn": "0 verified + 0 illustrated pending + 0 cover-missing leads",
    "detailZh": "Public web search plus AI Card Bao’s Dec27–Jan2 six daily editions. Jan2 two XHS links for same egg-tart girl short-drama (17k and 35k third-party likes), excluded short-drama and duplicate thematic posts. No eligible native verified illustrated films.（可看新增距5条差5）",
    "detailEn": "New candidates have linked sources; verify outstanding original metrics and review as indicated on each card. Gap to five: 5.",
    "formalAdded": 0,
    "formalUrls": []
  },
  "tutorials": {
    "batch": "2027-01-02",
    "scannedAt": "2027-01-02T02:58:27Z",
    "labelZh": "本轮新增 1 条已核、5 条有封面待核",
    "labelEn": "1 verified + 5 illustrated pending + 0 cover-missing leads",
    "detailZh": "1 written official verified + 5 illustrated metadata-verified pending listening/playback, not formal qualification.（可看新增距5条差0）",
    "detailEn": "New candidates have linked sources; verify outstanding original metrics and review as indicated on each card. Gap to five: 0.",
    "formalAdded": 1,
    "formalUrls": [
      "https://higgsfield.ai/blog/how-to-master-ai-filmmaking"
    ]
  },
  "filmmakers": {
    "batch": "2027-01-02",
    "scannedAt": "2027-01-02T02:58:27Z",
    "labelZh": "本轮新增 0 条已核、5 条有封面待核",
    "labelEn": "0 verified + 5 illustrated pending + 0 cover-missing leads",
    "detailZh": "All 5 profiles remain pending because no verified native IG follower count and representative IG post stats. All 5 have same-work verified covers and partner/creator sources; no duplicates across archive or pending. Official YT indexed metrics only, no full film reviewed; exact profile links and publication dates included.（可看新增距5条差0）",
    "detailEn": "New candidates have linked sources; verify outstanding original metrics and review as indicated on each card. Gap to five: 0.",
    "formalAdded": 0,
    "formalUrls": []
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
  const fallbackType = {instagram:["短片 / 题材待核","Short / genre pending"],x:["作品类型待核","Genre pending"],reddit:["作品类型待核","Genre pending"],youtube:["横屏短片 / 题材待核","Landscape short / genre pending"],douyin:["短片 / 题材待核","Short / genre pending"],douyin_series:["AI短剧","AI series"],tiktok:["短片 / 题材待核","Short / genre pending"],bilibili:["作品类型待核","Genre pending"],xhs:["作品类型待核","Genre pending"],tutorials:["AI制作教程","AI production tutorial"],filmmakers:["AI电影人","AI filmmaker"]};
  function formatShanghai(s) {
    if (typeof s!=="string") return "";
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
    const d=new Date(s);
    if (!Number.isFinite(d.getTime())) return "";
    return new Intl.DateTimeFormat("sv-SE", {timeZone:"Asia/Shanghai",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(d);
  }
  function formatDuration(s) {
    const m=typeof s==="string"&&s.match(/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/);
    return !m ? (s||"") : [m[1],String(m[2]||0).padStart(m[1]?2:1,"0"),String(m[3]||0).padStart(2,"0")].filter(Boolean).join(":");
  }
  function metaFor(row,lane) {
    const m=row.cardMeta||{}, ev=typeof row.metricsEvidence==="object"&&row.metricsEvidence||{}, defaults=fallbackType[lane]||fallbackType.x;
    const date=m.date||formatShanghai(ev.hongguoFirstVisible||row.publishedAt||row.publishedDate);
    const dateBasis=m.dateBasis||(date?(lane==="douyin_series"?"hongguo":lane==="filmmakers"?"representative":"published"):"unknown");
    const specs=[["nativeViews","播放","Views"],["views",lane==="x"?"浏览":"播放","Views"],["likes","点赞","Likes"],["comments","评论","Comments"],["shares","分享","Shares"],["reposts","转发","Reposts"],["quotes","引用","Quotes"],["heat",lane==="douyin_series"?"红果热度":"热度","Heat"],["karma","社区榜分数","Score"],["score","分数","Score"],["favorites","收藏","Saves"]];
    const vals=specs.filter(([k])=>Number.isFinite(ev[k])&&!(k==="views"&&Number.isFinite(ev.nativeViews))&&!(lane==="douyin_series"&&["views","nativeViews"].includes(k))).map(([k,z,e])=>({labelZh:z,labelEn:e,value:ev[k]}));
    const url=publicUrl(row.url);const handle=lane==="x"||lane==="tiktok" ? (url?.pathname.split("/")[1]||"").replace(/^@?/,"@") : "";
    return {date,dateBasis,checkedDate:m.checkedDate||formatShanghai(ev.observedAt||ev.observedDate||row.seenAt).slice(0,10),typeZh:m.typeZh||row.typeZh||defaults[0],typeEn:m.typeEn||row.typeEn||defaults[1],author:m.author||row.author||ev.channel||row.handle||handle||(lane==="filmmakers"?row.titleEn:"作者待核"),metrics:m.metrics||vals,sourceZh:m.sourceZh||ev.source||"来源及指标见说明",sourceEn:m.sourceEn||ev.source||"See verification notes",duration:formatDuration(m.duration||ev.duration),dimensions:m.dimensions||ev.videoOrientation||""};
  }
  function card(row, index, lane) {
    const a = document.createElement("a");
    a.className = "tile";
    a.dataset.pendingWork = "1";
    if(Date.parse(row.seenAt)===Date.parse(LANE_SCAN_STATUS[lane]?.scannedAt))a.dataset.pendingCurrent="1";
    a.href = publicUrl(row.url).href;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    const info=metaFor(row,lane), cover=publicUrl(row.cover);
    const metrics=info.metrics||[];
    const primary=metrics.find(m=>["播放","浏览","红果热度","热度","社区榜分数","分数"].includes(m.labelZh))||metrics[0];
    const formatValue = v=>Number.isFinite(v)?new Intl.NumberFormat("en-US").format(v):"—";
    const badgeText=lane==="filmmakers"?"待核验电影人 · 不作排名":"新增 · 待核验";
    if (cover) {
      const frame=document.createElement("div"); frame.className="cover";
      const img=document.createElement("img"); img.src=cover.href;img.alt=row.titleZh;img.loading="lazy";img.referrerPolicy="no-referrer";
      if(row.coverCredit)img.title=row.coverCredit;
      const flag=localized(document.createElement("div"),"待核验","Pending");flag.className="flag";
      const play=localized(document.createElement("div"),"打开原帖 ↗","Open original ↗");play.className="play";
      if(primary){
        const view=document.createElement("div");view.className="views";
        view.textContent=formatValue(primary.value)+" ";const name=document.createElement("small");name.textContent=primary.labelZh;view.append(name);frame.append(view);
      }
      frame.prepend(img);frame.append(flag,play);
      img.addEventListener("error",()=>{
        frame.hidden=true;a.classList.add("pending-no-cover");
        a.dataset.coverUnavailable="1";
        const warning=localized(document.createElement("div"),"原封面加载失败 · 请打开原帖","Original cover failed to load · open post");
        warning.className="pending-cover-warning";a.insertBefore(warning,a.firstChild);
      },{once:true});
      a.append(frame);
    } else {
      a.classList.add("pending-no-cover");
      a.dataset.coverUnavailable="1";
      const warning=localized(document.createElement("div"),"真实封面待补 · 不计为完整卡片","Original cover pending · not a complete card");warning.className="pending-cover-warning";
      warning.style.cssText="padding:10px 12px;font-size:12px;color:var(--mute);border-bottom:1px solid var(--line)";
      a.append(warning);
    }
    const meta = document.createElement("div"); meta.className="meta";
    const badge=localized(document.createElement("div"),badgeText,lane==="filmmakers"?"Pending filmmaker · Unranked":"New · Verification pending");
    badge.style.cssText="color:var(--gold);font-size:12px;margin-bottom:6px";
    const handle=localized(document.createElement("div"),info.author,info.author==="作者待核"?"Creator pending":"");handle.className="handle";
    const title=localized(document.createElement("div"),row.titleZh,row.titleEn);title.className="note";title.style.fontWeight="600";
    if(index===0) title.dataset.newWorkFirst="1";
    const rowbar=document.createElement("div");rowbar.className="row";
    const dateLabel=info.dateBasis==="hongguo"?"红果上线 / 首次可见":info.dateBasis==="representative"?"代表作发布日期":"发布日期";
    const dateEn=info.dateBasis==="hongguo"?"Hongguo first visible":info.dateBasis==="representative"?"Work date":"Published";
    const date=localized(document.createElement("span"),dateLabel+"："+(info.date||"待核"),dateEn+": "+(info.date||"unverified"));date.className="pending-date";rowbar.append(date);
    if(info.duration){const dur=document.createElement("span");dur.textContent="时长 "+info.duration;rowbar.append(dur);}
    if(info.dimensions){const res=document.createElement("span");res.textContent=info.dimensions;rowbar.append(res);}
    const types=document.createElement("div");types.className="tags pending-types";const type=document.createElement("span");type.className="tag";localized(type,info.typeZh,info.typeEn);types.append(type);
    const nums=document.createElement("div");nums.className="row pending-metrics";nums.style.marginTop="9px";
    if(metrics.length){
      for(const metric of metrics){const val=document.createElement("span");const b=document.createElement("b");b.textContent=formatValue(metric.value);val.textContent=metric.labelZh+" ";val.append(b);nums.append(val);}
    }else{nums.textContent=lane==="filmmakers"?"原生粉丝数待核 · 不作排名":"原平台热度待核";}
    const source=localized(document.createElement("div"),info.sourceZh+(info.checkedDate?" · 核查 "+info.checkedDate:""),info.sourceEn+(info.checkedDate?" · checked "+info.checkedDate:""));source.style.cssText="font-size:11px;color:var(--mute);margin:7px 0";
    const note=localized(document.createElement("p"),row.noteZh,row.noteEn);note.className="note";
    meta.append(badge,handle,title,rowbar,types,nums,source,note);a.append(meta);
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
      const heading = lane==="douyin_series"
        ? page.querySelector('.dy-sub[data-sub="series"] .sec-head h2')
        : lane==="douyin" ? page.querySelector('.dy-sub[data-sub="hits"] h1') : page.querySelector("h1");
      const jump = document.createElement("button");
      jump.type = "button";
      jump.className = "pending-work-jump";
      jump.style.cssText = "cursor:pointer;background:var(--panel);border:1px solid var(--line);color:var(--gold);padding:6px 11px;margin:6px 0;border-radius:8px";
      if (heading) {
        const scan=LANE_SCAN_STATUS[lane];
        if(scan?.scannedAt){
          const line=localized(document.createElement("div"),"最近扫描："+formatShanghai(scan.scannedAt)+" · "+scan.labelZh+"。"+scan.detailZh,"Checked: "+formatShanghai(scan.scannedAt)+" · "+scan.labelEn+". "+scan.detailEn);
          line.className="radar-scan-summary";line.style.cssText="font-size:12px;color:var(--mute);padding:5px 0;line-height:1.6";
          heading.after(line);line.after(jump);
        }else heading.after(jump);
      }
      if (!rows.length) {jump.hidden=true;continue;}
      const defaultMode = () => sort && typeof getSort === "function" ? getSort(sort) : "new";
      function apply() {
        observer.disconnect();
        try {
          grid.querySelectorAll("[data-pending-work]").forEach(node=>node.remove());
          const ranked = new Set(Array.from(grid.querySelectorAll("a[href]")).map(a=>key(a.href)));
          const fresh = rows.filter(r=>!ranked.has(key(r.url)));
          jump.hidden = !fresh.length;
          const illustrated=fresh.filter(r=>publicUrl(r.cover)), missing=fresh.filter(r=>!publicUrl(r.cover));
          const scan=LANE_SCAN_STATUS[lane];
          const isCurrent=r=>scan?.scannedAt&&Date.parse(r.seenAt)===Date.parse(scan.scannedAt);
          const currentIllustrated=illustrated.filter(isCurrent).length,currentMissing=missing.filter(isCurrent).length;
          const formalNew=Number.isInteger(scan?.formalAdded)?scan.formalAdded:[...grid.querySelectorAll("a.tile:not([data-pending-work]) .flag")].filter(el=>el.textContent.includes("本批新增")).length;
          const earlier=fresh.length-currentIllustrated-currentMissing;
          if(currentIllustrated||currentMissing||formalNew) localized(jump,"看本轮新增（"+(formalNew?formalNew+" 条已核，":"")+currentIllustrated+" 条有封面待核"+(currentMissing?"，"+currentMissing+" 条封面待补":"")+(earlier?"；另有 "+earlier+" 条旧待核":"")+"）","This round ("+(formalNew?formalNew+" verified, ":"")+currentIllustrated+" illustrated pending"+(currentMissing?", "+currentMissing+" cover pending":"")+(earlier?"; "+earlier+" prior leads":"")+")");
          else localized(jump,"查看近期待核（"+illustrated.length+" 条有封面"+(missing.length?"，"+missing.length+" 条封面待补":"")+"）","Recent pending ("+illustrated.length+" illustrated"+(missing.length?", "+missing.length+" cover pending":"")+")");
          if (!fresh.length) return;
          const cols = Array.from(grid.children).filter(el => el.classList.contains("col"));
          const newest = defaultMode()==="new";
          // The verified filmmaker directory is always the first visible content. All unranked candidates follow.
          if(lane==="filmmakers"){
            const shelf=document.createElement("section");shelf.dataset.pendingWork="shelf";shelf.className="fm-pending-shelf";shelf.style.cssText="margin-top:32px;border-top:1px solid var(--line);padding-top:18px";
            const heading=localized(document.createElement("h2"),"待核验电影人 · 不作排名","Pending filmmakers · unranked");heading.style.cssText="margin:6px 0 16px";
            const wrap=document.createElement("div");wrap.className="fm-grid";[...illustrated,...missing].forEach((row,i)=>wrap.append(card(row,i,lane)));shelf.append(heading,wrap);grid.append(shelf);
          } else if (cols.length) {
            const buckets=cols.map(()=>document.createDocumentFragment());
            illustrated.forEach((row,i)=>buckets[i%cols.length].append(card(row,i,lane)));
            cols.forEach((col,i)=>newest?col.prepend(buckets[i]):col.append(buckets[i]));
            // Unavailable covers are still traceable, but only below the real illustrated grid.
            missing.forEach((row,i)=>cols[i%cols.length].append(card(row,i+illustrated.length,lane)));
          } else if (grid.classList.contains("grid")) {
            const w=innerWidth, n=w>1200?4:w>820?3:w>520?2:1;
            const created=Array.from({length:Math.min(n,fresh.length)},()=>{
              const col=document.createElement("div");col.className="col";col.dataset.pendingWork="column";return col;
            });
            [...illustrated,...missing].forEach((row,i)=>created[i%created.length].append(card(row,i,lane)));
            grid.prepend(...created);
          } else {
            for (const row of [...illustrated].reverse()) grid.prepend(card(row,0,lane));
            for (const row of missing) grid.append(card(row,0,lane));
          }
        } finally {
          observer.observe(grid,{childList:true,subtree:true});
        }
      }
      const observer = new MutationObserver(apply);
      jump.addEventListener("click",()=>{
        const currentFormal=new Set((LANE_SCAN_STATUS[lane]?.formalUrls||[]).map(key));
        const first=[...grid.querySelectorAll("a.tile:not([data-pending-work])")].find(el=>currentFormal.has(key(el.href)))||grid.querySelector("a[data-pending-current]")||grid.querySelector("a[data-pending-work]");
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
