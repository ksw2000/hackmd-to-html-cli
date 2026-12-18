import { Converter } from './converter';
import { expect, test } from '@jest/globals';

test('should not leak metadata between consecutive renders', () => {
    const converter = new Converter();

    // First render with metadata
    const result1 = converter.render('---\ntitle: first\n---\n# Hello');
    expect(result1.metadata.title).toBe('first');

    // Second render without metadata
    const result2 = converter.render('# World');
    expect(result2.metadata.title).toBe('');

    const result3 = converter.render("---\n\nSome text\n\nMore").main;
    expect(result3).toBe('<!--yaml\n\nSome text\n\nMore\n-->');

    const result4 = converter.render("---\n---\n# c");
    expect(result4.metadata.title).toBe('');
    expect(result4.main).toMatch(/\<h1 .*\>c\<\/h1\>/);
});
