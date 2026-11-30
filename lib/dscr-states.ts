// State-specific copy for the /dscr-loans/[state] pages.
// Keep claims qualitative and durable: rules change, so point investors to verify locally rather than quoting numbers.
//   metros: the rental markets named on the page (first 3 also go in the meta description)
//   market: one or two sentences on the state's rental market
//   notes:  things a DSCR borrower in that state should factor in (taxes, insurance, STR rules, rental rules)

export type DscrStateInfo = { metros: string[]; market: string; notes: string[] }

export const DSCR_STATES: Record<string, DscrStateInfo> = {
  alabama: {
    metros: ['Birmingham', 'Huntsville', 'Montgomery', 'Mobile', 'Tuscaloosa'],
    market: 'Low purchase prices and some of the lowest property taxes in the country make it easier for Alabama rentals to clear a 1.0x DSCR. Huntsville’s aerospace and defense growth has made it one of the strongest rental markets in the Southeast.',
    notes: [
      'Low property taxes keep PITIA down, which works in your favor on the DSCR calculation.',
      'Gulf Coast properties (Gulf Shores, Orange Beach, Mobile) carry higher wind and flood insurance costs. Get an insurance quote early so the payment is accurate.',
      'Tuscaloosa and Auburn have deep student-rental demand. Lenders will use the lease or the appraiser’s market rent, whichever applies.',
    ],
  },
  arizona: {
    metros: ['Phoenix', 'Tucson', 'Mesa', 'Scottsdale', 'Flagstaff'],
    market: 'Metro Phoenix is one of the largest single-family rental markets in the country, and Scottsdale, Sedona and Flagstaff draw steady short-term rental demand.',
    notes: [
      'Arizona state law limits how far cities can restrict short-term rentals, though most now require a local permit or license. Confirm registration before you close on an STR.',
      'Property taxes are relatively low, which helps DSCR.',
      'HOA dues are common in newer Phoenix-area subdivisions. They count in the PITIA side of the ratio.',
    ],
  },
  arkansas: {
    metros: ['Little Rock', 'Fayetteville', 'Bentonville', 'Fort Smith', 'Jonesboro'],
    market: 'Northwest Arkansas (Bentonville, Rogers, Fayetteville, Springdale) has seen fast population and job growth, while Little Rock and Fort Smith offer low entry prices and solid rent-to-price ratios.',
    notes: [
      'Low prices and property taxes make cash-flowing rentals easier to find than in most states.',
      'Smaller loan amounts are common here. Many of our lenders go down to $100K.',
      'Fayetteville’s university market supports student and young-professional rentals.',
    ],
  },
  california: {
    metros: ['Los Angeles', 'San Diego', 'Sacramento', 'Fresno', 'Riverside'],
    market: 'California has high prices relative to rents, so many rentals land near or below a 1.0x DSCR. Interest-only options and sub-1.0x programs are often what make California deals work. Inland markets like Sacramento, Fresno and the Inland Empire tend to cash-flow better than the coast.',
    notes: [
      'Statewide rent caps (AB 1482) and local rent control in cities like Los Angeles and San Francisco limit how fast rents can rise. Lenders qualify on current rent, not hoped-for increases.',
      'Prop 13 limits annual increases in assessed value, but a purchase resets the assessment, so budget taxes on the purchase price.',
      'Homeowners insurance has become harder to get in wildfire-prone areas. Line up coverage before you commit to a purchase.',
    ],
  },
  colorado: {
    metros: ['Denver', 'Colorado Springs', 'Aurora', 'Fort Collins', 'Grand Junction'],
    market: 'Colorado’s Front Range has steady long-term rental demand, and the mountain towns are some of the country’s busiest short-term rental markets.',
    notes: [
      'Denver generally limits short-term rental licenses to the host’s primary residence, so a non-owner-occupied Denver STR usually isn’t an option.',
      'Mountain resort towns (Breckenridge, Vail, Steamboat and others) cap or restrict STR licenses. Confirm the license transfers or is available before buying.',
      'Property taxes are relatively low, though recent reassessments have pushed bills up. Use a current tax figure.',
    ],
  },
  connecticut: {
    metros: ['Hartford', 'New Haven', 'Bridgeport', 'Stamford', 'Waterbury'],
    market: 'Connecticut has a large stock of 2–4 family homes in Hartford, New Haven, Bridgeport and Waterbury, and tight inventory has kept rents rising.',
    notes: [
      'Property taxes are among the highest in the country. They often decide whether a deal clears 1.0x, so get the actual tax bill.',
      '2–4 unit properties are a DSCR sweet spot here: multiple rents against one payment.',
      'Older housing stock is common. Appraisers note condition, so deferred maintenance can affect value.',
    ],
  },
  delaware: {
    metros: ['Wilmington', 'Dover', 'Newark', 'Rehoboth Beach', 'Lewes'],
    market: 'Delaware combines very low property taxes with a strong Sussex County beach rental market and steady demand around Wilmington and Newark.',
    notes: [
      'Very low property taxes help DSCR.',
      'Delaware’s realty transfer tax is among the highest in the country. Budget for it in your cash to close.',
      'Beach towns like Rehoboth, Lewes and Bethany support seasonal short-term rentals, with local licensing in most towns.',
    ],
  },
  florida: {
    metros: ['Miami', 'Tampa', 'Orlando', 'Jacksonville', 'Cape Coral'],
    market: 'Florida is one of the most active DSCR markets in the country, with population growth driving long-term rental demand and Orlando, the Gulf Coast and the Panhandle drawing short-term rental investors.',
    notes: [
      'Insurance is the biggest swing factor in Florida DSCR. Wind and flood premiums can move the ratio more than the rate does, so get a real quote before writing an offer.',
      'Post-Surfside condo safety and reserve rules have left many condo projects ineligible for conventional financing. Several of our DSCR lenders finance non-warrantable condos.',
      'Investment properties don’t get the homestead exemption, and the assessment resets on purchase. Base your tax estimate on the purchase price, not the seller’s bill.',
    ],
  },
  georgia: {
    metros: ['Atlanta', 'Savannah', 'Augusta', 'Columbus', 'Macon'],
    market: 'Metro Atlanta is one of the biggest single-family rental markets in the U.S., and Savannah, Augusta and Columbus offer lower prices with stable military and healthcare-driven demand.',
    notes: [
      'Atlanta and Savannah require short-term rental permits, and Savannah restricts non-owner-occupied STRs in parts of the historic district.',
      'Fort Moore (Columbus) and Fort Eisenhower (Augusta) support a steady military tenant base.',
      'Strong build-to-rent and suburban SFR activity around Atlanta means good rent comps for appraisals.',
    ],
  },
  idaho: {
    metros: ['Boise', 'Meridian', 'Nampa', 'Idaho Falls', 'Coeur d’Alene'],
    market: 'The Boise metro grew quickly over the last decade, and Coeur d’Alene, McCall and Sun Valley draw vacation-rental demand.',
    notes: [
      'Idaho law limits cities from banning short-term rentals outright, though local registration and safety rules still apply.',
      'Prices rose fast relative to rents in the Boise area, so interest-only can help the ratio.',
      'Property taxes are moderate. Rentals don’t qualify for the homeowner’s exemption, so use the non-owner tax figure.',
    ],
  },
  illinois: {
    metros: ['Chicago', 'Aurora', 'Rockford', 'Peoria', 'Springfield'],
    market: 'Chicago’s 2–4 flats are a classic DSCR property type, and downstate markets like Peoria, Rockford and Springfield offer some of the best rent-to-price ratios in the Midwest.',
    notes: [
      'Illinois property taxes are among the highest in the country, especially in Cook County. Use the actual bill, and watch for reassessment.',
      'Chicago requires short-term rental registration and lets individual precincts restrict STRs. Check the address before buying.',
      'Chicago 2–4 unit buildings let multiple rents cover one payment, which often produces strong DSCR.',
    ],
  },
  indiana: {
    metros: ['Indianapolis', 'Fort Wayne', 'Evansville', 'South Bend', 'Bloomington'],
    market: 'Indianapolis is a national favorite for cash-flow investors, and Fort Wayne, South Bend and Evansville offer low entry prices with steady demand.',
    notes: [
      'Indiana caps property taxes for residential rentals at a percentage of assessed value, which keeps PITIA predictable.',
      'Low purchase prices mean many Indiana rentals clear 1.20x or better, which unlocks better pricing.',
      'Bloomington and West Lafayette have strong university rental demand.',
    ],
  },
  iowa: {
    metros: ['Des Moines', 'Cedar Rapids', 'Davenport', 'Iowa City', 'Ames'],
    market: 'Iowa offers stable, affordable rental markets anchored by insurance and finance jobs in Des Moines and universities in Iowa City and Ames.',
    notes: [
      'Low vacancy and steady rents make Iowa a reliable long-term hold market.',
      'Student rentals in Iowa City and Ames are financeable. Lenders use the lease or market rent.',
      'Smaller loan amounts are common. Many of our lenders go down to $100K.',
    ],
  },
  kansas: {
    metros: ['Wichita', 'Overland Park', 'Kansas City', 'Topeka', 'Lawrence'],
    market: 'Kansas offers affordable single-family rentals in Wichita and Topeka and strong suburban demand in Johnson County on the Kansas City side.',
    notes: [
      'Affordable prices make positive cash flow easier to find.',
      'Prepayment penalty rules vary by state and how you hold title. We’ll show you which prepay structures are available on your Kansas loan.',
      'Lawrence has steady university-driven rental demand.',
    ],
  },
  kentucky: {
    metros: ['Louisville', 'Lexington', 'Bowling Green', 'Covington', 'Owensboro'],
    market: 'Louisville and Lexington offer affordable single-family and small multifamily rentals, and Northern Kentucky benefits from the Cincinnati job market.',
    notes: [
      'Louisville requires short-term rental registration and limits non-owner-occupied STRs in some residential zones.',
      'Moderate property taxes and low prices help DSCR.',
      'Bowling Green and Lexington have growing university and manufacturing employment.',
    ],
  },
  louisiana: {
    metros: ['New Orleans', 'Baton Rouge', 'Shreveport', 'Lafayette', 'Lake Charles'],
    market: 'Louisiana offers low property taxes and affordable prices, with Baton Rouge, Lafayette and Shreveport supporting steady long-term rental demand.',
    notes: [
      'Insurance is the biggest variable in Louisiana. Wind and flood premiums rose sharply after recent hurricanes, so get a quote before you go under contract.',
      'New Orleans tightly restricts whole-home short-term rentals in residential neighborhoods. A non-owner-occupied STR there may not be permittable.',
      'Low property taxes help offset higher insurance on the DSCR calculation.',
    ],
  },
  maine: {
    metros: ['Portland', 'Lewiston', 'Bangor', 'South Portland', 'Auburn'],
    market: 'Maine has tight rental inventory in greater Portland and seasonal vacation-rental demand along the coast and in the lakes region.',
    notes: [
      'Portland caps and registers non-owner-occupied short-term rentals. Coastal towns have their own rules.',
      'Older housing stock is common. Appraisers will note condition.',
      'Lewiston, Auburn and Bangor offer lower prices and better cash flow than the Portland area.',
    ],
  },
  maryland: {
    metros: ['Baltimore', 'Columbia', 'Silver Spring', 'Frederick', 'Ocean City'],
    market: 'Baltimore rowhomes are a popular DSCR property, and Maryland’s DC suburbs and Ocean City offer steady long-term and seasonal rental demand.',
    notes: [
      'Baltimore City requires a rental license, and older properties may need lead-paint compliance before renting.',
      'Montgomery County limits annual rent increases on many rental units. Lenders qualify on current rent.',
      'Ocean City and the Eastern Shore support seasonal short-term rentals, subject to local licensing.',
    ],
  },
  massachusetts: {
    metros: ['Boston', 'Worcester', 'Springfield', 'Lowell', 'New Bedford'],
    market: 'Massachusetts triple-deckers and 2–4 family homes in Worcester, Springfield, Lowell and New Bedford are classic DSCR deals, and greater Boston has some of the lowest vacancy in the country.',
    notes: [
      'Boston generally limits short-term rentals to owner-occupied homes, so investor STRs there usually aren’t an option. Cape Cod and the islands are the state’s main STR markets.',
      'The Massachusetts Lead Law applies to pre-1978 rentals where children under 6 live. Factor deleading into older purchases.',
      'Multiple units against one payment often lets 2–4 family homes clear DSCR even at Massachusetts prices.',
    ],
  },
  michigan: {
    metros: ['Detroit', 'Grand Rapids', 'Lansing', 'Ann Arbor', 'Kalamazoo'],
    market: 'Michigan has some of the best rent-to-price ratios in the Midwest. Detroit and Lansing attract cash-flow investors, Grand Rapids and Ann Arbor have strong demand and low vacancy, and northern Michigan and the Lake Michigan shoreline draw short-term rental buyers.',
    notes: [
      'Michigan property taxes “uncap” when a property sells, so the seller’s tax bill can understate yours. Rentals also don’t get the principal residence exemption. Estimate taxes on the purchase price at the non-homestead rate.',
      'Detroit requires a rental certificate of compliance, and many cities, including Grand Rapids and Lansing, require rental registration or inspection.',
      'Lakeshore and northern Michigan towns (Traverse City, Grand Haven, South Haven and others) regulate short-term rentals locally, and some restrict them in residential zones.',
    ],
  },
  minnesota: {
    metros: ['Minneapolis', 'St. Paul', 'Rochester', 'Duluth', 'Bloomington'],
    market: 'The Twin Cities have a large, stable rental market, Rochester benefits from Mayo Clinic employment, and the North Shore and lakes country support vacation rentals.',
    notes: [
      'St. Paul has a rent stabilization ordinance that limits annual increases on many units. Lenders qualify on current rent.',
      'Minneapolis and St. Paul require rental licenses.',
      'Rentals are taxed at a different class rate than homesteads. Use the non-homestead tax figure in your DSCR math.',
    ],
  },
  mississippi: {
    metros: ['Jackson', 'Gulfport', 'Southaven', 'Hattiesburg', 'Biloxi'],
    market: 'Mississippi has some of the lowest home prices in the country, with steady rental demand in the Memphis suburbs around Southaven, university towns like Oxford and Hattiesburg, and the Gulf Coast.',
    notes: [
      'Non-homestead property is assessed at a higher rate than a primary residence. Use the investor tax figure, not the seller’s.',
      'Gulf Coast properties carry higher wind and flood insurance costs.',
      'Low prices mean smaller loans. Many of our lenders go down to $100K.',
    ],
  },
  missouri: {
    metros: ['Kansas City', 'St. Louis', 'Springfield', 'Columbia', 'Independence'],
    market: 'Kansas City and St. Louis are long-time favorites for cash-flow investors, and Branson and the Lake of the Ozarks support vacation rentals.',
    notes: [
      'Affordable prices and moderate taxes help Missouri rentals clear DSCR.',
      'St. Louis and Kansas City have local rental inspection or occupancy-permit requirements in many municipalities.',
      'Branson and Lake of the Ozarks are established short-term rental markets with lenders comfortable underwriting them.',
    ],
  },
  montana: {
    metros: ['Billings', 'Missoula', 'Bozeman', 'Great Falls', 'Kalispell'],
    market: 'Montana’s rental demand is driven by in-migration to Bozeman, Missoula and the Flathead Valley, plus vacation-rental demand near Big Sky, Whitefish and the national parks.',
    notes: [
      'Montana has recently changed how it taxes second homes and short-term rentals compared with primary residences and long-term rentals. Get a current tax estimate for your intended use.',
      'Bozeman, Whitefish and other resort areas regulate short-term rentals locally.',
      'Prices rose quickly in western Montana. Interest-only can help the ratio.',
    ],
  },
  nebraska: {
    metros: ['Omaha', 'Lincoln', 'Bellevue', 'Grand Island', 'Kearney'],
    market: 'Omaha and Lincoln offer stable, affordable rental markets with low vacancy and steady employment.',
    notes: [
      'Property taxes are on the higher side. Use the actual bill in your DSCR math.',
      'Offutt Air Force Base supports military rental demand in Bellevue.',
      'Lincoln has steady university-driven demand.',
    ],
  },
  'new-hampshire': {
    metros: ['Manchester', 'Nashua', 'Concord', 'Portsmouth', 'Dover'],
    market: 'New Hampshire has some of the tightest rental inventory in New England, with very low vacancy in Manchester, Nashua and the Seacoast.',
    notes: [
      'There’s no state income or sales tax, but property taxes are among the highest in the country. They’re a big part of PITIA here.',
      'Multi-family homes in Manchester and Nashua are common DSCR deals.',
      'The Lakes Region and White Mountains support vacation rentals, with town-by-town rules.',
    ],
  },
  'new-jersey': {
    metros: ['Newark', 'Jersey City', 'Paterson', 'Trenton', 'Atlantic City'],
    market: 'New Jersey has strong rental demand driven by its proximity to New York and Philadelphia, a large stock of 2–4 family homes, and a seasonal Jersey Shore market.',
    notes: [
      'New Jersey has the highest average property taxes in the country. Get the actual bill, because it often decides the DSCR.',
      'Many New Jersey municipalities have their own rent control ordinances. Lenders qualify on current rent.',
      'New Jersey requires a lead-safe certification for many pre-1978 rental units at tenant turnover.',
    ],
  },
  'new-mexico': {
    metros: ['Albuquerque', 'Santa Fe', 'Las Cruces', 'Rio Rancho', 'Taos'],
    market: 'Albuquerque and Las Cruces offer affordable long-term rentals, while Santa Fe and Taos draw tourism-driven short-term rental demand.',
    notes: [
      'Low property taxes help DSCR.',
      'Santa Fe caps the number of non-owner-occupied short-term rental permits. Confirm availability before buying an STR there.',
      'Prepayment penalty rules vary by state. We’ll show you which prepay structures are available on your New Mexico loan.',
    ],
  },
  'new-york': {
    metros: ['New York City', 'Buffalo', 'Rochester', 'Syracuse', 'Albany'],
    market: 'Upstate markets like Buffalo, Rochester, Syracuse and Albany offer strong cash flow on 1–4 unit properties, while New York City 2–4 family homes in the outer boroughs are a long-standing investor product.',
    notes: [
      'New York City’s Local Law 18 effectively bars whole-unit short-term rentals under 30 days. NYC rentals should be underwritten as long-term.',
      'New York charges a mortgage recording tax, which is higher in New York City. It’s a real closing cost on refinances and purchases.',
      'The Catskills, Hudson Valley and Finger Lakes are popular STR markets, with town-level rules.',
    ],
  },
  'north-carolina': {
    metros: ['Charlotte', 'Raleigh', 'Durham', 'Greensboro', 'Asheville'],
    market: 'Charlotte and the Research Triangle are among the fastest-growing rental markets in the country, and the Outer Banks, Wilmington and the mountains support vacation rentals.',
    notes: [
      'Asheville restricts whole-home short-term rentals in most residential zones. Check zoning before buying an STR there.',
      'The Outer Banks and coastal markets carry higher wind and flood insurance costs.',
      'Moderate property taxes and strong rent growth help Charlotte and Raleigh deals.',
    ],
  },
  'north-dakota': {
    metros: ['Fargo', 'Bismarck', 'Grand Forks', 'Minot', 'Williston'],
    market: 'Fargo and Bismarck have stable rental markets with steady employment, and university demand supports Grand Forks.',
    notes: [
      'Moderate prices and taxes make DSCR straightforward.',
      'Williston and the Bakken region are tied to oil activity. Lenders look closely at rent stability there.',
      'Smaller loan amounts are common. Many of our lenders go down to $100K.',
    ],
  },
  ohio: {
    metros: ['Columbus', 'Cleveland', 'Cincinnati', 'Dayton', 'Akron'],
    market: 'Ohio is one of the most popular states for DSCR investors. Columbus has strong job and population growth, and Cleveland, Dayton, Akron and Toledo offer some of the best rent-to-price ratios in the country.',
    notes: [
      'Low purchase prices mean many Ohio rentals clear 1.20x or better, which unlocks better pricing.',
      'Cleveland, Columbus and other cities require rental registration, and some require inspections.',
      'Ohio limits prepayment penalties on some residential loans depending on how you hold title. Closing in an LLC usually opens more prepay options, and we’ll show you what’s available.',
    ],
  },
  oklahoma: {
    metros: ['Oklahoma City', 'Tulsa', 'Norman', 'Broken Arrow', 'Edmond'],
    market: 'Oklahoma City and Tulsa offer affordable single-family rentals with steady demand and strong rent-to-price ratios.',
    notes: [
      'Hail and wind make insurance a bigger cost than in most states. Get a quote early so the DSCR math is right.',
      'Low property taxes help offset higher insurance.',
      'Tinker Air Force Base and the University of Oklahoma support steady rental demand.',
    ],
  },
  oregon: {
    metros: ['Portland', 'Salem', 'Eugene', 'Bend', 'Medford'],
    market: 'Portland, Salem and Eugene have steady long-term rental demand, while Bend and the coast draw vacation-rental investors.',
    notes: [
      'Oregon has statewide rent control that caps annual increases on most units over 15 years old. Lenders qualify on current rent.',
      'Portland has additional tenant protections, including relocation payments in some cases.',
      'Bend and coastal towns regulate short-term rentals, and some limit new permits.',
    ],
  },
  pennsylvania: {
    metros: ['Philadelphia', 'Pittsburgh', 'Allentown', 'Harrisburg', 'Lancaster'],
    market: 'Philadelphia rowhomes and Pittsburgh single-families are classic DSCR properties, and the Poconos are one of the Northeast’s biggest short-term rental markets.',
    notes: [
      'Philadelphia requires a rental license, and its combined realty transfer tax is among the highest in the country. Budget for it on purchases.',
      'Pittsburgh offers low prices and strong rent-to-price ratios.',
      'Pennsylvania limits prepayment penalties on some smaller residential loans to individuals. Closing in an LLC usually opens more options, and we’ll show you what’s available.',
    ],
  },
  'rhode-island': {
    metros: ['Providence', 'Warwick', 'Cranston', 'Pawtucket', 'Newport'],
    market: 'Rhode Island’s 2–4 family homes and triple-deckers in Providence, Pawtucket and Cranston are classic DSCR deals, and Newport and South County support seasonal rentals.',
    notes: [
      'Rhode Island requires short-term rentals to register with the state, and Newport and other towns have their own rules.',
      'Pre-1978 rentals generally need a lead certificate. Factor that into older purchases.',
      'Multiple units against one payment helps 2–4 family homes clear DSCR.',
    ],
  },
  'south-carolina': {
    metros: ['Charleston', 'Columbia', 'Greenville', 'Myrtle Beach', 'Hilton Head'],
    market: 'South Carolina has fast-growing long-term rental markets in Greenville, Columbia and Charleston and major vacation-rental markets in Myrtle Beach and Hilton Head.',
    notes: [
      'Investment properties are assessed at a higher rate than primary residences. Use the investor tax figure, not the seller’s.',
      'Charleston restricts whole-home short-term rentals in much of the city. Myrtle Beach and Hilton Head are more STR-friendly but zoned.',
      'Coastal properties carry higher wind and flood insurance costs.',
    ],
  },
  'south-dakota': {
    metros: ['Sioux Falls', 'Rapid City', 'Aberdeen', 'Brookings', 'Watertown'],
    market: 'Sioux Falls has steady job and population growth, and Rapid City and the Black Hills support tourism-driven vacation rentals.',
    notes: [
      'There’s no state income tax, and property taxes are moderate.',
      'Black Hills short-term rentals near Mount Rushmore and Sturgis are seasonal. Lenders look at full-year income.',
      'Ellsworth Air Force Base supports rental demand near Rapid City.',
    ],
  },
  tennessee: {
    metros: ['Nashville', 'Memphis', 'Knoxville', 'Chattanooga', 'Gatlinburg'],
    market: 'Tennessee has fast-growing rental demand in Nashville, Knoxville and Chattanooga, cash-flow-focused investing in Memphis, and one of the country’s largest cabin rental markets in the Smoky Mountains.',
    notes: [
      'Nashville limits non-owner-occupied short-term rental permits to certain zones. Check zoning before you buy.',
      'Gatlinburg, Pigeon Forge and Sevierville cabins are a major STR product our lenders know well.',
      'There’s no state income tax on wages, and property taxes are moderate.',
    ],
  },
  texas: {
    metros: ['Houston', 'Dallas–Fort Worth', 'San Antonio', 'Austin', 'El Paso'],
    market: 'Texas is one of the largest DSCR markets in the country, with population growth in Dallas–Fort Worth, Houston, San Antonio and Austin driving steady single-family rental demand.',
    notes: [
      'Texas property taxes are among the highest in the country and insurance has risen sharply. Use real numbers for both, because they often decide whether a deal clears 1.0x.',
      'Texas’s strict home-equity cash-out rules apply to homesteads, not investment properties, so DSCR cash-out refinances on rentals work much like they do elsewhere.',
      'Austin, San Antonio and other cities require short-term rental permits, and some restrict non-owner-occupied STRs.',
    ],
  },
  utah: {
    metros: ['Salt Lake City', 'Provo', 'Ogden', 'St. George', 'Park City'],
    market: 'Utah has strong population growth along the Wasatch Front, and Park City, St. George and the areas near the national parks draw vacation-rental investors.',
    notes: [
      'Low property taxes help DSCR. Rentals don’t get the primary-residence exemption, so use the investor figure.',
      'Park City, Salt Lake County and other areas regulate short-term rentals by zone.',
      'Prices rose fast relative to rents. Interest-only can help the ratio.',
    ],
  },
  vermont: {
    metros: ['Burlington', 'South Burlington', 'Rutland', 'Montpelier', 'Stowe'],
    market: 'Vermont has very tight rental inventory in the Burlington area and year-round vacation-rental demand in ski and lake towns.',
    notes: [
      'Vermont taxes non-homestead property at a different education tax rate than primary residences. Use the non-homestead figure.',
      'Stowe, Killington and other resort towns support short-term rentals, with local registration rules.',
      'Prepayment penalty rules vary by state. We’ll show you which prepay structures are available on your Vermont loan.',
    ],
  },
  virginia: {
    metros: ['Virginia Beach', 'Richmond', 'Norfolk', 'Chesapeake', 'Arlington'],
    market: 'Virginia offers steady rental demand from military bases in Hampton Roads, government and tech jobs in Northern Virginia, and a growing Richmond market.',
    notes: [
      'Hampton Roads (Norfolk, Virginia Beach, Chesapeake) has a deep military tenant base.',
      'Virginia Beach limits short-term rentals to designated areas.',
      'Northern Virginia has high prices and strong rents. Interest-only can help the ratio.',
    ],
  },
  washington: {
    metros: ['Seattle', 'Spokane', 'Tacoma', 'Vancouver', 'Bellevue'],
    market: 'The Seattle area has some of the strongest rent levels in the country, while Spokane, Tacoma and Vancouver offer better cash flow at lower prices.',
    notes: [
      'Washington adopted a statewide cap on annual rent increases in 2025, and Seattle has additional tenant protections. Lenders qualify on current rent.',
      'Washington’s real estate excise tax is graduated, so it’s higher on more expensive properties. Budget for it on purchases.',
      'Seattle limits how many short-term rental units one operator can run.',
    ],
  },
  'west-virginia': {
    metros: ['Charleston', 'Huntington', 'Morgantown', 'Parkersburg', 'Wheeling'],
    market: 'West Virginia has some of the lowest home prices and property taxes in the country, with steady university demand in Morgantown and Huntington.',
    notes: [
      'Low prices and taxes make it easy to clear DSCR.',
      'Morgantown (WVU) and Huntington (Marshall) have strong student rental demand.',
      'Smaller loan amounts are common. Many of our lenders go down to $100K.',
    ],
  },
  wisconsin: {
    metros: ['Milwaukee', 'Madison', 'Green Bay', 'Kenosha', 'Appleton'],
    market: 'Milwaukee duplexes are a classic DSCR property, Madison has very low vacancy, and Wisconsin Dells and Door County support vacation rentals.',
    notes: [
      'Property taxes are on the higher side. Use the actual bill in your DSCR math.',
      'Milwaukee’s upper/lower duplexes let two rents cover one payment.',
      'Wisconsin Dells, Door County and the northern lakes support seasonal short-term rentals, with state licensing and local rules.',
    ],
  },
  wyoming: {
    metros: ['Cheyenne', 'Casper', 'Laramie', 'Gillette', 'Jackson'],
    market: 'Wyoming offers affordable long-term rentals in Cheyenne, Casper and Laramie, and high-end vacation-rental demand in Jackson Hole.',
    notes: [
      'There’s no state income tax, and property taxes are low, which helps DSCR.',
      'Jackson and Teton County limit short-term rentals to specific zones.',
      'Laramie has steady University of Wyoming rental demand.',
    ],
  },
}
