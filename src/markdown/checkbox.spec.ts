import { test, expect } from '@jest/globals'
import { MarkdownItCheckbox } from './checkbox'
import MarkdownIt from 'markdown-it';

test('checkbox', () => {
    const converter = new MarkdownIt().use(MarkdownItCheckbox);
    const unchecked = converter.render('- [ ] test unchecked');
    expect(unchecked).toContain('<li class="task-list-item">');
    expect(unchecked).toContain('<input type="checkbox"');
    expect(unchecked).not.toContain('checked="true"');
    expect(unchecked).toContain('test unchecked');

    const checked = converter.render('- [x] test check small case');
    expect(checked).toContain('<li class="task-list-item">');
    expect(checked).toContain('<input type="checkbox"');
    expect(checked).toContain('checked="true"');
    expect(checked).toContain('test check small case');
});

test('should not be parsed as checkbox', () => {
    const converter = new MarkdownIt().use(MarkdownItCheckbox);
    // Issue 143: the following two Markdown strings should not be parsed as checkboxes
    const res1 = converter.render('Do this [x] now');
    expect(res1).not.toContain('<li class="task-list-item">');
    expect(res1).not.toContain('<input type="checkbox"');
    expect(res1).toContain('Do this [x] now');

    const res2 = converter.render('- Buy [ ] milk');
    expect(res2).not.toContain('<li class="task-list-item">');
    expect(res2).not.toContain('<input type="checkbox"');
    expect(res2).toContain('Buy [ ] milk');

    const res3 = converter.render('- [-] unexpected in square brackets');
    expect(res3).not.toContain('<li class="task-list-item">');
    expect(res3).not.toContain('<input type="checkbox"');
    expect(res3).toContain('[-] unexpected in square brackets');
});