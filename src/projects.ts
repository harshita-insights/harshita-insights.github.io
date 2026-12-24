export type Frame = { src: string; title: string; alt: string; width: number; height: number }
export type Project = {
  id: string
  title: string
  category: string
  tool: string
  repo: string
  description: string
  objective: string
  approach: string[]
  findings: string[]
  outcome: string
  skills: string[]
  cover?: string
  frames?: Frame[]
  metrics?: [string, string][]
  evidence?: string
  extra?: { label: string; href: string }
}

const repo = 'https://github.com/harshita-insights/'
const frame = (file: string, title: string, alt: string, width: number, height: number): Frame => ({
  src: 'images/' + file + '.webp', title, alt, width, height,
})

export const projects: Project[] = [
  {
    id: 'airbnb',
    title: 'Global Airbnb Performance Dashboard',
    category: 'Hospitality analytics',
    tool: 'Power BI',
    repo: repo + 'Global-Airbnb-Performance-Dashboard',
    description: 'An interactive Power BI report on Airbnb supply, pricing, guest reviews, seasonality, and host trust across ten cities.',
    objective: 'Understand how Airbnb markets differ to inform expansion, pricing, customer satisfaction, and host trust decisions.',
    approach: [
      'Imported listing and review data through Power Query and connected two tables using a one-to-many relationship.',
      'Built reusable DAX measures and calculated columns for Pareto and running-total analysis.',
      'Used bookmarks and the Selection pane to switch between overall and detailed ratings views.',
      'Compared review frequency, city performance, seasonality, and host trust indicators.',
    ],
    metrics: [['279,712', 'Listings'], ['5,373,144', 'Reviews'], ['10', 'Cities'], ['144', 'Property types'], ['32', 'DAX measures'], ['4', 'Calculated columns'], ['3', 'Report pages']],
    evidence: 'The project README documents the dataset scale and findings below.',
    findings: [
      'Paris, New York City, and Sydney represented roughly 50% of listings and 48% of reviews.',
      '86.3% of reviewers left exactly one review. Unusually high activity from one reviewer was flagged for data-quality follow-up.',
      'Mexico City and Rio de Janeiro recorded the highest city ratings. Seasonal review peaks varied by city.',
      '66.9% of hosts were reported as both identity-verified and having a profile picture.',
    ],
    outcome: 'An interactive report brings marketplace, pricing, customer experience, and host trust indicators together for comparison.',
    skills: ['Power BI Desktop', 'Power Query', 'DAX', 'Data Modeling', 'KPI Development', 'Pareto Analysis', 'Data Visualization', 'Bookmarks', 'Business Intelligence', 'Data Storytelling'],
    cover: 'images/airbnb-01-overview.webp',
    frames: [
      frame('airbnb-01-overview', 'Listing and review overview', 'Airbnb Power BI overview with listing and review counts, activity over time, and geographic distribution.', 1011, 752),
      frame('airbnb-02-market-share-ratings-overall', 'Market share and overall ratings', 'Airbnb Power BI report comparing market share and overall ratings across cities.', 1030, 732),
      frame('airbnb-03-market-share-ratings-detailed', 'Detailed rating breakdown', 'Detailed Power BI comparison of review scores and rating subcategories by city.', 1021, 740),
      frame('airbnb-04-reviews-trust', 'Review behavior and host trust', 'Report page comparing reviewer frequency, seasonal patterns, and host verification indicators.', 996, 737),
    ],
  },
  {
    id: 'ev',
    title: 'Tata Power EV Infrastructure Analytics',
    category: 'Infrastructure analytics',
    tool: 'Excel',
    repo: repo + 'Tata-Power-ev-deshboard',
    description: 'A Bengaluru EV charging case study connecting demand, station utilization, customer behavior, and investment priorities.',
    objective: 'Evaluate charging network performance and identify areas that may need more capacity or further investment analysis.',
    approach: [
      'Business and Usage Overview compares charging demand, energy use, and revenue.',
      'Station Utilization and Operational Efficiency compares station load and district supply.',
      'Customer and Demand Behavior compares customer segments and charging habits.',
      'Financial Performance and Expansion Strategy assesses ROI, payback, and projected capacity needs.',
    ],
    evidence: 'The README describes an Excel-based workflow. The repository contains the HTML presentation and source CSVs. The preview is captured from the HTML dashboard.',
    findings: [
      'The dashboard identifies Indiranagar and Rajajinagar as major energy consumption areas and shows higher daytime demand.',
      'The mid-range customer segment was a major revenue contributor.',
      'The project’s ROI analysis highlighted HSR Layout as a candidate for expansion.',
      'Uniform plug counts and inconsistencies in expansion priority classifications limit interpretation.',
    ],
    outcome: 'Four web dashboard modules present operational, customer, financial, and expansion planning findings together.',
    skills: ['Microsoft Excel', 'Pivot Tables', 'Pivot Charts', 'Data Cleaning', 'Exploratory Data Analysis', 'KPI Design', 'Customer Segmentation', 'Operational Analytics', 'ROI Analysis', 'Dashboard Development', 'Business Reporting'],
    cover: 'images/ev-cover.webp',
    extra: { label: 'View Live Dashboard', href: 'https://harshita-insights.github.io/Tata-Power-ev-deshboard/' },
    frames: [
      frame('ev-overview', 'Station utilization and operational efficiency', 'Live EV dashboard section with station energy consumption and district utilization comparisons.', 1450, 1075),
      frame('ev-customers', 'Customer and demand behavior', 'Live EV dashboard section comparing energy use and revenue across customer segments.', 1450, 1075),
      frame('ev-financial', 'Financial performance and expansion', 'Live EV dashboard section showing ROI, payback, and infrastructure expansion comparisons.', 1450, 1075),
    ],
  },
  {
    id: 'retail',
    title: 'Retail Analytics SQL Case Study',
    category: 'Retail and customer analytics',
    tool: 'SQL',
    repo: repo + 'Retail-Analytic-SQL',
    description: 'A SQL case study on sales performance, repeat purchasing, and inventory risks across 5,000 cleaned transactions.',
    objective: 'Identify sales drivers, describe customer purchasing patterns, and flag inventory risks across a retail catalog.',
    approach: [
      'Removed two duplicate transactions, standardized date formats, and labeled missing customer locations.',
      'Joined sales to the product catalog and used catalog prices to calculate gross revenue.',
      'Applied joins, CTEs, aggregations, CASE expressions, and window functions to segment customers, rank products, and classify stock risk.',
    ],
    metrics: [['1,000', 'Customer profiles'], ['200', 'Products'], ['5,002', 'Raw sales records'], ['5,000', 'Distinct transactions'], ['12,325', 'Units sold'], ['$702,003.62', 'Cleaned gross revenue'], ['$140.40', 'Avg. transaction value'], ['989', 'Purchasing customers'], ['950', 'Repeat customers']],
    evidence: 'Figures recalculated from the repository CSVs using distinct transactions and catalog prices.',
    findings: [
      'Home & Kitchen led category revenue at $217,755.94.',
      'The mid-value segment included 559 customers. Of 989 purchasing customers, 950 made repeat purchases (96.06%).',
      'The stock-to-sales thresholds flagged 83 severely overstocked products and 14 at high risk of stockout.',
      'Dataset review identified and removed two duplicate sales rows.',
    ],
    outcome: 'The case study identifies revenue drivers, segments for customer engagement, and inventory priorities for further review.',
    skills: ['SQL', 'Data Cleaning', 'JOINs', 'Common Table Expressions', 'Window Functions', 'DENSE_RANK', 'CASE WHEN', 'GROUP BY', 'Customer Segmentation', 'Revenue Analysis', 'Inventory Analytics', 'Business Recommendations'],
    extra: { label: 'View Case Study', href: 'retail-case-study.pdf' },
  },
  {
    id: 'banking',
    title: 'Banking Account Management System',
    category: 'Financial transaction analysis',
    tool: 'Python',
    repo: repo + 'Banking-Account-Management-System',
    description: 'A Python banking simulation that turns account activity into transaction histories and descriptive statistics.',
    objective: 'Practice structured transaction handling and account-level reporting using a menu-driven financial simulation.',
    approach: [
      'Modeled savings and current accounts with data classes and automatic account numbers.',
      'Implemented deposits, withdrawals, transfers, transaction histories, balance checks, and custom exceptions.',
      'Saved account data in a local file and demonstrated the workflow in a Jupyter notebook.',
    ],
    findings: [
      'The account summary reports total deposits and withdrawals, count, average, largest amount, and standard deviation. NumPy computes statistics on transaction amounts.',
      'Pandas converts records into a DataFrame for analysis grouped by account and transaction type.',
    ],
    outcome: 'A working educational application demonstrates Python programming, transaction validation, local persistence, and introductory financial analysis.',
    skills: ['Python', 'Pandas', 'NumPy', 'Object-Oriented Programming', 'Data Classes', 'File Handling', 'Exception Handling', 'Input Validation', 'Descriptive Statistics', 'DataFrames', 'Jupyter Notebook'],
    cover: 'images/bank-cover.webp',
    frames: [
      frame('bank-account_creation', 'Account creation', 'Terminal output showing a sample savings account created in the Python application.', 717, 417),
      frame('bank-fund_transfer', 'Fund transfer', 'Terminal output showing a sample transfer between two accounts.', 1013, 425),
      frame('bank-transaction_history', 'Transaction history', 'Terminal output listing an account’s sample transaction dates, types, and amounts.', 817, 465),
      frame('bank-summary_statistics', 'Account summary statistics', 'Terminal output displaying account-level counts and descriptive statistics for sample transactions.', 883, 512),
    ],
  },
]
