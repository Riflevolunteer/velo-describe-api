const test = require('node:test')
const assert = require('node:assert/strict')
const { matchComponent, explicitUnlinkOverride } = require('../scripts/generate-bike-update-sql')

const candidates = [
  { component_id: 7777, title: 'Weinmann 571 S', category: 'Rims' },
  { component_id: 7928, title: 'Weinmann 256 Alesa H.P.', category: 'Rims' },
  { component_id: 12947, title: 'Weinmann 716', category: 'Rims' },
  { component_id: 12948, title: 'Weinmann 425X', category: 'Rims' },
]
const match = (value, year, bike) => matchComponent(value, candidates, null, 'Rims', year, bike)

test('Motobecane letter-first S571 links to the 571 S within its attested years', () => {
  assert.equal(match('Weinmann S571 alloy', 1980, 'Super Mirage').component_id, 7777)
  assert.equal(match('Weinmann S571 alloy, spoke protector', 1981, 'Mirage').component_id, 7777)
  assert.equal(match('Weinmann S571 alloy 27x1-1/4 rims', 1982, 'Mirage Sport').component_id, 7777)
  assert.equal(match('Weinmann S571 alloy', 1984, 'Super Mirage'), null)
})

test('the undated French S571 fitment stays unlinked', () => {
  assert.equal(match('Weinmann S571', 1985, 'C231'), null)
  assert.ok(explicitUnlinkOverride('Weinmann S571', 'Rims', 1985, 'C231'))
})

test('Motobecane A256 links to the 256 for 1981-83 only', () => {
  assert.equal(match('Weinmann A256 alloy, spoke protector', 1981, 'Super Mirage').component_id, 7928)
  assert.equal(match('Weinmann A256 alloy rims, spoke protector', 1982, 'Super Mirage').component_id, 7928)
  assert.equal(match('Weinmann A256 alloy rims, spoke protector', 1983, 'Super Mirage').component_id, 7928)
  assert.equal(match('Weinmann A256 alloy rims, spoke protector', 1984, 'Super Mirage'), null)
})

test('Raleigh 716E and Peugeot 425 X link to the rows identified by the service handbook', () => {
  assert.equal(match('Weinmann 716E 700C alloy eyeletted', 1987, 'Ventura 12').component_id, 12947)
  assert.equal(match('Weinmann 425 X alloy, sealed', 1989, 'Hudson').component_id, 12948)
  assert.equal(match('Weinmann 716E 700C alloy eyeletted', 1986, 'Record'), null)
})
