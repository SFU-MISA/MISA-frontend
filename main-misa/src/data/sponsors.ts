// Sponsors shown in the Home page "Our Sponsors" section.
// A sponsor without a `logo` shows as a name card until one is added.
// Logos live in src/assets/sponsors/monetary/ and src/assets/sponsors/in-kind/
// (SVG, or PNG/JPG around 400-640px wide) and are imported here.
import pepsicoLogo from '../assets/sponsors/monetary/pepsico.jpg'
import slalomLogo from '../assets/sponsors/monetary/slalom.svg'
import invictusLogo from '../assets/sponsors/monetary/invictus.png'
import affinityLogo from '../assets/sponsors/monetary/affinity.png'
import balletBcLogo from '../assets/sponsors/in-kind/ballet-bc.jpg'
import barrysLogo from '../assets/sponsors/in-kind/barrys.png'
import bonMacaronLogo from '../assets/sponsors/in-kind/bon-macaron.png'
import climbBase5Logo from '../assets/sponsors/in-kind/climb-base5.png'
import improvCentreLogo from '../assets/sponsors/in-kind/improv-centre.png'
import rumbleBoxingLogo from '../assets/sponsors/in-kind/rumble-boxing.png'
import stevesPokeBarLogo from '../assets/sponsors/in-kind/steves-poke-bar.png'
import jukeboxLogo from '../assets/sponsors/in-kind/jukebox.webp'
// In-kind sponsors from the CR team's list (logos taken from their doc)
import bakdCookiesLogo from '../assets/sponsors/in-kind/bakd-cookies.png'
import between2BunsLogo from '../assets/sponsors/in-kind/between-2-buns.png'
import blackbirdInteractiveLogo from '../assets/sponsors/in-kind/blackbird-interactive.png'
import blossomTeasLogo from '../assets/sponsors/in-kind/blossom-teas.png'
import bunnyCafeLogo from '../assets/sponsors/in-kind/bunny-cafe.png'
import burnabyVillageMuseumLogo from '../assets/sponsors/in-kind/burnaby-village-museum.png'
import chineseCanadianMuseumLogo from '../assets/sponsors/in-kind/chinese-canadian-museum.png'
import davieDosaLogo from '../assets/sponsors/in-kind/davie-dosa.png'
import evoLogo from '../assets/sponsors/in-kind/evo.png'
import fiorDiLatteLogo from '../assets/sponsors/in-kind/fior-di-latte.png'
import fitnessWorldLogo from '../assets/sponsors/in-kind/fitness-world.svg'
import gatewayTheatreLogo from '../assets/sponsors/in-kind/gateway-theatre.png'
import grandviewLanesLogo from '../assets/sponsors/in-kind/grandview-lanes.png'
import indomieLogo from '../assets/sponsors/in-kind/indomie.png'
import letsRoamLogo from '../assets/sponsors/in-kind/lets-roam.png'
import mavericksLogo from '../assets/sponsors/in-kind/mavericks.png'
import modoYogaLogo from '../assets/sponsors/in-kind/modo-yoga.png'
import moaUbcLogo from '../assets/sponsors/in-kind/moa-ubc.png'
import nubaLogo from '../assets/sponsors/in-kind/nuba.png'
import pajosLogo from '../assets/sponsors/in-kind/pajos.png'
import progressionBoulderingLogo from '../assets/sponsors/in-kind/progression-bouldering.png'
import promoSapienLogo from '../assets/sponsors/in-kind/promo-sapien.png'
import renaissanceCoffeeLogo from '../assets/sponsors/in-kind/renaissance-coffee.png'
import rioTheatreLogo from '../assets/sponsors/in-kind/rio-theatre.png'
import cornerstonePrintingLogo from '../assets/sponsors/in-kind/cornerstone-printing.png'
import shadboltCentreLogo from '../assets/sponsors/in-kind/shadbolt-centre.png'
import sopraSottoLogo from '../assets/sponsors/in-kind/sopra-sotto.png'
import spincoLogo from '../assets/sponsors/in-kind/spinco.png'
import spokesLogo from '../assets/sponsors/in-kind/spokes.png'
import storagehotelLogo from '../assets/sponsors/in-kind/storagehotel.png'
import tightropeTheatreLogo from '../assets/sponsors/in-kind/tightrope-theatre.png'
import tiltedClimbingLogo from '../assets/sponsors/in-kind/tilted-climbing.png'
import vancityOriginalLogo from '../assets/sponsors/in-kind/vancity-original.png'
import vancouverCanadiansLogo from '../assets/sponsors/in-kind/vancouver-canadians.svg'

export type Sponsor = {
  name: string
  /** Logo URL; the sponsor's name is shown instead when missing */
  logo?: string
  /** Sponsor's website, shown as its domain in text (CR asked for a visible
      text link) and opened by clicking the card. Give every sponsor in a
      tier one, so the tier stays consistent */
  url?: string
}

/** Monetary sponsors: large cards above the carousel, with their website
    shown inside the card */
export const MONETARY_SPONSORS: Sponsor[] = [
  { name: 'PepsiCo', logo: pepsicoLogo, url: 'https://www.pepsico.com' },
  { name: 'Slalom', logo: slalomLogo, url: 'https://www.slalom.com' },
  { name: 'Invictus', logo: invictusLogo, url: 'https://www.invictusaccounting.com/'},
  { name: 'Affinity', logo: affinityLogo, url: 'https://www.affinity-group.ca/'},
]

/** In-kind sponsors: logo pills in the sliding carousel, with their website
    as a text link under each logo */
export const IN_KIND_SPONSORS: Sponsor[] = [
  { name: 'Bon Macaron Patisserie', logo: bonMacaronLogo, url: 'https://bonmacaronpatisserie.com/' },
  { name: 'Barry’s', logo: barrysLogo, url: 'https://www.barrys.com/' },
  { name: 'Ballet BC', logo: balletBcLogo, url: 'https://balletbc.com/' },
  { name: 'The Improv Centre', logo: improvCentreLogo, url: 'https://theimprovcentre.ca/' },
  { name: 'Rumble Boxing Studio', logo: rumbleBoxingLogo, url: 'https://rumbleboxing.com/' },
  { name: 'Climb Base 5', logo: climbBase5Logo, url: 'https://climbbase5.com/' },
  { name: 'Steve’s Poke Bar', logo: stevesPokeBarLogo, url: 'https://www.stevespokebar.ca/' },
  { name: 'Jukebox Print', logo: jukeboxLogo, url: 'https://www.jukeboxprint.com/' },
  // From the CR team's sponsor list
  { name: "BAK'D Cookies", logo: bakdCookiesLogo, url: 'https://bakdcookies.ca/' },
  { name: 'Between 2 Buns', logo: between2BunsLogo, url: 'https://between2bunsburgers.ca/' },
  { name: 'Blackbird Interactive', logo: blackbirdInteractiveLogo, url: 'https://blackbirdinteractive.com/' },
  { name: 'Blossom Teas', logo: blossomTeasLogo, url: 'https://blossomteas.ca/' },
  { name: 'The Bunny Cafe', logo: bunnyCafeLogo, url: 'https://bunnycafe.ca/' },
  { name: 'Burnaby Village Museum', logo: burnabyVillageMuseumLogo, url: 'https://burnabyvillagemuseum.ca/' },
  { name: 'Chinese Canadian Museum', logo: chineseCanadianMuseumLogo, url: 'https://chinesecanadianmuseum.ca/' },
  { name: 'Davie Dosa Company', logo: davieDosaLogo, url: 'https://daviedosacompany.com/' },
  { name: 'Evo Car Share', logo: evoLogo, url: 'https://evo.ca/' },
  { name: 'Fior di Latte Cafe', logo: fiorDiLatteLogo, url: 'https://fdlcafe.ca/' },
  { name: 'Fitness World', logo: fitnessWorldLogo, url: 'https://fitnessworld.ca/' },
  { name: 'Gateway Theatre', logo: gatewayTheatreLogo, url: 'https://gatewaytheatre.com/' },
  { name: 'Grandview Lanes', logo: grandviewLanesLogo, url: 'https://grandviewbowling.com/' },
  { name: 'Indomie Canada', logo: indomieLogo, url: 'https://indomieca.com/' },
  { name: 'Let’s Roam', logo: letsRoamLogo, url: 'https://letsroam.com/' },
  { name: 'Maverick’s Social Room', logo: mavericksLogo, url: 'https://maverickssocialroom.com/' },
  { name: 'Modo Yoga Vancouver', logo: modoYogaLogo, url: 'https://modoyoga.com/' },
  { name: 'Museum of Anthropology at UBC', logo: moaUbcLogo, url: 'https://moa.ubc.ca/' },
  { name: 'Nuba', logo: nubaLogo, url: 'https://nuba.ca/' },
  { name: 'Pajo’s', logo: pajosLogo, url: 'https://pajos.com/' },
  { name: 'Progression Bouldering', logo: progressionBoulderingLogo, url: 'https://progressionbouldering.com/' },
  { name: 'Promo Sapien', logo: promoSapienLogo, url: 'https://promosapien.ca/' },
  { name: 'Renaissance Coffee', logo: renaissanceCoffeeLogo, url: 'https://renaissancecoffeesfu.com/' },
  { name: 'Rio Theatre', logo: rioTheatreLogo, url: 'https://riotheatre.ca/' },
  { name: 'SFU Cornerstone Printing', logo: cornerstonePrintingLogo, url: 'https://printcornerstone.com/' },
  { name: 'Shadbolt Centre for the Arts', logo: shadboltCentreLogo, url: 'https://www.burnaby.ca/shadbolt-centre-for-the-arts' },
  { name: 'Sopra Sotto', logo: sopraSottoLogo, url: 'https://soprasotto.ca/' },
  { name: 'SPINCO Burnaby', logo: spincoLogo, url: 'https://spinco.ca/' },
  { name: 'Spokes Bicycle Rentals', logo: spokesLogo, url: 'https://spokesbicyclerentals.com/' },
  { name: 'Storagehotel', logo: storagehotelLogo, url: 'https://storagehotel.ca/' },
  { name: 'Tightrope Impro Theatre', logo: tightropeTheatreLogo, url: 'https://tightropetheatre.com/' },
  { name: 'Tilted Climbing & Fitness', logo: tiltedClimbingLogo, url: 'https://tiltedclimbing.ca/' },
  { name: 'Vancity Original', logo: vancityOriginalLogo, url: 'https://vancityoriginal.com/' },
  { name: 'Vancouver Canadians', logo: vancouverCanadiansLogo, url: 'https://www.milb.com/vancouver' },
]
