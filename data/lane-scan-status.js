// Scan time is separate from card addition time.
const LANE_SCAN_STATUS = Object.freeze({
  "instagram": {
    "batch": "2026-12-07-recheck",
    "scannedAt": "2026-12-07T09:27:32Z",
    "labelZh": "本次补查新增 5 条（72 小时 5；近七天补入 0）",
    "labelEn": "5 added in rescan (72h 5; seven-day backfill 0)",
    "detailZh": "复扫逾 40 个创作者公开嵌入，新增 5 条，均在 72 小时内。原帖点赞与封面可核。",
    "detailEn": "Reviewed 40+ creator embeds; verified five fresh source cards and covers."
  },
  "x": {
    "batch": "2026-12-07-recheck",
    "scannedAt": "2026-12-07T09:27:32Z",
    "labelZh": "补查未核到达标准的新作",
    "labelEn": "Rescan · no additional verified entries",
    "detailZh": "复查 25 个创作者和品牌账号、独立片发布线索。《Pinocchio #Verified》转发未过门槛，其他候选访问或转发数核验不足。",
    "detailEn": "Checked 25 accounts and release leads; Pinocchio missed the repost floor."
  },
  "reddit": {
    "batch": "2026-12-07-recheck",
    "scannedAt": "2026-12-07T09:27:32Z",
    "labelZh": "本次补查新增 1 条（72 小时 0；近七天补入 1）",
    "labelEn": "1 added in rescan (72h 0; seven-day backfill 1)",
    "detailZh": "复查 13 个社区周榜及可读原帖，补入一部 ComfyUI/MiniMax H3 本地成片；另有候选缺可下载原封面或是转发。",
    "detailEn": "Checked thirteen community snapshots; one backfill with original linked cover."
  },
  "youtube": {
    "batch": "2026-12-07-recheck",
    "scannedAt": "2026-12-07T09:27:32Z",
    "labelZh": "本次补查新增 1 条（72 小时 0；近七天补入 1）",
    "labelEn": "1 added in rescan (72h 0; seven-day backfill 1)",
    "detailZh": "核对原始发布和视频流，《REVIVER》原始 4K 横屏、本次核到超过 10 万观看，按近七天补入。",
    "detailEn": "Backfilled REVIVER: original 4K landscape stream and over 100K native views."
  },
  "douyin": {
    "batch": "2026-12-07-recheck",
    "scannedAt": "2026-12-07T09:27:32Z",
    "labelZh": "补查未核到达标准的新作",
    "labelEn": "Rescan · no additional verified entries",
    "detailZh": "复查 5 个公开检索入口及原创候选，未同时核实原生互动和封面。",
    "detailEn": "Five public searches and original leads did not yield complete native evidence."
  },
  "douyin_series": {
    "batch": "2026-12-07-recheck",
    "scannedAt": "2026-12-07T09:27:32Z",
    "labelZh": "补查未核到达标准的新作",
    "labelEn": "Rescan · no additional verified entries",
    "detailZh": "复查 12 月 7 日榜、短剧列表和原始首集。《一昭成名》首集早于本轮时间窗。其他榜单候选缺原始首集或完整封面。",
    "detailEn": "Checked December 7 charts and episode-one leads separately; 一昭成名 is too old."
  },
  "tiktok": {
    "batch": "2026-12-07-recheck",
    "scannedAt": "2026-12-07T09:27:32Z",
    "labelZh": "补查未核到达标准的新作",
    "labelEn": "Rescan · no additional verified entries",
    "detailZh": "复查 5 个 AI 影像关键词的公开视频页，未同时核实新作原帖、首发和互动。",
    "detailEn": "Checked five topic pages; originals, dates and engagement could not all be verified."
  },
  "bilibili": {
    "batch": "2026-12-07-recheck",
    "scannedAt": "2026-12-07T09:27:32Z",
    "labelZh": "补查未核到达标准的新作",
    "labelEn": "Rescan · no additional verified entries",
    "detailZh": "复查 5 个站内词、当日热榜和原站索引，站内检索触发验证码，能核实的高热原作早于窗口。",
    "detailEn": "Five searches, dated charts and indexed leads; native search gated or outside window."
  },
  "xhs": {
    "batch": "2026-12-07-recheck",
    "scannedAt": "2026-12-07T09:27:32Z",
    "labelZh": "补查未核到达标准的新作",
    "labelEn": "Rescan · no additional verified entries",
    "detailZh": "复查 5 个原站关键词，公开页面未同时显示原帖日期、原始封面和互动。",
    "detailEn": "Five native searches could not expose date, artwork and engagement together."
  },
  "tutorials": {
    "batch": "2026-12-07-recheck",
    "scannedAt": "2026-12-07T09:27:32Z",
    "labelZh": "本次补查新增 2 条（72 小时 0；近七天补入 2）",
    "labelEn": "2 added in rescan (72h 0; seven-day backfill 2)",
    "detailZh": "补进 Runway 片头和 Roboverse 分镜剪辑两条原始教程。",
    "detailEn": "Two tutorial backfills from the original Runway and Roboverse uploads."
  },
  "filmmakers": {
    "batch": "2026-12-07-recheck",
    "scannedAt": "2026-12-07T09:27:32Z",
    "labelZh": "补查未核到达标准的新作",
    "labelEn": "Rescan · no additional verified entries",
    "detailZh": "复查新增作品原作者和 80 人旧名单，暂无另一部达标、未被其他栏计入且未列名单的作者。",
    "detailEn": "Compared recent credited creators with the roster and avoided cross-lane duplication."
  }
});
