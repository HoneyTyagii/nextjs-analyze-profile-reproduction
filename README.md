# Next.js `analyze-profile` duration-ranking reproduction

This fixture demonstrates that `scripts/analyze-profile.js` ranks modules by `hitCount` while labeling the output as CPU time. Unequal `timeDeltas` make the hit-count ranking differ from the recorded-duration ranking.

## Reproduce

Use Next.js commit `0491db047b8f9c4a5f9d0285ad9ed514bb134873` from the `canary` branch:

```sh
git clone https://github.com/vercel/next.js.git
cd next.js
git checkout 0491db047b8f9c4a5f9d0285ad9ed514bb134873
node scripts/analyze-profile.js ../nextjs-analyze-profile-reproduction/unequal-deltas.cpuprofile
```

Current output ranks module A first because it has two hits:

```text
1. file:///module-a.js (2 hits)
2. file:///module-b.js (1 hits)
```

Run the duration-aware verification from this repository:

```sh
node verify-profile.js
```

It ranks module B first because B records 1,000 microseconds while A records only 2 microseconds.

The affected source is [`scripts/analyze-profile.js`](https://github.com/vercel/next.js/blob/0491db047b8f9c4a5f9d0285ad9ed514bb134873/scripts/analyze-profile.js).