# gakushu-kanji

小学校で習う学習漢字（教育漢字）1026文字を学年別に提供するTypeScriptライブラリです。(2026年1月現在)

## 📚 収録内容

- **1年生**: 80字
- **2年生**: 160字
- **3年生**: 200字
- **4年生**: 200字
- **5年生**: 185字
- **6年生**: 181字
- **合計**: 1026字

## 🚀 使い方

### 基本的な使用例

```typescript
import gakushuKanji from 'gakushu-kanji';

// 1年生の漢字を取得
console.log(gakushuKanji.grade1);
// ["一", "右", "雨", "円", "王", ...]

// 全ての学習漢字を取得
console.log(gakushuKanji.all);
// ["一", "右", "雨", ..., "論"] (1026字)

// 各学年の漢字数を確認
console.log(gakushuKanji.grade1.length); // 80
console.log(gakushuKanji.all.length);    // 1026
```

### 個別インポート

```typescript
import { grade3, grade5, allKanji } from 'gakushu-kanji';

console.log(grade3.length); // 200
console.log(grade5.length); // 185
console.log(allKanji.length); // 1026
```

### ヘルパー関数

#### 学年別に漢字を取得

```typescript
import { getKanjiByGrade } from 'gakushu-kanji';

const firstGrade = getKanjiByGrade(1);
const thirdGrade = getKanjiByGrade(3);

console.log(firstGrade); // ["一", "右", "雨", ...]
```

#### 学習漢字かどうかをチェック

```typescript
import { isGakushuKanji } from 'gakushu-kanji';

console.log(isGakushuKanji('山')); // true
console.log(isGakushuKanji('峠')); // false（中学校で習う漢字）
```

#### 何年生で習う漢字かを取得

```typescript
import { getGrade } from 'gakushu-kanji';

console.log(getGrade('山')); // 1
console.log(getGrade('海')); // 2
console.log(getGrade('勇')); // 4
console.log(getGrade('峠')); // null（学習漢字ではない）
```

## 💡 実用例

### テキスト内の学習漢字をチェック

```typescript
import { isGakushuKanji, getGrade } from 'gakushu-kanji';

const text = "今日は学校で算数を勉強した。";

for (const char of text) {
  if (isGakushuKanji(char)) {
    const grade = getGrade(char);
    console.log(`${char} は ${grade}年生で習う漢字`);
  }
}
```

### 特定の学年以下の漢字だけを抽出

```typescript
import { getGrade } from 'gakushu-kanji';

function filterByGrade(text: string, maxGrade: number): string {
  return Array.from(text)
    .filter(char => {
      const grade = getGrade(char);
      return grade === null || grade <= maxGrade;
    })
    .join('');
}

const text = "勇気を持って挑戦しよう";
console.log(filterByGrade(text, 2)); // 2年生以下の漢字のみ
```

### 学年別の漢字カウント

```typescript
import { getGrade } from 'gakushu-kanji';

function countByGrade(text: string): Record<number, number> {
  const counts: Record<number, number> = {};
  
  for (const char of text) {
    const grade = getGrade(char);
    if (grade !== null) {
      counts[grade] = (counts[grade] || 0) + 1;
    }
  }
  
  return counts;
}

const text = "山と海と空";
console.log(countByGrade(text));
// { 1: 2, 2: 1 }
```

## 📖 API

### 型定義

```typescript
type Grade = 1 | 2 | 3 | 4 | 5 | 6;

interface GakushuKanji {
  grade1: readonly string[];
  grade2: readonly string[];
  grade3: readonly string[];
  grade4: readonly string[];
  grade5: readonly string[];
  grade6: readonly string[];
  all: readonly string[];
}
```

### 関数

- `getKanjiByGrade(grade: Grade): readonly string[]` - 指定した学年の漢字を取得
- `isGakushuKanji(char: string): boolean` - 学習漢字かどうかを判定
- `getGrade(char: string): Grade | null` - 何年生で習う漢字かを取得

## 📝 データソース

このライブラリは文部科学省が定める学習指導要領に基づいた教育漢字（学年別漢字配当表）を使用しています。

