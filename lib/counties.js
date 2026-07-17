// County data for /county/[slug] pages. Slugs for the original ten pages are
// unchanged so existing indexed URLs keep working.
export const counties = [
  {
    slug: "philadelphia-county",
    name: "Philadelphia County",
    seat: "Philadelphia",
    population: "1,603,797",
    medianPrice: "$185,000",
    cities: ["philadelphia"],
    landmarks: ["Liberty Bell", "Independence Hall", "Philadelphia Museum of Art"],
    localNote:
      "Philadelphia County has one of the highest foreclosure filing rates in Pennsylvania, and it is also the only county with a court-supervised Residential Mortgage Foreclosure Diversion Program that requires a conciliation conference before most owner-occupied foreclosures can move forward. Sheriff sales of foreclosed properties are conducted by the Philadelphia Sheriff's Office, and sale dates are published in advance — which means homeowners almost always have a window to sell before the auction.",
    region: "Southeastern PA",
  },
  {
    slug: "allegheny-county",
    name: "Allegheny County",
    seat: "Pittsburgh",
    population: "1,250,578",
    medianPrice: "$195,000",
    cities: ["pittsburgh"],
    landmarks: ["Point State Park", "PPG Paints Arena", "Carnegie Museums"],
    localNote:
      "Foreclosures in Allegheny County go through the Court of Common Pleas in Pittsburgh, and sheriff sales are scheduled monthly. Many neighborhoods in and around Pittsburgh have older housing stock, so homes needing significant repairs are common — exactly the kind of properties we buy as-is for cash.",
    region: "Western PA",
  },
  {
    slug: "montgomery-county",
    name: "Montgomery County",
    seat: "Norristown",
    population: "856,553",
    medianPrice: "$345,000",
    cities: ["norristown", "king-of-prussia", "lansdale"],
    landmarks: ["Valley Forge National Historical Park", "King of Prussia Mall", "Elmwood Park Zoo"],
    localNote:
      "Montgomery County home values are among the highest in the state, which means many homeowners in foreclosure still have significant equity to protect. Acting before the sheriff sale lets you capture that equity instead of losing it at auction. Foreclosure cases are heard at the Montgomery County Court of Common Pleas in Norristown.",
    region: "Southeastern PA",
  },
  {
    slug: "bucks-county",
    name: "Bucks County",
    seat: "Doylestown",
    population: "646,538",
    medianPrice: "$395,000",
    cities: ["bensalem", "bristol", "levittown"],
    landmarks: ["Washington Crossing Historic Park", "Sesame Place", "New Hope"],
    localNote:
      "Bucks County foreclosures are filed at the Court of Common Pleas in Doylestown, with sheriff sales handled by the Bucks County Sheriff's Office. With high median home prices, most Bucks County homeowners facing foreclosure have real equity at stake — selling before the sale is usually far better than letting the property go to auction.",
    region: "Southeastern PA",
  },
  {
    slug: "delaware-county",
    name: "Delaware County",
    seat: "Media",
    population: "576,830",
    medianPrice: "$265,000",
    cities: ["upper-darby", "chester", "media"],
    landmarks: ["Ridley Creek State Park", "Brandywine Battlefield", "Rose Tree Park"],
    localNote:
      "Delaware County consistently sees some of the highest foreclosure activity in the Philadelphia suburbs, particularly in communities like Upper Darby and Chester. Cases are heard at the Delaware County Court of Common Pleas in Media, and the county sheriff conducts regular sales of foreclosed homes.",
    region: "Southeastern PA",
  },
  {
    slug: "chester-county",
    name: "Chester County",
    seat: "West Chester",
    population: "534,413",
    medianPrice: "$425,000",
    cities: ["west-chester", "coatesville"],
    landmarks: ["Longwood Gardens", "Valley Forge", "Marsh Creek State Park"],
    localNote:
      "Chester County has the highest median home price in Pennsylvania, so homeowners facing foreclosure here often have six figures of equity on the line. Foreclosures are processed through the Chester County Court of Common Pleas (technically named the Chester County Justice Center) in West Chester.",
    region: "Southeastern PA",
  },
  {
    slug: "lancaster-county",
    name: "Lancaster County",
    seat: "Lancaster",
    population: "552,984",
    medianPrice: "$285,000",
    cities: ["lancaster"],
    landmarks: ["Amish Country", "Lancaster Central Market", "Dutch Wonderland"],
    localNote:
      "Lancaster County's housing market stays strong even in downturns, which works in favor of homeowners who need to sell quickly to stop a foreclosure. Cases go through the Lancaster County Court of Common Pleas, with sheriff sales scheduled through the county sheriff's office.",
    region: "Central PA",
  },
  {
    slug: "york-county",
    name: "York County",
    seat: "York",
    population: "456,438",
    medianPrice: "$245,000",
    cities: ["york"],
    landmarks: ["York Fairgrounds", "Codorus State Park", "Historic Downtown York"],
    localNote:
      "York County foreclosures are filed at the York County Judicial Center, and the county holds regular sheriff sales of foreclosed properties. We buy houses throughout York County — from York City rowhomes to rural properties — in any condition.",
    region: "Central PA",
  },
  {
    slug: "berks-county",
    name: "Berks County",
    seat: "Reading",
    population: "428,849",
    medianPrice: "$225,000",
    cities: ["reading"],
    landmarks: ["Reading Pagoda", "Hawk Mountain Sanctuary", "GoggleWorks Center for the Arts"],
    localNote:
      "Berks County, anchored by Reading, sees steady foreclosure activity, particularly among older rowhomes and multi-family properties. Foreclosure cases are heard at the Berks County Courthouse in Reading, and sheriff sales are held on a regular schedule.",
    region: "Southeastern PA",
  },
  {
    slug: "lehigh-county",
    name: "Lehigh County",
    seat: "Allentown",
    population: "374,557",
    medianPrice: "$255,000",
    cities: ["allentown"],
    landmarks: ["Dorney Park", "Coca-Cola Park", "Lehigh Parkway"],
    localNote:
      "Lehigh County's market, centered on Allentown, has grown quickly in recent years — good news for homeowners who need to sell fast, because demand for housing remains high. Foreclosures move through the Lehigh County Courthouse in Allentown.",
    region: "Lehigh Valley",
  },
  {
    slug: "northampton-county",
    name: "Northampton County",
    seat: "Easton",
    population: "312,951",
    medianPrice: "$260,000",
    cities: ["bethlehem", "easton"],
    landmarks: ["SteelStacks", "Historic Bethlehem", "Crayola Experience"],
    localNote:
      "Northampton County, home to Bethlehem and Easton, processes foreclosures through the Northampton County Courthouse in Easton. The Lehigh Valley's strong housing demand means homes here can be sold quickly — often well before a scheduled sheriff sale.",
    region: "Lehigh Valley",
  },
  {
    slug: "dauphin-county",
    name: "Dauphin County",
    seat: "Harrisburg",
    population: "286,401",
    medianPrice: "$210,000",
    cities: ["harrisburg"],
    landmarks: ["Pennsylvania State Capitol", "Hersheypark", "City Island"],
    localNote:
      "Dauphin County includes Harrisburg, the state capital. Foreclosure cases are filed at the Dauphin County Courthouse, and the sheriff's office conducts regular sales. We help homeowners throughout the Harrisburg metro area sell before their sale date.",
    region: "Central PA",
  },
  {
    slug: "luzerne-county",
    name: "Luzerne County",
    seat: "Wilkes-Barre",
    population: "325,594",
    medianPrice: "$160,000",
    cities: ["wilkes-barre"],
    landmarks: ["Mohegan Arena", "River Common", "Seven Tubs Nature Area"],
    localNote:
      "Luzerne County, centered on Wilkes-Barre, has some of the most affordable housing in the state — and also persistent foreclosure activity. Cases move through the Luzerne County Courthouse, and we regularly help homeowners here who have fallen behind on payments.",
    region: "Northeastern PA",
  },
  {
    slug: "lackawanna-county",
    name: "Lackawanna County",
    seat: "Scranton",
    population: "215,896",
    medianPrice: "$165,000",
    cities: ["scranton"],
    landmarks: ["Steamtown National Historic Site", "Nay Aug Park", "Electric City Aquarium"],
    localNote:
      "Lackawanna County foreclosures are handled at the Lackawanna County Courthouse in Scranton. Older housing stock is common here, and we buy Scranton-area homes in any condition — no repairs, cleaning, or updates needed.",
    region: "Northeastern PA",
  },
  {
    slug: "erie-county",
    name: "Erie County",
    seat: "Erie",
    population: "270,876",
    medianPrice: "$155,000",
    cities: ["erie"],
    landmarks: ["Presque Isle State Park", "Waldameer Park", "Erie Maritime Museum"],
    localNote:
      "Erie County, in Pennsylvania's northwest corner, processes foreclosures through the Erie County Courthouse. We help homeowners throughout the Erie area stop foreclosure with cash offers and fast closings, regardless of the property's condition.",
    region: "Northwestern PA",
  },
];

export function getCounty(slug) {
  return counties.find((c) => c.slug === slug);
}
