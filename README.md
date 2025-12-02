This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Bug Reproduction: Experimental Build Mode with `proxy.ts`

This repository demonstrates a bug in Next.js 16.0.6 where the experimental build mode crashes when using a `proxy.ts` file.

### The Issue

The experimental build mode is currently broken when using a `proxy.ts` file. Next.js build internals rename `proxy.js` and the related `proxy.js.nft.json` to `middleware.*` files during the `compile` step. However, when the `generate` step attempts to do the same rename, it crashes because the files have already been renamed.

### Error Message

```
Error: ENOENT: no such file or directory, rename '/Users/me/code/next-16-experimental-build-mode/.next/server/proxy.js' -> '/Users/me/code/next-16-experimental-build-mode/.next/server/middleware.js'
    at ignore-listed frames {
  errno: -2,
  code: 'ENOENT',
  syscall: 'rename',
  path: '/Users/me/code/next-16-experimental-build-mode/.next/server/proxy.js',
  dest: '/Users/me/code/next-16-experimental-build-mode/.next/server/middleware.js'
}
```

### Reproduction Steps

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the compile step (this will succeed):
   ```bash
   npm run build:compile
   ```

3. Run the generate step (this will fail):
   ```bash
   npm run build:generate
   ```

4. The `generate` step will fail with the ENOENT error above because `proxy.js` was already renamed to `middleware.js` during the `compile` step.

### Workaround

One of the following workarounds can be used:

1. **Don't use `proxy.ts`**: Rename `proxy.ts` back to `middleware.ts` to avoid the issue.
2. **Manually rename build artifacts**: After the `compile` step completes but before `generate` runs, rename the build artifacts back from `middleware.js` to `proxy.js`.
