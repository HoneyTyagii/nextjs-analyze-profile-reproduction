const fs = require('node:fs')

const profile = JSON.parse(
  fs.readFileSync('unequal-deltas.cpuprofile', 'utf8')
)
const nodesById = new Map(profile.nodes.map((node) => [node.id, node]))

const hitTotals = new Map()
for (const node of profile.nodes) {
  hitTotals.set(node.callFrame.url, node.hitCount || 0)
}

const durationTotals = new Map()
for (let index = 0; index < profile.samples.length; index++) {
  const node = nodesById.get(profile.samples[index])
  const url = node.callFrame.url
  durationTotals.set(
    url,
    (durationTotals.get(url) || 0) + profile.timeDeltas[index]
  )
}

const rank = (totals) =>
  [...totals].sort((left, right) => right[1] - left[1])

const hitRanking = rank(hitTotals)
const durationRanking = rank(durationTotals)

console.log('Hit-count ranking:', hitRanking)
console.log('Duration ranking (microseconds):', durationRanking)

if (
  hitRanking[0][0] !== 'file:///module-a.js' ||
  durationRanking[0][0] !== 'file:///module-b.js'
) {
  throw new Error('Fixture did not produce the expected ranking difference')
}