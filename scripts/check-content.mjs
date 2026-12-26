import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const files = ['src/data/portfolio.ts','src/components/About.tsx','src/components/Hero.tsx','src/components/ResumeViewer.tsx','README.md','index.html']
const text = files.map(path => readFileSync(path,'utf8')).join(' ')
assert.doesNotMatch(text, /136(?:K|,000)|Addicor|CKA Certified|CKA & AWS|CCE, IIT|5\.6\+|PG Diploma/i)
for (const fact of ['$120,000','24 months','CODE, IIT Madras','expired Nov 2026','Growth Loops']) assert.ok(text.includes(fact),fact)
assert.ok(readFileSync('public/assets/Subrata_Sikdar_Resume.pdf').toString('ascii',0,5)==='%PDF-')
