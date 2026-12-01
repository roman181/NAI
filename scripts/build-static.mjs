import { cp, mkdir, rm } from 'node:fs/promises'
import { resolve } from 'node:path'
import { performance } from 'node:perf_hooks'

const started = performance.now()
const root = process.cwd()
const output = resolve(root, 'dist')
await rm(output, { recursive: true, force: true })
await mkdir(output, { recursive: true })
await cp(resolve(root, 'index.html'), resolve(output, 'index.html'))
console.log(`Built ${resolve(output, 'index.html')} in ${((performance.now() - started) / 1000).toFixed(3)}s`)
