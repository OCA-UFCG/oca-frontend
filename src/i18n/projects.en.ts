import type { IPlatform, IProject } from "@/utils/projects";

// Textos em inglês dos projetos de src/utils/projects.ts, por slug.
// INTENTIONAL: arquivo à parte, e não um campo `en` em cada projeto, para que
// edições no conteúdo em português (períodos, parágrafos) não conflitem com a
// tradução. O que faltar aqui aparece em português (ver getProjects).
// ponytail: tradução feita pela equipe de desenvolvimento; revisar com a Jéssica.

type PlatformText = Partial<
  Pick<IPlatform, "name" | "title" | "intro" | "summary" | "about" | "cta">
>;

export type ProjectText = Partial<
  Pick<IProject, "name" | "title" | "short" | "menu" | "summary" | "about">
> & { platform?: PlatformText };

export const STATUS_EN: Record<string, string> = {
  "Em andamento": "Ongoing",
  Concluído: "Completed",
};

// "2025 – atualmente" vira "2025 – present"; o resto do período é só número.
export const PERIOD_PRESENT_EN: [string, string] = ["atualmente", "present"];

export const PROJECTS_EN: Record<string, ProjectText> = {
  "data-nordeste": {
    summary:
      "Data Nordeste brings together official data on the municipalities of Northeast Brazil, the Semi-arid region, the Caatinga and Sudene's area of operation. The platform makes indicators easier to consult and supports research, assessments and public policy planning.",
    about: [
      "The Data Nordeste project aims to develop a platform that brings together socioeconomic, environmental and territorial data to support planning and regional development policies. The initiative seeks to make it easier to access information from different official sources on the municipalities of Northeast Brazil, the Semi-arid region, the Caatinga and the area of operation of Sudene.",
      "Co-created by OCA/UFCG and the Superintendency for the Development of the Northeast (Sudene), the project covers the organization and processing of databases, the construction of interactive dashboards and data stories, and the generation of custom reports on the territories and topics selected by users.",
      "OCA leads the technical and scientific development, including the structuring of the platform and the curation of information. The work also involves evaluating the user experience, improving the tools and training Sudene's team to update content and manage the platform.",
      "Aimed at public managers, researchers and society, the project seeks to strengthen the capacity to produce assessments, plan actions and monitor public policies, contributing to evidence-based decisions.",
    ],
    platform: {
      title: "Discover Data Nordeste",
      intro:
        "Discover Data Nordeste, the platform developed within the project.",
      summary:
        "A platform that brings together data from official sources on Northeast Brazil, the Semi-arid region, the Caatinga and Sudene's area of operation. Explore information on population, economy, education, health, environment and other topics to support research, planning and public policy.",
      about: [
        "Data Nordeste is a platform that brings together strategic data on all municipalities in Northeast Brazil, the Semi-arid region, the Caatinga and the area of operation of Sudene. By centralizing information from official sources, the platform broadens access to knowledge about these territories and supports research, assessments, territorial planning, public policy design and decision-making.",
        "The platform provides information on demographics, health, education, economy, infrastructure and sanitation, social development, water security and the environment, among other topics.",
        "This content is presented mainly through interactive dashboards, bulletins and data stories. The dashboards let users explore indicators, follow how they change over time and compare states, municipalities and other territorial units. The bulletins summarize relevant information, while the data stories combine data, context and interpretation to make regional dynamics easier to understand.",
        "One of the platform's main tools is the generation of custom municipal reports. By selecting a municipality and the topics of interest, users get an overview of the chosen territory in a single document. The report is produced automatically from the data available in Data Nordeste for that municipality, according to the selected topics.",
        "Besides consulting the information on the platform, users can download the available data to use in their own analyses, research and planning activities.",
        "Developed by OCA/UFCG and co-created with Sudene, Data Nordeste broadens access to strategic information on the region's municipalities and territories, contributing to knowledge production, planning and evidence-based decision-making.",
      ],
      cta: "Visit the platform to learn more.",
    },
  },
  sedes: {
    name: "Strategic System on Desertification and Drought",
    summary:
      "SEDES brings together data on drought, vegetation cover and land degradation in Brazil. With its Monitoring, Communication and Prioritization modules, the platform makes it possible to track indicators, generate territorial reports and identify priority areas for intervention.",
    about: [
      "The SEDES project structures the development of a public information system to support the implementation of Brazil's National Policy to Combat Desertification and Mitigate the Effects of Drought. Its purpose is to provide a technical basis for identifying territorial priorities and guiding actions related to desertification, land degradation and drought in Brazil.",
      "The initiative is led by the Ministry of the Environment and Climate Change (MMA), through its Department to Combat Desertification and Mitigate the Effects of Drought (DCDE), with technical, scientific and technological development by OCA/UFCG. Its construction involves an inter-institutional working group that helps discuss criteria, set priorities and align the solutions with the needs of public administration.",
      "The work includes integrating official datasets produced by different institutions, structuring indicators and implementing multi-criteria analysis methods for territorial prioritization. These activities underpin the development of the Monitoring, Prioritization and Communication modules, including the generation of custom reports.",
      "Coordination among the institutions seeks to establish shared references for analysing the territories and to broaden the use of evidence in public planning. As a result, the project aims to consolidate an information infrastructure that supports assessments and decisions about where and how to direct actions to address these challenges.",
    ],
    platform: {
      title: "Discover SEDES",
      intro: "Discover SEDES, the platform developed within the project.",
      summary:
        "A digital platform that brings together data on drought, vegetation cover, land degradation and desertification for every municipality in Brazil.",
      about: [
        "The Strategic System on Desertification and Drought (SEDES) is a platform that brings together data and tools to support the monitoring of desertification, land degradation and the effects of drought in Brazil. By making official information and analysis easier to access, it supports territorial planning, public policy design and decision-making.",
        "The platform is organized into three areas: Monitoring, Prioritization and Communication. In Monitoring, users can consult information on climate, drought, vegetation, land use and land cover, soil carbon, degradation and socioeconomic conditions, making it possible to understand the conditions of each territory and follow changes over time.",
        "In Prioritization, users can combine criteria, set the weight of each one and compare municipalities. The results are shown on maps, making it possible to identify priority areas according to the chosen parameters, test different scenarios and support the definition of public actions. In Communication, users can generate custom municipal reports, selecting the topics of interest and gathering the information in a single PDF document.",
        "Data can be consulted for different territorial units, depending on the availability of each indicator: Brazil, regions, states, municipalities, the Semi-arid region, Areas Susceptible to Desertification and their surroundings, and the Brazilian biomes. Each module lists the sources and the periods available.",
        "An initiative of the Ministry of the Environment and Climate Change (MMA), developed by OCA/UFCG, SEDES incorporates contributions from institutions that produce and use data on these topics, bringing its tools closer to the needs of those working to understand and manage the territories.",
      ],
      cta: "Explore the platform.",
    },
  },
  atlas: {
    name: "Atlas of Areas Susceptible to Desertification",
    menu: "Atlas (ASDs)",
    title: "Atlas of Areas Susceptible to Desertification in Brazil",
    summary:
      "The Atlas brings together maps and analyses on the Areas Susceptible to Desertification in Brazil. By presenting information on climate, soils, biodiversity and population, the publication helps to understand the conditions of these territories and to guide actions against desertification.",
    about: [
      "The project aims to update the Atlas of Areas Susceptible to Desertification in Brazil, originally published in 2007, incorporating new data and methodological advances to understand the environmental, climatic and socioeconomic changes in these territories. The goal is to provide a reference base for territorial planning and public policy design.",
      "Coordinated by OCA/UFCG, the work is part of the technical cooperation with the Food and Agriculture Organization of the United Nations (FAO), under project TCP/BRA/4001, in coordination with the Ministry of the Environment and Climate Change (MMA).",
      "The work involves gathering and organizing data, producing maps and carrying out comparative analyses with the 2007 edition. It includes updating the delimitation of areas susceptible to desertification, following the technical references of INPE/Cemaden and MMA, and analysing their environmental and socioeconomic conditions. It also considers the presence of traditional peoples and communities, their vulnerabilities and the contributions of their knowledge and practices to living with the Semi-arid climate.",
      "Planned outputs include the methodological report, thematic reports, databases and the consolidated Atlas in Portuguese and English, in digital and print formats. A publicly accessible platform will make the information available, broadening its use in research, assessments and actions to combat desertification.",
    ],
    platform: {
      title: "Discover the ASD Atlas",
      intro: "Discover the platform developed within the project.",
      summary:
        "A technical and scientific publication that organizes maps, analyses and information on the Areas Susceptible to Desertification (ASDs) in Brazil, supporting public policy and decision-making.",
      about: [
        "The Atlas of Areas Susceptible to Desertification presents environmental and socioeconomic data on the areas susceptible to desertification in Brazil. By organizing information on these territories, it broadens access to knowledge and supports research, assessments, territorial planning and public policy design.",
        "The aim is to offer an integrated view of the environmental and social conditions of these areas, helping to understand the links between land degradation, drought and people's living conditions. This approach takes into account both the characteristics of the ecosystems and the social and economic dynamics of the territories.",
        "Its construction involves dialogue with institutions, organizations and social movements, bringing scientific knowledge closer to local experiences and needs. This participatory process helps identify relevant information and guide how the content is organized, taking into account different perspectives on the challenges faced in these areas.",
        "Developed by OCA/UFCG in partnership with the Ministry of the Environment and Climate Change (MMA) and the Food and Agriculture Organization of the United Nations (FAO), the Atlas seeks to provide a knowledge base to guide actions to prevent and combat desertification, conserve ecosystems and improve people's living conditions.",
      ],
      cta: "Explore the Atlas and learn more about these territories.",
    },
  },
  "pab-brasil": {
    summary:
      "The project contributed to the preparation of the Brazilian Action Plan to Combat Desertification and Mitigate the Effects of Drought (PAB-Brasil). Built with the participation of different sectors of society, the plan guides actions to combat desertification and reduce the impacts of drought.",
    about: [
      "The Brazilian Action Plan to Combat Desertification and Mitigate the Effects of Drought (PAB-Brasil) guides policies and actions to address desertification, land degradation and the effects of drought in the country.",
      "In the preparation of the 2nd PAB-Brasil, OCA was responsible for organizing the database for the climatic, environmental, demographic and socioeconomic assessment and for the technical and scientific coordination of the participatory process, together with the Department to Combat Desertification and Mitigate the Effects of Drought of the Ministry of the Environment and Climate Change (DCDE/MMA).",
      "The assessment brought together information to understand the conditions of the territories and support the definition of priorities. It was discussed in ten state seminars, four regional seminars and one national seminar, where public institutions, researchers, communities and social organizations helped validate the maps and build the proposals.",
      "The plan brings together 27 institutions and includes 38 strategic objectives, 186 actions and 152 monitoring indicators. By connecting scientific evidence, local knowledge and social participation, the work provides input to guide public action and track progress in combating desertification and the effects of drought.",
    ],
  },
  "floresta-em-pe": {
    name: "Standing Forest, Fair Income Project",
    menu: "Standing Forest, Fair Income",
    summary:
      "The project structures and makes available information on the carbon market in the Caatinga through the Caativar platform. The initiative seeks to support decisions on carbon projects that reconcile the conservation of native vegetation with income generation in the territories.",
    about: [
      "The Standing Forest, Fair Income project aims to develop an initiative to support the quantification, monitoring and certification of carbon credits in the Caatinga, combining scientific research, technology and participatory governance. It seeks to produce information and tools that contribute to the conservation and restoration of native vegetation, taking into account the socioeconomic inclusion of family farmers, Indigenous peoples, quilombola communities and agrarian reform settlers.",
      "Its scope includes implementing models to estimate carbon stocks in above-ground biomass, roots and soil, calibrated with field data and remote sensing.",
      "The work plans to combine satellite imagery and community records to monitor changes in vegetation cover and carbon stocks, with validation in demonstration areas.",
      "Technological development includes structuring databases, auditable area registration mechanisms and Monitoring, Reporting and Verification (MRV) tools. These steps seek to ensure the traceability of information and provide technical support for verification and certification processes, taking into account the requirements of certifiers and the relationship between communities and credit buyers.",
      "Community participation is part of the project's development and validation. Training workshops, guidance materials, usability tests and the construction of a governance model with representation of communities and partner institutions are planned. The input gathered in these activities will guide the improvement of the solutions developed.",
      "Planned outputs include the prototype and operational version of the platform, carbon estimation models, monitoring and evaluation reports and training activities. The project seeks to expand technical capacity to assess carbon initiatives in the Caatinga and to support public policies on conservation, combating desertification and climate change.",
      "Developed by OCA/UFCG with funding from the Superintendency for the Development of the Northeast (Sudene), the project gave rise to Caativar — Caatinga: Valorização, Autonomia e Renda (Caatinga: Value, Autonomy and Income).",
    ],
    platform: {
      title: "Discover Caativar",
      intro: "Discover Caativar, the platform developed within the project.",
      summary:
        "The Caativar Platform (Caatinga: Value, Autonomy and Income) is an initiative that provides data, maps and knowledge about the territories of the Caatinga, focusing on understanding the carbon market and its relationship with the biome.",
      about: [
        "Caativar (Caatinga: Value, Autonomy and Income) is a platform that provides data, maps and knowledge about the territories of the Caatinga, focusing on understanding the carbon market and its relationship with the biome. By bringing together scientific information, territorial characteristics and community rights, the platform helps communities, public managers, researchers and investors assess opportunities, recognize risks and take part in informed decisions.",
        "The platform presents environmental and socioeconomic information that helps to understand the conditions of the territories and how they relate to the development of carbon projects.",
        "It also provides content on how this market works, the rights of local populations, forms of financing, carbon measurement and opportunities for territorial development.",
        "This content is presented through maps, territorial summaries, a booklet and thematic notebooks. The maps let users explore information on the Caatinga and its territories, while the explanatory materials bring together concepts, context and guidance to make the topic, and what it means for those who live and work in the biome, easier to understand.",
        "One of the platform's main tools is the territorial summary. By selecting a territory, users get an overview of its environmental and socioeconomic characteristics, including carbon-related estimates. This information provides an initial basis for understanding local specificities and supporting analyses.",
        "The platform also provides information on events and spaces for dialogue with institutions, organizations and social movements. These activities bring technical knowledge closer to local experiences and needs, contributing to a carbon market agenda that takes into account the rights, ways of life and participation of communities.",
        "Developed by OCA/UFCG with funding from Sudene, Caativar seeks to make knowledge about the carbon market accessible and useful for those who live in the Caatinga, offering elements to assess projects, negotiate on fairer terms and take part in decisions that may affect their territories.",
      ],
      cta: "Visit the platform to learn more.",
    },
  },
  "pae-pe": {
    summary:
      "PAE-PE 2026–2046 guides Pernambuco's planning and actions to combat desertification and the effects of drought over a 20-year horizon.",
    about: [
      "The Pernambuco State Action Plan to Combat Desertification and Mitigate the Effects of Drought (PAE-PE 2026–2046) guides the state's planning and action to address these challenges over a 20-year horizon.",
      "OCA carried out the assessment and the participatory update methodology for the plan, in coordination with Pernambuco's Department of Environment, Sustainability and Fernando de Noronha (SEMAS-PE), MMA, Sudene and the Brazilian Semi-arid Network (ASA).",
      "The work includes indicators of land degradation, drought and social vulnerability in Pernambuco's municipalities. This information helps to understand the differences between territories and to identify the areas and populations that require attention in public policy.",
      "The participatory process involves state and municipal managers, universities and social organizations, bringing the assessments closer to local experiences and needs. The plan sets out objectives, targets and monitoring indicators, as well as guidance materials for managers and government departments.",
      "With this contribution, OCA supports the planning of actions and the construction of tools to monitor their implementation, strengthening the links between scientific knowledge, social participation and public management.",
    ],
  },
  cisternas: {
    name: "Cisterns Project",
    menu: "Cisterns",
    short: "Cisterns",
    summary:
      "Participatory monitoring of the water stored in cisterns in the Brazilian Semi-arid region, combining research, technology and local knowledge to support water security and the development of public policies.",
    about: [
      "The project Strengthening Evidence-Based Policies to Combat Desertification through Local Engagement and Traditional Knowledge in the Brazilian Semi-arid Region carries out participatory monitoring of the water stored in cisterns in five municipalities in Pernambuco and Paraíba. The initiative combines research, technology and community participation to produce information that helps to understand water availability and its management in the territories.",
      "The work involves young people from the communities, trained to act as local researchers. Their participation helps monitor the cisterns and produce data from the experience of those who use these reservoirs every day.",
      "By bringing monitoring tools and local knowledge together, the project seeks to understand how water is stored and used, taking into account the specificities of each community and their strategies for living with the Semi-arid climate.",
      "Developed by OCA/UFCG, with funding from Sudene and the collaboration of partner institutions and organizations, the project also strengthens the involvement of young people in research and in discussing the challenges of their territories.",
      "The knowledge produced seeks to support water security actions and to inform public policies that better meet people's needs.",
    ],
  },
};
