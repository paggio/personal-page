export const cvMeta = {
  name: "Mattia Pagetti",
  tagline: "Senior Data Engineer",
  email: "pagetti.mattia@gmail.com",
  phone: "+39 331 710 9356",
  linkedin: "mattia-pagetti-40891019b",
  github: "Paggio",
  location: "Milano, IT",
  birthplace: "Sondrio (SO), Italy",
  dob: "21/02/1994",
  website: "paggio.github.io/personal-page",
  profile:
    "Data engineer with seven years of building data platforms on **AWS** and **Azure**: from **Spark**/**Iceberg** lakehouses and **Airflow** pipelines to **Databricks** platforms landed inside locked-down, multi-account cloud estates. Physics engineer by training, platform engineer by habit: I like infrastructure that is reproducible, secure by default and pleasant to use.",
  now: "Building Databricks platforms on AWS @ Nearform",
};

export interface ExperienceEntry {
  title: string;
  company: string;
  logo: string;
  period: string;
  location: string;
  description: string[];
  tags: string[];
  current?: boolean;
  /** optional sub-roles (e.g. a promotion), each with its own bullets, shown after `description` */
  roles?: { title: string; bullets: string[] }[];
  /** short handle for the window title bar */
  id?: string;
}

export const experience: ExperienceEntry[] = [
  {
    title: "Senior Data Engineer",
    company: "Nearform",
    logo: "logos/nearform_logo.png",
    period: "03/2026 – Present",
    location: "Tramore, IE / Milano, IT",
    current: true,
    description: [
      "I help clients build modern, scalable **Databricks** platforms with solid CI/CD foundations: AI-ready from day one and shipped faster with AI-native developer tooling.",
      "For a UK healthcare provider I designed and built, end to end, a **Databricks on AWS** platform in **Terraform**: a customer-managed-VPC workspace per environment on a shared **Unity Catalog** metastore, back-end **PrivateLink** and Object-Locked audit logs, all deployed through **GitHub Actions** (OIDC, tflint, checkov).",
      "Authored the **AWS Landing Zone Accelerator** changes needed to run Databricks inside a locked-down, multi-account AWS organisation.",
    ],
    tags: ["Databricks", "Terraform", "Unity Catalog", "AWS LZA", "PrivateLink", "GitHub Actions", "DBT", "LangGraph"],
  },
  {
    title: "Senior Data Engineer ← Data Engineer",
    company: "TrueLayer",
    logo: "logos/truelayer_logo.png",
    period: "02/2022 – 01/2026",
    location: "London, UK / Milano, IT",
    description: [],
    roles: [
      {
        title: "Senior Data Engineer",
        bullets: [
          "Designed and implemented a new data platform from the ground up, integrating Aurora RDS, **Redshift**, **DBT**, S3, **ECS** and **Step Functions**: automated Aurora snapshots loaded into Redshift and modelled in DBT, improving scalability and data accessibility across teams. Owned ingestion, transformation and orchestration end to end on **terabyte-scale** production data.",
          "Built an internally maintained **Python** package to streamline data workflows and governance.",
          "Enabled engineers to query product databases directly through Redshift, reducing their dependency on centralised data teams.",
          "Experimented with **MCP** servers and clients exposing data tools for LLM-based natural-language querying of Redshift, deployed as Python microservices on **Kubernetes** to bridge AI-assisted data retrieval and production systems.",
        ],
      },
      {
        title: "Data Engineer",
        bullets: [
          "Built and maintained pipelines integrating microservice databases, Elasticsearch, third-party APIs and other sources into S3 (Parquet/**Iceberg**), using **Spark** on **EMR** to handle large volumes.",
          "Developed **Airflow** DAGs running on **Kubernetes** for reliable, automated orchestration.",
          "Supported company-wide analytics through **Athena**, letting analysts build and scale reporting in BI tools.",
          "Managed all AWS infrastructure with **Terraform**, for consistent and reproducible deployments.",
        ],
      },
    ],
    tags: ["Redshift", "DBT", "Python", "Spark", "EMR", "Airflow", "Iceberg", "Athena", "Kubernetes", "Terraform", "Step Functions", "MCP"],
  },
  {
    title: "Big Data Engineering Junior Specialist",
    company: "Illimity",
    logo: "logos/illimity_logo.png",
    period: "05/2020 – 02/2022",
    location: "Milano, IT",
    description: [
      "Developed and maintained Illimity's data streams on Azure with **Databricks**, **Data Factory**, **Delta Lake** and **MongoDB**, with all workflows managed through Azure DevOps.",
      "Integrated a **Spark** job consuming events from **Kafka**.",
    ],
    tags: ["Databricks", "Azure Data Factory", "Delta Lake", "MongoDB", "Kafka", "Azure DevOps"],
  },
  {
    title: "Doctoral Student",
    company: "Max Planck Institute for the Structure and Dynamics of Matter",
    id: "max_planck_mpsd",
    logo: "logos/max_planck.png",
    period: "09/2019 – 04/2020",
    location: "Hamburg, Germany",
    description: [
      "Theoretical and computational analysis of RIXS cross-sections, running advanced simulations of realistic condensed-matter systems.",
    ],
    tags: ["Python", "Scientific Computing", "RIXS"],
  },
];

export interface SkillGroup {
  category: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    category: "Data Platform",
    items: ["Spark", "Databricks", "DBT", "Airflow", "Trino", "Kafka", "Iceberg", "Delta Lake", "Python", "SQL"],
  },
  {
    category: "AI & Services",
    items: ["LangGraph", "LangChain", "MCP", "Bedrock", "RAG", "Phoenix / OTel", "FastAPI", "GraphQL", "SDD", "C# / .NET"],
  },
  {
    category: "Infra & DevOps",
    items: ["Terraform", "Kubernetes", "Helm", "Docker", "GitHub Actions", "Prometheus", "Grafana"],
  },
  {
    category: "AWS",
    items: ["PrivateLink", "KMS", "EMR", "Redshift", "Athena", "Glue", "S3", "ECS", "EKS", "Lambda", "Step Functions"],
  },
  {
    category: "Azure",
    items: ["Data Factory", "Data Lake", "Synapse", "Purview"],
  },
  {
    category: "Stores & Messaging",
    items: ["PostgreSQL", "MySQL", "MongoDB", "OpenSearch", "SQS", "RabbitMQ"],
  },
];

export interface Project {
  name: string;
  /** one-line pitch */
  tagline: string;
  url: string;
  description: string;
  highlights?: string[];
  tags: string[];
  featured?: boolean;
}

export const projects: Project[] = [
  {
    name: "agent-app-project",
    tagline: "A RAG chatbot built by AI coding agents, across four repos, held together by contracts",
    url: "https://github.com/Paggio/agent-app-project",
    featured: true,
    description:
      "The control repo of a production-shaped AI chatbot split across four repos: a **FastAPI** + **LangGraph** backend, a **React** client, **Terraform**/**Helm** infrastructure and a black-box eval harness. **Claude Code** agents build each repo; this repo owns what none of them can: the contracts between them, the cross-repo changes and the proof they work together.",
    highlights: [
      "**Contract first**: OpenAPI and event schemas are frozen at a commit before any agent builds, and each repo checks conformance in its own CI.",
      "**Agent lanes** as slash commands (/ship, /ship-correct, /realign): one PR per repo, a smoke suite on the joined stack, CI deploys the PR to AWS.",
      "**On AWS**: CloudFront to an internal ALB in front of **EKS**, RDS Postgres, **OpenSearch** retrieval, SQS call ingestion, **Bedrock** (Claude) as the model, **Phoenix** traces and evals.",
      "**20 ADRs** recording every decision and the cost it accepts.",
    ],
    tags: ["Claude Code", "LangGraph", "Bedrock", "RAG", "FastAPI", "EKS", "Terraform", "Helm", "Phoenix"],
  },
  {
    name: "mcp-multi-server-chatbot",
    tagline: "Talk to Redshift and Looker in plain language, through MCP",
    url: "https://github.com/Paggio/mcp-multi-server-chatbot",
    description:
      "A React chat UI over a **FastAPI** server acting as an **MCP** client, which lets the model call tools exposed by custom MCP servers for **Redshift** and **Looker**. The LLM is pluggable (Ollama, OpenAI, Claude); everything runs in Docker Compose.",
    tags: ["MCP", "FastAPI", "React", "Redshift", "Looker", "Docker"],
  },
  {
    name: "k8s-data-engineering-lab",
    tagline: "A data-engineering playground on a local Kubernetes cluster",
    url: "https://github.com/Paggio/k8s-data-engineering-lab",
    description:
      "One make target brings up a four-node **kind** cluster with the **Spark Operator** running PySpark jobs, a Spark History Server with persistent logs, **Trino** over Hive data, **dbt** jobs, and **Prometheus**/**Grafana** dashboards behind an NGINX ingress.",
    tags: ["Kubernetes", "Spark", "Trino", "dbt", "Prometheus", "Grafana"],
  },
  {
    name: "redshift-service",
    tagline: "GraphQL and HTTP APIs over analytics data in Redshift",
    url: "https://github.com/Paggio/redshift-service",
    description:
      "A **C#**/**.NET** backend that serves analytics data from Redshift/Postgres through **GraphQL** (HotChocolate) and REST, with Dapper repositories, data loaders joining payment metrics with CRM data, and xUnit integration tests against a migrated test database.",
    tags: ["C#", ".NET", "GraphQL", "Redshift", "Dapper", "xUnit"],
  },
];

export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  grade: string;
  note?: string;
}

export const education: EducationEntry[] = [
  {
    degree: "MSc Physics Engineering",
    institution: "Politecnico di Milano",
    period: "02/2017 – 04/2019",
    grade: "108/110",
    note: "Specialisation: Nanophysics & Nanotechnology",
  },
  {
    degree: "BSc Physics Engineering",
    institution: "Politecnico di Milano",
    period: "10/2013 – 02/2017",
    grade: "91/110",
  },
];

export interface Publication {
  title: string;
  institution: string;
  year: string;
  url: string;
}

export const publications: Publication[] = [
  {
    title:
      "Determining the Electron-Phonon Coupling in Superconducting Cuprates by Resonant Inelastic X-ray Scattering: Methods and Results on Nd₁₊ₓBa₂₋ₓCu₃O₇₋δ",
    institution: "Politecnico di Milano",
    year: "2019",
    url: "https://arxiv.org/abs/1906.01270",
  },
];
