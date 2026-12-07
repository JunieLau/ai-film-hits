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
    "batch": "2026-12-07-platforms",
    "scannedAt": "2026-12-07T10:28:19Z",
    "labelZh": "X 原帖转发量待核验",
    "labelEn": "Repost count unverified",
    "detailZh": "Horror Skunx 的圣诞恐怖短片有原帖线索；可读资料只给点赞和播放，未核到转发＋引用，未上榜。",
    "detailEn": "Horror Skunx’s Christmas short has an original post lead; we could not verify reposts plus quotes."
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
    "batch": "2026-12-07-platforms",
    "scannedAt": "2026-12-07T10:28:19Z",
    "labelZh": "抖音热门候选待核验",
    "labelEn": "Douyin hits pending verification",
    "detailZh": "梅子笺、马铃薯的两支女主打戏有波及面，但公开原页未能核实播放；都是预告或片段，不当完整短片。",
    "detailEn": "Two woman-led action previews were identified. Native plays could not be confirmed, and the clips are previews, not completed films."
  },
  "douyin_series": {
    "batch": "2026-12-07-platforms",
    "scannedAt": "2026-12-07T10:28:19Z",
    "labelZh": "抖音 AI 短剧候选待核验",
    "labelEn": "Douyin AI dramas pending verification",
    "detailZh": "交叉查了 12 月 6–7 日榜单和抖音原页。《满满小红娘》缺可核实的抖音首集、官方海报；高热旧剧回榜不算新作。",
    "detailEn": "Checked Dec 6–7 charts and native pages. The original episode one and cover for Manman were not verified; older returns were excluded."
  },
  "tiktok": {
    "batch": "2026-12-07-platforms",
    "scannedAt": "2026-12-07T10:28:19Z",
    "labelZh": "已核原帖指标，成片待复核",
    "labelEn": "Native counts verified; film review pending",
    "detailZh": "3 条水果剧情候选可核原帖封面、日期和数据；《She Was Banished from the Palace》原帖约 110 万播放、6.39 万赞。网页播放器未播出成片，暂不上榜。",
    "detailEn": "Three fruit drama leads have native art, dates and counts. The palace episode had 1.1M plays and 63.9K likes. The browser player did not play the full film."
  },
  "bilibili": {
    "batch": "2026-12-07-platforms",
    "scannedAt": "2026-12-07T10:28:19Z",
    "labelZh": "已核部分原帖，未新增",
    "labelEn": "Some native posts checked; no new entry",
    "detailZh": "《胀相无伤宿傩》是游戏展示；《非凡之爱，但是末日世界》核到数据和封面，未完成成片复核。《来生缘》《孙悟空之食佛》原页在当前访问环境无法打开。",
    "detailEn": "The Jujutsu Kaisen clip showcases a game. The apocalypse remix had native metrics and art, but the film was not fully reviewed. Two other source pages did not open."
  },
  "xhs": {
    "batch": "2026-12-07-platforms",
    "scannedAt": "2026-12-07T10:28:19Z",
    "labelZh": "小红书原帖数据待核验",
    "labelEn": "RedNote native data pending",
    "detailZh": "找到野渡的第一人称《狮驼岭》，但原帖未返回可核实的发布时间和点赞，第三方数字不代替原生。",
    "detailEn": "Located Yedu’s first-person Journey to the West note; native publication time and likes were not readable."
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
    "batch": "2026-12-07-platforms",
    "scannedAt": "2026-12-07T10:28:19Z",
    "labelZh": "新增 1 位电影人",
    "labelEn": "One filmmaker added",
    "detailZh": "新增 Marcel Grau。Instagram 原生公开资料核到 129,142 粉丝；代表作 315,079 赞，不在爆款总数里重复计算。",
    "detailEn": "Added Marcel Grau, with 129,142 followers and 315,079 source reel likes. The reel itself is not double-counted."
  }
});
