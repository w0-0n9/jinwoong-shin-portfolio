
export interface CareerProject {
    name: string;
    period?: string;
    achievements: string[];
}

export interface CareerItem {
    id: string;
    role: string;
    company: string;
    period: string;
    location: string;
    description: string;
    achievements?: string[];
    projects?: CareerProject[];
    techStack: string[];
    logo?: string;
}

export const careerData: CareerItem[] = [
    {
        id: "lg-cns",
        logo: "/companies/lg-cns.png",
        role: "AI Engineer",
        company: "LG CNS America, Inc.",
        period: "Jun 2024 – Present",
        location: "New Jersey, United States",
        description: "Architecting enterprise AI solutions end-to-end — from on-site requirements and AI transformation roadmaps to private LLM platforms on AWS and on-prem GPUs — for U.S. clients in semiconductors, EV battery manufacturing, and consumer electronics.",
        projects: [
            {
                name: "Private AI Platform Project (U.S. Semiconductor Company)",
                period: "Oct 2026 – Dec 2026",
                achievements: [
                    "Co-architected and built a private, air-gapped AI platform on AWS for an R&D organization as 1 of 2 AI engineers — no public exposure and no model-provider egress — covering model serving, an AI gateway, guardrails, chat and coding-agent access, and enterprise RAG.",
                    "Served DeepSeek-V4.1-Flash with vLLM on EKS behind a LiteLLM gateway (per-employee keys and limits, usage tracking, audit and request tracing, inline guardrails and PII masking); held 150 concurrent sessions for 60 minutes with 0 errors across 35K requests.",
                    "Owned the permission-aware RAG engine — Docling structure-aware ingestion, OpenSearch retrieval with cross-encoder reranking, source-permission filtering on every search, and MCP/REST knowledge search for chat and coding agents — reaching 98.6% answer accuracy with zero permission leaks across 180 access checks on the customer's evaluation set."
                ]
            },
            {
                name: "On-Premises AI Platform Project (U.S. EV Battery Manufacturer)",
                period: "Jul 2026 – Sep 2026",
                achievements: [
                    "Worked on-site at a U.S. EV battery plant to scope and build a fully on-premises AI platform for a data-restricted manufacturing environment.",
                    "Stood up a 10-node NVIDIA GB10 GPU cluster from bare metal — root-caused a firmware defect throttling the 200G RoCE interconnect for a 14.5× speedup (13.5 → 196 Gb/s) — and served GLM and Qwen via vLLM cross-node tensor parallelism.",
                    "Built multimodal-LLM quality-analysis apps that read inspection images (microscope, SEM, CT) — a cell QC dashboard and a weld NG review tool — cutting a weekly two-day QC report to about one hour.",
                    "Architected the next-phase AI platform on an 8× NVIDIA B300 server, which the customer purchased."
                ]
            },
            {
                name: "Return Reason Analysis AI Project (LG Electronics USA)",
                period: "Jan 2025 – Jun 2026",
                achievements: [
                    "Owned end-to-end an AI service classifying 365K+ product returns from The Home Depot channel (about $311M over 23 months) into 80+ reason codes at 86% accuracy, contributing to a ~2% reduction in return rate — about $1.6M in annual savings.",
                    "Engineered the pipeline on Cloud Composer (managed Airflow on GKE), integrating OLAP, an enterprise data lake, and a retail partner crawler via SQL into automated Vertex AI batch inference with LLM summarization and classification.",
                    "Extended the service to LG.com direct-to-consumer returns and built a 5-agent agentic AI system that drafts executive reports from the return data.",
                    "Led an on-premises migration from Gemini 2.5 Flash to a locally-hosted SLM on Apple Silicon (Mac Studio), benchmarking Gemma 4 vs Qwen 3.5 across Ollama and MLX; selected Gemma 4 at 91% accuracy parity with the cloud baseline."
                ]
            },
            {
                name: "Contact Center AI Project (LG Electronics USA)",
                period: "Oct 2024 – Dec 2024",
                achievements: [
                    "Led architecture and delivery of an enterprise contact center AI platform for 23 agents handling 800+ daily customer interactions (~11K monthly calls), integrating real-time call transcription (AWS Connect STT) with Salesforce Agentforce; deployed in 2 months — 150% faster than industry baseline.",
                    "Designed an Adaptive RAG (ReAct-based modular) multi-agent architecture for call/email assistants, automating summarization, sentiment analysis, and reply recommendations across Web, iMessage, and WhatsApp.",
                    "Architected a knowledge ingestion pipeline (Bynder DAM → GCS → Salesforce Data Cloud) processing 2,082 documents (12.4GB) with chunking/embedding/vectorizing, secured by Salesforce Trust Layer."
                ]
            }
        ],
        techStack: ["Python", "SQL", "Vertex AI", "Cloud Composer", "BigQuery", "vLLM", "OpenSearch", "NVIDIA GB10", "Apple Silicon", "Ollama", "MLX", "Gemma 4", "AWS EKS", "LiteLLM", "Multimodal LLM", "Agentic AI", "AWS Connect", "Salesforce Agentforce", "RAG", "Multi-agent"]
    },
    {
        id: "samsung-sds",
        logo: "/companies/samsung-sds.png",
        role: "Software Engineer Intern",
        company: "Samsung SDS Co., Ltd.",
        period: "Jun 2023 – Aug 2023",
        location: "Seoul, South Korea",
        description: "Built Salesforce CRM automations and prototyped AI-assisted features for Sales Cloud, focusing on streamlining day-to-day workflows for CRM administrators.",
        achievements: [
            "Designed and shipped Salesforce CRM automations using Flow Builder — automating lead routing, opportunity stage transitions, and approval flows — reducing repetitive manual steps for Sales Cloud administrators.",
            "Built custom Lightning Web Components (LWC) backed by Apex controllers to extend the standard Sales Cloud UI with team-specific views and quick-action panels.",
            "Prototyped an AI-assisted CRM feature that surfaced contextual customer insights and next-step recommendations directly inside record pages, validating the value of GenAI augmentation for admin productivity.",
            "Collaborated cross-functionally with Salesforce administrators and business stakeholders in Korea to gather requirements, demo iterations, and incorporate feedback into the prototype."
        ],
        techStack: ["Java", "Salesforce", "Apex", "Lightning Web Components", "Flow Builder", "Sales Cloud"]
    },
    {
        id: "nice-payments",
        logo: "/companies/nice-payments.png",
        role: "Software Engineer Intern",
        company: "NICE PAYMENTS",
        period: "Jan 2022 – Jun 2022",
        location: "Seoul, South Korea",
        description: "Developed AR features for \"Hwahae,\" a beauty app subsidiary of Nice Payments, introducing cosmetic ingredients, reviews, and sales.",
        achievements: [
            "Utilized Unity and programmed using languages and tools such as C++, C#, JSON, Blender.",
            "Implemented Image Tracking technology to recognize actual cosmetic products, enabling users to view reviews and ingredient details for the recognized item in AR environment.",
            "Adapted Nice Payments' payment API (originally Java-based) to fit the Unity environment, enabling actual transactions within the AR environment."
        ],
        techStack: ["Unity", "C#", "C++", "RestSharp", "JSON", "AR Image Tracking", "Payment API Integration"]
    }
];
