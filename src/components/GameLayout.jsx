import React, { useState } from 'react';

const WRAP = 'max-w-[1240px] mx-auto px-[22px] min-[801px]:px-[40px]';

const STEP_TONES = {
  pink: 'bg-[#f52b9b28] text-[#ff69c4]',
  cyan: 'bg-[#12c7f328] text-[#56e5ff]',
  gold: 'bg-[#ffd54a24] text-[#ffd54a]',
};

/**
 * Root shell for a standalone game landing page matching the Jelly Twins UI theme.
 */
export function GamePage({ id, children }) {
  return (
    <main
      id={id}
      className="game-page isolate overflow-hidden min-h-screen text-left text-[#f8f6ff] leading-[1.55] font-[system-ui,-apple-system,BlinkMacSystemFont,'Segoe_UI',sans-serif] bg-[#110b2b] [background-image:radial-gradient(ellipse_at_85%_9%,#3a148a_0,transparent_32%),radial-gradient(ellipse_at_5%_36%,#28105b_0,transparent_34%)]"
    >
      {children}
    </main>
  );
}

/**
 * Top navigation bar for a game page.
 */
export function GameHeader({
  brandHref,
  iconSrc,
  title,
  subtitle = 'by A Logic Data',
  navLabel,
  navLinks = [],
  ctaLabel = 'Get the game \u2197',
  storeUrl,
}) {
  return (
    <header
      className={`${WRAP} flex justify-between items-center gap-[24px] py-[25px] border-b border-[#ffffff24]`}
    >
      <a
        href={brandHref}
        className="flex items-center gap-[12px] text-[20px] font-[850] leading-[1.25] transition-colors hover:text-[#56e5ff]"
      >
        <img src={iconSrc} alt="" className="block w-[50px] max-w-full rounded-[13px]" />
        <span>
          {title}
          <small className="block text-[11px] text-[#c4bcdf] font-medium">{subtitle}</small>
        </span>
      </a>
      <nav aria-label={navLabel} className="flex gap-[28px] items-center text-[14px] font-[650]">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="hidden min-[801px]:inline transition-colors hover:text-[#56e5ff]"
          >
            {link.label}
          </a>
        ))}
        <a
          href={storeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="border border-[#a996ff75] px-[16px] py-[10px] rounded-[10px] transition-colors hover:text-[#56e5ff]"
        >
          {ctaLabel}
        </a>
      </nav>
    </header>
  );
}

/**
 * Google Play download badge link.
 */
export function StoreLink({ href, ariaLabel }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className="inline-flex items-center gap-[14px] bg-[#080815] text-[#f8f6ff] border border-[#ffffff70] px-[18px] py-[12px] rounded-[14px] shadow-[0_10px_30px_#0004] transition-transform duration-200 hover:-translate-y-[3px]"
    >
      <svg viewBox="0 0 32 36" width="32" aria-hidden="true">
        <path fill="#46d7ff" d="M2 2L19 18 2 34Z" />
        <path fill="#49e6a0" d="M2 2L23 14 19 18Z" />
        <path fill="#ffcf4a" d="M19 18L23 14 31 18 23 22Z" />
        <path fill="#ff537a" d="M2 34L19 18 23 22Z" />
      </svg>
      <span>
        <small className="block leading-[1.15] text-[10px] tracking-[0.1em]">GET IT ON</small>
        <strong className="block leading-[1.15] text-[23px] font-bold">Google Play</strong>
      </span>
      <span className="ml-[12px] text-[#56e5ff]" aria-hidden="true">
        {'\u2197'}
      </span>
    </a>
  );
}

/**
 * Hero section with game headline, store CTA, artwork, and floating callout chips.
 */
export function GameHero({
  eyebrow,
  title,
  description,
  storeUrl,
  storeAriaLabel,
  metaItems = [],
  artSrc,
  artAlt,
  badgeOne,
  badgeTwo,
}) {
  return (
    <section
      className={`${WRAP} grid grid-cols-1 min-[801px]:grid-cols-[1.15fr_1fr] items-center gap-[30px] min-[801px]:gap-[60px] pt-[45px] pb-[40px] min-[801px]:pt-[70px] min-[801px]:pb-[85px]`}
    >
      <div>
        <div className="flex gap-[9px] items-center text-[12px] font-extrabold tracking-[0.13em] uppercase text-[#d0bcff]">
          <span className="w-[8px] h-[8px] rounded-full bg-[#56e5ff] shadow-[0_0_12px_#56e5ff]" />
          {eyebrow}
        </div>
        <h1 className="text-[clamp(3.1rem,11vw,5rem)] min-[801px]:text-[clamp(3rem,6.2vw,5.7rem)] leading-[0.99] font-black tracking-[-0.065em] mt-[22px] mb-[26px] [&_em]:not-italic [&_em]:text-[#ffd54a]">
          {title}
        </h1>
        <p className="text-[19px] text-[#c4bcdf] max-w-[540px] mb-[28px]">{description}</p>
        <StoreLink href={storeUrl} ariaLabel={storeAriaLabel} />
        {metaItems.length > 0 && (
          <div className="text-[12px] text-[#c4bcdf] mt-[20px]">
            {metaItems.map((item, idx) => (
              <React.Fragment key={item}>
                {idx > 0 && <span className="text-[#ff69c4] mx-[5px]">{'\u2022'}</span>}
                {item}
              </React.Fragment>
            ))}
          </div>
        )}
      </div>

      <div className="relative flex justify-center items-center py-[15px] px-[35px] min-[801px]:px-[55px]">
        <div className="absolute inset-y-[15%] inset-x-0 bg-[linear-gradient(135deg,#f02ca9,#20b6ff)] blur-[95px] opacity-22 -z-10" />
        <img
          src={artSrc}
          alt={artAlt}
          fetchPriority="high"
          className="block w-[245px] min-[801px]:w-[min(100%,320px)] max-w-full border-2 border-[#c4a2ff] shadow-[0_0_0_8px_#ffffff10,0_25px_80px_#0008] rounded-[28px] rotate-[4deg]"
        />
        {badgeOne && (
          <div className="absolute left-[2%] min-[801px]:left-0 top-[21%] -rotate-[5deg] px-[12px] py-[10px] min-[801px]:px-[20px] min-[801px]:py-[14px] border border-[#ffffff38] bg-[#24134be8] shadow-[0_12px_30px_#0005] rounded-[15px] backdrop-blur-[10px]">
            <b className="block text-[25px] text-[#56e5ff] leading-[1.1] font-bold">
              {badgeOne.value}
            </b>
            <span className="block text-[12px] text-[#c4bcdf]">{badgeOne.label}</span>
          </div>
        )}
        {badgeTwo && (
          <div className="absolute right-[2%] min-[801px]:right-0 bottom-[14%] rotate-[5deg] px-[12px] py-[10px] min-[801px]:px-[20px] min-[801px]:py-[14px] border border-[#ffffff38] bg-[#24134be8] shadow-[0_12px_30px_#0005] rounded-[15px] backdrop-blur-[10px]">
            <b className="block text-[25px] text-[#ffd54a] leading-[1.1] font-bold">
              {badgeTwo.value}
            </b>
            <span className="block text-[12px] text-[#c4bcdf]">{badgeTwo.label}</span>
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * Four-column highlight metrics bar.
 */
export function GameStats({ stats }) {
  return (
    <div className={`${WRAP} grid grid-cols-2 min-[801px]:grid-cols-4 gap-0`}>
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="text-center py-[24px] px-[8px] border-y border-[#ffffff24] bg-[#ffffff06] [&+div]:border-l [&+div]:border-[#ffffff24]"
        >
          <strong className="block text-[36px] leading-[1.1] text-[#ffd54a] font-black">
            {stat.value}
          </strong>
          <span className="text-[13px] text-[#c4bcdf]">{stat.label}</span>
        </div>
      ))}
    </div>
  );
}

/**
 * Centered section heading block.
 */
export function GameSectionHeader({ kicker, title, description }) {
  return (
    <div className="text-center max-w-[700px] mx-auto mb-[38px]">
      <span className="text-[12px] font-extrabold tracking-[0.13em] uppercase text-[#d0bcff]">
        {kicker}
      </span>
      <h2 className="text-[clamp(2.2rem,4.6vw,4rem)] tracking-[-0.05em] leading-[1.06] font-[850] mt-[12px] mb-[17px] [&_em]:not-italic [&_em]:text-[#ffd54a]">
        {title}
      </h2>
      {description && <p className="text-[#c4bcdf] text-[17px]">{description}</p>}
    </div>
  );
}

/**
 * Three-step "how to play" cards section.
 */
export function GameSteps({ id, kicker, title, description, steps }) {
  return (
    <section
      id={id}
      className={`${WRAP} pt-[60px] min-[801px]:pt-[95px] pb-[15px] scroll-mt-[24px]`}
    >
      <GameSectionHeader kicker={kicker} title={title} description={description} />
      <div className="grid grid-cols-1 min-[801px]:grid-cols-3 gap-[20px]">
        {steps.map((step) => (
          <article
            key={step.label}
            className="bg-[linear-gradient(150deg,#ffffff10,#ffffff04)] border border-[#ffffff24] rounded-[22px] p-[30px] min-w-0"
          >
            <div
              className={`grid place-items-center w-[70px] h-[70px] rounded-[22px] text-[40px] font-black mb-[24px] ${
                STEP_TONES[step.tone] ?? STEP_TONES.cyan
              }`}
            >
              {step.icon}
            </div>
            <small className="text-[11px] tracking-[0.1em] text-[#c4bcdf] font-[750]">
              {step.label}
            </small>
            <h3 className="text-[23px] leading-[1.2] mt-[8px] mb-[12px] tracking-[-0.03em] font-bold">
              {step.title}
            </h3>
            <p className="text-[#c4bcdf] text-[15px]">{step.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/**
 * Interactive screenshot showcase with selectable tabs and pagination dots.
 */
export function GameGallery({ id, kicker, title, description, shots, gameName }) {
  const [active, setActive] = useState(0);

  return (
    <section
      id={id}
      className={`${WRAP} pt-[60px] min-[801px]:pt-[95px] pb-[15px] scroll-mt-[24px] grid grid-cols-1 min-[801px]:grid-cols-2 gap-[30px] min-[801px]:gap-[60px] items-center`}
    >
      <div>
        <span className="text-[12px] font-extrabold tracking-[0.13em] uppercase text-[#d0bcff]">
          {kicker}
        </span>
        <h2 className="text-[clamp(2.2rem,4.6vw,4rem)] tracking-[-0.05em] leading-[1.06] font-[850] mt-[12px] mb-[17px] [&_em]:not-italic [&_em]:text-[#ffd54a]">
          {title}
        </h2>
        <p className="text-[#c4bcdf] text-[17px]">{description}</p>
        <div
          className="grid gap-[10px] mt-[28px]"
          role="group"
          aria-label="Choose gameplay screenshot"
        >
          {shots.map((shot, i) => {
            const isSelected = active === i;
            return (
              <button
                key={shot.title}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActive(i)}
                className={`flex items-center gap-[14px] text-left text-[#f8f6ff] border px-[18px] py-[14px] rounded-[14px] w-full cursor-pointer transition-colors ${
                  isSelected
                    ? 'bg-[#7238da35] border-[#b48aff]'
                    : 'bg-[#ffffff06] border-[#ffffff24]'
                }`}
              >
                <span className="font-extrabold text-[#c3aaff] text-[12px]">0{i + 1}</span>
                <span>
                  <strong className="block font-bold">{shot.title}</strong>
                  <small className="block text-[#c4bcdf] text-[12px]">{shot.desc}</small>
                </span>
                <span className="ml-auto text-[#56e5ff]" aria-hidden="true">
                  {'\u2192'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col items-center justify-center min-h-0 min-[801px]:min-h-[600px] bg-[radial-gradient(ellipse,#5438ab55,transparent_70%)] p-[20px]">
        <img
          key={active}
          src={shots[active].src}
          alt={`${shots[active].title} \u2014 actual ${gameName} game screenshot`}
          loading="lazy"
          className="block w-[min(100%,320px)] max-w-full rounded-[22px] border-2 border-[#c4a2ff] shadow-[0_0_0_7px_#ffffff0a,0_24px_55px_#0008] animate-[jt-in_0.28s_ease-out]"
        />
        <div className="flex gap-[12px] mt-[24px]" aria-label="Screenshot selection">
          {shots.map((shot, i) => {
            const isSelected = active === i;
            return (
              <button
                key={shot.title}
                type="button"
                aria-label={shot.title}
                aria-pressed={isSelected}
                onClick={() => setActive(i)}
                className={`border-0 h-[12px] rounded-[20px] p-0 cursor-pointer transition-all ${
                  isSelected ? 'bg-[#ffd54a] w-[28px]' : 'bg-[#ffffff40] w-[12px]'
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

/**
 * Three-column feature cards section.
 */
export function GameFeatures({ kicker, title, features }) {
  return (
    <section className={`${WRAP} pt-[60px] min-[801px]:pt-[95px] pb-[15px] scroll-mt-[24px]`}>
      <GameSectionHeader kicker={kicker} title={title} />
      <div className="grid grid-cols-1 min-[801px]:grid-cols-3 gap-[20px]">
        {features.map((feature) => (
          <article
            key={feature.title}
            className="bg-[linear-gradient(150deg,#ffffff10,#ffffff04)] border border-[#ffffff24] rounded-[22px] p-[30px] min-w-0"
          >
            <b className="text-[36px] text-[#ffd54a] leading-[1.1] font-bold">{feature.badge}</b>
            <h3 className="text-[23px] leading-[1.2] mt-[8px] mb-[12px] tracking-[-0.03em] font-bold">
              {feature.title}
            </h3>
            <p className="text-[#c4bcdf] text-[15px]">{feature.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

/**
 * Final promotional banner with store CTA and artwork.
 */
export function GameFinalCta({
  kicker,
  title,
  storeUrl,
  storeAriaLabel,
  artSrc,
  artAlt,
}) {
  return (
    <section className="max-w-[1160px] mx-[22px] min-[801px]:mx-auto mt-[55px] mb-[25px] min-[801px]:mt-[85px] min-[801px]:mb-[35px] grid grid-cols-1 min-[801px]:grid-cols-2 items-center gap-[30px] min-[801px]:gap-[36px] bg-[linear-gradient(120deg,#5022a8,#25105e)] border border-[#bba1ff50] rounded-[28px] p-[25px] min-[801px]:p-[40px]">
      <div>
        <span className="text-[12px] font-extrabold tracking-[0.13em] uppercase text-[#d0bcff]">
          {kicker}
        </span>
        <h2 className="text-[clamp(2.2rem,4.6vw,4rem)] tracking-[-0.05em] leading-[1.06] font-[850] mt-[12px] mb-[25px] [&_em]:not-italic [&_em]:text-[#ffd54a]">
          {title}
        </h2>
        <StoreLink href={storeUrl} ariaLabel={storeAriaLabel} />
      </div>
      <img
        src={artSrc}
        alt={artAlt}
        loading="lazy"
        className="block max-w-full rounded-[18px] shadow-[0_20px_45px_#0005]"
      />
    </section>
  );
}

/**
 * Footer for a game page.
 */
export function GameFooter({ gameName, companyUrl, storeUrl, portalHref = '../' }) {
  return (
    <footer
      className={`${WRAP} flex flex-col min-[801px]:flex-row justify-between gap-[20px] pt-[25px] pb-[40px] text-[13px] text-[#c4bcdf]`}
    >
      <div>
        <strong className="text-[#f8f6ff] font-bold">{gameName}</strong>
        <span>{` \u00A9 ${new Date().getFullYear()} A Logic Data.`}</span>
      </div>
      <div className="flex gap-[20px] flex-wrap">
        <a href={portalHref} className="transition-colors hover:text-[#56e5ff]">
          All games
        </a>
        <a href={companyUrl} className="transition-colors hover:text-[#56e5ff]">
          A Logic Data
        </a>
        <a
          href={storeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-[#56e5ff]"
        >
          Google Play {'\u2197'}
        </a>
      </div>
    </footer>
  );
}
