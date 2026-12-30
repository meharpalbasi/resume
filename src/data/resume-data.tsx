import { ConsultlyLogo, ParabolLogo } from "@/images/logos";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/icons";

export const RESUME_DATA = {
  name: "Meharpal Basi",
  initials: "MB",
  location: "London, England",
  locationLink: "https://www.google.co.uk/maps/place/London",
  about:
    "Data analyst building analytics products and modern data pipelines.",
  summary:
    "Data analyst transitioning into data engineering, with hands-on projects across dbt, FastAPI, Next.js, Terraform, and Spark. I build data products that turn raw operational data into reliable, user-facing insight.",
  avatarUrl: "https://avatars.githubusercontent.com/meharpalbasi",
  personalWebsiteUrl: "https://www.meharpalbasi.com",
  contact: {
    email: "meharpalbasi45@gmail.com",
    tel: "",
    social: [
      {
        name: "GitHub",
        url: "https://github.com/meharpalbasi",
        icon: GitHubIcon,
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/meharpal-basi/",
        icon: LinkedInIcon,
      },

    ],
  },
  education: [
    {
      school: "University of Warwick",
      degree: "Bachelor's Degree in Economics",
      start: "2018",
      end: "2021",
    },
  ],
  work: [
    {
      company: "LHV Bank",
      link: "https://lhv.com",
      badges: ["London"],
      title: "Data Analyst",
      logo: ConsultlyLogo,
      start: "2023",
      end: null,
      description:
        "Banking Services Data Analyst. Technologies: Python, SQL, Power BI, Tableau, AWS Cloud",
    },
    {
      company: "Penta Group",
      link: "https://pentagroup.co/careers",
      badges: ["London"],
      title: "Insights Analyst",
      logo: ParabolLogo,
      start: "2021",
      end: "2023",
      description:
        "Created and Presented impactful client reports. Technologies: SQL, Databases",
    },
  ],
  skills: [
    "Python",
    "SQL",
    "dbt",
    "Terraform",
    "Spark",
    "React/Next.js/Remix",
    "Power BI",
    "Tableau",
    "Metabase",
    "AWS Cloud",
  ],
  projects: [
    {
      title: "UK AI Jobs",
      techStack: ["Next.js", "TypeScript", "PostgreSQL", "LLM enrichment"],
      description:
        "A UK job board for AI, ML and LLM roles. Collects from job boards and company career pages every six hours, classifies each role with an LLM, and sells a paid tier.",
      link: {
        label: "ukaijobs.co.uk",
        href: "https://ukaijobs.co.uk",
      },
    },
    {
      title: "Closing 5",
      techStack: ["Python", "Next.js", "RAPM", "Data pipelines"],
      description:
        "Ten seasons of NBA lineup analytics, built on possessions reconstructed from play-by-play. Its impact metric, IPM, had the lowest error in all 17 held-out tests.",
      link: {
        label: "closingfive.com",
        href: "https://closingfive.com",
      },
    },
    {
      title: "Field Theory",
      techStack: ["Python", "Polars", "DuckDB", "FastAPI", "Next.js"],
      description:
        "NFL analytics for every season since 1999: EPA, win probability, player WAR, team ratings, season simulations, and game predictions with a public backtest.",
      link: {
        label: "fieldtheorystats.com",
        href: "https://fieldtheorystats.com",
      },
    },
    {
      title: "FPL Analyst",
      techStack: ["Next.js", "Python", "dbt", "DuckDB", "Cloudflare"],
      description:
        "Fantasy Premier League analytics: expected points, squad analysis and price predictions. A dbt pipeline runs twice a day, and forecasts are graded in public.",
      link: {
        label: "fplanaly.st",
        href: "https://fplanaly.st",
      },
    },
    {
      title: "UK Data Jobs",
      techStack: ["Next.js", "TypeScript"],
      description:
        "A UK job board focused on data analyst, analytics engineer, data engineer, and data science roles.",
      link: {
        label: "ukdatajobs.com",
        href: "https://ukdatajobs.com",
      },
    },
    {
      title: "Liverpool FC Analytics",
      techStack: ["Python", "R", "Web scraping"],
      description:
        "A match data pipeline that scrapes, models and charts every Liverpool game, from expected threat to pass networks, for posting on X.",
      link: {
        label: "x.com/LFCAnalytic",
        href: "https://x.com/LFCAnalytic",
      },
    },
    {
      title: "Londonle",
      techStack: ["Swift", "SwiftUI", "TfL Open Data"],
      description:
        "Five daily puzzles about London for iPhone, new every midnight and the same for everyone. In pre-release.",
      link: {
        label: "londonle.meharpalbasi.com",
        href: "https://londonle.meharpalbasi.com",
      },
    },
    {
      title: "Jetstream",
      techStack: ["iOS", "Live flight data"],
      description:
        "A focus app for iPhone and iPad that plays a generated airport tower frequency over lo-fi, with a radar of the live traffic. In pre-release.",
      link: {
        label: "meharpalbasi.github.io",
        href: "https://meharpalbasi.github.io/jetstream-app/",
      },
    },
    {
      title: "NFL Interception Model",
      techStack: ["Python", "scikit-learn", "XGBoost"],
      description:
        "Models expected interceptions from NFL play-by-play data with logistic regression, random forest and XGBoost, compared by Brier score.",
      link: {
        label: "github.com",
        href: "https://github.com/meharpalbasi/interception_modelling",
      },
    },
    {
      title: "NFL Rushing Yards Over Expected",
      techStack: ["Python", "XGBoost"],
      description:
        "Estimates expected rushing yards from NFL play-by-play data to find the running backs who beat them.",
      link: {
        label: "github.com",
        href: "https://github.com/meharpalbasi/rushyardsoverexpected",
      },
    },
    {
      title: "NFL Kicking Over Expected",
      techStack: ["Python", "Random Forest"],
      description:
        "Measures field-goal difficulty and ranks kickers against it with a random forest model. P.S. It's Chris Boswell.",
      link: {
        label: "github.com",
        href: "https://github.com/meharpalbasi/Kicking-Over-Expected",
      },
    },
    {
      title: "FBref Data Pipeline",
      techStack: ["Python", "Airflow", "PostgreSQL"],
      description:
        "Scrapes, combines and cleans FBref data for the top five leagues and loads it into Postgres on a schedule.",
      link: {
        label: "github.com",
        href: "https://github.com/meharpalbasi/Football_Reference_Scraper_And_Cleaner",
      },
    },
    {
      title: "Portfolio Analysis",
      techStack: ["Python", "Streamlit"],
      description:
        "Compares a personal portfolio with the S&P 500 through risk and return analysis.",
      link: {
        label: "github.com",
        href: "https://github.com/meharpalbasi/Portfolio-Analysis",
      },
    },
    {
      title: "meharpalbasi.com",
      techStack: ["Next.js", "Notion API", "Cloudflare"],
      description:
        "My personal website, with notes written in Notion.",
      link: {
        label: "meharpalbasi.com",
        href: "https://www.meharpalbasi.com",
      },
    },
  ],
} as const;
