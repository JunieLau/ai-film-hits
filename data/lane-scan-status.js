// Scan time is separate from card addition time.
const LANE_SCAN_STATUS = Object.freeze({
  "instagram": {
    "batch": "2026-12-07-manual-radar",
    "scannedAt": "2026-12-07T07:49:45Z",
    "labelZh": "部分核验 · 未新增",
    "labelEn": "Partial scan · no additions",
    "detailZh": "抽查 10 个创作者的原站 Reels 入口和索引。公开页面没有给出同时可核查的原发时间及原生互动。",
    "detailEn": "Ten creator Reels pages and public indexes sampled; release date and native engagement could not both be verified."
  },
  "x": {
    "batch": "2026-12-07-manual-radar",
    "scannedAt": "2026-12-07T07:49:45Z",
    "labelZh": "部分核验 · 未新增",
    "labelEn": "Partial scan · no additions",
    "detailZh": "查 9 个创作者及工具账号的媒体页、近七天 AI 短片索引。公开访问受限，没有核到满足原发、封面及转发门槛的新作。",
    "detailEn": "Nine accounts and recent searches sampled; access gaps prevented source, cover and repost checks."
  },
  "reddit": {
    "batch": "2026-12-07-manual-radar",
    "scannedAt": "2026-12-07T07:49:45Z",
    "labelZh": "新增 1 条（72 小时 0；近七天补入 1）",
    "labelEn": "1 added (0 within 72h; 1 seven-day backfill)",
    "detailZh": "查 r/aivideo、r/aivideos、r/aifilmmaking 的新帖、日榜、周榜及 8 个社区快照。《铁血战士》肌肉版用原作者 YouTube 首发时间与封面补入；《捉鬼敢死队》改编等候选的 Reddit 原封面无法读取。",
    "detailEn": "Checked new, daily and weekly views plus eight community snapshots. Added Aldo Jones’s distinct cut using the earlier creator upload and its artwork; other Reddit artwork was restricted."
  },
  "youtube": {
    "batch": "2026-12-07-manual-radar",
    "scannedAt": "2026-12-07T07:49:45Z",
    "labelZh": "部分核验 · 未新增",
    "labelEn": "Partial scan · no additions",
    "detailZh": "逐条回查近期聚合片单与原片流尺寸。数个高播放候选其实九至十一月就已发布；《SALT》第四集虽为近期横屏，核到约 3.8 万播放，未过 5 万；Aldo 的竖屏作品未计 YouTube 栏。",
    "detailEn": "Checked original player dates and stream sizes. High-view catalog entries were older; fresh widescreen SALT Episode 4 was below 50K. Aldo’s vertical short is not counted here."
  },
  "douyin": {
    "batch": "2026-12-07-manual-radar",
    "scannedAt": "2026-12-07T07:49:45Z",
    "labelZh": "部分核验 · 未新增",
    "labelEn": "Partial scan · no additions",
    "detailZh": "查热门页和《见徽拔剑》等原创候选，部分能核日期和作者自述，没拿到足够原生热度与封面的完整证据。",
    "detailEn": "Checked hot/search pages and authored shorts including 见徽拔剑; native heat and artwork remained incomplete."
  },
  "douyin_series": {
    "batch": "2026-12-07-manual-radar",
    "scannedAt": "2026-12-07T07:49:45Z",
    "labelZh": "部分核验 · 未新增",
    "labelEn": "Partial scan · no additions",
    "detailZh": "单独查 12 月 6、7 日短剧榜和 AI 榜。榜单热度只作线索，尚未从原作核实首集、封面及制作质量。",
    "detailEn": "Reviewed Dec 6 and 7 drama and AI charts separately; did not count chart heat as verification of the original series."
  },
  "tiktok": {
    "batch": "2026-12-07-manual-radar",
    "scannedAt": "2026-12-07T07:49:45Z",
    "labelZh": "部分核验 · 未新增",
    "labelEn": "Partial scan · no additions",
    "detailZh": "查 AI 短片公开话题和创作者索引；页面未提供完整的首发、点赞与原片封面。",
    "detailEn": "Public AI-short tag and creator queries did not expose release, likes and artwork together."
  },
  "bilibili": {
    "batch": "2026-12-07-manual-radar",
    "scannedAt": "2026-12-07T07:49:45Z",
    "labelZh": "部分核验 · 未新增",
    "labelEn": "Partial scan · no additions",
    "detailZh": "查近期热榜、站内关键词和《灵犀》《困境》等候选；站内搜索及视频详情接口触发验证，无法据聚合排名代替原片核验。",
    "detailEn": "Checked dated hot charts, native searches and candidate video IDs. Native viewing and search were gated."
  },
  "xhs": {
    "batch": "2026-12-07-manual-radar",
    "scannedAt": "2026-12-07T07:49:45Z",
    "labelZh": "部分核验 · 未新增",
    "labelEn": "Partial scan · no additions",
    "detailZh": "查小红书 AI 短片、AIGC 影像及即梦/可灵公开检索；没能同时确认原帖日期、过万点赞及封面，不等于站内没有爆款。",
    "detailEn": "Native/public RedNote searches could not confirm original date, 10K+ likes and artwork together."
  },
  "tutorials": {
    "batch": "2026-12-07-manual-radar",
    "scannedAt": "2026-12-07T07:49:45Z",
    "labelZh": "新增 2 条（72 小时 2；近七天补入 0）",
    "labelEn": "2 added (2 within 72h; 0 seven-day backfill)",
    "detailZh": "验证两条原生视频与封面：动效工作流、香水广告的连续性与剪辑，均为 72 小时内首发。",
    "detailEn": "Verified two native videos and artwork: motion design and a perfume-ad continuity and edit breakdown, both within 72 hours."
  },
  "filmmakers": {
    "batch": "2026-12-07-manual-radar",
    "scannedAt": "2026-12-07T07:49:45Z",
    "labelZh": "部分核验 · 未新增",
    "labelEn": "Partial scan · no additions",
    "detailZh": "抽查原作者和近期创作者栏目；没有找到还能用另一条达标原创支持的未收录人选。",
    "detailEn": "Sampled creators and original work; no unlisted profile had a separate qualifying original for this batch."
  }
});
