export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectFigure {
  src: string;
  alt: string;
  caption: string;
}

export interface Project {
  slug: string;
  title: string;
  year: string;
  status: 'Completed' | 'In Progress' | 'Planning';
  tech: string[];
  summary: string;
  highlights: string[];
  github?: string;
  metrics?: ProjectMetric[];
  components?: string[];
  figures?: ProjectFigure[];
}

const RF_RAW = 'https://raw.githubusercontent.com/anshs527/rf-modulation-classifier/master/docs';

export const projects: Project[] = [
  {
    slug: 'trading-infrastructure-optimizer',
    title: 'Autonomous Low-Latency Trading Infrastructure',
    year: '2026',
    status: 'In Progress',
    tech: ['C++20', 'Aeron IPC', 'SBE', 'CMake', 'GoogleTest'],
    summary:
      'A C++20 electronic trading testbed connecting two trading clients to a simulated exchange over Aeron IPC. Orders route through a gateway and matching engine, while SBE carries sequenced market-data updates and snapshots.',
    metrics: [
      { label: 'Trading clients', value: '2' },
      { label: 'Replies verified', value: '513' },
    ],
    components: ['Trading clients', 'Order gateway', 'Matching engine', 'SBE market data', 'Aeron IPC integration tests'],
    highlights: [
      'Integrated two C++20 trading clients with a simulated exchange over Aeron IPC, routing orders through a gateway and matching engine and publishing sequenced order-book updates and snapshots using SBE.',
      'Added integration tests for trading failure paths using the native Aeron driver; triggered publication backpressure with a slow consumer and verified order routing and all 513 replies.',
      'Designing GCP and Azure experiments and an agentic control plane to analyze telemetry, optimize VM sizing and service placement, and benchmark infrastructure changes against p99 latency, throughput, and correctness. These cloud experiments and the control plane are still in progress.',
    ],
    github: 'https://github.com/anshs527/group-02-aeron',
  },
  {
    slug: 'multi-venue-order-book',
    title: 'Multi-Venue Order Book Analytics Pipeline',
    year: '2026',
    status: 'Completed',
    tech: ['Python', 'asyncio', 'Redpanda', 'ClickHouse', 'FastAPI'],
    summary:
      'Ingests Binance, Coinbase, and Kraken order books, normalizes exchange updates, and serves one-second analytics through a WebSocket API.',
    components: ['Exchange adapters', 'Redpanda event stream', 'Order-book reconstruction', 'Analytics worker', 'ClickHouse and API'],
    highlights: [
      'Built asynchronous WebSocket adapters for three venues with snapshots, reconnects, and sequence-gap handling where the feed provides sequence numbers.',
      'Published versioned, venue-and-symbol-keyed events to Redpanda; a worker reconstructs books and computes spread and top-ten-level imbalance.',
      'Stored completed windows in ClickHouse and exposed historical queries and live updates through FastAPI. Binance trades also support trade VWAP.',
    ],
    github: 'https://github.com/anshs527/trading-system',
  },
  {
    slug: 'rf-modulation-classifier',
    title: 'RF Modulation Classifier with Real-Time C++ Inference',
    year: '2026',
    status: 'Completed',
    tech: ['PyTorch', 'ONNX Runtime', 'C++', 'CMake'],
    summary:
      'A 1D CNN trained on raw IQ samples to classify 24 radio modulation schemes, exported to ONNX and served from a C++ pipeline whose predictions are validated to exact parity with PyTorch.',
    metrics: [
      { label: 'Accuracy above +10 dB SNR', value: '92%' },
      { label: 'C++ throughput', value: '1,290 inf/s' },
      { label: 'Mean latency', value: '775 μs' },
      { label: 'PyTorch parity', value: '1000 / 1000' },
    ],
    highlights: [
      'Trained a ~2.2M-parameter 1D CNN (four Conv1d → ReLU → MaxPool blocks) directly on raw IQ samples rather than spectrograms — magnitude spectrograms discard phase, and phase is exactly where PSK/QAM schemes encode information. Trained on the full RadioML 2018.01A dataset: 2.55M recordings, 24 modulation classes, −20 to +30 dB SNR.',
      'Reported accuracy as a curve over SNR rather than one aggregate number, since the aggregate (~55%) is close to meaningless without it: near chance below −15 dB, crossing 50% around 0 dB, and plateauing near 92% above +10 dB.',
      'Exported to ONNX Runtime and built a C++ inference pipeline validated to exact parity with PyTorch — 1000/1000 matching predictions — sustaining ~1,290 inferences/sec at 775 μs mean latency (1.7 ms p99) and 55 MB peak working set.',
      "Instrumented per-stage latency profiling: session.Run() alone accounts for 99.7% of inference time. Measured a two-thread producer/consumer pipelining variant as a follow-up — and reported it as a negative result: synchronization cost more than the ~1.4 μs of hideable work it was competing for, so it didn't help. The only real path to faster is inside the model (quantization, batching, a smaller head), not around it.",
    ],
    figures: [
      {
        src: `${RF_RAW}/accuracy_by_snr.png`,
        alt: 'Line chart of classification accuracy rising from near-chance at -20 dB SNR to about 92% above +10 dB',
        caption: 'Accuracy as a function of SNR — the curve that actually matters, not the aggregate.',
      },
      {
        src: `${RF_RAW}/confusion_matrix.png`,
        alt: '24x24 confusion matrix heatmap with a strong diagonal, showing where the model confuses adjacent QAM orders',
        caption: 'Confusion matrix across all 24 classes — most error mass sits between adjacent QAM orders.',
      },
      {
        src: `${RF_RAW}/latency_histogram.png`,
        alt: 'Histogram of C++ inference latency centered around 775 microseconds, plus a bar chart showing session.Run as 99.7% of time',
        caption: '1,000-sample C++ latency distribution, and where the time actually goes per inference.',
      },
      {
        src: `${RF_RAW}/constellation_qpsk.png`,
        alt: 'Three IQ constellation scatter plots of QPSK at 30dB, 10dB, and -10dB SNR, showing the clusters smearing into noise',
        caption: 'QPSK constellation at 30, 10, and −10 dB — the same signal, dissolving into noise.',
      },
    ],
    github: 'https://github.com/anshs527/rf-modulation-classifier',
  },
  {
    slug: 'stripe-fundraisers',
    title: 'Stripe Fundraisers',
    year: '2026',
    status: 'Completed',
    tech: ['TypeScript', 'Next.js', 'Stripe Connect', 'Prisma'],
    summary:
      'A Stripe Connect prototype that lets businesses fund donations from sales while customers round up purchases at checkout.',
    metrics: [
      { label: 'Hackathon placement', value: '2nd' },
      { label: 'Allocation combinations', value: '896' },
      { label: 'Settlement scenarios', value: '6' },
    ],
    components: ['Merchant onboarding', 'Donation checkout', 'Idempotent webhook settlement', 'Refund handling'],
    highlights: [
      'Placed 2nd at the Stripe Hackathon with a Stripe Connect prototype enabling businesses to fund donations from sales and customers to round up purchases at checkout.',
      'Implemented idempotent webhook settlement and full-refund transfer reversals; verified cent-exact payment allocation across 896 input combinations and six settlement scenarios, including duplicate webhooks and recovery after a successful transfer but failed database write.',
    ],
    github: 'https://github.com/anshs527/stripe-hackathon',
  },
  {
    slug: 'nba-betting-analytics',
    title: 'NBA Sports Betting Analytics Platform',
    year: '2025',
    status: 'Completed',
    tech: ['Python', 'PostgreSQL', 'SQLAlchemy', 'Flask', 'Streamlit', 'NBA API'],
    summary:
      'An NBA player-prop research tool with a weighted-average prediction model, expected-value analyzer, paper-trading workflow, and browser extension.',
    metrics: [
      { label: 'Historical games', value: '49,000+' },
      { label: 'Players tracked', value: '600+' },
      { label: 'Database tables', value: '10' },
      { label: 'Stat categories', value: '13+' },
    ],
    components: ['Prediction engine', 'Parlay / EV analyzer', 'Paper-trading backtester', 'Browser extension', 'Data pipeline'],
    highlights: [
      'Built a weighted-moving-average prediction model with exponential recency decay over player game logs, adjusted for opponent defensive rating, rest days, and home/away — then modeled the outcome as normal and used the CDF to compute the probability of clearing a given sportsbook line.',
      'Converted that probability into expected value against standard −110 odds (break-even at ~52.4%), and built a multi-pick analyzer that computes joint probability and EV across multiple picks. Correlation between picks remains an important modeling limitation.',
      "Added a paper-trading system — bankroll tracking, ROI, and bankroll snapshots over time — to support evaluation against real lines. No documented backtest returns or profitability results are available.",
      'Shipped a Chrome extension that overlays live predictions in a sidebar directly on PrizePicks.com, backed by a Flask API serving the model.',
      'Designed a normalized 10-table PostgreSQL schema over SQLAlchemy (players, teams, defensive stats, game logs, paper-trading accounts, bets, parlays) and a rate-limited NBA API pipeline across 600+ players and 13+ statistical categories.',
    ],
    github: 'https://github.com/anshs527/nba-betting-model',
  },
  {
    slug: 'rental-listing-scraper',
    title: 'Rental Property Listing Scraper',
    year: '2025',
    status: 'Completed',
    tech: ['Python', 'Cr4wl', 'Pandas'],
    summary: 'Collects rental listings, removes duplicates, and structures the results as JSON for database ingestion.',
    highlights: [
      'Extracted and structured 50,000+ rental listings into JSON for database ingestion, reducing manual data entry by 30%.',
      'Reduced collection time by 40% through concurrent scraping, request optimization, and duplicate detection.',
    ],
    github: 'https://github.com/anshs527/peerstoragedata',
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
