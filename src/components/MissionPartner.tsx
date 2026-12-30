import type { Config, Global } from '@/payload-types'

const partnerLogo = {
  src: '/partners/westside-baptist-church.png',
  alt: 'Westside Baptist Church',
  width: 1566,
  height: 420,
}

const copy: Record<Config['locale'], { badge: string; statement: string }> = {
  en: {
    badge: 'Mission partner of',
    statement: 'We are a mission partner of Westside Baptist Church',
  },
  'zh-Hans': {
    badge: '宣教伙伴',
    statement: '我们是 Westside Baptist Church 的宣教伙伴',
  },
}

/** Logo card for the bottom right corner of a `relative` hero section. */
export function MissionPartnerBadge({ locale }: { locale: Config['locale'] }) {
  return (
    <div className="absolute bottom-4 right-4 z-10 rounded-lg bg-white px-4 py-3 text-left shadow-lg sm:bottom-6 sm:right-6 sm:px-5 sm:py-4 md:bottom-8 md:right-8">
      <p className="mb-2 text-xs font-medium text-gray-700 sm:text-sm">{copy[locale].badge}</p>
      <img {...partnerLogo} className="h-auto w-36 sm:w-44 md:w-56" />
    </div>
  )
}

/** Section showing the CCM and Westside logos side by side above the partnership statement. */
export function MissionPartnerSection({
  locale,
  navigation,
}: {
  locale: Config['locale']
  navigation: Global['navigation']
}) {
  const logo = navigation?.logo

  return (
    <section className="my-12 border-y-4 border-[rgb(var(--website-theme-color2))] bg-[rgb(var(--website-theme-color1)/0.06)] py-12 sm:my-16 sm:py-14 md:my-20 md:py-16">
      <div className="container mx-auto max-w-6xl px-4 text-center sm:px-6 md:px-8">
        <h2 className="text-balance text-2xl font-bold text-[rgb(var(--website-theme-color1))] sm:text-3xl md:text-4xl">
          {copy[locale].statement}
        </h2>
        <div className="mt-8 flex flex-col items-center justify-center gap-6 sm:mt-10 md:flex-row md:gap-12">
          <div className="flex items-center gap-4 text-left text-[rgb(var(--website-theme-color1))]">
            {logo instanceof Object && (
              <img src={logo.url} alt="" className="h-20 w-20 rounded-full md:h-24 md:w-24" />
            )}
            <div>
              <div className="text-xl font-medium tracking-wider md:text-2xl">
                {navigation?.websiteTitleCN}
              </div>
              <div className="text-xs font-medium tracking-wider">{navigation?.websiteTitleEN}</div>
            </div>
          </div>
          <div
            aria-hidden="true"
            className="h-0.5 w-16 bg-[rgb(var(--website-theme-color2))] md:h-20 md:w-0.5"
          />
          <img {...partnerLogo} loading="lazy" className="h-auto w-64 md:w-80" />
        </div>
      </div>
    </section>
  )
}
