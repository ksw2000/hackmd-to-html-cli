import { test, expect } from '@jest/globals'
import MarkdownIt from 'markdown-it'
import { MarkdownItYAMLMetadata, Metadata } from './yamlMetadata';

test('test the externals plugin', () => {
    let metadata: Metadata = {
        title: '',
        description: '',
        lang: '',
        robots: '',
        dir: '',
        image: ''
    };
    const converter = new MarkdownIt().use(MarkdownItYAMLMetadata, (_metadata: Metadata) => {
        metadata = _metadata;
    })

    const testCases = [
        {
            val: `---
title: Example of hackmd-to-html-cli
lang: zh-TW
description: An example of using hackmd-to-html-cli
robots: noindex
dir: ltr
tags: hack
---`,
            expected: { title: 'Example of hackmd-to-html-cli', lang: 'zh-TW', description: 'An example of using hackmd-to-html-cli', robots: 'noindex', dir: 'ltr', image: '' }
        },
        {
            val: `---
title: Only Title
---`,
            expected: { title: 'Only Title', lang: '', description: '', robots: '', dir: '', image: '' }
        },
        {
            val: `---
    # Just a comment
---`,
            expected: { title: '', lang: '', description: '', robots: '', dir: '', image: '' }
        }
    ]

    testCases.forEach((tc) => {
        const res = converter.render(tc.val)
        expect(res).toMatch(/^<!--yaml/)
        expect(res).toMatch(/-->$/)
        // verify fields exist even if missing in YAML
        Object.keys(tc.expected).forEach(key => {
            const k = key as keyof typeof metadata
            expect(metadata[k]).toBe(tc.expected[k])
        })
    })

})