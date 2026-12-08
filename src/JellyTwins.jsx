import React from 'react';
import { COMPANY, PLAY } from './links.js';
import gameplay from './assets/gameplay.webp';
import hero from './assets/hero.webp';
import hints from './assets/hints.webp';
import icon from './assets/icon.webp';
import menu from './assets/menu.webp';
import rules from './assets/rules.webp';
import victory from './assets/victory.webp';
import {
  GameFeatures,
  GameFinalCta,
  GameFooter,
  GameGallery,
  GameHeader,
  GameHero,
  GamePage,
  GameStats,
  GameSteps,
} from './components/GameLayout.jsx';

const shots = [
  { src: gameplay, title: 'Think ahead', desc: 'Navigate obstacles with limited moves.' },
  { src: hints, title: 'Find your way', desc: 'Use free hints to plan your route.' },
  { src: victory, title: 'Celebrate your win', desc: 'Aim for an optimal solution.' },
  { src: rules, title: 'Learn the rules', desc: 'Two jellies. Opposite directions.' },
];

const stats = [
  { value: '200', label: 'Handcrafted puzzles' },
  { value: '2', label: 'Jellies, one swipe' },
  { value: 'Free', label: 'Hints & undo' },
  { value: '3', label: 'Board themes' },
];

const steps = [
  {
    tone: 'pink',
    icon: '\u2191',
    label: '01 / SWIPE',
    title: 'Pink follows',
    description: 'The pink jelly moves in the direction you swipe.',
  },
  {
    tone: 'cyan',
    icon: '\u2193',
    label: '02 / MIRROR',
    title: 'Cyan moves opposite',
    description: 'The cyan jelly moves in the opposite direction.',
  },
  {
    tone: 'gold',
    icon: '\u2605',
    label: '03 / SOLVE',
    title: 'Reach both flags',
    description: 'Guide both jellies to their matching goals within the move limit.',
  },
];

const features = [
  {
    badge: '+2',
    title: 'Bonus moves',
    description:
      'Earn two bonus moves for every three completed levels and use your Move Balance when needed.',
  },
  {
    badge: '\u21B6',
    title: 'Try another way',
    description: 'Use free undo and hints, or restart a puzzle to find a better solution.',
  },
  {
    badge: '\u2726',
    title: 'Unlock board themes',
    description: 'Unlock Obsidian after 50 completed levels and Golden Glow after 150.',
  },
];

export default function JellyTwins() {
  return (
    <GamePage id="jelly-twins">
      <GameHeader
        brandHref="#jelly-twins"
        iconSrc={icon}
        title="Jelly Twins"
        subtitle="by A Logic Data"
        navLabel="Jelly Twins navigation"
        navLinks={[
          { href: '#jt-how', label: 'How to play' },
          { href: '#jt-gallery', label: 'Gameplay' },
        ]}
        ctaLabel={'Get the game \u2197'}
        storeUrl={PLAY}
      />

      <GameHero
        eyebrow="A fresh twist on logic puzzles"
        title={
          <>
            One swipe.
            <br />
            <em>
              Two opposite
              <br />
              paths.
            </em>
          </>
        }
        description="Meet the Jelly Twins! Guide two adorable jellies through clever mazes, moving in opposite directions with every swipe. Can you get both to their matching flags?"
        storeUrl={PLAY}
        storeAriaLabel="Get Jelly Twins on Google Play (opens in new tab)"
        metaItems={['Android', 'Logic & strategy', '200 handcrafted levels']}
        artSrc={menu}
        artAlt="Original Jelly Twins game menu featuring pink and cyan jelly characters"
        badgeOne={{ value: '\u2191 \u2193', label: 'Opposite moves' }}
        badgeTwo={{ value: '\u2605 \u2605 \u2605', label: 'Master the puzzle' }}
      />

      <GameStats stats={stats} />

      <GameSteps
        id="jt-how"
        kicker="THE TWIST"
        title={
          <>
            Simple to learn.
            <br />
            <em>Tricky to master.</em>
          </>
        }
        description="Plan each swipe carefully. Walls can block either jelly independently, and both must reach their matching flags to win."
        steps={steps}
      />

      <GameGallery
        id="jt-gallery"
        kicker="REAL GAMEPLAY"
        title={
          <>
            Every move
            <br />
            <em>matters.</em>
          </>
        }
        description="Explore the actual game screens and discover how each feature helps you solve the puzzle."
        shots={shots}
        gameName="Jelly Twins"
      />

      <GameFeatures
        kicker="MORE TO DISCOVER"
        title={
          <>
            Keep the <em>fun going.</em>
          </>
        }
        features={features}
      />

      <GameFinalCta
        kicker="READY FOR A CHALLENGE?"
        title={
          <>
            Meet your new
            <br />
            puzzle obsession.
          </>
        }
        storeUrl={PLAY}
        storeAriaLabel="Get Jelly Twins on Google Play (opens in new tab)"
        artSrc={hero}
        artAlt="Jelly Twins promotional artwork"
      />

      <GameFooter gameName="Jelly Twins" companyUrl={COMPANY} storeUrl={PLAY} />
    </GamePage>
  );
}
