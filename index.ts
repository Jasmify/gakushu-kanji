// 各学年の漢字をインポート
import grade1 from './grade1';
import grade2 from './grade2';
import grade3 from './grade3';
import grade4 from './grade4';
import grade5 from './grade5';
import grade6 from './grade6';

// 型定義
export type Grade = 1 | 2 | 3 | 4 | 5 | 6;

export interface GakushuKanji {
  grade1: readonly string[];
  grade2: readonly string[];
  grade3: readonly string[];
  grade4: readonly string[];
  grade5: readonly string[];
  grade6: readonly string[];
  all: readonly string[];
}

// 全学年の漢字を統合
const allKanji: readonly string[] = [
  ...grade1,
  ...grade2,
  ...grade3,
  ...grade4,
  ...grade5,
  ...grade6
];

// 学年別にオブジェクトとしてエクスポート
export const gakushuKanji: GakushuKanji = {
  grade1,
  grade2,
  grade3,
  grade4,
  grade5,
  grade6,
  all: allKanji
};

// 個別エクスポート
export { grade1, grade2, grade3, grade4, grade5, grade6, allKanji };

// デフォルトエクスポート
export default gakushuKanji;

// ヘルパー関数
export function getKanjiByGrade(grade: Grade): readonly string[] {
  return gakushuKanji[`grade${grade}` as keyof Omit<GakushuKanji, 'all'>];
}

export function isGakushuKanji(char: string): boolean {
  return allKanji.includes(char);
}

export function getGrade(char: string): Grade | null {
  for (let i = 1; i <= 6; i++) {
    const gradeKanji = getKanjiByGrade(i as Grade);
    if (gradeKanji.includes(char)) {
      return i as Grade;
    }
  }
  return null;
}
