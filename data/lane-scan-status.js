// Scan time is separate from card addition time.
const LANE_SCAN_STATUS = Object.freeze({
  "instagram": {
    "batch": "2026-12-01-strict72",
    "scannedAt": "2026-12-01T14:35:59Z",
    "labelZh": "72 小时内新增 1 条",
    "labelEn": "1 added within 72 hours",
    "detailZh": "核实 Aldo Jones 原帖、原封面及公开嵌入点赞；其他候选未同时核实热度与首发。",
    "detailEn": "Verified original embed, artwork and likes. Other candidates did not clear both the heat and date checks."
  },
  "x": {
    "batch": "2026-12-01-strict72",
    "scannedAt": "2026-12-01T14:35:59Z",
    "labelZh": "72 小时内新增 1 条",
    "labelEn": "1 added within 72 hours",
    "detailZh": "核实《COPS》第三集原帖、作者归属与高互动；教程 PV 和跨站重复不在本栏重复计算。",
    "detailEn": "Verified the original COPS episode and its engagement. No cross-listing as tutorials."
  },
  "reddit": {
    "batch": "2026-12-01-strict72",
    "scannedAt": "2026-12-01T14:35:59Z",
    "labelZh": "72 小时内新增 1 条",
    "labelEn": "1 added within 72 hours",
    "detailZh": "核实原创者发布的《GTA 6》动漫混搭；社区周榜快照 752 分、70 条评论，未把高分搬运计入。",
    "detailEn": "Creator-posted GTA 6 fan film; weekly community snapshot: 752 points and 70 comments. Reposts excluded."
  },
  "youtube": {
    "batch": "2026-12-01-strict72",
    "scannedAt": "2026-12-01T14:35:59Z",
    "labelZh": "核验不足 · 未新增",
    "labelEn": "Insufficient evidence · no additions",
    "detailZh": "本轮未同时核实新发时间、热度和横屏；聚合站收录时间不算首发。",
    "detailEn": "No candidate verified for release time, strong engagement and landscape format together."
  },
  "douyin": {
    "batch": "2026-12-01-strict72",
    "scannedAt": "2026-12-01T14:35:59Z",
    "labelZh": "核验不足 · 未新增",
    "labelEn": "Insufficient evidence · no additions",
    "detailZh": "热门视频：公开可见原帖不完整，未核到同时满足首发与高互动的候选。",
    "detailEn": "Trending videos: insufficient native date and engagement evidence."
  },
  "douyin_series": {
    "batch": "2026-12-01-strict72",
    "scannedAt": "2026-12-01T14:35:59Z",
    "labelZh": "核验不足 · 未新增",
    "labelEn": "Insufficient evidence · no additions",
    "detailZh": "AI 短剧：查了新剧线索和热榜；红果的榜值不能当抖音原帖数据。",
    "detailEn": "AI series: release and ranking leads checked; Hongguo ranks are not Douyin post metrics."
  },
  "tiktok": {
    "batch": "2026-12-01-strict72",
    "scannedAt": "2026-12-01T14:35:59Z",
    "labelZh": "核验不足 · 未新增",
    "labelEn": "Insufficient evidence · no additions",
    "detailZh": "可回查的热门样本大多首发超时，若干原帖数据不可见。",
    "detailEn": "Most verifiable high-performing originals predate the window, and some public posts had incomplete data."
  },
  "bilibili": {
    "batch": "2026-12-01-strict72",
    "scannedAt": "2026-12-01T14:35:59Z",
    "labelZh": "72 小时内新增 2 条",
    "labelEn": "2 added within 72 hours",
    "detailZh": "两条首发、原封面及原生互动均核实；剔除高赞但仅 26 转发的一条。",
    "detailEn": "Two originals verified via native metadata; excluded a high-like candidate with only 26 shares."
  },
  "xhs": {
    "batch": "2026-12-01-strict72",
    "scannedAt": "2026-12-01T14:35:59Z",
    "labelZh": "核验不足 · 未新增",
    "labelEn": "Insufficient evidence · no additions",
    "detailZh": "公开搜索及候选笔记未提供可核实的近期首发与过万点赞，不能判定为平台没有合格作品。",
    "detailEn": "Public access was limited; could not verify first release and 10,000+ likes together."
  },
  "tutorials": {
    "batch": "2026-12-01-strict72",
    "scannedAt": "2026-12-01T14:35:59Z",
    "labelZh": "72 小时内新增 1 条",
    "labelEn": "1 added within 72 hours",
    "detailZh": "核实 PJ Ace 制作复盘；同一作品的制作讲解与成片不跨栏重复。",
    "detailEn": "Verified PJ Ace’s published production breakdown. No cross-listing with the film."
  },
  "filmmakers": {
    "batch": "2026-12-01-strict72",
    "scannedAt": "2026-12-01T14:35:59Z",
    "labelZh": "核验不足 · 未新增",
    "labelEn": "Insufficient evidence · no additions",
    "detailZh": "未核实到未收录且以这 72 小时内的新爆款为证据的新人物。",
    "detailEn": "No new profile independently verified with a distinct qualifying hit within the window."
  }
});
