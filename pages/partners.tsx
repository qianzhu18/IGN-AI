import Head from 'next/head'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'

import BLOG from '@/blog.config'
import { siteConfig } from '@/lib/config'
import { fetchGlobalAllData } from '@/lib/db/SiteDataApi'
import type { SiteData } from '@/lib/site/site.types'

const capabilities = [
  {
    title: '让合适的人真的到场',
    copy: '围绕活动主题、报名权益和参与方式，把信息带进长沙的高校、开发者、AI 学习者与产品实践者网络；不止转发，也承接答疑、组队和到场提醒。'
  },
  {
    title: '把线上学习运营下去',
    copy: '面向课程、共学营和工具学习项目，协助报名启动、学习群协作、直播提醒、作业打卡、助教连接和优秀成果整理。'
  },
  {
    title: '把线下活动做成真实协作',
    copy: '从黑客松、Workshop 到 Demo Day，可参与本地招募、选手沟通、志愿者协调、现场协作、项目采访和赛后复盘。'
  },
  {
    title: '连接开发者、高校与青年 Builder',
    copy: '根据合作主题，连接更适合的参赛团队、产品体验者、课程学员、校园传播节点与真实用户反馈。'
  },
  {
    title: '让合作留下能继续使用的内容',
    copy: '将活动记录、项目故事、成员采访和现场素材整理为可长期引用的官网记录，为下一次招募、传播和合作留下依据。'
  }
]

const cases = [
  {
    category: '承办执行',
    title: '智极松 MiniCamp 长沙站',
    copy: '围绕 AI 创作、项目实践与协作连接，参与一日黑客松式共创的整体承办执行、现场协作与内容记录。'
  },
  {
    category: '线下协办',
    title: '三人行必有 AI 黑客松',
    copy: '参与长沙赛区的本地传播、项目征集、报名引导与现场协办，让本地开发者把项目带到线下展示场。',
    href: '/records/sanrenxing-ai-community-bridge'
  },
  {
    category: '社区合作',
    title: 'LEV0 Hackathon',
    copy: '以合作社区身份参与活动招募与信息传播，并连接成员进入现场；成员完成项目开发、展示与评审并获得二等奖。',
    href: '/records/lev0-minicamp-award-record'
  },
  {
    category: '联合发起',
    title: '观猹 AI 产品经理共学营',
    copy: '以 7 天直播与作业打卡承接课程招募、学习讨论、课程笔记和优秀作业，让学习关系延续到课程之外。',
    href: '/records/guanchai-ai-product-manager-camp'
  },
  {
    category: '受邀分享',
    title: '长沙 AI 智能体企业级应用论坛',
    copy: '受邀分享基于 OpenClaw 的项目实践，让社区成员以项目实践者和内容贡献者身份进入产业交流场景。',
    href: '/records/openclaw-sharing-record'
  }
]

const partnerTypes = [
  ['黑客松 / 赛事平台', '赛前招募、城市赛区、项目展示与赛后复盘'],
  ['AI 工具 / 开发者平台', '产品试用、Workshop、Demo 挑战与用户反馈'],
  ['课程 / 训练营', '课程招募、学习运营、助教协作与成果沉淀'],
  ['高校 / 学生组织', '校园分享、技术活动、竞赛动员与项目共建'],
  ['产业园区 / 孵化器 / 场地', '线下活动、Demo Day 与城市 AI 主题活动'],
  ['媒体 / 内容平台', '人物故事、活动报道、产品体验与专题内容共创']
]

const collaborationModes = [
  [
    '传播合作',
    '活动招募、课程报名、产品试用或伙伴联动。',
    '内容转译、社群传播、报名提醒与答疑引导。'
  ],
  [
    '运营合作',
    '线上共学营、系列课程或学习社群。',
    '学习群协作、助教招募、作业打卡与内容复盘。'
  ],
  [
    '执行合作',
    '黑客松、Demo Day、主题活动或城市聚会。',
    '本地动员、选手沟通、志愿者、现场协作与赛后记录。'
  ],
  [
    '长期生态合作',
    '开发者计划、校园共建、系列活动与城市 AI 生态。',
    '持续运营、成员与项目连接、内容共建和官网沉淀。'
  ]
]

const steps = [
  [
    '01',
    '先对齐目标',
    '确认希望触达的人群、合作身份、线上或线下场景，以及最重要的一件事。'
  ],
  [
    '02',
    '再确定分工与权益',
    '把 IGNAI 负责或协助的部分、合作方可提供的资源与成员权益写清楚。'
  ],
  [
    '03',
    '组织传播和执行',
    '共同安排传播节奏、报名承接、现场执行和素材采集，保持过程可回看。'
  ],
  [
    '04',
    '把结果留在现场之后',
    '复盘活动、项目、作品和反馈，选择适合公开的内容沉淀为社区记录与后续合作线索。'
  ]
]

const preparation = [
  '机构 / 品牌名称与联系人',
  '希望共同开展的合作，以及希望触达的人群',
  '线上或线下、城市和预计时间',
  '希望 IGNAI 负责或协助的内容',
  '可提供的场地、课程、嘉宾、预算、工具额度、奖品或传播资源',
  '已有的项目介绍、活动页面或相关链接'
]

export default function PartnersPage() {
  return (
    <>
      <Head>
        <title>合作方式 | IGNAI</title>
        <meta
          name='description'
          content='IGNAI 与 AI 赛事、开发者平台、高校、课程和城市创新伙伴一起，完成招募、共学、活动执行与长期内容沉淀。'
        />
      </Head>

      <main className='ignai-partners-page'>
        <section className='partners-hero' aria-labelledby='partners-title'>
          <div className='partners-shell partners-hero__inner'>
            <p className='partners-kicker'>PARTNERS / COLLABORATION</p>
            <h1 id='partners-title'>
              让一次合作，
              <br />
              在现场之后继续生长。
            </h1>
            <p className='partners-hero__copy'>
              IGNAI
              是社区对外的品牌表达；洋来社是更亲近的内部称呼。我们连接愿意学习、实践、表达和协作的
              AI
              行动者，把一次活动、一个课程或一项产品试用，做成可以继续发生的关系。
            </p>
            <div className='partners-actions'>
              <a
                className='partners-button partners-button--primary'
                href='#start'
              >
                发起合作{' '}
                <ArrowRight aria-hidden='true' size={17} strokeWidth={1.8} />
              </a>
              <a className='partners-text-link' href='#cases'>
                看已发生的合作{' '}
                <ArrowRight aria-hidden='true' size={16} strokeWidth={1.8} />
              </a>
            </div>
          </div>
        </section>

        <section
          className='partners-section'
          aria-labelledby='capabilities-title'
        >
          <div className='partners-shell partners-section__heading'>
            <p className='partners-kicker'>WHAT WE CAN CARRY</p>
            <h2 id='capabilities-title'>合作不只是一次转发。</h2>
            <p>
              从报名启动到现场协作，再到合作结束后的内容与关系沉淀，我们可以在真正需要人的环节参与。
            </p>
          </div>
          <div className='partners-shell partners-capability-list'>
            {capabilities.map((item, index) => (
              <article className='partners-capability' key={item.title}>
                <span className='partners-number'>0{index + 1}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          className='partners-section partners-section--proof'
          id='cases'
          aria-labelledby='cases-title'
        >
          <div className='partners-shell partners-section__heading'>
            <p className='partners-kicker'>SELECTED PROOF</p>
            <h2 id='cases-title'>已经发生过的，不只是一张海报。</h2>
            <p>
              每一条只保留已经确认的社区身份、协作方式和公开结果；可进一步展开的内容，回到社区现场查看。
            </p>
          </div>
          <div className='partners-shell partners-case-grid'>
            {cases.map(item => {
              const content = (
                <>
                  <span className='partners-case__category'>
                    {item.category}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                  {item.href ? (
                    <span className='partners-case__link'>
                      查看社区记录{' '}
                      <ArrowUpRight
                        aria-hidden='true'
                        size={16}
                        strokeWidth={1.8}
                      />
                    </span>
                  ) : (
                    <span className='partners-case__link partners-case__link--muted'>
                      现场材料正在整理
                    </span>
                  )}
                </>
              )

              return item.href ? (
                <Link
                  className='partners-case'
                  href={item.href}
                  prefetch={false}
                  key={item.title}
                >
                  {content}
                </Link>
              ) : (
                <article className='partners-case' key={item.title}>
                  {content}
                </article>
              )
            })}
          </div>
        </section>

        <section className='partners-section' aria-labelledby='modes-title'>
          <div className='partners-shell partners-section__heading'>
            <p className='partners-kicker'>WAYS TO WORK TOGETHER</p>
            <h2 id='modes-title'>从一件具体的事开始。</h2>
            <p>
              不要求所有合作都采用同一种形式。先从清楚的目标和边界出发，再决定共同做到哪一步。
            </p>
          </div>
          <div className='partners-shell partners-mode-list'>
            {collaborationModes.map(([title, scene, support], index) => (
              <article className='partners-mode' key={title}>
                <span className='partners-number'>0{index + 1}</span>
                <div className='partners-mode__title'>
                  <h3>{title}</h3>
                  <p>{scene}</p>
                </div>
                <p className='partners-mode__support'>{support}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          className='partners-section partners-section--partners'
          aria-labelledby='types-title'
        >
          <div className='partners-shell partners-types-layout'>
            <div className='partners-section__heading'>
              <p className='partners-kicker'>WHO THIS IS FOR</p>
              <h2 id='types-title'>适合和我们一起做事的伙伴。</h2>
              <p>
                我们更看重一件事能否让成员、合作方与现场都获得真实价值，而不是只完成一次露出。
              </p>
            </div>
            <dl className='partners-types-list'>
              {partnerTypes.map(([type, scope]) => (
                <div key={type}>
                  <dt>{type}</dt>
                  <dd>{scope}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section
          className='partners-section partners-section--workflow'
          aria-labelledby='workflow-title'
        >
          <div className='partners-shell partners-section__heading'>
            <p className='partners-kicker'>A WORKING LOOP</p>
            <h2 id='workflow-title'>一条合作，从沟通到复盘。</h2>
          </div>
          <ol className='partners-shell partners-step-list'>
            {steps.map(([number, title, copy]) => (
              <li key={number}>
                <span>{number}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section
          className='partners-contact'
          id='start'
          aria-labelledby='start-title'
        >
          <div className='partners-shell partners-contact__grid'>
            <div>
              <p className='partners-kicker'>START A CONVERSATION</p>
              <h2 id='start-title'>先把你的项目发过来。</h2>
              <p>
                如果你正在筹备 AI
                赛事、课程、开发者活动、产品体验、高校项目或城市创新活动，第一次联系不需要完整方案。
              </p>
              <ul>
                {preparation.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className='partners-contact__note'>
                个人加入社区请前往 <Link href='/join'>加入页面</Link>
                ；具体活动报名会在对应活动页单独发布。
              </p>
            </div>
            <aside className='partners-contact-card' aria-label='合作联系人'>
              <div className='partners-contact-card__qr'>
                <Image
                  src='/contact/qianzhu-wechat-qr.jpg'
                  alt='合作负责人千逐的微信二维码'
                  width={240}
                  height={240}
                />
              </div>
              <p className='partners-contact-card__label'>合作负责人</p>
              <h3>千逐</h3>
              <p>添加微信请备注「合作 + 机构名」</p>
            </aside>
          </div>
        </section>
      </main>
    </>
  )
}

export async function getStaticProps({ locale }: { locale?: string }) {
  const result: unknown = await fetchGlobalAllData({
    from: 'partners',
    locale
  })
  const props = result as Pick<SiteData, 'NOTION_CONFIG'>

  return {
    props: {
      NOTION_CONFIG: props.NOTION_CONFIG || {}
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
