import Head from 'next/head'
import Link from 'next/link'
import { ArrowRight, BookOpen, CalendarDays, MapPin } from 'lucide-react'
import {
  fetchGlobalAllData,
  fetchRecordsFromOfficialAPI
} from '@/lib/db/SiteDataApi'
import { siteConfig } from '@/lib/config'
import BLOG from '@/blog.config'
import { getAllRecords, recordTypeLabel } from '@/lib/records'

function RecordPreview({ record, featured = false }) {
  if (!record.cover) return null
  return (
    <div
      className={featured ? 'record-feature-media' : 'brand-record-cover record-tile-media'}
      data-cover={record.cover}
    >
      <img
        src={record.cover}
        alt=''
        loading={featured ? 'eager' : 'lazy'}
        onError={event => { event.currentTarget.parentElement.hidden = true }}
      />
    </div>
  )
}

const RecordsIndexPage = ({ records: recordItems, pageTitle, pageDescription }) => {
  const featuredRecord = recordItems[0]
  const secondaryRecords = recordItems.slice(1)

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name='description' content={pageDescription} />
      </Head>
      <main className='ignai-themed-page min-h-screen bg-[var(--ignai-bg)] text-[var(--rig-paper)]'>
        <section className='mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:py-16'>
          <div className='grid gap-5 lg:gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-end'>
            <div>
              <p className='mb-5 text-xs font-medium uppercase tracking-wider text-[#F0CB8A]/72'>
                社区现场 · Community stories
              </p>
              <h1 className='text-3xl font-semibold leading-tight sm:text-5xl'>
                我们一起做过的事
              </h1>
            </div>
            <p className='max-w-2xl text-base leading-8 text-white/56'>
              从长沙的第一次见面，到跨城的黑客松和项目分享，看看社区伙伴们在哪里相遇，一起做出了什么。
            </p>
          </div>

          {featuredRecord && (
            <Link
              href={`/records/${featuredRecord.slug}`}
              data-analytics-event='click_record_card'
              data-analytics-label={featuredRecord.title}
              data-analytics-prop-placement='records_index_featured'
              data-analytics-prop-type={featuredRecord.type}
              className='group ignai-themed-card mt-9 grid overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] no-underline transition hover:border-[#7cc8ff]/24 hover:bg-white/[0.055] lg:grid-cols-2'
            >
              <div className='p-5 sm:p-7 lg:p-8'>
                <div className='flex flex-wrap items-center gap-3 text-sm text-white/48'>
                  <span className='rounded-full border border-[#7cc8ff]/16 bg-[var(--rig-card-bg)] px-3 py-1.5 text-xs text-[var(--rig-paper)]'>
                    {recordTypeLabel[featuredRecord.type]}
                  </span>
                  <span className='inline-flex items-center gap-2'>
                    <CalendarDays className='h-4 w-4 text-[#F0CB8A]/72' />
                    {featuredRecord.dateText || '日期未确认'}
                  </span>
                  {featuredRecord.location && (
                    <span className='inline-flex items-center gap-2'>
                      <MapPin className='h-4 w-4 text-[#9aceff]/72' />
                      {featuredRecord.location}
                    </span>
                  )}
                </div>
                <h2 className='mt-5 text-2xl font-semibold leading-tight text-white transition group-hover:text-[#d4ecff]'>
                  {featuredRecord.title}
                </h2>
                <p className='mt-3 line-clamp-3 max-w-2xl text-sm leading-7 text-white/58'>
                  {featuredRecord.excerpt}
                </p>
                <div className='mt-5 flex flex-wrap gap-2'>
                  {(featuredRecord.outcomes || featuredRecord.tags).map(item => (
                    <span
                      key={item}
                      className='rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/58'
                    >
                      {item}
                    </span>
                  ))}
                </div>
                <span className='mt-6 inline-flex items-center gap-2 text-sm font-medium text-[var(--rig-heat)]'>
                  走进现场
                  <ArrowRight className='h-4 w-4 transition group-hover:translate-x-1' />
                </span>
              </div>
              <RecordPreview record={featuredRecord} featured />
            </Link>
          )}

          <div className='mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3'>
            {secondaryRecords.map(record => (
              <Link
                prefetch={false}
                key={record.slug}
                href={`/records/${record.slug}`}
                data-analytics-event='click_record_card'
                data-analytics-label={record.title}
                data-analytics-prop-placement='records_index'
                data-analytics-prop-type={record.type}
                className='group ignai-themed-card flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 no-underline transition hover:border-white/15 hover:bg-white/[0.045]'
              >
                <RecordPreview record={record} />
                <div className='flex flex-wrap items-center justify-between gap-2'>
                  <span className='inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[var(--rig-heat)]'>
                    <BookOpen className='h-4 w-4' />
                    {recordTypeLabel[record.type]}
                  </span>
                  <span className='text-xs text-white/35'>
                    {record.dateText || '日期未确认'}
                  </span>
                </div>
                <h3 className='mt-4 text-xl leading-snug font-semibold text-white transition group-hover:text-[#d4ecff]'>
                  {record.title}
                </h3>
                <p className='mt-3 line-clamp-2 text-sm leading-7 text-white/54'>
                  {record.excerpt}
                </p>
                <div className='mt-auto flex flex-wrap pt-5 gap-2'>
                  {record.tags.map(tag => (
                    <span
                      key={tag}
                      className='rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/48'
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </>
  )
}

export async function getStaticProps({ locale }) {
  const from = 'records-index'
  const [props, freshRecords] = await Promise.all([
    fetchGlobalAllData({ from, locale }),
    fetchRecordsFromOfficialAPI()
  ])
  const allRecords = freshRecords.length > 0 ? freshRecords : props.allRecords || []
  const records = getAllRecords(allRecords)

  delete props.allPages
  delete props.allMembers
  delete props.allEvents
  delete props.allRecords
  delete props.latestPosts
  delete props.allNavPages
  delete props.notice
  delete props.customMenu
  delete props.customNav
  delete props.tagOptions
  delete props.categoryOptions
  delete props.postCount

  return {
    props: {
      ...props,
      records,
      pageTitle: 'IGNAI - 社区现场',
      pageDescription: 'IGNAI 在长沙与不同城市真实发生过的活动、见面和项目故事。'
    },
    revalidate: process.env.EXPORT
      ? undefined
      : Math.min(
          Number(
            siteConfig(
              'NEXT_REVALIDATE_SECOND',
              BLOG.NEXT_REVALIDATE_SECOND,
              props.NOTION_CONFIG
            )
          ) || 600,
          60
        )
  }
}

export default RecordsIndexPage
