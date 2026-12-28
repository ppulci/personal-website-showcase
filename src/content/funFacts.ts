import type { FunFact } from "./types";

/**
 * The footer shows one of these at random on each page load. Add or remove entries freely; keep at least one.
 * "prove it." links to `href`, so every fact needs a source that backs it up. Quotes from each are in docs/fun-facts.md.
 */
export const funFacts: readonly [FunFact, ...FunFact[]] = [
  {
    text: "In 1947, engineers testing Harvard's Mark II computer found a moth in a relay and taped it into the log as the \"first actual case of bug being found.\"",
    source: "US Navy",
    href: "https://www.history.navy.mil/our-collections/photography/numerical-list-of-images/nhhc-series/nh-series/NH-96000/NH-96566-KN.html",
  },
  {
    text: "The first message on the internet was \"lo\". It was meant to be \"login\", but the system crashed.",
    source: "UCLA",
    href: "https://www.lk.cs.ucla.edu/internet_first_words.html",
  },
  {
    text: "The :-) smiley was proposed on September 19, 1982, as a way to mark jokes on a message board.",
    source: "Carnegie Mellon",
    href: "https://www.cs.cmu.edu/~sef/sefSmiley.htm",
  },
  {
    text: "Carnegie Mellon programmers wired up their Coke machine so they could check over the network whether the bottles were cold.",
    source: "Carnegie Mellon",
    href: "https://www.cs.cmu.edu/~coke/history_long.txt",
  },
  {
    text: "In 1991, Cambridge computer scientists pointed a camera at their coffee pot so nobody would walk over to an empty one.",
    source: "Cambridge",
    href: "https://www.cl.cam.ac.uk/coffee/qsf/coffee.html",
  },
  {
    text: "In 1958, a physicist built a tennis video game that was played on an oscilloscope.",
    source: "Brookhaven National Laboratory",
    href: "https://www.bnl.gov/about/history/firstvideo.php",
  },
  {
    text: "The six computers on each Voyager spacecraft have about 68 KB of memory in total.",
    source: "NASA",
    href: "https://science.nasa.gov/mission/voyager/frequently-asked-questions/",
  },
  {
    text: "There are more ways to arrange a deck of cards than there are atoms on Earth.",
    source: "McGill University",
    href: "https://www.mcgill.ca/oss/article/did-you-know-infographics/there-are-more-ways-arrange-deck-cards-there-are-atoms-earth",
  },
  {
    text: "Venus takes longer to spin once than it does to orbit the Sun.",
    source: "NASA",
    href: "https://science.nasa.gov/venus/venus-facts/",
  },
  {
    text: "Saturn is less dense than water, so it would float in a big enough bathtub.",
    source: "NASA",
    href: "https://science.nasa.gov/saturn/facts/",
  },
  {
    text: "Neptune has completed only one full orbit since it was discovered in 1846.",
    source: "NASA",
    href: "https://science.nasa.gov/neptune/neptune-facts/",
  },
  {
    text: "Pluto was named by an 11-year-old girl.",
    source: "NASA",
    href: "https://science.nasa.gov/dwarf-planets/pluto/facts/",
  },
  {
    text: "Pluto is only about half as wide as the United States.",
    source: "NASA",
    href: "https://science.nasa.gov/dwarf-planets/pluto/facts/",
  },
  {
    text: "The Moon drifts about 1.5 inches farther from Earth every year.",
    source: "NASA",
    href: "https://www.nasa.gov/missions/laser-beams-reflected-between-earth-and-moon-boost-science",
  },
  {
    text: "A sugar cube of neutron star would weigh about a billion tons on Earth.",
    source: "NASA",
    href: "https://imagine.gsfc.nasa.gov/science/objects/neutron_stars1.html",
  },
  {
    text: "The Sun holds 99.8% of all the mass in the solar system.",
    source: "NASA",
    href: "https://science.nasa.gov/sun/facts/",
  },
  {
    text: "Sunlight takes about 8 minutes and 20 seconds to reach Earth.",
    source: "NASA",
    href: "https://spaceplace.nasa.gov/all-about-the-sun/en/",
  },
  {
    text: "Winter on Uranus can last 21 years.",
    source: "NASA",
    href: "https://science.nasa.gov/uranus/facts/",
  },
  {
    text: "Jupiter's Great Red Spot is a storm wider than Earth.",
    source: "Planetary Science Journal, 2024 (PDF)",
    href: "https://assets.science.nasa.gov/content/dam/science/missions/hubble/releases/2024/10/STScI-01J9S94G5SYA0TJY2STEXDJH9M.pdf",
  },
  {
    text: "The space station passes through 16 sunrises and sunsets every 24 hours.",
    source: "NASA",
    href: "https://www.nasa.gov/international-space-station/space-station-facts-and-figures/",
  },
  {
    text: "An octopus has three hearts.",
    source: "NOAA",
    href: "https://oceanservice.noaa.gov/news/feb26/undersea-creatures-valentines-day.html",
  },
  {
    text: "Wombats produce cube-shaped poop.",
    source: "Soft Matter, 2021",
    href: "https://pubmed.ncbi.nlm.nih.gov/33289747/",
  },
  {
    text: "A group of flamingos is called a flamboyance.",
    source: "Smithsonian's National Zoo",
    href: "https://nationalzoo.si.edu/animals/news/why-are-flamingos-pink-and-other-flamingo-facts",
  },
  {
    text: "Three-toed sloths climb down from their tree about once a week, to poop.",
    source: "Pauli et al., 2014",
    href: "https://pubmed.ncbi.nlm.nih.gov/24452028/",
  },
  {
    text: "A ruby-throated hummingbird's heart can beat more than 1,200 times a minute in flight.",
    source: "Smithsonian's National Zoo",
    href: "https://nationalzoo.si.edu/migratory-birds/hummingbirds",
  },
  {
    text: "Male seahorses are the ones that get pregnant and give birth.",
    source: "NOAA",
    href: "https://oceanservice.noaa.gov/facts/seahorse.html",
  },
  {
    text: "Greenland sharks can live for at least 250 years.",
    source: "NOAA",
    href: "https://oceanservice.noaa.gov/facts/greenland-shark.html",
  },
  {
    text: "A narwhal's tusk is actually a tooth.",
    source: "NOAA Fisheries",
    href: "https://www.fisheries.noaa.gov/species/narwhal",
  },
  {
    text: "Horseshoe crabs predate the dinosaurs by more than 200 million years.",
    source: "NOAA",
    href: "https://oceanservice.noaa.gov/facts/horseshoe-crab.html",
  },
  {
    text: "Nest temperature decides whether most turtles hatch male or female.",
    source: "NOAA",
    href: "https://oceanservice.noaa.gov/facts/temperature-dependent.html",
  },
  {
    text: "Sea otters have the thickest fur of any animal: up to a million hairs per square inch.",
    source: "National Park Service",
    href: "https://www.nps.gov/places/sea-otter.htm",
  },
  {
    text: "The world's smallest mammal by length is a bat that weighs less than a penny.",
    source: "US Department of the Interior",
    href: "https://www.doi.gov/blog/13-facts-about-bats",
  },
  {
    text: "Crows can remember a person's face for years after one encounter.",
    source: "PNAS, 2012",
    href: "https://pubmed.ncbi.nlm.nih.gov/22984177/",
  },
  {
    text: "Honey bees can be trained to recognize human faces.",
    source: "Journal of Experimental Biology, 2005",
    href: "https://pubmed.ncbi.nlm.nih.gov/16326952/",
  },
  {
    text: "Rats can learn to play hide-and-seek, both hiding and seeking.",
    source: "Science, 2019",
    href: "https://pubmed.ncbi.nlm.nih.gov/31515395/",
  },
  {
    text: "Pigeons can be trained to tell a Monet from a Picasso.",
    source: "Journal of the Experimental Analysis of Behavior, 1995",
    href: "https://pubmed.ncbi.nlm.nih.gov/16812755/",
  },
  {
    text: "Dung beetles can navigate by the Milky Way.",
    source: "Current Biology, 2013",
    href: "https://pubmed.ncbi.nlm.nih.gov/23352694/",
  },
  {
    text: "Cats can tell their own name apart from other words.",
    source: "Scientific Reports, 2019",
    href: "https://doi.org/10.1038/s41598-019-40616-4",
  },
  {
    text: "Earth's largest waterfall is underwater, between Iceland and Greenland.",
    source: "NOAA",
    href: "https://oceanservice.noaa.gov/facts/largest-waterfall.html",
  },
  {
    text: "Measured from base to peak, the tallest mountain on Earth is Mauna Kea, not Everest.",
    source: "NOAA",
    href: "https://oceanservice.noaa.gov/facts/highestpoint.html",
  },
  {
    text: "Some of the white sand on Hawaii's beaches is parrotfish poop.",
    source: "University of Hawaii",
    href: "https://www.manoa.hawaii.edu/exploringourfluidearth/physical/coastal-interactions/beaches-and-sand/weird-science-parrotfish-and-sand",
  },
  {
    text: "Lightning can heat the air to about five times hotter than the surface of the Sun.",
    source: "National Weather Service",
    href: "https://www.weather.gov/safety/lightning-temperature",
  },
  {
    text: "Los Angeles and San Francisco are slowly moving toward each other, and will one day be neighbors.",
    source: "USGS",
    href: "https://www.usgs.gov/faqs/will-california-eventually-fall-ocean",
  },
  {
    text: "All the gold ever mined would fit in a cube about 23 meters wide.",
    source: "World Gold Council",
    href: "https://www.gold.org/goldhub/data/how-much-gold",
  },
  {
    text: "Earth has roughly 3 trillion trees.",
    source: "Nature, 2015",
    href: "https://pubmed.ncbi.nlm.nih.gov/26331545/",
  },
  {
    text: "About half of the world's active geysers are in Yellowstone.",
    source: "USGS",
    href: "https://www.usgs.gov/observatories/yvo/news/yellowstones-thermal-areas-numbers",
  },
  {
    text: "The Statue of Liberty's copper skin is thinner than two stacked pennies.",
    source: "National Park Service",
    href: "https://www.nps.gov/stli/learn/historyculture/statue-statistics.htm",
  },
  {
    text: "In 1893, the US Supreme Court ruled that tomatoes are vegetables for import taxes, even though they're botanically fruit.",
    source: "Nix v. Hedden, via Cornell Law School",
    href: "https://www.law.cornell.edu/supremecourt/text/149/304",
  },
  {
    text: "Bend dry spaghetti and it usually snaps into three or more pieces. A 2018 study found that twisting it can make it break in two.",
    source: "PNAS, 2018",
    href: "https://pubmed.ncbi.nlm.nih.gov/30104353/",
  },
];
