import { LOTTERY_CONFIG, PRIZES } from "../constants";
import { Winner } from "../types";

const pad2 = (value: number): string => String(value).padStart(2, "0");

const formatTimestamp = (date: Date): string =>
  `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())} ${pad2(date.getHours())}:${pad2(date.getMinutes())}:${pad2(date.getSeconds())}`;

const cleanCell = (value: string): string => value.replace(/[\t\r\n]+/g, " ").trim();

/** 全部八组都抽满后才开放结果导出。 */
export const canExportResults = (winners: Winner[]): boolean =>
  PRIZES.every((prize) => winners.filter((winner) => winner.prizeId === prize.id).length >= prize.count);

export const getResultsFileName = (date: Date = new Date()): string => {
  const stamp = `${date.getFullYear()}${pad2(date.getMonth() + 1)}${pad2(date.getDate())}_${pad2(date.getHours())}${pad2(date.getMinutes())}${pad2(date.getSeconds())}`;
  return `${LOTTERY_CONFIG.appTitle}_${LOTTERY_CONFIG.appYearDisplay}_抽奖结果_${stamp}.txt`;
};

/** 生成可直接用表格软件打开的 Tab 分隔文本；每行一位获奖人，按奖品顺序排列。 */
export const buildResultsTable = (winners: Winner[], date: Date = new Date()): string => {
  const rows: string[] = [];
  let sequence = 0;

  for (const prize of PRIZES) {
    for (const winner of winners.filter((item) => item.prizeId === prize.id)) {
      sequence += 1;
      rows.push(
        [sequence, `第${prize.round}轮`, prize.stageName, prize.name, winner.name]
          .map((cell) => cleanCell(String(cell)))
          .join("\t"),
      );
    }
  }

  const uniqueWinners = new Set(winners.map((winner) => winner.name)).size;
  return [
    `${LOTTERY_CONFIG.appTitle} ${LOTTERY_CONFIG.appYearDisplay} 抽奖结果表`,
    `导出时间：${formatTimestamp(date)}`,
    `获奖人数：${uniqueWinners} 人（共 ${winners.length} 人次）`,
    "",
    "序号\t轮次\t组别\t奖品名称\t获奖人",
    ...rows,
    "",
  ].join("\r\n");
};

export const downloadResultsTxt = (winners: Winner[], date: Date = new Date()): boolean => {
  if (!canExportResults(winners)) return false;

  const blob = new Blob(["\uFEFF", buildResultsTable(winners, date)], {
    type: "text/plain;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = getResultsFileName(date);
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  return true;
};
