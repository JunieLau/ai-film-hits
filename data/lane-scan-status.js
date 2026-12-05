// Scan time is separate from card addition time.
const LANE_SCAN_STATUS = Object.freeze({
  "instagram": {
    "batch": "2026-12-05-radar",
    "scannedAt": "2026-12-05T02:37:16Z",
    "labelZh": "部分核验 · 未新增",
    "labelEn": "Partial scan · no additions",
    "detailZh": "查了 Aldo Jones、Rafael Franca 等账号和近期趋势线索。新候选未同时核实账号原帖、热度和原创首发；《铁血战士》版本不当新原创补位。",
    "detailEn": "Reviewed creator profiles and recent trend leads; no post cleared native engagement, original authorship and date together."
  },
  "x": {
    "batch": "2026-12-05-radar",
    "scannedAt": "2026-12-05T02:37:16Z",
    "labelZh": "部分核验 · 未新增",
    "labelEn": "Partial scan · no additions",
    "detailZh": "查 8 个创作者／工具账号媒体页及索引，媒体页受限。候选多为旧作、教程或转载，未核到同时过转发门槛和原创首发的成片。",
    "detailEn": "Checked eight media profiles and indexed leads; access was partial. No new film cleared original-release and repost checks together."
  },
  "reddit": {
    "batch": "2026-12-05-radar",
    "scannedAt": "2026-12-05T02:37:16Z",
    "labelZh": "新增 1 条（72 小时 0；近七天补入 1）",
    "labelEn": "1 added (0 within 72h, 1 seven-day backfill)",
    "detailZh": "查 r/aivideo、r/aivideos 等的新帖、日榜、周榜及 8 个社区快照；补入作者首发 MV，快照 608 分、190 评论。若干原帖及封面有访问限制；旧片改造、转贴不计。",
    "detailEn": "Checked native new/day/week views and eight community snapshots. Added one original MV (608 points, 190 comments); some native posts/covers were restricted."
  },
  "youtube": {
    "batch": "2026-12-05-radar",
    "scannedAt": "2026-12-05T02:37:16Z",
    "labelZh": "部分核验 · 未新增",
    "labelEn": "Partial scan · no additions",
    "detailZh": "核对原片播放器元数据。近期《Life Choices》约 1,610 播放；高播放《Forever Inside》原发是 9 月，并非本周新片。其他候选热度或实际画幅未达标。",
    "detailEn": "Checked original watch metadata. Life Choices had about 1,610 views; high-view Forever Inside was originally released in September. No candidate verified for heat and actual landscape frame together."
  },
  "douyin": {
    "batch": "2026-12-05-radar",
    "scannedAt": "2026-12-05T02:37:16Z",
    "labelZh": "部分核验 · 未新增",
    "labelEn": "Partial scan · no additions",
    "detailZh": "热门视频：查公开热榜与 6 个词的站内检索；部分原帖只显示外壳，无法核实首发、互动和封面。",
    "detailEn": "Trending lane: checked public hot list and six native search terms; some video detail pages exposed no usable original metrics or date."
  },
  "douyin_series": {
    "batch": "2026-12-05-radar",
    "scannedAt": "2026-12-05T02:37:16Z",
    "labelZh": "部分核验 · 未新增",
    "labelEn": "Partial scan · no additions",
    "detailZh": "AI 短剧：单独查日榜和原帖候选；作品测试、教学和播放榜转载不能当原创首发或抖音互动。",
    "detailEn": "Drama lane: checked dated chart leads and native candidates; test clips, tutorials, and third-party ranks were excluded."
  },
  "tiktok": {
    "batch": "2026-12-05-radar",
    "scannedAt": "2026-12-05T02:37:16Z",
    "labelZh": "部分核验 · 未新增",
    "labelEn": "Partial scan · no additions",
    "detailZh": "查 AI 短片、动画与 Seedance 话题；高热候选原发早于窗口，其余未看到完整原帖互动。",
    "detailEn": "Checked public AI film, animation and Seedance tags; high-heat leads predate the window or lack native metrics."
  },
  "bilibili": {
    "batch": "2026-12-05-radar",
    "scannedAt": "2026-12-05T02:37:16Z",
    "labelZh": "部分核验 · 未新增",
    "labelEn": "Partial scan · no additions",
    "detailZh": "6 个关键词的站内搜索结果受验证影响；单片与其他索引候选多是旧片、教学或非 AI 原创，未核出合格新作。",
    "detailEn": "Six native searches were gated; indexed leads were old, tutorial content or lacked proof of original AI filmmaking."
  },
  "xhs": {
    "batch": "2026-12-05-radar",
    "scannedAt": "2026-12-05T02:37:16Z",
    "labelZh": "部分核验 · 未新增",
    "labelEn": "Partial scan · no additions",
    "detailZh": "查了 AI 短片、电影式 AIGC、即梦、可灵、漫剧等原站关键词；公开搜索未提供可同时确认的首发、点赞和封面，不能判定站内没有爆款。",
    "detailEn": "Checked native RedNote search for AI shorts, AIGC, Jimeng, Kling and series. Public results did not verify date, native likes and artwork together."
  },
  "tutorials": {
    "batch": "2026-12-05-radar",
    "scannedAt": "2026-12-05T02:37:16Z",
    "labelZh": "新增 3 条（72 小时 2；近七天补入 1）",
    "labelEn": "3 added (2 within 72h, 1 seven-day backfill)",
    "detailZh": "新增两条 72 小时内的镜头流程、近七天补入一条 VFX 合成教程。另一个单帧换装热门贴链接的是 11 月 12 日旧教程，未重复计入。",
    "detailEn": "Added two fresh workflows and one seven-day VFX tutorial. Excluded a resurfaced November 12 tutorial."
  },
  "filmmakers": {
    "batch": "2026-12-05-radar",
    "scannedAt": "2026-12-05T02:37:16Z",
    "labelZh": "部分核验 · 未新增",
    "labelEn": "Partial scan · no additions",
    "detailZh": "按作者原作和既有名单核对；已计入 Reddit 或教程的同一作品不再算人物，未核到由另一条达标新作支持的未收录人选。",
    "detailEn": "Checked creator credits against the roster. No additional profile was supported by a separate qualifying original."
  }
});
