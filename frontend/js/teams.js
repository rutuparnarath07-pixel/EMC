const TEAM_MEMBERS_DATA = [
  {
    id: 1,
    name: "Mr. Chinmay Tripathy",
    role: "Chief Executive Officer",
    department: "Leadership",
    photo: "assets/images/uniform/team/Chinmay-Tripathy.jpg",
    bio: "Mr. Chinmay Tripathy is an Environmental Engineer with over 22 years of experience in the water sector, with significant national and international exposure. He holds a B.Tech in Civil Engineering and an M.Tech in Environmental Engineering.\n\nHe has collaborated extensively with the Government of India, various State Governments, and bilateral agencies on JICA- and ADB-assisted projects. His professional journey includes associations with leading international consulting firms such as Tokyo Engineering Consultants, Tetra Tech, and Egis. Since the inception of WATCO, Government of Odisha, he has been closely associated with the organization and has played a key role in the landmark <strong>24×7 Drink from Tap Mission</strong>.\n\nMr. Tripathy is a member of the International Water Association (IWA) and the Indian Water Works Association (IWWA), and serves as a Governing Board Member of the Odisha Urban Academy as a sectoral expert. He has also participated in several international exposure programs in water and wastewater management across Japan, Israel, Europe, and Singapore.",
    focusAreas: [
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/></svg>`, label: "Sustainable Infrastructure" },
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z"/></svg>`, label: "Water & Sanitation" },
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 012-2h2a2 2 0 012 2v6a2 2 0 01-2 2h-2a2 2 0 01-2-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>`, label: "Strategic Planning" },
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>`, label: "People-Centric Development" }
    ],
    quote: "When people come first and meaningful impact leads the way, the numbers follow.",
    socials: { linkedin: "#", email: "info@ecometrix.co.in", website: "#" }
  },
  {
    id: 2,
    name: "Mr. Sanjeev Kumar Das",
    role: "Mentor-in-Chief",
    department: "Leadership",
    photo: "assets/images/uniform/team/Sanjeev-Kumar-Das.jpg",
    bio: "Mr. Sanjeev Kumar Das is a Public Health Engineer with over three decades of experience in drinking water supply, wastewater management, and sanitation sectors. He holds a B.Sc. in Civil Engineering, an M.Sc. in Sanitary Engineering from UNESCO-IHE Delft, the Netherlands, and an M.Tech in Environmental Engineering from VNIT, Nagpur.\n\nHis professional expertise spans design engineering, planning, project management, procurement, contract administration, and institutional development. He served with the Public Health Engineering Organisation (PHEO), Government of Odisha, for more than 20 years before joining IL&FS.\n\nAs Vice President at IL&FS, he played a pivotal role in implementing several large-scale infrastructure projects, including the SCADA-enabled automated 100 MLD water supply system for the IOCL Refinery Project at Paradip (BOOT mode) and the World Bank–assisted 24×7 Water Supply Project in Jharkhand.",
    focusAreas: [
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5m0 0h2m0 0h2m-4-4h4m-4-4h4m-4-4h4m-8 8H7m0-4h2m-2-4h2"/></svg>`, label: "Project Delivery" },
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>`, label: "Operations" }
    ],
    quote: "Excellence in execution is our benchmark.",
    socials: { linkedin: "#", email: "info@ecometrix.co.in" }
  },
  {
    id: 3,
    name: "Mr. Gopesh Shrivastava",
    role: "Director",
    department: "Leadership",
    photo: "assets/images/uniform/team/Gopesh-Shrivastava.jpg",
    bio: "Mr. Gopesh Shrivastava is a Civil Engineer with an M.Tech in Construction Management. He brings over 25 years of experience in the government sector with PHED, Government of Madhya Pradesh, followed by more than 15 years of consulting experience.\n\nOver a distinguished career spanning four decades, he has served in key roles with Smart City Thiruvananthapuram Ltd. and on JICA-assisted projects with the Governments of Karnataka and Odisha. He has led diverse urban infrastructure projects funded by ADB, DANIDA, the European Union, and KfW.\n\nHis areas of expertise include urban drinking water supply, sewerage, drainage, solid waste management, watershed management, water body conservation, flood management, and urban infrastructure development.",
    focusAreas: [
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/></svg>`, label: "GIS Mapping" },
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>`, label: "Web Dashboards" }
    ],
    quote: "Spatial data turns complex urban problems into clear decisions.",
    socials: { linkedin: "#" }
  },
  {
    id: 4,
    name: "Mr. Swagat Satpathy",
    role: "Vice President, Business Operations",
    department: "Leadership",
    photo: "assets/images/uniform/team/Swagat-Satpathy.jpg",
    bio: "Mr. Swagat Satpathy is an experienced management professional with over two decades of leadership experience in strategic planning, business development, and organizational growth. An MBA by qualification, he has consistently driven value creation through well-structured business strategies and innovation-led initiatives.\n\nHis career spans diverse management roles across multiple domains, providing him with a broad industry perspective and deep insights into optimizing business operations. He has worked with reputed organizations such as Kuoni, Tetra Tech, and L&T, and has collaborated extensively with government bodies and bilateral agencies including JICA and the World Bank.\n\nKnown for his collaborative leadership style and global outlook, he excels in cross-functional coordination, complex problem-solving, and strategic execution. He is an active member of the International Water Association (IWA) and the Indian Water Works Association (IWWA).",
    focusAreas: [
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5m0 0h2m0 0h2m-4-4h4m-4-4h4m-4-4h4m-8 8H7m0-4h2m-2-4h2"/></svg>`, label: "City Master Plans" },
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/></svg>`, label: "Resilience" }
    ],
    quote: "Designing cities that thrive for future generations.",
    socials: { linkedin: "#" }
  },
  {
    id: 5,
    name: "Mr. Ashok Tarai",
    role: "Vice President, Engineering",
    department: "Engineering",
    photo: "assets/images/uniform/team/Asok-Tarai.jpg",
    bio: "Mr. Ashok Tarai holds an M.Tech in Water Resources Engineering from IIT Delhi, an M.Tech in Environmental Engineering from BPUT, and a B.Tech in Agricultural Engineering from OUAT. With over two decades of professional experience, he has worked across both government and private engineering consulting organizations.\n\nHis expertise includes hydraulic modelling, design and construction supervision of water supply networks, sewerage and drainage systems, watershed analysis, flood modelling, quality monitoring, and project management. As a Hydraulic Expert and Team Leader, he has successfully led international-funded projects supported by the World Bank, ADB, Australian Aid, and GIZ.\n\nThrough project engagements across India and overseas—including Bangladesh, Qatar, Denmark, Nepal, and the UK—he has demonstrated strong capabilities in handling technically complex assignments. He is an active member of the Indian Water Resources Society (IWRS) and has been a key technical leader at EMC since joining in 2020.",
    focusAreas: [
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.6 9h16.8M3.6 15h16.8M12 3a15.3 15.3 0 014 9 15.3 15.3 0 01-4 9 15.3 15.3 0 01-4-9 15.3 15.3 0 014-9z"/></svg>`, label: "Environmental Assessment" },
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"/></svg>`, label: "Social Safeguards" }
    ],
    quote: "Protecting ecosystems while building infrastructure.",
    socials: { linkedin: "#" }
  },
  {
    id: 7,
    name: "Mr. Ajaya Kumar Sahoo",
    role: "Chief General Manager, GIS & IT",
    department: "Telecom",
    photo: "assets/images/uniform/team/Ajay-Kumar-Sahoo_GIS.jpg",
    bio: "Mr. Ajaya Kumar Sahoo is a PhD scholar in Geology with an MBA in IT and a Postgraduate Diploma in GIS and Remote Sensing. He brings over two decades of experience in strategic planning, consulting, business development, project management, and client engagement.\n\nHe has completed advanced certifications in Essential Marketing and Strategic Management from IBMI, Berlin; Design Thinking from Stanford University, USA; and additional certifications in market research, quality systems, and project management.\n\nMr. Sahoo has worked extensively with over 200 municipal bodies across more than 20 Indian states. His expertise includes geospatial solutions, utility application management, API integration, AI/ML applications, and enterprise-level client solutions. He has also executed overseas projects in the USA, UK, and the Middle East.",
    focusAreas: [
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>`, label: "Contract Management" },
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`, label: "On-time Delivery" }
    ],
    quote: "Quality and compliance from concept to commissioning.",
    socials: { linkedin: "#" }
  },
  {
    id: 8,
    name: "Mr. Mrunmaya Tripathy",
    role: "Head, Operations & Partnerships",
    department: "Telecom",
    photo: "",
    bio: "",
    focusAreas: [
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>`, label: "Contract Management" },
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`, label: "On-time Delivery" }
    ],
    quote: "Quality and compliance from concept to commissioning.",
    socials: { linkedin: "#" }
  },
  {
    id: 9,
    name: "Mr. Ajaya Kumar Sahoo",
    role: "Senior General Manager, Finance & Accounts",
    department: "Finance & Accounts",
    photo: "assets/images/uniform/team/Ajaya-Sahoo_FA.jpg",
    bio: "Mr. Ajaya Kumar Sahoo is a Chartered Accountant, Cost Accountant, and Company Secretary with over three decades of experience in financial management and accounting. His expertise extends to internal and statutory auditing, policy framework development, regulatory compliance, and generating management information systems for strategic decision-making.\n\nHe has served in leadership positions such as Head (Finance & Accounts) at JSL Stainless Ltd., Senior General Manager (Finance) at Enzen Global Solutions Pvt. Ltd., and CFO-cum-Company Secretary at Brahmani River Pellets Ltd. He has managed finances for large-scale operations, including franchise distribution, manufacturing, and infrastructure projects. He has also worked with WESCO and IDCO in senior positions during his career.",
    focusAreas: [
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>`, label: "Contract Management" },
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`, label: "On-time Delivery" }
    ],
    quote: "Quality and compliance from concept to commissioning.",
    socials: { linkedin: "#" }
  },
  {
    id: 8,
    name: "Mr. Bhaskar Samanta",
    role: "Senior General Manager, Engineering",
    department: "Engineering",
    photo: "assets/images/uniform/team/Bhaskar-Samanta.jpg",
    bio: "Mr. Bhaskar Samanta is a Civil Engineer with a BE in Civil Engineering and an M.Tech in Environmental Engineering. He brings over two decades of professional experience across Odisha, Madhya Pradesh, Chhattisgarh, Delhi, Gujarat, and West Bengal.\n\nHe has held key roles in JICA-assisted OISIP projects and has worked with organizations such as IPE Global, Tata Consulting Engineers Ltd., and STUP Consultants Pvt. Ltd. His responsibilities have included construction supervision, design review, drawing coordination, and project cost estimation.\n\nHe is an expert in water supply, sewerage, and drainage projects and is recognized for his ability to manage complex engineering assignments while delivering quality outcomes within defined timelines.",
    focusAreas: [
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>`, label: "Contract Management" },
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`, label: "On-time Delivery" }
    ],
    quote: "Quality and compliance from concept to commissioning.",
    socials: { linkedin: "#" }
  },
    {
    id: 13,
    name: "Mr. Prasanta Panda",
    role: "General Manager, Commercials & Business Development",
    department: "Finance & BD",
    photo: "assets/images/uniform/team/Prasant-Panda.jpg",
    bio: "Mr. Prasanta Panda is a finance and accounts professional with an MBA in Finance and a B.Com. (Accounting Hons.). He has more than 15 years of rich experience in financial management, budgeting, revenue projections, and tax management, ensuring compliance with statutory laws and regulations while mitigating financial risks. He has also successfully completed the Advanced GST Certification from ICMAI.\n\nProficient in reviewing and analyzing financial data, he excels in preparing financial reports and interpreting complex financial information for strategic decision-making, along with liaising with clients, funding agencies, and stakeholders. Previously, he worked with EGIS India, Tetra Tech India, and JICA-assisted OISIP, where he orchestrated several project accounts, which armed him with a robust skill set in the finance sector. He has been a key member of EMC since its inception and has played a pivotal role in shaping the company’s financial strategy within the organization.",
    focusAreas: [
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>`, label: "Contract Management" },
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`, label: "On-time Delivery" }
    ],
    quote: "Quality and compliance from concept to commissioning.",
    socials: { linkedin: "#" }
  },
    {
    id: 14,
    name: "Mr. Tarun Dubey",
    role: "General Manager, Design Engineering",
    department: "Engineering",
    photo: "assets/images/uniform/team/Tarun-Dubey.jpg",
    bio: "Mr. Tarun Dubey holds a BE in Civil Engineering and has a distinguished career of more than 13 years in water and wastewater, covering hydraulic design of water distribution networks, sewer network design, design of various components of water supply and sewerage systems, cost estimation, water audit, detailed project report preparation, and project management. He has been working with EMC since 2019.\n\nHe has worked with organizations like Reliance Industries Ltd. and State Governments of Uttar Pradesh, Chhattisgarh, Madhya Pradesh, and Odisha, and has spearheaded projects on water supply schemes, city sewer networks, underground drainage systems, flood water management, and more.\n\nHis software skills, ranging from WaterGEMS, SewerGEMS, MicroStation, InRoads, and ArcGIS to AutoCAD, have made him a seasoned engineering professional, delivering high-quality engineering solutions while effectively managing project timelines and resources. In his nearly four-year tenure at EMC, he has successfully delivered a number of technically complex projects as a technical lead member.",
    focusAreas: [
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>`, label: "Contract Management" },
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`, label: "On-time Delivery" }
    ],
    quote: "Quality and compliance from concept to commissioning.",
    socials: { linkedin: "#" }
  },
    {
    id: 11,
    name: "Mr.K Vigneswar Rao",
    role: "General Manager, Design Engineering",
    department: "Engineering",
    photo: "assets/images/uniform/team/K-Vigneswar-Rao.jpg",
    bio: "Mr. K. Vigneswar Rao holds an M.Tech from IIT Roorkee and a B.Tech in Civil Engineering, with over 16 years of experience in hydraulic design for bulk water supply, sewerage, stormwater drainage, and irrigation systems across Karnataka, Telangana, Maharashtra, Gujarat, and Odisha.\n\nHe has previously worked with leading organizations such as Tata Projects, L&T Construction, and IL&FS. Since joining EMC in 2019, he has been a key technical resource, contributing significantly to project delivery and regional expansion.\n\nHe has extensive experience in project management covering feasibility studies, execution, stakeholder coordination, and resource management. He has played a major role in expanding EMC’s footprint in southern India and currently heads the Hyderabad office.",
    focusAreas: [
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>`, label: "Contract Management" },
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`, label: "On-time Delivery" }
    ],
    quote: "Quality and compliance from concept to commissioning.",
    socials: { linkedin: "#" }
  },
  {
    id: 12,
    name: "Mr.Satyaranjan Jati",
    role: "General Manager, Engineering",
    department: "Engineering",
    photo: "assets/images/uniform/team/Satyanarayan-Jati.jpg",
    bio: "Mr. Satyaranjan Jati is a Civil Engineering professional with over two decades of experience in executing and supervising road, industrial, pipeline, and infrastructure projects across India. He holds an AMIE in Civil Engineering along with a Diploma in Civil Engineering.\n\nHe has extensive experience in structural works including major and minor bridges, steel bridges, underpass structures (VUP & PUP), culverts, industrial structures for power and fertilizer plants, intake wells, and cross-country pipelines. His expertise also includes projects involving well foundations, pile foundations, retaining structures, prestressing works, and steel structure erection.",
    focusAreas: [
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>`, label: "Contract Management" },
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`, label: "On-time Delivery" }
    ],
    quote: "Quality and compliance from concept to commissioning.",
    socials: { linkedin: "#" }
  },

  {
    id: 15,
    name: "Mr. ANVD Manikya Kumar",
    role: "General Manager, GIS",
    department: "GIS",
    photo: "assets/images/uniform/team/AVND.jpg",
    bio: "Mr. Manikya Kumar heads the GIS practice at Ecometrix Consultants Pvt. Ltd. and brings over 28 years of experience in Geographic Information Systems (GIS), Remote Sensing, urban planning, infrastructure development, utility mapping, and geospatial technologies. He has successfully delivered and managed projects across India and internationally for government agencies, private organizations, and multilateral institutions including the World Bank, Asian Development Bank (ADB), and the European Union.\n\nHis expertise spans geospatial database development, drone and LiDAR mapping, environmental planning, transportation master planning, utility asset management, and digital transformation initiatives. Having held leadership positions with organizations such as Egis India, Mott MacDonald, Cyient, and CyberTech, he brings extensive experience in managing multidisciplinary teams and large-scale infrastructure projects.\n\nA certified PMP® and PRINCE2 Practitioner, Mr. Kumar holds an M.Tech in Geo-Informatics & Surveying Technology and an M.Sc. in Geology. He continues to drive innovation in geospatial solutions and strengthen Ecometrix’s capabilities in delivering data-driven infrastructure and development projects.",
    focusAreas: [
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>`, label: "Contract Management" },
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`, label: "On-time Delivery" }
    ],
    quote: "Quality and compliance from concept to commissioning.",
    socials: { linkedin: "#" }
  },
    {
    id: 17,
    name: "Mr. Shyamal Kishore Das",
    role: "Deputy General Manager, Communications & Outreach",
    department: "Corporate Communication",
    photo: "assets/images/uniform/team/Shyamal-Kishore.jpg",
    bio: "Mr. Shyamal Kishore Das is a communication and public relations professional with over 25 years of experience spanning the development sector, corporate organizations, mass media, and social media across India.\n\nHe has strong expertise in social sector programs including WASH, child rights, disability inclusion, health, nutrition, and humanitarian response. His career includes associations with WATCO (Government of Odisha), JICA-supported OISIP, UNICEF, IPE Global, Save the Children, Handicap International, ActionAid, Indian Red Cross Society, and ETV Network.\n\nWith fluency in multiple languages, he brings strengths in organizational branding, IEC development, media management, communication strategy formulation, content creation, policy advocacy, and campaign and event management.",
    focusAreas: [
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>`, label: "Contract Management" },
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`, label: "On-time Delivery" }
    ],
    quote: "Quality and compliance from concept to commissioning.",
    socials: { linkedin: "#" }
  },
  {
    id: 18,
    name: "Mr. Satyanarayan Mishra",
    role: "Deputy General Manager, Engineering",
    department: "Engineering",
    photo: "assets/images/uniform/team/Satyanarayan-Sir.jpg",
    bio: "Mr. Satyanarayan Mishra holds a BE in Civil Engineering and has over 21 years of professional experience, excelling in various facets of construction and infrastructure development. From building construction to roads, water supply, sewerage, and water body rejuvenation, his expertise spans a wide spectrum.\n\nHis ability to manage projects of diverse scales and complexities, including quantity surveying, documentation, supervision, monitoring, bill and estimate preparation, and AutoCAD drawing preparation, makes him a key team member of EMC.\n\nBefore joining EMC, he worked with NALCO, PGCIL, and the SCB Medical (R&B) Section, Cuttack.",
    focusAreas: [
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>`, label: "Contract Management" },
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`, label: "On-time Delivery" }
    ],
    quote: "Quality and compliance from concept to commissioning.",
    socials: { linkedin: "#" }
  },
  {
    id: 22,
    name: "Ms. Ananyaa Patnaik",
    role: "Chief Manager, Human Resources",
    department: "Human Resources",
    photo: "assets/images/uniform/team/Ananya-Patnaik-1.jpg",
    bio: "Ms. Ananyaa Patnaik is a Human Resources Management professional with over a decade of experience in talent acquisition, employee assessment, interview coordination, and onboarding processes.\n\nShe brings strong foundations in education management and client engagement from her earlier roles at NIFD and KIIT University. Known for her professionalism, discretion, and organizational skills, she plays a key role in employee engagement, retention strategies, and internal administration.\n\nShe is also actively involved in planning and coordinating corporate events at EMC and has been closely associated with the organization since its inception, contributing significantly to the development and structuring of the company’s human resource systems.",
    focusAreas: [
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>`, label: "Contract Management" },
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`, label: "On-time Delivery" }
    ],
    quote: "Quality and compliance from concept to commissioning.",
    socials: { linkedin: "#" }
  },

  {
    id: 29,
    name: "Ms. Rupinder Kaur",
    role: "Principal Urban Planner",
    department: "Urban Planning",
    photo: "assets/images/uniform/team/Rupinder-Kaur-1.jpg",
    bio: "Ms. Rupinder Kaur is a dedicated Economist – Urban and Regional Planner with over 10 years of experience in spatial planning, land management, and urban development. She holds a Master’s degree in Regional Planning from the School of Planning and Architecture, New Delhi, and has contributed extensively to Central Govt. projects, including JnNURM, City Development Plans and GIS-based Master Plans under the AMRUT Scheme for various cities of Uttar Pradesh, Punjab, Uttarakhand, Arunachal Pradesh, and Maharashtra.\n\nShe has also gained valuable experience in preparing Transit-Oriented Development (TOD) plans for RRTS stations under the Regional Rapid Transit System (RRTS) Project of the Govt. of India. Ms. Kaur has worked as a Consultant with the Ministry of Housing & Urban Affairs, Govt. of India, and with leading planning firms such as DDF Consultants and Tandon Urban Solutions. She has led projects focused on zoning regulations, TOD, TDR mechanisms, and site selection for land acquisition, and has contributed to international assignments in the WASH sector in Countries of the African continent under World Bank funded projects.\n\nHer core expertise lies in preparing master plans, drafting development control regulations, coordinating with State Planning Authorities, and formulating strategic land-use interventions, making her a Technical Advisor across both Govt. and Consultancy sectors. In addition, she brings strong experience as a Technical Proposal Writer for high-impact projects of the World Bank and the Govt. of India, where she contributes to designing and executing urban development strategies that promote sustainable and inclusive growth. Passionate about creating data-driven, resilient cities, Ms. Kaur continues to play a pivotal role in shaping urban development across diverse geographies.",
    focusAreas: [
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>`, label: "Contract Management" },
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`, label: "On-time Delivery" }
    ],
    quote: "Quality and compliance from concept to commissioning.",
    socials: { linkedin: "#" }
  },
  {
    id: 30,
    name: "Ms. Leena Sahoo",
    role: "Principal Urban Planner",
    department: "Urban Planning",
    photo: "assets/images/uniform/team/Leena-Sahoo-2.jpg",
    bio: "A seasoned urban planner and architect, Leena Sahoo brings over a decade of diverse experience in urban governance, regional planning, and sustainable development. With an academic foundation that includes a Bachelor’s in Architecture and Master’s in Planning, she is currently pursuing her PhD in Public Administration from Utkal University.\n\nShe is a Partner at T.S. Consultancy and has contributed significantly to multiple high-impact projects including the LEZ planning around Lingaraj Temple and the Tourism Master Plan for Chilika Lake under ICZMP. Leena’s professional tenure includes consultancy roles with organizations like IPE Global, Voyants Solutions as well as a faculty position at OUTR (former CET), Bhubaneswar.\n\nA member of the Institute of Town Planners, India (ITPI) and the Council of Architecture, Leena excels in stakeholder engagement, regulatory compliance, and spatial planning. Her passion for peri-urbanism and sustainable urban strategies is reflected in her research, workshops, and numerous national and international conference presentations.",
    focusAreas: [
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>`, label: "Contract Management" },
      { icon: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`, label: "On-time Delivery" }
    ],
    quote: "Quality and compliance from concept to commissioning.",
    socials: { linkedin: "#" }
  },
];

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('teamsGridContainer');
  if (!container) return;

  renderTeamsGrid(TEAM_MEMBERS_DATA, container);
  setupFilterAndSearch(container);
});

function renderTeamsGrid(data, container) {
  if (data.length === 0) {
    container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 40px 0;">No team members found.</p>';
    return;
  }

  // Team EMC page (grid par "tm-grid") ki apni tm- classes hain (css/team-emc.css);
  // purana teams.html pehle wali team- classes (css/teams.css) hi use karta hai.
  const cls = container.classList.contains('tm-grid')
    ? { card: 'tm-card', wrap: 'tm-photo-wrap', photo: 'tm-photo', name: 'tm-name', role: 'tm-role', dept: 'tm-dept-badge' }
    : { card: 'team-card', wrap: 'team-photo-wrap', photo: 'team-photo', name: 'team-name', role: 'team-role', dept: 'team-dept-badge' };

  container.innerHTML = data.map(member => `
    <div class="${cls.card}" data-id="${member.id}">
      <div class="${cls.wrap}">
        <img src="${member.photo}" alt="${member.name}" class="${cls.photo}">
      </div>
      <h3 class="${cls.name}">${member.name}</h3>
      <div class="${cls.role}">${member.role}</div>
      <div class="${cls.dept}">${member.department}</div>
    </div>
  `).join('');

  container.querySelectorAll('.' + cls.card).forEach(card => {
    card.addEventListener('click', () => {
      const id = parseInt(card.getAttribute('data-id'));
      const member = TEAM_MEMBERS_DATA.find(m => m.id === id);
      if (member) openTeamModal(member);
    });
  });
}

function setupFilterAndSearch(container) {
  const filterBtns = document.querySelectorAll('.teams-filter-btn');
  const searchInput = document.getElementById('teamsSearchInput');

  let currentCategory = 'All';
  let searchQuery = '';

  function filterData() {
    let result = TEAM_MEMBERS_DATA;
    if (currentCategory !== 'All') {
      result = result.filter(m => m.department === currentCategory);
    }
    if (searchQuery) {
      result = result.filter(m =>
        m.name.toLowerCase().includes(searchQuery) ||
        m.role.toLowerCase().includes(searchQuery) ||
        m.department.toLowerCase().includes(searchQuery)
      );
    }
    renderTeamsGrid(result, container);
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.getAttribute('data-category');
      filterData();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      filterData();
    });
  }
}

function openTeamModal(member) {
  const modalHtml = `
    <div class="modal-team-content">
      <div class="modal-team-left">
        <img src="${member.photo}" alt="${member.name}" class="modal-team-avatar">
        <h3 class="modal-team-name">${member.name}</h3>
        <div class="modal-team-role">${member.role}</div>
        <div class="modal-team-dept">Ecometrix Consultants Pvt. Ltd.</div>
        <div class="modal-team-socials">
          <a href="#" class="social-icon" style="background:#0077b5; color:#fff;" title="LinkedIn">
            <svg fill="currentColor" viewBox="0 0 24 24" style="width:14px;height:14px;"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.78a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24z"/></svg>
          </a>
          <a href="mailto:${member.socials.email}" class="social-icon" style="background:var(--primary-green); color:#fff;" title="Email">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" style="width:14px;height:14px;"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
          </a>
        </div>
      </div>
      <div class="modal-team-right">
        <div style="font-size:0.95rem; font-weight:700; color:var(--primary-green); text-transform:uppercase; margin-bottom:8px;"></br></div>
        ${member.bio.split('\n\n').map(p => `<p class="modal-team-bio">${p}</p>`).join('')}
      </div>
    </div>
  `;

  window.emcModal.open(modalHtml);
}
