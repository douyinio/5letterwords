// Outbound directory / launch-site badges shown in the footer carousel (see components/layout/DirectoryBadges.astro).
//
// HOW IT WORKS
//   - Only entries with `enabled: true` are rendered.
//   - "Generic" badges (a badge image + a link to the directory's homepage) are enabled.
//   - "Listing" badges point at YOUR listing page on that directory. They start disabled because the listing for
//     5letterwords.se does not exist yet. Submit the site to the directory, paste the listing URL into `href`
//     (and the badge URL into `src` if the directory gives a site-specific one), then set `enabled: true`.
//   - Every enabled badge image host must be allowed in vercel.json -> Content-Security-Policy -> img-src.
//     All hosts below are already allowed. `npm run build` fails if you add a host that is not.
//
// ADDING A NEW BADGE: add one object to DIRECTORIES. Nothing else needs to change (except img-src for a new host).

export interface Directory {
  name: string;
  /** Where the badge links to (directory homepage, or your listing page for "listing" badges). */
  href: string;
  /** Badge image URL. */
  src: string;
  alt: string;
  /** Rendered width in px (default 120). Height is always 36. */
  width?: number;
  /** Height fixed at 36px, width follows the image. */
  autoWidth?: boolean;
  /** Link rel. Default: "noopener noreferrer". */
  rel?: string;
  title?: string;
  /** false = kept in this file but not rendered (waiting for you to submit the site / paste the listing URL). */
  enabled: boolean;
  /** Free-text reminder for disabled entries. */
  note?: string;
}

/** Footer carousel settings. */
export const DIRECTORY_SETTINGS = {
  /** Heading above the carousel. */
  title: 'Featured on',
  /** true = carousel on every page's footer; false = homepage only (fewer sitewide outbound links). */
  sitewide: true,
};

const SUBMIT_FIRST = 'Submit 5letterwords.se here, paste your listing URL into href (and badge into src if it is site-specific), then set enabled: true.';

export const DIRECTORIES: Directory[] = [
  // ---- Generic badges (enabled) -------------------------------------------------------------------------------
  { name: 'Dofollow.Tools', href: 'https://dofollow.tools', src: 'https://dofollow.tools/badge/badge_light.svg', alt: 'Featured on Dofollow.Tools', enabled: true },
  { name: 'Gets.Tools', href: 'https://gets.tools', src: 'https://gets.tools/badge/badge_light.svg', alt: 'Featured on Gets.Tools', enabled: true },
  { name: 'DeepLaunch', href: 'https://deeplaunch.io', src: 'https://deeplaunch.io/badge/badge_light.svg', alt: 'Featured on DeepLaunch.io', enabled: true },
  { name: 'SuperLaunch List', href: 'https://superlaunchlist.com?ref=https%3A%2F%2F5letterwords.se%2F', src: 'https://superlaunchlist.com/badge.svg', alt: 'Featured on SuperLaunch List', enabled: true },
  { name: 'SuperLaunch AI', href: 'https://superlaunchai.com/', src: 'https://superlaunchai.com/badge.svg', alt: 'Curated on SuperLaunch AI', enabled: true },
  { name: 'NavFolders', href: 'https://navfolders.com', src: 'https://navfolders.com/badge/nav_light.svg', alt: 'NavFolders', enabled: true },
  { name: 'ToolDirs', href: 'https://tooldirs.com', src: 'https://tooldirs.com/badge/badge_light.svg', alt: 'Featured on ToolDirs', enabled: true },
  { name: 'FreeAI', href: 'https://www.freeai.run', src: 'https://www.freeai.run/badge/badge_light.svg', alt: 'Featured on FreeAI', enabled: true },
  { name: 'ShowMeBestAI', href: 'https://showmebest.ai', src: 'https://showmebest.ai/badge/feature-badge-white.webp', alt: 'Featured on ShowMeBestAI', enabled: true },
  { name: 'First Look', href: 'https://firstlook.tools', src: 'https://firstlook.tools/badge/badge_light.svg', alt: 'Featured on First Look', enabled: true },
  { name: 'AIBoom', href: 'https://aiboom.tools', src: 'https://aiboom.tools/badge/badge_light.svg', alt: 'Featured on AIBoom.Tools', enabled: true },
  { name: 'AITroveX', href: 'https://aitrovex.com', src: 'https://aitrovex.com/badge-listed-light.svg', alt: 'Listed on AITroveX', autoWidth: true, enabled: true },
  { name: 'DANG', href: 'https://dang.ai', src: 'https://assets.dang.ai/badges/dang-verified-light.png', alt: 'Verified on DANG!', rel: 'noopener', enabled: true },
  { name: 'OpenHunts', href: 'https://openhunts.com', src: 'https://cdn.openhunts.com/badges/club.webp', alt: 'OpenHunts Club Member', title: 'OpenHunts Club', enabled: true },
  { name: 'Xinquji', href: 'https://xinquji.com', src: 'https://xinquji.com/badge?lang=en', alt: 'Featured on Xinquji.com', enabled: true },
  { name: 'Twelve Tools', href: 'https://twelve.tools', src: 'https://twelve.tools/badge0-white.svg', alt: 'Featured on Twelve Tools', enabled: true },
  { name: 'SaaSBison', href: 'https://saasbison.com', src: 'https://saasbison.com/badge.png', alt: 'Featured on SaaSBison', rel: 'noopener', enabled: true },
  { name: 'Mydentify', href: 'https://mydentify.com/', src: 'https://mydentify.com/badges/listed-on-mydentify.svg', alt: 'Listed on Mydentify', enabled: true },
  { name: 'SubmitMySaas', href: 'https://submitmysaas.com', src: 'https://submitmysaas.com/featured-badge.png', alt: 'Featured on SubmitMySaas', autoWidth: true, enabled: true },
  { name: 'SaaSGrow', href: 'https://saasgrow.app?ref=5letterwords.se', src: 'https://saasgrow.app/api/badge?type=verified&style=light', alt: '5 Letter Words on SaaSGrow', enabled: true },
  { name: 'StartupTrusted', href: 'https://startuptrusted.com?ref=5letterwords.se', src: 'https://startuptrusted.com/api/badge?type=verified&style=light', alt: '5 Letter Words on StartupTrusted', enabled: true },
  { name: 'CircleSaaS', href: 'https://circlesaasboard.com', src: 'https://circlesaasboard.com/badge.svg', alt: '5 Letter Words featured on CircleSaaS', enabled: true },
  { name: 'Backlink Dirs', href: 'https://backlinkdirs.com/item/5-letter-word-finder', src: 'https://backlinkdirs.com/badges/badge-listed-dark.svg', alt: '5 Letter Words listed on Backlink Dirs', enabled: true },
  { name: 'Fazier', href: 'https://fazier.com/launches/5letterwords.se', src: 'https://fazier.com/api/v1//public/badges/launch_badges.svg?badge_type=featured&theme=light', alt: '5 Letter Words featured on Fazier', enabled: true },
  { name: 'Findly.tools', href: 'https://findly.tools/5-letter-word-finder?utm_source=5-letter-word-finder', src: 'https://findly.tools/badges/findly-tools-badge-light.svg?badge_type=featured&theme=light', alt: '5 Letter Words Featured on Findly.tools', enabled: true },
  { name: 'ToolRoots', href: 'https://toolroots.com/p/5-letter-word-finder-solve-unscramble-words', src: 'https://toolroots.com/badge.svg?badge_type=featured&theme=light', alt: '5 Letter Words Featured on ToolRoots', enabled: true },
  { name: 'LaunchIgniter', href: 'https://launchigniter.com/product/5-letter-words-finder?ref=badge-5-letter-words-finder', src: 'https://launchigniter.com/api/badge/5-letter-words-finder?theme=light', alt: '5 Letter Words Featured on LaunchIgniter', enabled: true },
  { name: 'Launch Streak', href: 'https://launchstreak.dev/education/5-letter-words', src: 'https://launchstreak.dev/badge/launch-streak-badge-light.svg?theme=light', alt: '5 Letter Words Featured on Launch Streak', enabled: true },
  { name: 'Publishyoursaas', href: 'https://publishyoursaas.com/listing/5letterwords-se', src: 'https://publishyoursaas.com/publishyoursaas-badge.svg?theme=light', alt: '5 Letter Word Finder is listed on publishyoursaas', enabled: true },
  { name: 'Noonlaunch', href: 'https://noonlaunch.com/product/5-letter-words-finder', src: 'https://noonlaunch.com/badges/5-letter-words-finder.svg?theme=light', alt: '5 Letter Word Finder is listed on Noonlaunch', enabled: true },
  { name: 'TheSaaSDir', href: 'https://thesaasdir.com/product/5-letter-word-finder?ref=badge', src: 'https://thesaasdir.com/badge/5-letter-word-finder.svg?theme=light', alt: '5 Letter Word Finder Featured on TheSaaSDir', enabled: true },
  { name: 'Neeed.Directory', href: 'https://neeed.directory', src: 'https://neeed.directory/badges/neeed-badge-light.svg?theme=light', alt: 'Featured on neeed.directory', enabled: true },
  { name: 'TikuLaunch', href: 'https://tikulaunch.com/p/5-letter-word-finder', src: 'https://tikulaunch.com/badges/tikulaunch-badge-01.svg?theme=light', alt: 'Featured on TikuLaunch', enabled: true },
  { name: 'EasyDoFollow', href: 'https://easydofollow.dev/productivity/5-letter-words', src: 'https://easydofollow.dev/badge/easydofollow-badge-light.svg?theme=light', alt: 'Featured on EasyDoFollow', enabled: true },
  { name: 'PopWebTools', href: 'https://www.popwebtools.com', src: 'https://www.popwebtools.com/images/featured-badge-light.png', alt: 'Featured on PopWebTools', enabled: true },
  { name: 'Listmaro', href: 'https://listmaro.com', src: 'https://listmaro.com/badge.svg', alt: 'Featured on Listmaro', enabled: true },
  { name: 'Nukkadly', href: 'https://nukkadly.com', src: 'https://nukkadly.com/live_on_nukkadly_white.png', alt: 'Live on Nukkadly', enabled: true },
  { name: 'ShowMySites', href: 'https://www.showmysites.com', src: 'https://www.showmysites.com/static/backlink/name_logo.webp', alt: 'Featured on ShowMySites', enabled: true },
  { name: 'BigKr', href: 'https://bigkr.com', src: 'https://bigkr.com/badge/badge_light.svg', alt: 'Featured on BigKr', enabled: true },
  { name: 'Buildrship', href: 'https://buildrship.xyz/products/5letterwords', src: 'https://buildrship.xyz/assets/featured-on-buildrship-v2.png', rel: 'nofollow noopener', alt: 'Featured on Buildrship', enabled: true },
  { name: 'LiftOff', href: 'https://lift-off.sh/p/5-letter-words', src: 'https://lift-off.sh/images/badges/badgeLaunchedLight.webp', alt: 'Featured on LiftOff', enabled: true },
  { name: 'CapyLaunch', href: 'https://capylaunch.com/tools/5letterwords', src: 'https://capylaunch.com/badge.svg?site=79f63c70-ae44-466f-8fb3-43cd88778582', alt: 'Featured on CapyLaunch', enabled: true },
  { name: 'LarkLaunch', href: 'https://larklaunch.com/?ref=badge', src: 'https://larklaunch.com/badge/light.svg', alt: 'Featured on LarkLaunch', enabled: true },
  { name: 'RacoonDr', href: 'https://racoondr.com/5letterwords.se', src: 'https://racoondr.com/badge/5letterwords.se?style=default&theme=dark&shape=rounded', alt: 'Domain Rating of 5letterwords.se', enabled: true },
  { name: 'WorthToTry', href: 'https://worthtotry.com', src: 'https://worthtotry.com/badges/featured.png', alt: 'Featured on WorthToTry', enabled: true },
  { name: 'LaunchIt', href: 'https://launchit.fast', src: 'https://launchit.fast/img/launching.svg', alt: 'Featured on LaunchIt', enabled: true },
  { name: 'With Boost', href: 'https://sellwithboost.com', src: 'https://sellwithboost.com/badge/listing.svg', alt: 'Listed on Sell With boost', enabled: true },
  { name: 'SaaSDB', href: 'https://saasdb.net', src: 'https://saasdb.net/badge/featured-light.svg', alt: 'Featured on SaaSDB', enabled: true },
  { name: 'MediaProNet', href: 'https://mediapronet.com/?utm_source=5letterwords.se&utm_medium=badge', src: 'https://mediapronet.com/api/badge?style=classic', alt: 'mediapronet.com directory', enabled: true },
  { name: 'NewTool', href: 'https://newtool.site/item/5-letter-word-finder?utm_source=5letterwords.se', src: 'https://newtool.site/badges/newtool-light.svg', alt: 'Featured on NewTool.site', enabled: true },
  { name: 'LaunchAF', href: 'https://launchaf.com/', src: 'https://launchaf.com/api/badge/light?v=launchaf-blue-2026-2', alt: 'Featured on LaunchAF', enabled: true },
  { name: 'OutDr', href: 'https://www.outdr.lol/card/5letterwords.se', src: 'https://www.outdr.lol/badge/5letterwords.se.svg?theme=light&style=seal', alt: 'Domain Rating 9 on outdr.lol', enabled: true },
  { name: 'Launch Orbit', href: 'https://launchorbit.co', src: 'https://launchorbit.co/api/badge?theme=dark&v=10', alt: 'Featured on Launch Orbit', enabled: true },
  { name: 'Launchpadly', href: 'https://launchpadly.co/startup/5-letter-words-finder?ref=badge', src: 'https://launchpadly.co/embed/badges/startup/5-letter-words-finder.svg?variant=listed-on', alt: 'Launchpadly Startup Directory', enabled: true },
  { name: 'Indie Showcase', href: 'https://indieshowcase.io', src: 'https://indieshowcase.io/badge/featured-light.svg', alt: 'Featured on Indie Showcase', enabled: true },
  { name: 'SaaS Cubes', href: 'https://saascubes.com', src: 'https://saascubes.com/images/badges/badge-gold.png', alt: 'Listed on SaaS Cubes', enabled: true },
  { name: 'FeaturedLane', href: 'https://www.featuredlane.com/tool/5letterwords-5-letter-word-finder?ref=badge', src: 'https://www.featuredlane.com/badge/6741d43be8c4a5105bfda74f-light.svg', alt: '5 Letter Word Finder: Solve and Unscramble Words on FeaturedLane', enabled: true },
  { name: 'SumoDir', href: 'https://sumodir.com', src: 'https://sumodir.com/badge.png', alt: 'Featured on SumoDir', enabled: true },
  { name: 'DodoDirectory', href: 'https://dododirectory.com', src: 'https://dododirectory.com/badge-light.png', alt: 'Featured on DodoDirectory', enabled: true },
  { name: 'Toolso', href: 'https://toolso.ai', src: 'https://toolso.ai/badges/featured-light.svg', alt: 'Featured on Toolso.ai', enabled: true },
  { name: 'Web Review', href: 'https://web-review.com/go/5letterwords.se', src: 'https://web-review.com/go/5letterwords.se', alt: 'Featured on Web Review', enabled: true },
  { name: 'MegaLaunch', href: 'https://megalaun.ch', src: 'https://megalaun.ch/badges/featured/asset', alt: 'Featured on MegaLaunch', enabled: true },
  { name: 'AITrustList', href: 'https://aitrustlist.com/?utm_source=5letterwords.se', src: 'https://aitrustlist.com/badge-light.svg', alt: 'Featured on AITrustList', enabled: true },
  { name: 'PostLaunchKit', href: 'https://postlaunchkit.com', src: 'https://postlaunchkit.com/static/postlaunchkitlogo.png', alt: 'Featured on PostLaunchKit', enabled: true },
  { name: 'Ftify', href: 'https://ftify.com/?ref=badge', src: 'https://ftify.com/badge', alt: 'Featured on Ftify', enabled: true },
  { name: 'AITrustList', href: 'https://domainrating.lol', src: 'https://domainrating.lol/badge.svg', alt: 'Listed on domainrating.lol', enabled: true },
  { name: 'LaunchBuck', href: 'https://launchbuck.com/p/5-letter-word-finder', src: 'https://launchbuck.com/badges/card-light.png', alt: '5 Letter Word Finder — Featured on LaunchBuck', enabled: true },
  { name: 'PeerBear', href: 'https://peerbear.io', src: 'https://peerbear.io/badge-light.svg', alt: 'Sniffed by PeerBear', enabled: true },

  { name: 'ShipNLaunch', href: 'https://www.shipnlaunch.com/', src: 'https://www.shipnlaunch.com/badges/featured-light.svg', alt: 'Featured on ShipNLaunch', enabled: true },
  { name: 'Rapid Launches', href: 'https://rapidlaunches.com/launch/5-letter-words', src: 'https://rapidlaunches.com/badge/5-letter-words.svg?kind=listed&amp;shape=standard&amp;mode=light&amp;size=m&amp;v=2', alt: 'Listed on Rapid Launches', enabled: true },
  { name: 'Yo.directory', href: 'https://yo.directory', src: 'https://assets.yo.directory/badges/yo-directory-featured-light.svg', alt: 'Featured on Yo.directory', enabled: true },
  { name: 'Altimateguide', href: 'https://altimateguide.com', src: 'https://altimateguide.com/badges/badge-light.svg', alt: 'Listed on Altimateguide', enabled: true },
  { name: 'ToolDisk.com', href: 'https://tooldisk.com', src: 'https://tooldisk.com/badge/badge_light.svg', alt: 'Featured on ToolDisk.com', enabled: true },
  { name: 'Hypestar', href: 'https://hypestar.org/?utm_source=supporter_badge&amp;utm_medium=referral&amp;utm_campaign=hype_star_badge', src: 'https://hypestar.org/badges/support-hype-star-auto-v2.svg', alt: 'Featured on Hypestar', enabled: true },
  { name: 'Toolcurio', href: 'https://toolcurio.com', src: 'https://toolcurio.com/badge-light.png', alt: 'Featured on Toolcurio', enabled: true },
  { name: 'Webspot', href: 'https://webspot.app', src: 'https://webspot.app/featured-light.svg', alt: 'Featured on Webspot', enabled: true },
  { name: 'WhatAreYouBuilding.AI', href: 'https://whatareyoubuilding.ai/product/5-letter-words-finder', src: 'https://whatareyoubuilding.ai/api/badge/4cvwPidL50f1MAHjYf0Z.svg', alt: '5 Letter Words Finder on WhatAreYouBuilding.AI', enabled: true },
  { name: 'SaaS Directory Info', href: 'https://saasdirectoryinfo.com/launch/5-letter-words', src: 'https://saasdirectoryinfo.com/badge/5-letter-words.svg?kind=listed&amp;shape=standard&amp;mode=light&amp;size=m&amp;v=2', alt: '5 Letter Words Finder Listed on SaaS Directory Info', enabled: true },

  { name: 'Piece Press', href: 'https://piecepress.com', src: 'https://piecepress.com/piecepress-badge.svg', alt: 'Published on Piece Press', enabled: true },
  { name: 'Lede Press', href: 'https://ledepress.com', src: 'https://ledepress.com/ledepress-badge.svg', alt: 'Published on Lede Press', enabled: true },
  { name: 'Hed Press', href: 'https://hedpress.com', src: 'https://hedpress.com/hedpress-badge.svg', alt: '5 Letter Words Finder Published on Hed Press', enabled: true },
  { name: 'SaaS Directory Info', href: 'https://listedpress.com', src: 'https://listedpress.com/listedpress-badge.svg', alt: '5 Letter Words Finder Published on Listed Press', enabled: true },





  
  
  // ---- Listing badges (disabled until the 5letterwords.se listing exists) --------------------------------------
  { name: 'Forg', href: 'https://forg.to', src: 'https://forg.to/api/badges/shipped/YOUR-SLUG?theme=dark&shape=rounded', alt: '5 Letter Words shipped on Forg', enabled: false, note: SUBMIT_FIRST },
  { name: 'ufind', href: 'https://ufind.best', src: 'https://ufind.best/badges/ufind-best-badge-light.svg', alt: '5 Letter Words featured on ufind.best', width: 136, enabled: false, note: SUBMIT_FIRST },
  { name: 'Nick Launches', href: 'https://nicklaunches.com', src: 'https://nicklaunches.com/badges/featured.png', alt: '5 Letter Words on Nick Launches', enabled: false, note: SUBMIT_FIRST },
  { name: 'Brick Launch', href: 'https://bricklaun.ch', src: 'https://bricklaun.ch/badge/brick-launch-badge-a-light.svg', alt: '5 Letter Words featured on Brick Launch', enabled: false, note: SUBMIT_FIRST },
  { name: 'NookSaaS', href: 'https://nooksaas.com', src: 'https://nooksaas.com/assets/images/badge.png', alt: '5 Letter Words on NookSaaS', enabled: false, note: SUBMIT_FIRST },
];



/** Badges that are actually rendered. */
export const activeDirectories = () => DIRECTORIES.filter((d) => d.enabled);
