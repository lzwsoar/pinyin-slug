import { pinyin } from 'pinyin-pro';

export interface SlugOptions {
  /**
   * Character to replace spaces with.
   * @default '-'
   */
  replacement?: string;
  /**
   * Regex to remove from the result.
   * @default /[^\w\s-]/g
   */
  remove?: RegExp;
  /**
   * Convert to lower case.
   * @default true
   */
  lower?: boolean;
  /**
   * Trim leading and trailing whitespace.
   * @default true
   */
  trim?: boolean;
}

export interface PinyinSlugOptions {
  /**
   * Options passed directly to pinyin-pro.
   */
  pinyin?: any; // Using any for now to avoid overload complexity, but will try to be safer
  /**
   * Slug formatting options.
   */
  slug?: SlugOptions;
}

const defaultSlugOptions: Required<SlugOptions> = {
  replacement: '-',
  remove: /[^\w\s-]/g,
  lower: true,
  trim: true,
};

/**
 * Converts Chinese text to a pinyin URL slug.
 * @param text The text to convert.
 * @param options Pinyin and Slug options.
 * @returns The generated slug.
 */
export function pinyinSlug(text: string, options: PinyinSlugOptions = {}): string {
  const { pinyin: pinyinOptions, slug: slugOptions } = options;
  const mergedSlugOptions = { ...defaultSlugOptions, ...slugOptions };

  // 1. Convert to pinyin string
  // pinyin-pro by default returns a space-separated string of pinyin
  // non-chinese characters are kept as is
  let result = pinyin(text, {
    toneType: 'none',
    nonZh: 'consecutive',
    ...pinyinOptions,
    type: 'string', // Force string output to be safe
  });

  // 2. Slugify
  if (mergedSlugOptions.trim) {
    result = result.trim();
  }

  if (mergedSlugOptions.lower) {
    result = result.toLowerCase();
  }

  // Remove unwanted characters (keep \w, \s, and the replacement character)
  // We need to be careful with the remove regex if it's default
  result = result.replace(mergedSlugOptions.remove, '');

  // Replace spaces (including multiple) with replacement character
  result = result.replace(/\s+/g, mergedSlugOptions.replacement);

  // Collapse consecutive replacement characters
  const escapedReplacement = mergedSlugOptions.replacement.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const collapseRegex = new RegExp(`${escapedReplacement}+`, 'g');
  result = result.replace(collapseRegex, mergedSlugOptions.replacement);

  // Remove leading/trailing replacement characters
  const leadingRegex = new RegExp(`^${escapedReplacement}+`);
  const trailingRegex = new RegExp(`${escapedReplacement}+$`);
  
  result = result.replace(leadingRegex, '').replace(trailingRegex, '');

  return result;
}

export default pinyinSlug;
