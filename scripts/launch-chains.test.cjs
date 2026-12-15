const { readFileSync } = require('node:fs')
const { resolve } = require('node:path')
const { test } = require('node:test')
const assert = require('node:assert/strict')

for (const page of [
  'index.mdx',
  'getting-started/bridging.mdx',
  'getting-started/connecting.mdx',
  'getting-started/passkeys.mdx',
  'support/faq.mdx',
]) {
  test(`${page} advertises only launch deposit chains`, () => {
    const source = readFileSync(resolve(__dirname, '..', page), 'utf8')
    assert.equal(/\b(?:BNB Chain|BSC|Binance Smart Chain)\b/i.test(source), false, page)
  })
}
