// 尾流实测数据（运行时内存实测 · 26S6 · 更新于 2026-10-22）
// 数据含义：
//   give  = 给后车系数（前车“被吸”侧：后车吸它的尾流能拿到的加速系数；标准 = 1.0，越小越“封锁尾流”）
//   boost = 吸尾流助推倍率（后车“吸收”侧：吸尾流时助推力的倍率；标准 = 2.0，越大吸得越猛）
// 以后新增实测车辆：在 cars 里加一条 "车编号": {give: x, boost: y} 即可（车编号见卡片 title 提示“编号 xxxx”）
window.CAR_SLIP_DATA = {
  version: 3,
  updated: '2026-12-03',
  cars: {
    '1002': { give: 0.50, boost: 2.0 },  // 兰博基尼 Veneno（毒药）
    '1055': { give: 0.72, boost: 2.0 },  // 布加迪 Divo（迪沃）
    '1321': { give: 0.75, boost: 2.0 },  // 丰田 Supra A80
    '1342': { give: 0.80, boost: 2.0 },  // 路特斯 Evija
    '1308': { give: 0.80, boost: 2.0 },  // 科尼赛克 CCX
    '1393': { give: 0.85, boost: 2.0 },  // 迈凯伦 Senna
    '1441': { give: 0.85, boost: 2.5 },  // 丰田 GT86MFG
    '1211': { give: 0.85, boost: 2.0 },  // 福特 GT40 MK II
    '1386': { give: 0.80, boost: 2.0 },  // 帕加尼 Zonda Cinque（单人房间法首测 2026-10-14）
    '1447': { give: 0.85, boost: 2.0 },  // 日产 Skyline GT-R (R35) MFG（大师版）
    '1385': { give: 0.80, boost: 2.0 },  // Zenvo TSR-S
    '1312': { give: 0.85, boost: 2.0 },  // 兰博基尼 Centenario
    '1334': { give: 0.80, boost: 2.0 },  // 法拉利 FXX-K
    '1096': { give: 1.00, boost: 2.0 },  // 科尼赛克 One:1（首见 1.00 满给档）
    '1164': { give: 0.85, boost: 2.0 },  // 丰田 GR Supra '20（大师版）
    '1380': { give: 0.85, boost: 2.0 },  // 宝马 M4 CSL
    '1329': { give: 0.80, boost: 2.0 },  // 兰博基尼 Countach LP400 S
    '1126': { give: 1.00, boost: 2.0 },  // 马自达 RX-7 Type RS（典藏传奇）
    '1006': { give: 1.00, boost: 2.0 },  // 宝马 M8 GTE
    // ---- 2026-10-18 单人房批量（10 台）----
    '1394': { give: 0.85, boost: 2.0 },  // 福特 SuperVan 4.2 '25
    '1310': { give: 0.85, boost: 2.0 },  // 兰博基尼 Terzo Millennio '17
    '1462': { give: 0.85, boost: 2.0 },  // 兰博基尼 Aventador SVJ 先驱回响 '19
    '1284': { give: 0.85, boost: 2.0 },  // 法拉利 Enzo '02
    '1289': { give: 0.80, boost: 2.0 },  // 布加迪 EB110 SuperSport '92
    '1446': { give: 0.85, boost: 1.6 },  // 仰望 U9 Xtreme '25（首见吸力倍率 < 2.0）
    '1457': { give: 0.85, boost: 2.0 },  // 宝马 Isetta 300 '58
    '1474': { give: 0.85, boost: 2.0 },  // 吉利 熊猫 mini 猪猪侠版 '26
    '1475': { give: 0.85, boost: 2.0 },  // 福特 GT 传奇冠军 '17
    '1398': { give: 0.85, boost: 2.0 },  // 奥迪 RS3 Sedan '23
    // ---- 2026-10-22 新车实测 ----
    '1182': { give: 0.85, boost: 2.0 },  // 保时捷 Carrera GT '04
    '1390': { give: 0.85, boost: 2.0 },  // Shelby Cobra 427 S/C '67
    // ---- 2026-11-28 单人房实测 ----
    '1361': { give: 0.80, boost: 2.0 },  // 科尼赛克 Jesko Attack '23
    // ---- 2026-12-03 单人房实测（房间内换车）----
    '1414': { give: 0.80, boost: 2.0 },  // 兰博基尼 Miura P400 SV '71
    '1444': { give: 0.85, boost: 2.0 }   // 雷诺 Maxi 5 Turbo '86
  }
};
