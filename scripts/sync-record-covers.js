// Run with a local Next server, e.g. node scripts/sync-record-covers.js 3186
// Only mirror uploaded covers that appear on the public community records page.
const fs = require('node:fs/promises')
const path = require('node:path')
const sharp = require('sharp')
const { loadEnvConfig } = require('@next/env')

const root = path.resolve(__dirname, '..')
const manifest = path.join(root, 'lib/recordAttachments.json')
const directory = path.join(root, 'public/images/activity-records')
loadEnvConfig(root, true)

async function sync() {
  const port = Number(process.argv[2] || 3000)
  const response = await fetch(`http://localhost:${port}/records`)
  if (!response.ok) throw new Error(`Records returned HTTP ${response.status}`)
  const html = await response.text()
  const data = html.match(/<script id="__NEXT_DATA__"[^>]*>(.*?)<\/script>/s)
  if (!data) throw new Error('Missing Next.js page data')
  const records = JSON.parse(data[1]).props.pageProps.records
  const files = JSON.parse(await fs.readFile(manifest, 'utf8'))
  let added = 0
  for (const { id, cover } of records) {
    const match = cover?.match(/\/image\/attachment(?:%3A|:)([a-f0-9-]{36})(?:%3A|:)/i)
    if (!match || !id) continue
    const key = match[1].toLowerCase()
    const token = process.env.NOTION_API_TOKEN
    if (!token) throw new Error('Missing NOTION_API_TOKEN')
    const page = await fetch(`https://api.notion.com/v1/pages/${encodeURIComponent(id)}`, {
      headers: { Authorization: `Bearer ${token}`, 'Notion-Version': '2022-06-28' }
    })
    if (!page.ok) throw new Error(`Notion returned HTTP ${page.status} for ${id}`)
    const url = new URL((await page.json()).cover.file.url)
    if (url.protocol !== 'https:' || url.pathname.split('/').at(-2) !== key) {
      throw new Error(`Cover changed for ${id}. Refresh records and retry.`)
    }
    const image = await fetch(url)
    if (!image.ok) throw new Error(`Cover returned HTTP ${image.status} for ${id}`)
    await sharp(Buffer.from(await image.arrayBuffer()))
      .rotate()
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 86 })
      .toFile(path.join(directory, key + '.webp'))
    files[key] = key
    added++
  }
  if (added) await fs.writeFile(manifest, JSON.stringify(files, null, 2) + '\n')
  console.log(`Checked ${records.length} records, added ${added} covers.`)
}

sync().catch(error => {
  console.error(error.message)
  process.exitCode = 1
})
