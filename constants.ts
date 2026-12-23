import {
  LOTTERY_CONFIG,
  DEFAULT_MEMBER_LIST,
  PRIZE_CONFIG,
  ROUND_META,
  TOTAL_PRIZE_SLOTS,
  parseMemberList,
} from "./config/lotteryConfig";

export const APP_TITLE = LOTTERY_CONFIG.appTitle;
export const SUB_TITLE = LOTTERY_CONFIG.appSubtitle;
export const STORAGE_KEY = LOTTERY_CONFIG.storageKey;
export const CUSTOM_MEMBERS_KEY = LOTTERY_CONFIG.customMembersKey;
export const MEMBER_LIST = DEFAULT_MEMBER_LIST;
export const PRIZES = PRIZE_CONFIG;
export { LOTTERY_CONFIG, ROUND_META, TOTAL_PRIZE_SLOTS, parseMemberList };
