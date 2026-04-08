export type Parish = {
  slug: string;
  name: string;
  state: "LA" | "TX";
  nameDisplay: string;
  seat: string;
  localContext: string;
};

export const parishes: Parish[] = [
  {
    slug: "orleans",
    name: "Orleans",
    state: "LA",
    nameDisplay: "Orleans Parish",
    seat: "New Orleans",
    localContext:
      "Orleans Parish is built on water. The Sewerage and Water Board of New Orleans operates one of the oldest and most complex urban wastewater systems in the country, with treatment facilities, drainage pumps, and a collection network that has to function below sea level. The city sits between the Mississippi River, Lake Pontchartrain, and miles of canals carved into the cypress swamp. Every lift station in the parish runs against a high water table, which means odor and FOG buildup show up faster here than in most cities. Hospitality is the dominant industry, and the back-of-house grease load from thousands of restaurants in the French Quarter, the Marigny, the Garden District, and Mid-City puts steady pressure on collection lines. The Louisiana Department of Environmental Quality (LDEQ) handles permitting and enforcement under the state's LPDES program. Sewper Rx is manufactured locally on Hayne Boulevard, so delivery to plants and lift stations across Orleans Parish runs on a short route.",
  },
  {
    slug: "jefferson",
    name: "Jefferson",
    state: "LA",
    nameDisplay: "Jefferson Parish",
    seat: "Gretna",
    localContext:
      "Jefferson Parish wraps around New Orleans on three sides and reaches all the way to Grand Isle on the Gulf. The parish operates separate East Bank and West Bank wastewater systems, both regulated by LDEQ. Population density is high in places like Metairie and Kenner, while the southern reaches of the parish are marsh, bayou, and fishing communities. That mix means a wastewater operator can be dealing with a high-volume suburban plant in the morning and a small lagoon serving a coastal community in the afternoon. Subsidence and saltwater intrusion are facts of life. Lift stations across the parish handle FOG loads from a dense restaurant industry, and the older portions of the collection system fight hydrogen sulfide corrosion year-round. Refining and petrochemical activity along the river adds an industrial wastewater layer on top of the municipal load.",
  },
  {
    slug: "st-tammany",
    name: "St. Tammany",
    state: "LA",
    nameDisplay: "St. Tammany Parish",
    seat: "Covington",
    localContext:
      "St. Tammany Parish sits on the north shore of Lake Pontchartrain and has been one of the fastest-growing parishes in Louisiana for two decades. New subdivisions in Covington, Mandeville, and Slidell have pushed wastewater infrastructure to the edge of its design capacity in places that were rural ten years ago. Many neighborhoods are served by smaller package plants and lagoon systems rather than a single municipal facility, which means dozens of operators across the parish are dealing with their own sludge and odor issues. The parish drains into Lake Pontchartrain, so LDEQ holds permits to a tight standard. Pine forest, wetlands, and the Bogue Falaya and Tchefuncte rivers shape what kind of treatment makes sense where. Bio-augmentation is a strong fit for the package plants and lagoons that serve growing communities here.",
  },
  {
    slug: "lafourche",
    name: "Lafourche",
    state: "LA",
    nameDisplay: "Lafourche Parish",
    seat: "Thibodaux",
    localContext:
      "Lafourche Parish runs from sugar cane country down to Port Fourchon on the Gulf. Bayou Lafourche cuts through the middle of the parish and serves as drinking water source and drainage corridor at the same time. The economy is built on three things: sugar processing, commercial seafood, and oilfield service work tied to Port Fourchon. Each of those industries puts a different kind of load on local wastewater systems. Sugar mills generate seasonal organic loads. Seafood processors create high-strength wastewater with strong odor potential. Oilfield service yards bring hydrocarbon contamination into the picture. Smaller communities like Galliano, Cut Off, and Larose run modest treatment facilities that benefit from bio-augmentation more than they benefit from new capital projects. LDEQ regulates the whole picture.",
  },
  {
    slug: "terrebonne",
    name: "Terrebonne",
    state: "LA",
    nameDisplay: "Terrebonne Parish",
    seat: "Houma",
    localContext:
      "Terrebonne Parish is consolidated city-parish government based in Houma. The parish covers more than 2,000 square miles, most of it marsh and open water. Houma itself is the population center and runs the largest wastewater operations in the parish, but smaller communities scattered across the bayous depend on local lift stations and lagoon systems. The economy leans heavily on offshore oil service, commercial seafood, and shipbuilding. Subsidence is severe, which complicates collection system design and makes existing infrastructure work harder than it should. LDEQ handles permits. Hurricane risk is constant, so any wastewater treatment approach that does not depend on grid power and complicated mechanical systems has an obvious advantage when storms knock things out for weeks at a time.",
  },
  {
    slug: "ascension",
    name: "Ascension",
    state: "LA",
    nameDisplay: "Ascension Parish",
    seat: "Donaldsonville",
    localContext:
      "Ascension Parish sits in the heart of the petrochemical corridor between Baton Rouge and New Orleans. Gonzales is the population center and Donaldsonville is the parish seat. The economy is dominated by chemical plants along the river, which brings significant industrial wastewater volume on top of the residential and commercial load from one of the fastest-growing parishes in the state. Ascension Consolidated Utilities and several smaller districts handle municipal wastewater. LDEQ regulates everyone. Lagoons are common in the rural parts of the parish, and the sugar cane and crawfish operations west of the river add seasonal organic loading that conventional treatment systems struggle with. Bio-augmentation pairs naturally with the lagoon-based systems serving these communities.",
  },
  {
    slug: "east-baton-rouge",
    name: "East Baton Rouge",
    state: "LA",
    nameDisplay: "East Baton Rouge Parish",
    seat: "Baton Rouge",
    localContext:
      "East Baton Rouge Parish includes the state capital and is home to the largest concentrated wastewater operations in Louisiana outside of New Orleans. The City-Parish government runs major treatment plants and a sprawling collection system that serves Baton Rouge, Baker, and Zachary. LSU's main campus, the state government complex, and a heavy refinery and chemical presence along the river all feed into the system. The collection network has been the subject of long-running consent decree work with EPA and LDEQ aimed at reducing sanitary sewer overflows. Lift stations across the parish carry significant FOG load from a dense restaurant economy and from the hospital and university food service operations. Hydrogen sulfide corrosion in the older clay and concrete portions of the system is a constant maintenance issue.",
  },
  {
    slug: "iberia",
    name: "Iberia",
    state: "LA",
    nameDisplay: "Iberia Parish",
    seat: "New Iberia",
    localContext:
      "Iberia Parish covers Cajun country south and west of Lafayette, with New Iberia as the seat. Sugar cane fields, rice farming, and crawfish ponds dominate the agricultural economy. The Port of Iberia supports oilfield service and fabrication work. Wastewater operations in the parish range from the New Iberia municipal plant to small package plants and lagoons serving rural communities and industrial sites. Bayou Teche runs through the parish and is both a cultural landmark and a discharge receiving body that LDEQ watches closely. Seasonal swings in agricultural processing put pressure on lagoon systems that were sized for steadier loads. Sewper Rx applied on a 30 to 180 day cycle handles those swings without forcing operators to rebuild capacity.",
  },
  {
    slug: "lafayette",
    name: "Lafayette",
    state: "LA",
    nameDisplay: "Lafayette Parish",
    seat: "Lafayette",
    localContext:
      "Lafayette Parish is the economic hub of Acadiana. Lafayette Utilities System (LUS) provides water and wastewater service to most of the city, while smaller districts handle outlying areas. The parish has one of the densest restaurant scenes in Louisiana, which means lift stations carry serious FOG load. The University of Louisiana at Lafayette, multiple hospitals, and a large oilfield service economy all contribute to wastewater volume. LDEQ regulates discharge. The Vermilion River receives most of the parish's treated effluent and is the subject of ongoing watershed work. Lagoon-based systems serving rural Lafayette Parish communities benefit from bio-augmentation as a way to defer capital projects and stay ahead of permit limits.",
  },
  {
    slug: "vermilion",
    name: "Vermilion",
    state: "LA",
    nameDisplay: "Vermilion Parish",
    seat: "Abbeville",
    localContext:
      "Vermilion Parish is rice country, crawfish country, and one of the largest seafood landing areas in Louisiana. Abbeville is the seat. The parish coastline is broken into marsh and bays, and the inland portion is flat farmland crossed by drainage canals. Wastewater systems serving small communities like Kaplan, Erath, Gueydan, and Maurice are typically lagoon-based, which is the kind of system Sewper Rx and LAGOON MASTER were built for. Seafood processing plants create high-strength wastewater with strong odor profiles, especially during shrimp and crawfish seasons. LDEQ enforces permits across the parish, and coastal restoration work tied to the state's master plan touches the southern reaches of Vermilion regularly.",
  },
  {
    slug: "calcasieu",
    name: "Calcasieu",
    state: "LA",
    nameDisplay: "Calcasieu Parish",
    seat: "Lake Charles",
    localContext:
      "Calcasieu Parish is built around Lake Charles and the Calcasieu River ship channel. The economy runs on petrochemical refining, LNG export terminals, and gaming. Industrial wastewater volume here is among the highest in the state, and several major facilities operate their own pretreatment systems before sending effluent to municipal plants or discharging under LDEQ permits. The City of Lake Charles and surrounding communities run wastewater systems that have absorbed major hurricane damage twice in recent years. Hurricane Laura and Delta both forced rebuilds and exposed weak points in collection systems and lift stations across the parish. Bio-augmentation is a low-infrastructure way to hold treatment performance steady while capital projects work through their long timelines.",
  },
  {
    slug: "tangipahoa",
    name: "Tangipahoa",
    state: "LA",
    nameDisplay: "Tangipahoa Parish",
    seat: "Amite City",
    localContext:
      "Tangipahoa Parish stretches from the Mississippi state line down to Lake Pontchartrain. Hammond and Ponchatoula are the population centers, and Southeastern Louisiana University in Hammond is a major institution. The parish is famous for strawberries and dairy, which means CAFO lagoons and food processing wastewater are part of the picture in a way that does not show up in most other Louisiana parishes. LDEQ regulates discharge into the Tangipahoa River and the lake. Smaller communities run package plants and lagoons that benefit from bio-augmentation for both odor and sludge management. Dairy operations across the parish need lagoon treatment that does not require constant operator attention.",
  },
  {
    slug: "jefferson-county-tx",
    name: "Jefferson",
    state: "TX",
    nameDisplay: "Jefferson County, Texas",
    seat: "Beaumont",
    localContext:
      "Jefferson County sits on the Gulf Coast in Southeast Texas, with Beaumont and Port Arthur as the population centers. The economy is dominated by petroleum refining and petrochemical manufacturing, including some of the largest refineries in North America. Industrial wastewater volume is enormous, and the Texas Commission on Environmental Quality (TCEQ) handles permitting through the TPDES program. Beaumont and Port Arthur both run substantial municipal wastewater systems that absorbed serious damage during Hurricane Harvey and again during winter storm events. Lift stations across the county carry FOG loads from a dense restaurant and hotel economy serving the refinery workforce. The county is part of our standard Southeast Texas delivery route for liquid Sewper Rx, so plants here can get bacteria delivered on the same kind of schedule we run in South Louisiana.",
  },
  {
    slug: "orange-county-tx",
    name: "Orange",
    state: "TX",
    nameDisplay: "Orange County, Texas",
    seat: "Orange",
    localContext:
      "Orange County sits at the Texas-Louisiana border on the Sabine River. The county economy mirrors Jefferson County to the west: refining, petrochemicals, and shipbuilding. The City of Orange runs the largest municipal wastewater operation in the county, with smaller systems in Bridge City, Vidor, and Pinehurst. TCEQ handles permits. Hurricane damage from Harvey, Laura, and Delta has forced repeated infrastructure recovery work, and lift stations along the lower Sabine fight saltwater intrusion and high water table problems on top of the usual FOG and H2S issues. The county is on our delivery route, and the short drive from New Orleans makes liquid Sewper Rx delivery practical even for the smaller systems.",
  },
  {
    slug: "harris-county-tx",
    name: "Harris",
    state: "TX",
    nameDisplay: "Harris County, Texas",
    seat: "Houston",
    localContext:
      "Harris County is the third-largest county in the United States by population, anchored by Houston. The wastewater landscape here is enormous and fragmented: the City of Houston operates dozens of treatment plants, and hundreds of municipal utility districts (MUDs) run smaller systems across the unincorporated parts of the county. TCEQ regulates everyone. The Houston Ship Channel concentrates one of the largest petrochemical complexes in the world, and industrial wastewater loads are massive. Hurricane Harvey exposed how vulnerable lift stations and treatment plants are to sustained flooding, and a lot of the recovery work is still going. Bio-augmentation fits well with the MUD-scale plants serving suburban Harris County, where operators are running small facilities without the staff or budget of a major utility.",
  },
];
