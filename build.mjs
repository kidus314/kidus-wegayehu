// Static site: copy the published files into dist/ for Vercel.
import { mkdirSync, copyFileSync, rmSync } from 'node:fs'
const files = ['index.html', 'logo.svg', 'Kidus_Cv.pdf', 'kidusLogo.ico', 'kidusLogo.svg']
rmSync('dist', { recursive: true, force: true })
mkdirSync('dist')
for (const f of files) copyFileSync(f, `dist/${f}`)
console.log('copied', files.length, 'files to dist/')
