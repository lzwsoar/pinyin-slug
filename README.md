# pinyin-slug

[![npm version](https://img.shields.io/npm/v/pinyin-slug.svg)](https://www.npmjs.com/package/pinyin-slug)
[![license](https://img.shields.io/npm/l/pinyin-slug.svg)](https://github.com/your-username/pinyin-slug/blob/main/LICENSE)

A lightweight and flexible URL slug generator that converts Chinese text to Pinyin slugs. Powered by [pinyin-pro](https://github.com/zh-lx/pinyin-pro).

[中文文档](./README.zh-CN.md)

## Features

- 🚀 **Fast**: Minimal overhead on top of `pinyin-pro`.
- 🛠 **Configurable**: Full control over both Pinyin conversion and Slug formatting.
- 🔠 **Mixed Content**: Gracefully handles mixed Chinese and English/non-Chinese text.
- 🛡 **TypeScript**: Fully typed for a better developer experience.
- 📦 **Zero Extra Dependencies**: Aside from `pinyin-pro`, it uses native logic for slugification.

## Installation

```bash
npm install pinyin-slug
# or
yarn add pinyin-slug
# or
pnpm add pinyin-slug
```

## Usage

### Basic Usage

```typescript
import { pinyinSlug } from 'pinyin-slug';

console.log(pinyinSlug('你好世界')); 
// Output: ni-hao-shi-jie

console.log(pinyinSlug('Hello 你好')); 
// Output: hello-ni-hao
```

### Custom Configuration

You can customize both Pinyin conversion and Slug formatting:

```typescript
import { pinyinSlug } from 'pinyin-slug';

const slug = pinyinSlug('你好，世界！', {
  pinyin: {
    toneType: 'num', // Include tones as numbers
  },
  slug: {
    replacement: '_', // Use underscore instead of hyphen
    lower: false,     // Keep case
  }
});

console.log(slug); 
// Output: ni3_hao3_shi4_jie4
```

## API

### `pinyinSlug(text, options?)`

#### Parameters

- `text` (string): The input text containing Chinese characters.
- `options` (object): Optional configuration.
  - `pinyin` (object): Options passed directly to `pinyin-pro`. See [pinyin-pro documentation](https://pinyin-pro.cn/en/use/pinyin.html).
  - `slug` (object): Slug formatting options.
    - `replacement` (string): Character to replace spaces with. Default: `'-'`.
    - `remove` (RegExp): Regex to remove unwanted characters. Default: `/[^\w\s-]/g`.
    - `lower` (boolean): Convert to lower case. Default: `true`.
    - `trim` (boolean): Trim leading/trailing whitespace. Default: `true`.

## Development

```bash
# Install dependencies
npm install

# Run tests
npm test

# Build
npm run build
```

## License

MIT
