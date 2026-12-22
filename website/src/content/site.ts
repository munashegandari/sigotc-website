// Every fact on the site lives here and comes from the SIGOTC company profile (2026)
// or the client's brand list. Anything not in those documents is marked TO CONFIRM
// in a comment and listed in HANDOVER.md.

export const company = {
  name: "SIGOTC Industrial Zambia Limited",
  short: "SIGOTC Industrial",
  tagline: "Your local link to global industry.",
  address: ["14129 Kafue Road", "Lusaka, Zambia"],
  email: "sales@sigotc-industrial.co.zm",
  phones: [
    { label: "+260 761 728 867", tel: "+260761728867" },
    { label: "+260 97 826 9129", tel: "+260978269129" },
  ],
  web: "www.sigotc-industrial.co.zm",
};

export type Stop = {
  id: string; // anchor on the home page
  slug: string; // inner page
  still: string; // poster and close-up name in /public/stills
  rail: string; // short label on the rail
  scene: string; // name shown under the model
  icon: string;
  label?: string;
  title: string;
  text: string;
  day: boolean;
  link: { href: string; text: string };
  page: {
    title: string;
    standfirst: string;
    sections: { h: string; p: string[] }[];
  };
};

export const stops: Stop[] = [
  {
    id: "makers", slug: "manufacturers", still: "factory", rail: "Makers", scene: "Manufacturer’s floor", icon: "i-factory",
    title: "It starts with the maker",
    text: "We source industrial components from leading global manufacturers, from automation and instrumentation parts to heavy-duty yellow equipment spares.",
    day: true, link: { href: "/stops/manufacturers/", text: "Brands and products" },
    page: {
      title: "The manufacturers",
      standfirst: "We source and deliver industrial components from leading global manufacturers, from automation and instrumentation components to heavy-duty yellow equipment parts.",
      sections: [
        { h: "Automation, electronics and instrumentation", p: ["Components for automation, control and instrumentation.", "Endress+Hauser, Siemens, IFM, Pepperl + Fuchs, Schneider, ABB, Fluke, Weidmüller and Schmersal."] },
        { h: "Trucks", p: ["Genuine and aftermarket commercial vehicle parts.", "Genuine IVECO, Mercedes, ZF, Sachs, Wabco, Knorr, Donaldson, Mann+Hummel and Osram."] },
        { h: "IT equipment", p: ["Technology for business operations.", "HP, Cisco, Zebra, Brother, Samsung, Motorola, Ubiquiti and Logitech."] },
        { h: "Motors, gearboxes and drives", p: ["Power transmission solutions from SEW Eurodrive."] },
        { h: "Pumps, hydraulics and compressors", p: ["Pumps for a range of applications from Grundfos and Steimel. Hydraulic and pneumatic systems and components from Bosch Rexroth. Air compression solutions from Atlas Copco."] },
        { h: "Can’t find your brand?", p: ["Just ask us. Our brand list alone runs to more than 2,000 manufacturers."] },
      ],
    },
  },
  {
    id: "consolidation", slug: "consolidation", still: "consolidation", rail: "One order", scene: "Consolidation", icon: "i-boxes",
    label: "Stop 02 / Consolidation", title: "Many makers, one order",
    text: "Combine requirements across manufacturers in one order. We bring parts from several suppliers together into one consignment.",
    day: true, link: { href: "/stops/consolidation/", text: "How we source" },
    page: {
      title: "One order, many makers",
      standfirst: "SIGOTC Industrial combines Sigma’s industrial supply expertise with OTC International’s trading and procurement capabilities, so one supplier can cover many brands.",
      sections: [
        { h: "One supplier, multiple brands", p: ["Combine requirements across manufacturers in one order, instead of managing a supplier for every brand."] },
        { h: "Consolidated shipments", p: ["We bring orders from multiple suppliers into one consignment."] },
        { h: "European sourcing network", p: ["Access manufacturers and suppliers across Europe through Sigma Enterprises, established in 1984 and based in Kent, United Kingdom."] },
        { h: "Hard-to-find spare parts", p: ["We source parts for older and specialist equipment."] },
        { h: "Technical sourcing support", p: ["Get help identifying parts by specification or application. Specialist engineers and technicians in the group are available for technical advice when you need it."] },
      ],
    },
  },
  {
    id: "lusaka", slug: "lusaka", still: "lusaka", rail: "Lusaka", scene: "14129 Kafue Road", icon: "i-office",
    label: "Stop 03 / Lusaka", title: "Kafue Road, Lusaka",
    text: "Our Lusaka team takes your sourcing enquiries, coordinates delivery and follows up on every order, with decades of group procurement experience behind it.",
    day: true, link: { href: "/stops/lusaka/", text: "Our Lusaka office" },
    page: {
      title: "Our Lusaka office",
      standfirst: "SIGOTC Industrial Zambia Limited is Sigma Enterprises’ local arm, set up to better support Zambia’s mining and industrial customers.",
      sections: [
        { h: "Local support in Zambia", p: ["Work with a Lusaka-based team for enquiries and follow-up. From 14129 Kafue Road we support local sourcing enquiries, coordinate delivery and follow up on orders."] },
        { h: "On time and in full", p: ["Our operations team oversees procurement, warehousing and distribution of industrial spares across Zambia, and manages supplier relationships so clients receive their orders on time and in full."] },
        { h: "The group behind us", p: ["Through Sigma Enterprises and OTC International we draw on experienced engineers, procurement specialists and logistics experts."] },
      ],
    },
  },
  {
    id: "workshop", slug: "delivery", still: "workshop", rail: "To site", scene: "Mine workshop", icon: "i-gear",
    label: "Stop 04 / Delivery to site", title: "Delivered to your site",
    text: "We coordinate delivery to your operation: a mine, a contractor’s yard or a farm. Spares for older and specialist machines included.",
    day: false, link: { href: "/stops/delivery/", text: "Our divisions" },
    page: {
      title: "Delivery to site",
      standfirst: "We coordinate delivery to your operation, and our specialised divisions know the machines that are waiting for the part.",
      sections: [
        { h: "Mining and equipment", p: ["We source parts and consumables for both open-pit and underground mines. Our scope covers mobile plant, instrumentation, electrical components, tools, welding consumables, generating sets, bearings and belts."] },
        { h: "Contractor’s plant", p: ["We source spares for civil engineering equipment, including earthmoving machinery, trucks, cranes and forklifts. We can also source generators, lighting towers, used plant and test equipment."] },
        { h: "Agricultural plant", p: ["Our team sources spares for tractors, ploughs, combines, balers, trailers and other agricultural equipment. Our international dealer network also provides technical advice."] },
        { h: "Specialist drivetrain: ZF sourcing support", p: ["We can source pump distribution gearboxes, swing gearboxes, travel drives and travel-drive gearboxes, GFA/GPT units, torque converters and Newton Meters."] },
      ],
    },
  },
  {
    id: "mine", slug: "mining", still: "pit", rail: "Mine", scene: "Open-pit copper mine", icon: "i-pit",
    label: "Stop 05 / Back at work", title: "Back in production",
    text: "That is the point of every order: keeping your operation running. The group has a long history of trading with Zambia’s mining sector.",
    day: false, link: { href: "/stops/mining/", text: "Mining experience" },
    page: {
      title: "Back in production",
      standfirst: "Our vision is to be Zambia’s preferred and most reliable industrial spares procurement partner, helping clients maintain operational continuity and efficiency.",
      sections: [
        { h: "Zambian mining experience", p: ["Draw on the group’s long history of trading with the sector. Our managing director has worked in Zambia’s mining sector since 2019, visiting mines and processing companies in Lusaka, the Copperbelt and North-Western Province on behalf of Sigma Enterprises."] },
        { h: "Selected mining customers of the group", p: ["FQM Trident Limited (First Quantum, Kalumbila), Kansanshi Mining Plc (First Quantum, Zambia), Mopani Copper Mines, CNMC Luanshya Copper Mines (Luanshya) and Konkola Copper Mines (Chingola).", "These customer relationships are held within the SIGOTC Industrial Zambia Limited group of companies."] },
      ],
    },
  },
];

export const products = [
  {
    key: "control", tab: "Control", icon: "i-chip",
    items: [
      { h: "Automation, electronics and instrumentation", p: "Components for automation, control and instrumentation.", brands: "Endress+Hauser, Siemens, IFM, Pepperl + Fuchs, Schneider, ABB, Fluke, Weidmüller, Schmersal" },
      { h: "IT equipment", p: "Technology for business operations.", brands: "HP, Cisco, Zebra, Brother, Samsung, Motorola, Ubiquiti, Logitech" },
    ],
  },
  {
    key: "motion", tab: "Motion", icon: "i-gear",
    items: [
      { h: "Motors, gearboxes and drives", p: "Power transmission solutions.", brands: "SEW Eurodrive" },
      { h: "Trucks", p: "Genuine and aftermarket commercial vehicle parts.", brands: "Genuine IVECO, Mercedes, ZF, Sachs, Wabco, Knorr, Donaldson, Mann+Hummel, Osram" },
    ],
  },
  {
    key: "flow", tab: "Flow", icon: "i-drop",
    items: [
      { h: "Pumps", p: "Pumps for a range of applications.", brands: "Grundfos, Steimel" },
      { h: "Hydraulics and pneumatics", p: "Hydraulic and pneumatic systems and components.", brands: "Bosch Rexroth" },
      { h: "Compressors", p: "Air compression solutions.", brands: "Atlas Copco" },
    ],
  },
];

export const divisions = [
  { h: "Mining and equipment", photo: "mining", alt: "Excavator loading a haul truck", p: "Parts and consumables for open-pit and underground mines: mobile plant, instrumentation, electrical components, tools, welding consumables, generating sets, bearings and belts." },
  { h: "Contractor’s plant", photo: "contractors", alt: "Excavator and skid-steer loader on a site", p: "Spares for earthmoving machinery, trucks, cranes and forklifts, plus generators, lighting towers, used plant and test equipment." },
  { h: "Agricultural plant", photo: "agriculture", alt: "Tractor with a plough", p: "Spares for tractors, ploughs, combines, balers and trailers, with technical advice from our international dealer network." },
  { h: "ZF drivetrain sourcing", photo: "drives", alt: "Industrial gearbox", p: "Pump distribution and swing gearboxes, travel drives, GFA/GPT units, torque converters and Newton Meters." },
];

export const values = [
  { h: "Reliability", p: "We deliver on our promises so clients can depend on us." },
  { h: "Expertise", p: "We use our industry knowledge to find the right solutions." },
  { h: "Integrity", p: "We conduct our business with honesty and transparency." },
  { h: "Efficiency", p: "We optimise procurement and logistics to save clients time and money." },
  { h: "Partnership", p: "We work closely with clients to meet their procurement needs." },
];

export const customers = [
  { name: "FQM Trident Limited", where: "First Quantum · Kalumbila" },
  { name: "Kansanshi Mining Plc", where: "First Quantum · Zambia" },
  { name: "Mopani Copper Mines", where: "Zambia" },
  { name: "CNMC Luanshya Copper Mines", where: "Luanshya, Zambia" },
  { name: "Konkola Copper Mines (KCM)", where: "Chingola, Zambia" },
];

export const team = [
  { name: "Mandikudza Sithole", role: "Managing Director", bio: ["Mandikudza has worked in Zambia’s mining sector since 2019, visiting mines and processing companies in Lusaka, the Copperbelt and North-Western Province on behalf of Sigma Enterprises. He served as Managing Director of OTC Zimbabwe and ADC Capital Group, and as Operations Director of Kudu Creek in Zimbabwe, and has more than two decades of experience running businesses.", "With a background in electrical engineering, he moved into technical sales at Philips Zimbabwe as a Sales Engineer and Technical Account Manager. He holds a Bachelor’s degree in Business Administration, majoring in Marketing."] },
  { name: "Tim Morgan", role: "Director", bio: ["Tim has more than two decades of supply chain management experience. He spent more than a decade in procurement and supply chain management in Zambia before moving to the United Kingdom, where he worked in international trading and procurement with Sigma Enterprises.", "He is now Managing Director of Sigma Enterprises UK and holds a Master of Business Administration (MBA)."] },
  { name: "Ndinawe Nalwamba", role: "Operations Manager", bio: ["Ndinawe has more than a decade of customer service experience, including roles in construction and hospitality. She oversees day-to-day operations, including procurement, warehousing and distribution of industrial spares across Zambia.", "Drawing on her background in logistics and supply chain management, she streamlines processes and manages supplier relationships so clients receive their orders on time and in full."] },
  { name: "Blessing Chapepa", role: "Sales, Agricultural Division", bio: ["Blessing has worked across Zambia’s agricultural sector for the past decade, supporting farmers throughout the country. He leads the Agricultural Division and works with international suppliers to source genuine and reliable parts for tractors, combines, implements and other agricultural machinery.", "He helps farmers and agribusinesses minimise downtime and improve productivity."] },
];
