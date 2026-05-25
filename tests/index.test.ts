import { describe, it, expect } from 'vitest';
import { pinyinSlug } from '../src/index';

describe('pinyinSlug', () => {
  it('should convert Chinese to pinyin slug', () => {
    expect(pinyinSlug('你好世界')).toBe('ni-hao-shi-jie');
  });

  it('should handle custom replacement', () => {
    expect(pinyinSlug('你好世界', { slug: { replacement: '_' } })).toBe('ni_hao_shi_jie');
  });

  it('should handle lower case option', () => {
    expect(pinyinSlug('你好世界', { 
      pinyin: { toneType: 'none' },
      slug: { lower: false } 
    })).toBe('ni-hao-shi-jie'); // pinyin-pro returns lowercase by default usually
  });

  it('should handle mixed content', () => {
    expect(pinyinSlug('Hello 你好')).toBe('hello-ni-hao');
  });

  it('should handle pinyin-pro options', () => {
    // toneType: 'num' will include numbers, which are \w so they stay
    expect(pinyinSlug('你好', { pinyin: { toneType: 'num' } })).toBe('ni3-hao3');
  });

  it('should remove special characters by default', () => {
    expect(pinyinSlug('你好！世界？')).toBe('ni-hao-shi-jie');
  });

  it('should handle polyphonic characters with pinyin options', () => {
    // '行' has multiple pronunciations: xing, hang
    expect(pinyinSlug('银行')).toBe('yin-hang');
    expect(pinyinSlug('行业')).toBe('hang-ye');
    expect(pinyinSlug('行走')).toBe('xing-zou');
  });

  it('should handle empty or whitespace-only strings', () => {
    expect(pinyinSlug('')).toBe('');
    expect(pinyinSlug('   ')).toBe('');
  });

  it('should handle pure non-Chinese strings', () => {
    expect(pinyinSlug('hello world')).toBe('hello-world');
    expect(pinyinSlug('123 456')).toBe('123-456');
  });

  it('should handle multiple spaces and separators', () => {
    expect(pinyinSlug('你好    世界')).toBe('ni-hao-shi-jie');
    expect(pinyinSlug('ni hao---world')).toBe('ni-hao-world');
  });

  it('should handle custom remove regex', () => {
    // Keep dots, remove others
    expect(pinyinSlug('hello.world!', { 
      slug: { remove: /[^a-zA-Z0-9.\s-]/g } 
    })).toBe('hello.world');
  });

  it('should handle trim option', () => {
    expect(pinyinSlug('  你好  ', { slug: { trim: true } })).toBe('ni-hao');
    expect(pinyinSlug('  你好  ', { slug: { trim: false } })).toBe('ni-hao'); // spaces become separators anyway
  });

  it('should handle leading/trailing separators after conversion', () => {
    // Special case: text with trailing special chars that get removed, might leave trailing replacement
    expect(pinyinSlug('你好!!!')).toBe('ni-hao');
    expect(pinyinSlug('!!!你好')).toBe('ni-hao');
  });
});
