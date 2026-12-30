import type { ComponentType } from "react";
import VpnAwsHybridCloud from "./articles/vpn-aws-hybrid-cloud";
import VpnNetworkingFundamentals from "./articles/vpn-networking-fundamentals";
import awsAiPractitionerBadge from "./assets/certifications/aws-certified-ai-practitioner.png";
import awsCloudPractitionerBadge from "./assets/certifications/aws-certified-cloud-practitioner.png";
import awsSolutionsArchitectBadge from "./assets/certifications/aws-certified-solutions-architect-associate.png";

type ArticleSection = {
  heading: string;
  paragraphs: string[];
};

type Article = {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  mediumUrl?: string;
  content: ArticleSection[] | ComponentType;
};

export const projects = [
  {
    title: "FlashService",
    period: "Feb 2026 – Jun 2026",
    description:
      "Built a distributed e-commerce platform with CockroachDB transactions and Debezium CDC. Kafka workers used dead-letter queues and scaled from 1 to 10 replicas with KEDA. Team load tests with up to 150 virtual users revealed database contention and transaction serialization failures.",
    techStack: ["Kubernetes", "Kafka", "KEDA", "CockroachDB", "Debezium"]
  },
  {
    title: "AI City Commander",
    period: "Aug 2026",
    description:
      "Designed the backend and Terraform-managed AWS infrastructure for a smart-city dashboard. Serving static content through CloudFront bypassed unnecessary Lambda invocations and reduced response latency by about 50% in testing.",
    techStack: ["AWS", "Terraform", "CloudFront", "Lambda"]
  },
  {
    title: "TPET — AWS Serverless Event Platform",
    period: "Oct 2025 – Present",
    description:
      "Built the RSVP microservice and extended serverless email workflows with the AWS Educate Dev Team. Contributed Terraform changes to a platform that delivered 8,000+ emails, including up to 2,139 recipients for a single event.",
    techStack: ["AWS", "Lambda", "Terraform", "Serverless", "Microservices"],
    githubUrl: "https://github.com/aws-educate-tw/aws-educate-tpet-backend"
  },
  {
    title: "Kubernetes Failure Pattern Operator",
    description:
      "A Kubernetes operator for simulating and studying failure patterns in distributed systems.",
    techStack: ["Kubernetes", "Go", "Operator"],
    githubUrl: "https://github.com/Vincent23412/failure-pattern-operator"
  },
  {
    title: "Sim Life RPG",
    description:
      "A simulation RPG project focused on system design, data flow, and extensible gameplay logic.",
    techStack: ["AWS", "CloudFormation", "Lambda", "Bedrock"],
    githubUrl: "https://github.com/aws-educate-tw/aws-educate-bedrock-workshop"
  },
];

export const research = {
  title: "KubeDepGuard — Kubernetes Dependency Validation",
  period: "2026 – Present",
  description:
    "My master’s thesis checks Kubernetes resource dependencies with an admission webhook that supports enforcement and warning modes. An informer-based runtime monitor detects dependency conflicts after deployment.",
  tags: ["Go", "Kubernetes", "client-go", "Reliability"]
};

export const articles: Article[] = [
  {
    slug: "vpn-networking-fundamentals",
    title: "從封包到混合雲（上）：VPN 到底是怎麼運作的？",
    description: "VPN 基礎、封裝、加密、網路架構與通訊協定",
    date: "Dec 2026",
    tags: ["VPN", "IPsec", "Networking", "TCP/IP"],
    mediumUrl: "https://medium.com/@asd1111zxcv/vpn-networking-fundamentals-0440830f436d",
    content: VpnNetworkingFundamentals
  },
  {
    slug: "vpn-aws-hybrid-cloud",
    title: "從封包到混合雲（下）：VPN 與 AWS 網路架構",
    description: "Hybrid Cloud、AWS Site-to-Site VPN、Client VPN 與 Transit Gateway",
    date: "Dec 2026",
    tags: ["VPN", "AWS", "Hybrid Cloud", "Cloud Computing"],
    mediumUrl: "https://medium.com/@asd1111zxcv/vpn-aws-hybrid-cloud-c8cd0c81b59b",
    content: VpnAwsHybridCloud
  },
  {
    slug: "scrum-612-lambda-secret-management",
    title: "[SCRUM-612] 改善 Lambda Secret 管理機制，避免直接注入到環境變數",
    description:
      "整理 TPET 專案中 JWT Secret 管理的資安風險、成本問題，以及 AWS Lambda Extension 與 Powertools 的取捨。",
    date: "Jun 2026",
    tags: ["AWS", "Lambda", "Secrets Manager", "Security", "Serverless"],
    content: [
      {
        heading: "01. 前言：Serverless 的隱形錢坑與延遲",
        paragraphs: [
          "最近在 TPET aws-educate-tw/aws-educate-tpet-backend，遇到了一個關於安全性、效能與成本的問題。",
          "這篇 Survey 的出發點，就是記錄我們如何解決「把密鑰存在環境變數」的資安風險，並避免改寫程式後帶來的 Secrets Manager 太貴的問題。"
        ]
      },
      {
        heading: "我們的業務場景：為什麼這裡會用到 JWT？",
        paragraphs: [
          "在 TPET 專案中，我們需要開發一個安全的使用者驗證機制。我們的做法是：將使用者的基本資訊打包進 JWT Token 中，並將這個 Token 作為 URL 參數附在批次寄出的信件連結裡。",
          "當使用者收到信並點擊連結時，前端網頁會帶著這串 JWT 向後端 API 發送請求。後端 Lambda 只要驗證這串 JWT 的簽章正確，就能在不要求使用者重新登入的情況下立刻知道這位使用者是誰。",
          "而要驗證 JWT 簽章的真偽、確保資料未經篡改，Lambda 程式就必須擁有一個只有後端才知道的 JWT_SECRET。這也是為什麼我們必須將這個密鑰放進 AWS Secrets Manager 嚴格管制。"
        ]
      },
      {
        heading: "傳統 IaC 注入環境變數的資安問題",
        paragraphs: [
          "在專案開發初期，為了方便，我們直接在 Terraform 的 Lambda 設定中把 Secret 撈出來並注入成環境變數。",
          "這種做法雖然直觀，但會讓 Secret 明文進入 Terraform state，也會出現在 Lambda 的環境變數配置裡，進一步增加 AWS Console 與 CloudTrail 被動暴露的風險。",
          "實際上，只要有權限讀取 Terraform state 或 Lambda 設定的人，就可能直接看到核心密鑰，這不符合最小權限與敏感資料隔離的原則。"
        ]
      },
      {
        heading: "改成即時讀取後遇到的問題",
        paragraphs: [
          "為了解決這個資安漏洞，我們將程式碼改成每次 API 被觸發時，都在程式碼內透過 AWS SDK 直接向 AWS Secrets Manager 取得 JWT Secret。",
          "這樣做雖然修補了環境變數外洩的問題，但又衍生出新的成本與效能問題。Lambda 每次執行都需要對 Secrets Manager 發起 HTTPS 請求，這會增加延遲，同時也讓 Secrets Manager 的 API 呼叫費用隨流量上升。"
        ]
      },
      {
        heading: "02. 觀念釐清：Lambda 執行環境與生命週期",
        paragraphs: [
          "在討論快取之前，必須先釐清一個常見迷思：Lambda 並不是每次執行完就立刻把整個環境完全銷毀。AWS 為了追求效能，會在短時間內重用既有的執行環境。",
          "Cold Start 時，AWS 需要初始化一個全新的環境，記憶體是空的，因此一定得重新向 Secrets Manager 取值；Warm Start 時，AWS 會喚醒先前保留的執行環境，這時記憶體中的快取資料就有機會被重複使用。",
          "也就是說，快取的生命週期不是跟單次請求綁定，而是跟著 Lambda 的執行環境存在。只要環境仍然處於 warm 狀態，快取就有價值。"
        ]
      },
      {
        heading: "03. 方案一：AWS Parameters and Secrets Lambda Extension",
        paragraphs: [
          "第一種方案是 AWS 官方推出的 Lambda Extension。它的核心概念是在 Lambda 執行環境內額外掛一個本地 HTTP 伺服器，專門負責跟 Secrets Manager 溝通並管理快取。",
          "你的主程式不需要直接連外網，而是改成對 localhost 發送請求。只有在 cache miss 的時候，Extension 才會代替主程式向 Secrets Manager 取值。",
          "這個方案的優點是跨語言、程式碼零依賴、預設快取功能完整；缺點則是基礎設施設定較繁瑣，而且每次讀取密鑰仍然要經過一次本地 HTTP 通訊。"
        ]
      },
      {
        heading: "04. 方案二：Powertools for AWS Lambda Parameters Utility",
        paragraphs: [
          "第二種方案是使用 AWS Lambda Powertools 內建的 Parameters Utility。它是一個程式庫，而不是外部程序，因此需要跟著專案一起打包部署。",
          "Powertools 的快取原理是利用 Python 的 global scope 與單例模式，把資料保存在同一個執行環境內的記憶體中。Warm Start 時，程式直接從 RAM 讀取快取，因此成本和延遲都更低。",
          "此外，它還提供 `transform=\"json\"` 和 `max_age` 等介面，讓 Secrets 的解析與快取時間控制都更直覺。代價則是增加套件依賴，並且只支援特定語言生態。"
        ]
      },
      {
        heading: "05. Extension vs. Powertools",
        paragraphs: [
          "這兩種方案的底層邏輯其實一致，都是把快取放在 Lambda 執行環境的記憶體裡，因此一旦遇到 Cold Start，兩者都還是必須重新向外部服務取值。",
          "差異主要在於快取是由外部程序管理，還是由應用程式本身直接持有。Extension 偏向基礎設施解法，跨語言但有本地通訊成本；Powertools 偏向應用層解法，耦合語言但存取速度更高。"
        ]
      },
      {
        heading: "06. 結論",
        paragraphs: [
          "在這個案例中，我會選擇 Powertools for AWS Lambda Parameters Utility。原因很直接：TPET 使用 Python 開發，Powertools 有官方支援，而且在目前的專案規模下，引入一個額外依賴的代價是可接受的。",
          "相較於 Extension 還需要經過一次 localhost HTTP，Powertools 直接在 RAM 內讀取，效能更好，開發體驗也更自然。",
          "另外，因為 JWT_SECRET 在生產環境通常不會頻繁變更，我認為可以把 `max_age` 拉高到 1800 秒甚至更久，進一步提升 cache hit 的機率，降低 Secrets Manager API 呼叫成本。"
        ]
      },
      {
        heading: "07. 參考資料",
        paragraphs: ["https://docs.aws.amazon.com/lambda/latest/dg/with-secrets-manager.html"]
      }
    ]
  }
];

export const profile = {
  name: "Vincent Chen",
  title: "Backend Engineer",
  subtitle: "Distributed Systems × Cloud Infrastructure",
  tagline: "M.S. in Computer Science @ NCCU · Software R&D Intern @ Trend Micro",
  summary:
    "I’m a master’s student in Computer Science at National Chengchi University, with a focus on backend engineering, distributed systems, and cloud infrastructure.",
  certifications: [
    {
      name: "AWS Certified Solutions Architect – Associate",
      detail: "Designing scalable, highly available, and cost-efficient AWS architectures",
      icon: awsSolutionsArchitectBadge
    },
    {
      name: "AWS Certified AI Practitioner",
      detail: "Core concepts of AI and ML on AWS",
      icon: awsAiPractitionerBadge
    },
    {
      name: "AWS Certified Cloud Practitioner",
      detail: "Foundational understanding of AWS services and cloud concepts",
      icon: awsCloudPractitionerBadge
    }
  ],
  contact: {
    email: "asd1111zxcv@gmail.com",
    githubUrl: "https://github.com/Vincent23412",
    githubLabel: "@Vincent23412",
    linkedinUrl: "https://www.linkedin.com/in/敬翰-陳-15b727233",
    linkedinLabel: "敬翰 陳 | Vincent Chen"
  }
};

export const skills = {
  Backend: [
    {
      label: "Node.js",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
    },
    {
      label: "Go",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg"
    }
  ],
  "APIs & Frameworks": [
    {
      label: "Express",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg"
    },
    {
      label: "RESTful APIs",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg"
    }
  ],
  "Data & Messaging": [
    {
      label: "PostgreSQL",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg"
    },
    {
      label: "CockroachDB",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cockroachdb/cockroachdb-original.svg"
    },
    {
      label: "Kafka",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apachekafka/apachekafka-original.svg"
    }
  ],
  Infrastructure: [
    {
      label: "AWS",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg"
    },
    {
      label: "Azure",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg"
    },
    {
      label: "Docker",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg"
    },
    {
      label: "Kubernetes",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg"
    },
    {
      label: "Terraform",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg"
    },
    {
      label: "Linux",
      icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg"
    }
  ]
};

export const experiences = [
  {
    period: "Apr 2026 – Present",
    title: "Software R&D Intern",
    org: "Trend Micro",
    location: "Taipei, Taiwan",
    summary:
      "Built SSH collectors for CentOS, Rocky Linux, RHEL, and F5 BIG-IP, and added SNMP support for BIG-IP. Normalized OS, firmware, and version data for vulnerability identification, ran Kubernetes integration tests, and contributed Azure infrastructure as code.",
    type: "work"
  },
  {
    period: "Sep 2025 – Jun 2027 (expected)",
    title: "National Chengchi University",
    org: "M.S. in Computer Science",
    location: "Taipei, Taiwan",
    summary:
      "Researching Kubernetes configuration reliability, focusing on cross-resource dependencies and delayed failure detection between native field validation and actual cluster state.",
    type: "education"
  },
  {
    title: "AWS Educate Cloud Ambassador · Tech Support Team Lead",
    org: "AWS Educate",
    location: "Taiwan",
    summary:
      "Led technical support and environment setup for an AWS workshop with 80+ participants and a 4.9/5 satisfaction score. Supported backend and DevOps planning for campus cloud education.",
    type: "aws"
  },
  {
    period: "Mar 2023 – Jan 2024",
    title: "R&D Intern",
    org: "Futurenest Technology",
    location: "Taipei, Taiwan",
    summary:
      "Built SQL views and validated records to improve data consistency and simplify backend access. Integrated an AI chatbot with the existing database so users could query system information in natural language.",
    type: "work"
  },
  {
    period: "Sep 2021 – Jun 2025",
    title: "National Taipei University",
    org: "B.A. in Economics",
    location: "Taiwan",
    type: "education"
  }
];

export const awards = [
  {
    title: "Taipei Hackathon",
    date: "2025",
    summary: "Finalist"
  },
  {
    title: "Google Jam",
    date: "2025",
    summary: "Third place"
  }
];
