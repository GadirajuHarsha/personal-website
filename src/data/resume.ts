import type { ImageMetadata } from 'astro';
import awsLogo from '../assets/logos/aws.png';
import chacoLogo from '../assets/logos/chaco.png';
import goldmanLogo from '../assets/logos/goldmansachs.svg';
import nvidiaLogo from '../assets/logos/nvidia.svg';
import sevenTLogo from '../assets/logos/7t.png';
import stateFarmLogo from '../assets/logos/statefarm.png';
import utAustinLogo from '../assets/logos/utexas.png';
import visaLogo from '../assets/logos/visa.svg';

export interface ExperienceItem {
  org: string;
  role: string;
  dates: string;
  location?: string;
  logo: ImageMetadata;
  logoAlt: string;
  /** Supports inline [label](url) markdown links. */
  blurb: string;
}

export interface ProjectItem {
  name: string;
  stack: string;
  link?: string;
  /** Supports inline [label](url) markdown links. */
  blurb: string;
}

export const RESUME_INTRO =
  "hello! i'm a junior at the university of texas at austin. i'm double-majoring in computer science and psychology. i'm especially interested in distributed systems, low-level performance, and building intelligent systems that fit naturally around how people think. i work mostly with python, java, rust, and c++. scroll to take a look at my work!";

export const EXPERIENCES: ExperienceItem[] = [
  {
    org: 'nvidia (incoming)',
    role: 'systems software engineering intern',
    dates: 'may 2027 – aug 2027',
    location: 'santa clara, ca',
    logo: nvidiaLogo,
    logoAlt: 'nvidia logo',
    blurb:
      "i'll be joining the rack-scale infrastructure team to work on optimizing data center power consumption and building simulation software in rust. really excited for the opportunity!",
  },
  {
    org: 'amazon web services',
    role: 'software development engineer intern',
    dates: 'aug 2026 – oct 2026',
    location: 'seattle, wa',
    logo: awsLogo,
    logoAlt: 'aws logo',
    blurb:
      'i worked on the outposts team in aws route 53 and gave customers the ability to opt in and out of local dns resolution on their outpost racks. what sounded straightforward at first turned out to be a sneaky distributed state-sync problem, since commands come from the cloud "control plane" while the resolver lives on the customer\'s on-premises "data plane." i also built a simple dns forwarder in go with caching, coalescing, and upstream failover.',
  },
  {
    org: 'goldman sachs',
    role: 'engineering summer analyst',
    dates: 'jun 2026 – aug 2026',
    location: 'dallas, tx',
    logo: goldmanLogo,
    logoAlt: 'goldman sachs logo',
    blurb:
      'i helped migrate the private wealth management interest calculation engine, which runs millions of daily deposit and savings calculations, from on-premises infrastructure to aws. my work focused on building a telemetry pipeline that turned calculation data into real-time, actionable visualizations for clients, storing live metrics in mongodb and stitching in historical data from snowflake along the way.',
  },
  {
    org: 'ut autonomous mobile robotics laboratory (amrl)',
    role: 'undergraduate researcher',
    dates: 'jan 2026 – may 2026',
    location: 'austin, tx',
    logo: utAustinLogo,
    logoAlt: 'ut austin logo',
    blurb:
      "working under dr. nathan tsoi, i led deployments of the boston dynamics spot robot for human-robot interaction studies. the experience showed me how messy real-world wireless setups can be. mid-study packet drops meant losing valuable data, so i built a distributed local-caching collection protocol for 100% data integrity, along with c++ arduino firmware and a custom scripting language so spot could easily communicate with people in real time.",
  },
  {
    org: 'ut human-computer interaction & data governance lab',
    role: 'undergraduate researcher',
    dates: 'jan 2026 – may 2026',
    location: 'austin, tx',
    logo: utAustinLogo,
    logoAlt: 'ut austin logo',
    blurb:
      "working with dr. hanlin li, i built an ai deliberation platform supporting endangered language preservation. language dataset governance isn't just a technical problem; communities have real, nuanced disagreements over how their language's data should be handled, so i orchestrated asynchronous llm agents to facilitate internal and interpersonal policy deliberation, paired with semantic clustering to synthesize community consensus.",
  },
  {
    org: 'visa',
    role: 'fintech foundations',
    dates: 'sep 2025 – nov 2025',
    location: 'austin, tx',
    logo: visaLogo,
    logoAlt: 'visa logo',
    blurb:
      'i was selected as one of ~30 participants and helped design a stablecoin-based distributed ledger aimed at taking friction out of cross-border settlements.',
  },
  {
    org: 'state farm',
    role: 'software engineer intern',
    dates: 'may 2025 – aug 2025',
    location: 'dallas, tx',
    logo: stateFarmLogo,
    logoAlt: 'state farm logo',
    blurb:
      'i built a research tax credit documentation engine on aws bedrock that cut preparation time from over 50 hours to under 9 minutes. the biggest unlock was re-engineering the preprocessing and rag pipeline with multithreading to bring inference latency way down, then layering on s3 and cube.js to power a chatbot and streamlit monitoring dashboard.',
  },
  {
    org: 'chaco',
    role: 'founder + technical lead',
    dates: 'jun 2024 – aug 2025',
    logo: chacoLogo,
    logoAlt: 'chaco logo',
    blurb:
      "i co-founded a social goal- and habit-tracking app. alongside my own code contributions, i oversaw a team of 6 and audited all of their contributions. i also personally designed the app's ui/ux, branding, and logos from scratch and engineered our camera functionality.",
  },
  {
    org: '7t (seventablets, inc.)',
    role: 'software engineer intern',
    dates: 'may 2023 – jul 2023',
    location: 'dallas, tx',
    logo: sevenTLogo,
    logoAlt: '7t logo',
    blurb:
      'my first software engineering internship; i contributed to a react.js storefront serving 2,000+ customers, and tuned node.js backend services to speed up transaction retrieval.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    name: 'cuda sparse attention & quantized llm inference engine',
    stack: 'c++20, cuda, nsight compute',
    link: 'https://github.com/GadirajuHarsha/inference-acceleration',
    blurb:
      "i'm currently building a c++ and cuda kernel suite for llm inference, from scratch with zero pytorch or cudnn runtime dependencies. it pairs fused flashattention (via wmma tensor cores, sram tiling, and online-softmax tile pruning) with w4a16 int4-quantized gemm (via coalesced loads and register dequantization). i'll post about it in [learning](/learning/) once i finish!",
  },
  {
    name: 'ebbinghaus read-optimized distributed kv store for llms',
    stack: 'rust, tokio, grpc, prometheus',
    link: 'https://github.com/GadirajuHarsha/ebbinghaus-store',
    blurb:
      "where my cs and psychology majors overlap: i built a distributed key-value store in rust for llm context retrieval. its compaction and eviction policies follow hermann ebbinghaus's memory decay curve, meaning that repeatedly queried records stay hot while one-off facts naturally fade away. under the hood it pairs an lsm-tree with a wal, bloom filters, k-way compaction, and leader-follower replication. check out the architecture deep-dive [here](/learning/2026-12-09-my-ebbinghaus-distributed-kv-store-project/)!",
  },
  {
    name: 'complement: ai “next-step” assistant',
    stack: 'rust, tauri, pytorch, sqlite, onnx runtime',
    link: 'https://github.com/GadirajuHarsha/next-step-assistant',
    blurb:
      'inspired by the gaps i kept noticing in tools like apple spotlight search, raycast, and alfred, i built a lightweight desktop assistant in rust and tauri that predicts what application you need next using a pytorch model exported to onnx runtime.',
  },
  {
    name: 'navios: vehicle infotainment system',
    stack: 'c#, unity, figma',
    link: 'https://github.com/GadirajuHarsha/NaviOS',
    blurb:
      'built around cognitive psychology principles, i prototyped an adaptive in-car infotainment system in unity and c# that simulates driver fatigue in traffic scenarios to estimate cognitive load and dynamically strip out non-essential ui distractions under high stress.',
  },
  {
    name: 'focusflow: visualizing and understanding attentional patterns',
    stack: 'python, tkinter, matplotlib, numpy, pillow',
    link: 'https://github.com/GadirajuHarsha/FocusFlow',
    blurb:
      'i built a desktop attention-tracking app with webcam eye-tracking to quantify psychological focus metrics: dwell time, task-switching frequency, deep-work focus bouts, and re-engagement latency. you draw areas of interest directly over live windows on a transparent overlay, get real-time focus cues, and inspect reports afterward. [demo video](https://www.youtube.com/watch?v=nH8nZ9u9BH8)!',
  },
];
