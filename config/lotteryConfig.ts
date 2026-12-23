import { PrizeCategory, RoundMeta } from "../types";

/**
 * ============================================================================
 * 2027 新年联欢会抽奖集中配置中心
 * ----------------------------------------------------------------------------
 * 只需修改本文件即可完成年度活动更新：
 * 1. 基本信息（年份、学校名、标题、开场/结束祝福语）
 * 2. 参与名单（支持空格、换行、中英文逗号分隔，自动去重）
 * 3. 三轮八组抽奖配置（3-3-2，共 8 次抽奖）
 * ============================================================================
 */

export const LOTTERY_CONFIG = {
  year: 2027,
  schoolName: "东北育才",
  appTitle: "东北育才新年联欢",
  appYearDisplay: "2027",
  appSubtitle: "瑞启新岁 · 喜气洋洋",
  startQuote: "三阳开泰迎新岁，万象更新贺佳年",
  finalHeadline: "瑞羊送福 · 礼成启新",
  finalBlessing: "愿全体师生员工在 2027 喜气洋洋、行稳致远、万事顺遂！",
  storageKey: "neyc_lottery_state_2027_v2",
  customMembersKey: "neyc_lottery_custom_members_2027_v2",
} as const;

/**
 * 参与抽奖名单（默认沿用 188 人名单；后续只需粘贴新名单替换即可）
 */
export const RAW_MEMBER_NAMES = `
曹振华 邵明升 郭勇 崔凤春 姜巨慧 赵国月 佟国荣 张俊 宋玉良 邓秀君 方朝阳 孙慧 葛丽萍 王回生 卜阳 杜丽艳 李牧江 刘莹 崔莉莉 邱发文 钱慧蛟 赵志强 孙钢 谢亚丽 刘凯 谷长春 康伟 吴杰 张凌云 张军 刘明韻 王海涛 金丽莹 魏春新 王冬旭 谷海波 牟欣 郝俊刚 于丽利 吴艳杰 赵丽娜 宋联术 张艳超 田立欣 李妍妍 宋晓友 孙岩 侯雪晨 李静 李式瑜 张强 马万红 杨莉 吴文惠 王辉 尹月阳 尹新东 陈永余 王成栋 王国勇 贾耐斌 樊可军 黄雪 张欣 高波 宋彦梅 张卫国 孙书亮 王继新 李金辉 张辉 李玉兰 杜洪兰 杨晓丽 宋岩 赵丽丽 路凤桐 李纪全 马艳 李文奇 李海妹 杨晓明 周龙飞 郭玲 范海英 徐颖 刘伟 刘冬梅 杨俊峰 张春波 袁成平 王苗苗 祁继 于娜 王丽丽 付晓红 赵静 常宝松 徐廷辉 邓晓莹 韩燕 徐凤霞 卢丹 郭莹 黄玉娇 阚志民 赵婧伊 李志军 杨广 杨君 王斌 胡连富 耿迎俊 来洪臣 王莹 杨冠 李迪 苏俊卉 王仰东 张瑜 彭玲 杨冠男 刘芷欣 王乐乐 王威 张茂同 黄志强 庄严 袁野 刘蕊 董婷婷 夏文明 赵孝谦 于丽晶 庞德艳 石镜含 王师尧 付兴 王璐 蒋思梦 曲笛 苏仁 马旭 江朋 宋书瑶 邹婧怡 孙嘉恒 孙佳昕 何博 付洁莹 王琼 刘佳莹 李可 谷晓楠 万方旭 刘晓庆 董艺 范文宇 李曼 董柏辰 孙语晨 韩慧 方明 魏羽岑 张妍 沈悦 祁思源 高文亮 邱显涵 张潇予 郭亦泓 肖子歆 吴楠 贺承志 顾翀赫 吴昊 窦宇飞 窦义哲 白文龙 李雨涵 李想 张伯望 纪璇 卢璐 许世玉 康阳 肖遥 崔国栋
`;

export function parseMemberList(raw: string): string[] {
  const tokens = raw
    .split(/[\s,，、;；]+/)
    .map((name) => name.trim())
    .filter((name) => name.length > 0);
  return Array.from(new Set(tokens));
}

export const DEFAULT_MEMBER_LIST: string[] = parseMemberList(RAW_MEMBER_NAMES);

export const ROUND_META: RoundMeta[] = [
  {
    round: 1,
    title: "第一轮 · 启新之序",
    motto: "三阳开泰，瑞气初升，新岁欢聚由此启幕",
  },
  {
    round: 2,
    title: "第二轮 · 蔚然之章",
    motto: "灵羊衔瑞，红梅映庭，愿每一份耕耘皆有回响",
  },
  {
    round: 3,
    title: "第三轮 · 万象之盛",
    motto: "金晖满院，喜气洋洋，以满庭华彩共迎 2027",
  },
];

/**
 * 三轮八组抽奖配置（3-3-2，共 8 次，总名额 (24+23)*4 = 188 人）
 * 仅保留最清晰、绝对无重叠的两种东方排布预设：
 * - kernel: 目形果核阵（居中饱满、两端收尖的错落对称阵）
 * - brick:  错落砖叠（交错半步偏移的规整砌砖阵）
 */
export const PRIZE_CONFIG: PrizeCategory[] = [
  {
    id: 1,
    round: 1,
    groupInRound: "A",
    name: "三阳开泰奖",
    count: 24,
    description: "三阳启泰，万象维新，愿您新岁开局顺遂、前程坦荡。",
    stageName: "第 1 组",
    stageAccent: "#e4b35c",
    formation: "kernel",
    themeProp: "dawn",
  },
  {
    id: 2,
    round: 1,
    groupInRound: "B",
    name: "喜气洋洋奖",
    count: 23,
    description: "喜气盈庭，清和致福，愿您朝朝皆有欢欣、岁岁常安。",
    stageName: "第 2 组",
    stageAccent: "#d95b48",
    formation: "brick",
    themeProp: "pond",
  },
  {
    id: 3,
    round: 1,
    groupInRound: "C",
    name: "瑞羊呈祥奖",
    count: 24,
    description: "灵羊衔瑞，祥云护岁，愿您所求皆有所应、所行皆遇良机。",
    stageName: "第 3 组",
    stageAccent: "#e4c274",
    formation: "kernel",
    themeProp: "bamboo",
  },
  {
    id: 4,
    round: 2,
    groupInRound: "A",
    name: "万象更新奖",
    count: 23,
    description: "岁序更迭，万象焕新，愿您新岁满目生辉、步步皆景。",
    stageName: "第 1 组",
    stageAccent: "#e26a56",
    formation: "brick",
    themeProp: "plum",
  },
  {
    id: 5,
    round: 2,
    groupInRound: "B",
    name: "和羊致远奖",
    count: 24,
    description: "温良如羊，行稳致远，愿您心有暖意、步履从容向未来。",
    stageName: "第 2 组",
    stageAccent: "#e5c16d",
    formation: "kernel",
    themeProp: "gate",
  },
  {
    id: 6,
    round: 2,
    groupInRound: "C",
    name: "春风得意奖",
    count: 23,
    description: "春风得意，才思舒展，愿您顺风顺遂、常怀惬意与荣光。",
    stageName: "第 3 组",
    stageAccent: "#eab95e",
    formation: "brick",
    themeProp: "screen",
  },
  {
    id: 7,
    round: 3,
    groupInRound: "A",
    name: "金羊献瑞奖",
    count: 24,
    description: "金晖照庭，瑞气充盈，愿您福泽绵厚、嘉事连连而至。",
    stageName: "第 1 组",
    stageAccent: "#e8ca7e",
    formation: "kernel",
    themeProp: "moon",
  },
  {
    id: 8,
    round: 3,
    groupInRound: "B",
    name: "羊年大吉奖",
    count: 23,
    description: "辞旧迎新，万福骈臻，愿您 2027 喜气洋洋、顺遂长安。",
    stageName: "第 2 组",
    stageAccent: "#dc533f",
    formation: "brick",
    themeProp: "altar",
  },
];

export const TOTAL_PRIZE_SLOTS = PRIZE_CONFIG.reduce((sum, p) => sum + p.count, 0);
