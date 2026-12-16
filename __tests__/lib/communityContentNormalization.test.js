import { normalizeRecord } from '@/lib/records'
import { normalizeNotionEvent } from '@/lib/utils/event'

describe('Notion community content normalization', () => {
  it('keeps editable Event fields dynamic instead of replacing them with defaults', () => {
    const event = normalizeNotionEvent({
      id: 'event-1',
      title: 'Notion 活动',
      slug: 'notion-event',
      status: 'Published',
      eventStatus: 'ongoing',
      format: 'hybrid',
      publicListing: true,
      registrationQrImage: 'https://images.example/qr.webp',
      coverPosition: 'top',
      organizer_slugs: ['qianzhu', 'alice'],
      cover: 'https://images.example/event.webp',
      date: {
        start: '2026-08-08',
        end: '2026-08-09'
      }
    })

    expect(event).toMatchObject({
      status: 'ongoing',
      format: 'hybrid',
      publicListing: true,
      registrationQrImage: 'https://images.example/qr.webp',
      coverPosition: 'top',
      hosts: ['qianzhu', 'alice'],
      cover: 'https://images.example/event.webp',
      dateText: '2026-08-08 – 2026-08-09'
    })
  })

  it('derives Record display fields and the Event backlink from Notion properties', () => {
    expect(
      normalizeRecord({
        id: 'record-1',
        title: '活动回顾',
        slug: 'event-recap',
        type: 'Record',
        status: 'Published',
        category: '活动现场',
        date: {
          start: '2026-08-08',
          end: '2026-08-09'
        },
        relatedEventSlug: '/events/notion-event',
        location: '长沙',
        cover: 'https://images.example/recap.webp'
      })
    ).toMatchObject({
      type: 'recap',
      dateText: '2026-08-08 – 2026-08-09',
      timelineDate: '2026-08-08',
      timelineEndDate: '2026-08-09',
      dateStatus: 'confirmed',
      relatedEventSlugs: ['notion-event'],
      location: '长沙',
      cover: 'https://images.example/recap.webp'
    })
  })
})

describe('Record cover previews', () => {
  it('uses the local mirror only for the matching Notion attachment', () => {
    const id = '42e58a87-6d50-4e04-ab6c-dc5ebc270ba4'
    const cover = `https://www.notion.so/image/attachment%3A${id}%3A640.webp?table=block`
    expect(normalizeRecord({ cover }).cover).toBe(
      '/images/activity-records/guanchai-conference-2026-record.webp'
    )
    const updated = cover.replace(id, '11111111-1111-1111-1111-111111111111')
    expect(normalizeRecord({ cover: updated }).cover).toBe(updated)
  })

  it('uses original site artwork before thumbnails and leaves missing covers empty', () => {
    const pageCover = 'https://www.ignai.cn/images/activity-records/openclaw-sharing.webp'
    expect(normalizeRecord({ pageCover, pageCoverThumbnail: '/thumb' }).cover)
      .toBe('/images/activity-records/openclaw-sharing.webp')
    expect(normalizeRecord({}).cover).toBe('')
  })
})
