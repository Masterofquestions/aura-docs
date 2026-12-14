const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')

const root = path.resolve(__dirname, '..')
const read = name => fs.readFileSync(path.join(root, 'api-reference', name), 'utf8')
const shareUnit = 1_000_000n
const lot = 1_000n

function quantityExamples(source) {
  return [...source.matchAll(/quantityBaseUnits:\s*baseUnits\('(\d+)'\)/g)].map(match => BigInt(match[1]))
}

test('mainnet quote and order examples use ten selected-token shares in whole lots', () => {
  for (const name of ['quickstart.mdx', 'place-your-first-order.mdx']) {
    const examples = quantityExamples(read(name))
    assert.ok(examples.length > 0, `${name} must show a quote or order`)
    for (const amount of examples) {
      assert.equal(amount, 10n * shareUnit, `${name} must represent ten shares at six decimals`)
      assert.equal(amount % lot, 0n)
      assert.ok(amount * 375n / 1_000n >= shareUnit, 'both legs at a 62.5-cent price meet the $1 fill floor')
    }
  }
})

test('mainnet funding and realtime examples retain their intended dollar/share quantities', () => {
  assert.match(read('funding.mdx'), /amountBaseUnits:\s*baseUnits\('1000000'\)/)
  assert.match(read('realtime.mdx'), /"quantityBaseUnits":\s*"10000000"/)
})

test('mainnet examples explain six-decimal USDTeth and the 0.001-share lot', () => {
  const quickstart = read('quickstart.mdx')
  const trading = read('place-your-first-order.mdx')
  assert.match(quickstart, /USDTeth.{0,120}six decimal/i)
  assert.match(trading, /0\.001.share lot/i)
  assert.match(trading, /protocol configuration/i)
})
