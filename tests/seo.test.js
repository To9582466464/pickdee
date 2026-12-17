const test = require('node:test');
const assert = require('node:assert/strict');
const { xmlEscape } = require('../backend/src/modules/seo/seo.utils');

test('SEO XML escaping protects sitemap values', () => {
  const input = `<tag a="b"> & 'x'</tag>`;
  assert.equal(xmlEscape(input), '&lt;tag a=&quot;b&quot;&gt; &amp; &apos;x&apos;&lt;/tag&gt;');
});
