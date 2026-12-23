'use client'
import { motion } from 'motion/react'
import { XIcon } from 'lucide-react'
import { Spotlight } from '@/components/ui/spotlight'
import { Magnetic } from '@/components/ui/magnetic'
import {
  MorphingDialog,
  MorphingDialogTrigger,
  MorphingDialogContent,
  MorphingDialogClose,
  MorphingDialogContainer,
} from '@/components/ui/morphing-dialog'
import Link from 'next/link'
import Image from 'next/image'
import { AnimatedBackground } from '@/components/ui/animated-background'
import {
  PROJECTS,
  WORK_EXPERIENCE,
  EMAIL,
  SOCIAL_LINKS,
  COMMUNITY,
} from './data'
import type { PostMetadata } from '@/lib/posts'
import { formatTalkDate, type TalkMetadata } from '@/lib/talk-types'
import { useLocale } from '@/components/LocaleProvider'

const VARIANTS_CONTAINER = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const VARIANTS_SECTION = {
  hidden: { opacity: 0, y: 20, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
}

const TRANSITION_SECTION = {
  duration: 0.3,
}

type ProjectVideoProps = {
  src: string
}

function ProjectVideo({ src }: ProjectVideoProps) {
  return (
    <MorphingDialog
      transition={{
        type: 'spring',
        bounce: 0,
        duration: 0.3,
      }}
    >
      <MorphingDialogTrigger>
        <video
          src={src}
          autoPlay
          loop
          muted
          className="aspect-video w-full cursor-zoom-in rounded-xl"
        />
      </MorphingDialogTrigger>
      <MorphingDialogContainer>
        <MorphingDialogContent className="relative aspect-video rounded-2xl bg-zinc-50 p-1 ring-1 ring-zinc-200/50 ring-inset dark:bg-zinc-950 dark:ring-zinc-800/50">
          <video
            src={src}
            autoPlay
            loop
            muted
            className="aspect-video h-[50vh] w-full rounded-xl md:h-[70vh]"
          />
        </MorphingDialogContent>
        <MorphingDialogClose
          className="fixed top-6 right-6 h-fit w-fit rounded-full bg-white p-1"
          variants={{
            initial: { opacity: 0 },
            animate: {
              opacity: 1,
              transition: { delay: 0.3, duration: 0.1 },
            },
            exit: { opacity: 0, transition: { duration: 0 } },
          }}
        >
          <XIcon className="h-5 w-5 text-zinc-500" />
        </MorphingDialogClose>
      </MorphingDialogContainer>
    </MorphingDialog>
  )
}

function MagneticSocialLink({
  children,
  link,
}: {
  children: React.ReactNode
  link: string
}) {
  return (
    <Magnetic springOptions={{ bounce: 0 }} intensity={0.3}>
      <a
        href={link}
        className="group relative inline-flex shrink-0 items-center gap-[1px] rounded-full bg-zinc-100 px-2.5 py-1 text-sm text-black transition-colors duration-200 hover:bg-zinc-950 hover:text-zinc-50 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
      >
        {children}
        <svg
          width="15"
          height="15"
          viewBox="0 0 15 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-3 w-3"
        >
          <path
            d="M3.64645 11.3536C3.45118 11.1583 3.45118 10.8417 3.64645 10.6465L10.2929 4L6 4C5.72386 4 5.5 3.77614 5.5 3.5C5.5 3.22386 5.72386 3 6 3L11.5 3C11.6326 3 11.7598 3.05268 11.8536 3.14645C11.9473 3.24022 12 3.36739 12 3.5L12 9.00001C12 9.27615 11.7761 9.50001 11.5 9.50001C11.2239 9.50001 11 9.27615 11 9.00001V4.70711L4.35355 11.3536C4.15829 11.5488 3.84171 11.5488 3.64645 11.3536Z"
            fill="currentColor"
            fillRule="evenodd"
            clipRule="evenodd"
          ></path>
        </svg>
      </a>
    </Magnetic>
  )
}

interface HomeClientProps {
  latestPosts: PostMetadata[]
  latestTalks: TalkMetadata[]
}

export default function HomeClient({
  latestPosts,
  latestTalks,
}: HomeClientProps) {
  const locale = useLocale()
  const ko = locale === 'ko'
  return (
    <motion.main
      className="space-y-24"
      variants={VARIANTS_CONTAINER}
      initial="hidden"
      animate="visible"
    >
      <motion.section
        variants={VARIANTS_SECTION}
        transition={TRANSITION_SECTION}
      >
        <div className="flex-1">
          <p className="text-zinc-600 dark:text-zinc-400">
            {ko
              ? '데이터 플랫폼과 워크플로우를 만드는 엔지니어이자 Apache Magpie PMC 멤버, Apache Airflow 커미터입니다.'
              : 'Data platform and workflow engineer, Apache Magpie PMC member, and Apache Airflow committer.'}
          </p>
          <p className="mt-3 text-zinc-600 dark:text-zinc-400">
            {ko
              ? 'Apache Airflow 한국 사용자 모임과 건축 분야의 AI 활용을 다루는 Aitecture 커뮤니티를 운영합니다.'
              : 'I run the Apache Airflow Korea User Group and Aitecture, a community focused on AI in architecture.'}
          </p>
        </div>
      </motion.section>

      <motion.section
        variants={VARIANTS_SECTION}
        transition={TRANSITION_SECTION}
      >
        <h3 className="mb-5 text-lg font-medium">
          {ko ? '경력' : 'Experience'}
        </h3>
        <div className="flex flex-col space-y-2">
          {WORK_EXPERIENCE.map((job) => (
            <a
              className="relative overflow-hidden rounded-2xl bg-zinc-300/30 p-[1px] dark:bg-zinc-600/30"
              href={job.link}
              target="_blank"
              rel="noopener noreferrer"
              key={job.id}
            >
              <Spotlight
                className="from-zinc-900 via-zinc-800 to-zinc-700 blur-2xl dark:from-zinc-100 dark:via-zinc-200 dark:to-zinc-50"
                size={64}
              />
              <div className="relative h-full w-full rounded-[15px] bg-white p-4 dark:bg-zinc-950">
                <div className="relative flex w-full flex-wrap justify-between gap-2">
                  <div>
                    <h4 className="font-normal dark:text-zinc-100">
                      {ko ? job.titleKo : job.title}
                    </h4>
                    <p className="text-zinc-500 dark:text-zinc-400">
                      {job.company}
                    </p>
                  </div>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    {job.start ? `${formatTalkDate(job.start, locale)} - ` : ''}
                    {job.end === 'Present'
                      ? ko
                        ? '현재'
                        : 'Present'
                      : formatTalkDate(job.end, locale)}
                  </p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </motion.section>

      <motion.section
        variants={VARIANTS_SECTION}
        transition={TRANSITION_SECTION}
      >
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-lg font-medium">
            {ko ? '최근 발표 3개' : 'My 3 latest talks'}
          </h3>
          <Link
            href="/talks"
            className="text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            {ko ? '전체 보기 →' : 'View all →'}
          </Link>
        </div>
        <div className="flex flex-col space-y-0">
          <AnimatedBackground
            enableHover
            className="h-full w-full rounded-lg bg-zinc-100 dark:bg-zinc-900/80"
            transition={{
              type: 'spring',
              bounce: 0,
              duration: 0.2,
            }}
          >
            {latestTalks.map((talk) => (
              <Link
                key={talk.slug}
                className="-mx-3 rounded-xl px-3 py-3"
                href={`/talks/${talk.slug}`}
                data-id={talk.slug}
              >
                <div className="flex flex-col space-y-1">
                  <div className="flex items-center justify-between gap-3">
                    <h4 className="font-normal dark:text-zinc-100">
                      {ko ? talk.title : (talk.titleEn ?? talk.title)}
                    </h4>
                    <span className="shrink-0 text-sm text-zinc-400 dark:text-zinc-500">
                      {formatTalkDate(talk.date, locale)}
                    </span>
                  </div>
                  <p className="text-zinc-500 dark:text-zinc-400">
                    {ko
                      ? (talk.descriptionKo ?? talk.description)
                      : talk.description}
                  </p>
                </div>
              </Link>
            ))}
          </AnimatedBackground>
        </div>
      </motion.section>

      <motion.section
        variants={VARIANTS_SECTION}
        transition={TRANSITION_SECTION}
      >
        <h3 className="mb-5 text-lg font-medium">
          {ko ? '커뮤니티' : 'Community'}
        </h3>
        <div className="flex flex-col space-y-2">
          {COMMUNITY.map((item) => (
            <div
              className="relative overflow-hidden rounded-2xl bg-zinc-300/30 p-[1px] dark:bg-zinc-600/30"
              key={item.id}
            >
              <Spotlight
                className="from-zinc-900 via-zinc-800 to-zinc-700 blur-2xl dark:from-zinc-100 dark:via-zinc-200 dark:to-zinc-50"
                size={64}
              />
              <div className="relative h-full w-full rounded-[15px] bg-white p-4 dark:bg-zinc-950">
                <div className="flex w-full flex-wrap justify-between gap-2">
                  <div>
                    <h4 className="font-normal dark:text-zinc-100">
                      {ko ? item.roleKo : item.role}
                    </h4>
                    <p className="text-zinc-500 dark:text-zinc-400">
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-sm underline decoration-zinc-300 underline-offset-4 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 dark:decoration-zinc-600 dark:hover:text-zinc-100"
                      >
                        {ko ? item.organizationKo : item.organization}
                      </a>
                    </p>
                  </div>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    {item.start ? `${ko ? item.startKo : item.start} - ` : ''}
                    {ko ? item.endKo : item.end}
                  </p>
                </div>
                {item.highlights.length > 0 && (
                  <ul className="mt-3 list-disc space-y-1 pl-4 text-sm text-zinc-600 dark:text-zinc-400">
                    {(ko ? item.highlightsKo : item.highlights).map(
                      (highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ),
                    )}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section
        variants={VARIANTS_SECTION}
        transition={TRANSITION_SECTION}
      >
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-lg font-medium">{ko ? '블로그' : 'Blog'}</h3>
          <Link
            href="/blog"
            className="text-sm text-zinc-500 transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            {ko ? '전체 보기 →' : 'View all →'}
          </Link>
        </div>
        <div className="space-y-3">
          {latestPosts.length === 0 ? (
            <p className="py-4 text-zinc-500 dark:text-zinc-400">
              {ko ? '아직 작성된 포스트가 없습니다.' : 'No posts yet.'}
            </p>
          ) : (
            latestPosts.map((post) => {
              const title = !ko && post.en ? post.en.title : post.title
              const description =
                !ko && post.en ? post.en.description : post.description

              return (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex gap-4 rounded-lg border border-zinc-200 p-3 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900"
                >
                  {post.thumbnail && (
                    <div className="relative aspect-video w-32 flex-shrink-0 overflow-hidden rounded-md sm:w-40">
                      <Image
                        src={post.thumbnail}
                        alt={title}
                        fill
                        className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                        sizes="(max-width: 640px) 128px, 160px"
                      />
                    </div>
                  )}
                  <div className="flex min-w-0 flex-1 flex-col justify-center">
                    <h4 className="text-base leading-snug font-medium sm:text-lg">
                      {title}
                    </h4>
                    {description && (
                      <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                        {description}
                      </p>
                    )}
                    {(post.date || post.en) && (
                      <p className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs text-zinc-400 dark:text-zinc-500">
                        {post.date && (
                          <time>
                            {new Date(post.date).toLocaleDateString(
                              ko ? 'ko-KR' : 'en-US',
                              {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric',
                              },
                            )}
                          </time>
                        )}
                        {post.en && (
                          <span className="rounded bg-zinc-100 px-1.5 py-0.5 text-[10px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                            EN
                          </span>
                        )}
                      </p>
                    )}
                  </div>
                </Link>
              )
            })
          )}
        </div>
      </motion.section>

      <motion.section
        variants={VARIANTS_SECTION}
        transition={TRANSITION_SECTION}
      >
        <h3 className="mb-5 text-lg font-medium">
          {ko ? '프로젝트' : 'Projects'}
        </h3>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {PROJECTS.map((project) => (
            <div key={project.name} className="space-y-2">
              <div className="relative rounded-2xl bg-zinc-50/40 p-1 ring-1 ring-zinc-200/50 ring-inset dark:bg-zinc-950/40 dark:ring-zinc-800/50">
                <ProjectVideo src={project.video} />
              </div>
              <div className="px-1">
                <a
                  className="font-base group relative inline-block font-[450] text-zinc-900 dark:text-zinc-50"
                  href={project.link}
                  target="_blank"
                >
                  {ko ? project.nameKo : project.name}
                  <span className="absolute bottom-0.5 left-0 block h-[1px] w-full max-w-0 bg-zinc-900 transition-all duration-200 group-hover:max-w-full"></span>
                </a>
                <p className="text-base text-zinc-600 dark:text-zinc-400">
                  {ko ? project.descriptionKo : project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </motion.section>

      <motion.section
        variants={VARIANTS_SECTION}
        transition={TRANSITION_SECTION}
      >
        <h3 className="mb-5 text-lg font-medium">
          {ko ? '연락하기' : 'Connect'}
        </h3>
        <p className="mb-5 text-zinc-600 dark:text-zinc-400">
          {ko ? '편하게 연락 주세요: ' : 'Feel free to contact me at '}
          <a className="underline dark:text-zinc-300" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
        </p>
        <div className="flex items-center justify-start space-x-3">
          {SOCIAL_LINKS.map((link) => (
            <MagneticSocialLink key={link.label} link={link.link}>
              {link.label}
            </MagneticSocialLink>
          ))}
        </div>
      </motion.section>
    </motion.main>
  )
}
