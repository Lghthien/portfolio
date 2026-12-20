// Default portfolio content, shared by api/index.js (first-run seed and admin reset) and seed.js.
// The live site reads MongoDB; to load this content, use Admin → Settings → Reset to Defaults
// or run `npm run seed` with MONGODB_URI set. Either one replaces what is in the database.
module.exports = {
  "hero": {
    "role": "DevOps & System Engineer",
    "name": "Le Gia Hoang Thien",
    "bio": "Hello, my name is Le Gia Hoang Thien. I hold a bachelor's degree in Computer Networking and Data Communications from the University of Information Technology (UIT), VNU-HCM (GPA 9.0/10), and I am currently a TEEP research intern at the BIAS Lab, National Chung Hsing University (NCHU), Taiwan.\n\nI am passionate about Cloud and DevOps, with hands-on experience in building CI/CD pipelines, deploying applications on AWS, and working with tools like Docker, Kubernetes, Jenkins, and Terraform. I built an open-source SIEM platform during my internship at POPTECH, and at NCHU I delivered a lab operations platform, a camera-based rehabilitation app, and an IoT foot-scanning system with its Flutter app.\n\nI am a fast learner, enjoy solving problems, and work well in team environments. I am looking forward to applying my skills and growing as a Cloud & Infrastructure Engineer.",
    "techTags": [
      "🐳 Docker",
      "☸️ Kubernetes",
      "☁️ AWS",
      "🔒 DevSecOps",
      "⚙️ CI/CD"
    ],
    "email": "lghthien@gmail.com",
    "github": "https://github.com/Lghthien",
    "phone": "+84398860701",
    "avatar": "/images/image.png",
    "openToWork": true
  },
  "stats": [
    {
      "num": "9.0",
      "label": "GPA / 10"
    },
    {
      "num": "16+",
      "label": "Projects shipped"
    },
    {
      "num": "UIT",
      "label": "2022 – 2026"
    }
  ],
  "education": {
    "school": "University of Information Technology (UIT)",
    "major": "Bachelor's degree in Computer Networking and Data Communications",
    "years": "2022 – 2026",
    "gpa": "9.0",
    "transcriptUrl": "https://drive.google.com/drive/u/0/folders/1xKMrto-ASyM-d_nPMrZH9UWiTsmyk_X5"
  },
  "skills": [
    {
      "id": "s1",
      "category": "Cloud & Infrastructure",
      "tags": [
        {
          "label": "AWS EC2",
          "color": ""
        },
        {
          "label": "AWS ELB",
          "color": ""
        },
        {
          "label": "Auto Scaling",
          "color": ""
        },
        {
          "label": "CodeDeploy",
          "color": ""
        }
      ]
    },
    {
      "id": "s2",
      "category": "Containers & Orchestration",
      "tags": [
        {
          "label": "Docker",
          "color": ""
        },
        {
          "label": "Kubernetes",
          "color": ""
        },
        {
          "label": "Helm",
          "color": "green"
        },
        {
          "label": "ArgoCD",
          "color": "green"
        }
      ]
    },
    {
      "id": "s3",
      "category": "CI/CD & IaC",
      "tags": [
        {
          "label": "Jenkins",
          "color": ""
        },
        {
          "label": "GitHub Actions",
          "color": ""
        },
        {
          "label": "Terraform",
          "color": "orange"
        }
      ]
    },
    {
      "id": "s4",
      "category": "Monitoring & Security",
      "tags": [
        {
          "label": "Prometheus",
          "color": ""
        },
        {
          "label": "Grafana",
          "color": ""
        },
        {
          "label": "Trivy",
          "color": "purple"
        },
        {
          "label": "SonarQube",
          "color": "purple"
        },
        {
          "label": "Wazuh",
          "color": "purple"
        }
      ]
    },
    {
      "id": "s5",
      "category": "SIEM & Logging",
      "tags": [
        {
          "label": "OpenSearch",
          "color": ""
        },
        {
          "label": "Vector (VRL)",
          "color": ""
        },
        {
          "label": "ECS",
          "color": "green"
        },
        {
          "label": "NGINX",
          "color": "green"
        }
      ]
    },
    {
      "id": "s6",
      "category": "Languages & OS",
      "tags": [
        {
          "label": "Python",
          "color": ""
        },
        {
          "label": "TypeScript",
          "color": ""
        },
        {
          "label": "Groovy",
          "color": ""
        },
        {
          "label": "YAML",
          "color": ""
        },
        {
          "label": "Ubuntu",
          "color": "orange"
        },
        {
          "label": "C++",
          "color": ""
        },
        {
          "label": "Dart",
          "color": ""
        },
        {
          "label": "Bash",
          "color": ""
        }
      ]
    },
    {
      "id": "s7",
      "category": "Networking",
      "tags": [
        {
          "label": "TCP/IP",
          "color": ""
        },
        {
          "label": "VLAN",
          "color": ""
        },
        {
          "label": "DHCP / NAT / ACL",
          "color": ""
        },
        {
          "label": "Firewall & VPN",
          "color": "purple"
        },
        {
          "label": "SDN (OpenFlow, Ryu)",
          "color": "green"
        },
        {
          "label": "Wi-Fi",
          "color": ""
        }
      ]
    },
    {
      "id": "s8",
      "category": "Full-Stack",
      "tags": [
        {
          "label": "NestJS",
          "color": ""
        },
        {
          "label": "Next.js",
          "color": ""
        },
        {
          "label": "React",
          "color": ""
        },
        {
          "label": "Django",
          "color": "green"
        },
        {
          "label": "Flutter",
          "color": "green"
        },
        {
          "label": "MongoDB",
          "color": "orange"
        },
        {
          "label": "PostgreSQL (Supabase)",
          "color": "orange"
        }
      ]
    },
    {
      "id": "s9",
      "category": "Embedded & IoT",
      "tags": [
        {
          "label": "ESP32-S3",
          "color": "orange"
        },
        {
          "label": "ESP-IDF / FreeRTOS",
          "color": ""
        },
        {
          "label": "MediaPipe",
          "color": "purple"
        },
        {
          "label": "OpenCV",
          "color": "purple"
        }
      ]
    }
  ],
  "experience": [
    {
      "id": "t1",
      "date": "Aug 2026 – Jan 2027",
      "title": "BIAS Lab Manager: Lab Operations Platform",
      "badge": "intern",
      "badgeLabel": "TEEP Internship · NCHU",
      "links": [],
      "bullets": [
        "Built one web portal that runs 2 research labs (wet and dry): 22 NestJS modules, 27 MongoDB collections and 200+ REST endpoints for equipment booking, GLP chemical and −80 °C biosample inventory, purchasing and competitions.",
        "Secured the API with a deny-by-default JWT guard, RBAC with 7 delegated permissions, signed single-use email approval links and an audit trail that keeps before/after values of every change.",
        "Containerized the stack with Docker Compose (multi-stage, non-root Node 22 Alpine images) and wrote 385 Playwright E2E tests that run on an isolated stack with in-memory MongoDB."
      ]
    },
    {
      "id": "t2",
      "date": "Aug 2026 – Jan 2027",
      "title": "JointAssist: Camera-Based Home Rehabilitation App",
      "badge": "intern",
      "badgeLabel": "TEEP Internship · NCHU",
      "links": [],
      "bullets": [
        "Developed an Android app that guides 16 rehab exercises as games, tracking body, hand and face landmarks in real time with MediaPipe (Kotlin platform channels, ML Kit fallback) and counting valid reps with a state machine.",
        "Designed a serverless Supabase backend (PostgreSQL 17, 12 tables) where row-level security, consent policies and an append-only audit log enforce access for 3 roles; the Gemini key stays server-side in one Edge Function.",
        "Built offline-first sync with an idempotent outbox and a delta-encoded gzip motion codec (20–50 KB per minute instead of video); ~2,000 automated tests cover domain logic, UI and layouts in 3 languages."
      ]
    },
    {
      "id": "t3",
      "date": "Aug 2026 – Jan 2027",
      "title": "FootSense: IoT Foot-Arch Screening System and Flutter App",
      "badge": "intern",
      "badgeLabel": "TEEP Internship · NCHU",
      "links": [],
      "bullets": [
        "Wrote C++ firmware (ESP-IDF, PlatformIO) for 2 ESP32-S3 cameras: captive-portal Wi-Fi setup, UDP discovery, token-protected HTTP API, MJPEG streaming and an IR transmitter (NEC, 38 kHz) that switches the LED lighting.",
        "Raised live streaming from ~5 to 12.5 fps by fixing a Nagle/delayed-ACK stall (TCP_NODELAY), cut photo transfer from 6–9 s to 0.1–0.4 s, and removed a green color cast (G/R 1.43 to 1.03) by freezing OV5640 white-balance registers.",
        "Built the Arch Index pipeline in Python/OpenCV and a Django web app that proxies both cameras, so the camera token never reaches the browser.",
        "Developed a Flutter app (Android, Windows) that runs a full scan with no PC: UDP camera discovery, 2 live previews, IR control of the LED strip, 4 photos per foot captured in parallel, and on-device analysis in background isolates with a Dart port of the pipeline (parity tests: mask IoU > 0.97, index within ±0.01)."
      ]
    },
    {
      "id": "_ms3gt4v",
      "date": "Apr 2026 – Jun 2026",
      "title": "DevSecOps & GitOps Platform for Library Microservice System",
      "badge": "personal",
      "badgeLabel": "Personal Project",
      "bullets": [
        "Built a microservice-based library management platform using NestJS, NextJS, and Docker.",
        "Designed automated CI/CD pipelines with GitHub Actions for parallel build, testing, linting, Docker image build, and deployment workflows.",
        "Implemented GitOps deployment using ArgoCD with a separate GitOps repository and managed Kubernetes resources through Helm Charts.",
        "Deployed and tested services on Minikube Kubernetes, supporting both development and production environments.",
        "Configured Prometheus and Grafana for monitoring, metrics collection, and real-time dashboard visualization."
      ],
      "links": [
        {
          "label": "Library-CI",
          "url": "https://github.com/Lghthien/library-website-microservice"
        },
        {
          "label": "Library-CD",
          "url": "https://github.com/Lghthien/library-gitops"
        }
      ]
    },
    {
      "id": "_p9orgdb",
      "date": "Jan 2026 – Apr 2026",
      "title": "Automation Workflows (n8n & OpenClaw)",
      "badge": "intern",
      "badgeLabel": "Internship · POPTECH",
      "bullets": [
        "Researched and deployed autonomous workflows using n8n and OpenClaw to streamline data scraping, intelligent analysis, and business operations.",
        "Engineered precise, text-optimized System Prompts for CVE analytics, ensuring hallucination-free evaluations of vulnerability severity and triggering automated Email/Telegram alerts for High and Critical threats.",
        "Developed an internal communication processor that ingested company chat logs, utilized tailored Prompt Engineering to classify group messages by topic, summarized core discussions, and structured actionable project plans.",
        "Automated multi-platform scraping from YouTube, TikTok, and Facebook into organized Excel sheets; integrated n8n workflows to evaluate marketing data and broadcast targeted insights to users via Email and Telegram."
      ],
      "links": []
    },
    {
      "id": "e1",
      "date": "Aug 2025 – Feb 2026",
      "title": "Open-Source SIEM System Development",
      "badge": "intern",
      "badgeLabel": "Internship · POPTECH",
      "bullets": [
        "Designed and deployed an open-source SIEM platform using OpenSearch, Wazuh, and Vector in Docker-based environments.",
        "Built log collection pipelines for multi-source data (Linux, Windows, Firewall, Web, Docker, ESXi) and standardized logs using ECS.",
        "Implemented parsing, filtering, tagging, and transformation with Vector (VRL); optimized performance and resolved production issues (memory leaks, high load).",
        "Deployed HA architecture with OpenSearch Cluster, NGINX Load Balancer, and automated agent installation with failover support."
      ],
      "links": [
        {
          "label": "Deploy-SIEM-opensource",
          "url": "https://github.com/Lghthien/Deploy-SIEM-opensource"
        }
      ]
    },
    {
      "id": "e2",
      "date": "Oct 2025 – Nov 2025",
      "title": "NGINX CIS Benchmark Automation Tool",
      "badge": "academic",
      "badgeLabel": "Academic Project",
      "bullets": [
        "Developed an automation tool to harden and audit NGINX compliance with CIS Benchmark on Ubuntu servers via SSH.",
        "Implemented 40+ security checks (TLS, permissions, logging, request filtering) and automated secure SSL/TLS configuration.",
        "Supported multi-host deployment, backup/rollback mechanisms, and generated detailed JSON compliance reports (PASS/FAIL with remediation)."
      ],
      "links": [
        {
          "label": "Nginx_automation",
          "url": "https://github.com/Lghthien/Nginx_automation"
        }
      ]
    },
    {
      "id": "e3",
      "date": "Mar 2025 – Jun 2025",
      "title": "CI/CD Pipeline with Jenkins for Web Application",
      "badge": "personal",
      "badgeLabel": "Personal Project",
      "bullets": [
        "Developed a travel website using NestJS (backend) and NextJS (frontend), containerized with Docker.",
        "Provisioned a Jenkins server on AWS EC2 using Terraform for CI/CD automation.",
        "Integrated Trivy for Docker image security scanning and SonarQube for code quality analysis.",
        "Deployed applications using ArgoCD for GitOps-based continuous delivery.",
        "Monitored and visualized system metrics with Prometheus and Grafana."
      ],
      "links": [
        {
          "label": "CI-dacn",
          "url": "https://github.com/Lghthien/CI-dacn"
        },
        {
          "label": "infrastructure",
          "url": "https://github.com/Lghthien/infrastructure"
        }
      ]
    },
    {
      "id": "e4",
      "date": "Mar 2025 – May 2025",
      "title": "Automated Website Deployment on AWS",
      "badge": "academic",
      "badgeLabel": "Academic Project",
      "bullets": [
        "Developed a student management web application and provisioned cloud infrastructure on AWS with Terraform.",
        "Leveraged AWS native CI/CD tools: CodeCommit, CodeBuild, and CodeDeploy for automated deployments.",
        "Implemented high availability using Elastic Load Balancer and Auto Scaling Groups."
      ],
      "links": [
        {
          "label": "infrastructure_devops",
          "url": "https://github.com/Lghthien/infrastructure_devops"
        },
        {
          "label": "Source-Dev-ops",
          "url": "https://github.com/Lghthien/Source-Dev-ops"
        }
      ]
    }
  ],
  "projects": [
    {
      "id": "p5",
      "icon": "🦶",
      "name": "FootSense: IoT Foot-Arch Screening",
      "desc": "Two ESP32-S3 cameras with C++ firmware (MJPEG streaming, UDP discovery, IR-controlled lighting), a Python/OpenCV Arch Index pipeline, a Django proxy and a Flutter app that runs the whole scan on the phone. Stream tuned from ~5 to 12.5 fps.",
      "tags": [
        {
          "label": "ESP32-S3",
          "color": "orange"
        },
        {
          "label": "Flutter",
          "color": "green"
        },
        {
          "label": "OpenCV",
          "color": "purple"
        }
      ],
      "github": ""
    },
    {
      "id": "p6",
      "icon": "🦾",
      "name": "JointAssist: Home Rehab App",
      "desc": "Android app that turns 16 rehab exercises into games with real-time MediaPipe pose tracking, an offline-first Supabase (PostgreSQL + RLS) backend for 3 roles, and ~2,000 automated tests.",
      "tags": [
        {
          "label": "Flutter",
          "color": "green"
        },
        {
          "label": "MediaPipe",
          "color": "purple"
        },
        {
          "label": "Supabase",
          "color": ""
        }
      ],
      "github": ""
    },
    {
      "id": "p7",
      "icon": "🧪",
      "name": "BIAS Lab Manager",
      "desc": "Operations portal for 2 research labs: NestJS + Next.js + MongoDB with 200+ REST endpoints, deny-by-default JWT and RBAC, an audit trail, Docker Compose and 385 Playwright E2E tests.",
      "tags": [
        {
          "label": "NestJS",
          "color": ""
        },
        {
          "label": "Next.js",
          "color": ""
        },
        {
          "label": "Docker",
          "color": "green"
        }
      ],
      "github": ""
    },
    {
      "id": "p1",
      "icon": "🛡️",
      "name": "Open-Source SIEM System",
      "desc": "Full SIEM platform with OpenSearch + Wazuh + Vector. HA cluster, multi-source log pipelines, ECS normalization, and automated agent deployment.",
      "tags": [
        {
          "label": "OpenSearch",
          "color": "purple"
        },
        {
          "label": "Wazuh",
          "color": "purple"
        },
        {
          "label": "Docker",
          "color": ""
        }
      ],
      "github": "https://github.com/Lghthien/Deploy-SIEM-opensource"
    },
    {
      "id": "p3",
      "icon": "⚙️",
      "name": "Full DevSecOps Pipeline",
      "desc": "End-to-end CI/CD for a NestJS + NextJS app on AWS EKS. Jenkins + Trivy + SonarQube + ArgoCD + Prometheus/Grafana stack.",
      "tags": [
        {
          "label": "Jenkins",
          "color": ""
        },
        {
          "label": "ArgoCD",
          "color": "green"
        },
        {
          "label": "Terraform",
          "color": "orange"
        }
      ],
      "github": "https://github.com/Lghthien/CI-dacn"
    },
    {
      "id": "p2",
      "icon": "🔒",
      "name": "NGINX CIS Benchmark Tool",
      "desc": "Automated hardening & auditing tool for NGINX on Ubuntu via SSH. 40+ CIS checks, SSL automation, backup/rollback, JSON compliance reports.",
      "tags": [
        {
          "label": "Python",
          "color": "orange"
        },
        {
          "label": "NGINX",
          "color": "green"
        },
        {
          "label": "Ubuntu",
          "color": ""
        }
      ],
      "github": "https://github.com/Lghthien/Nginx_automation"
    },
    {
      "id": "p4",
      "icon": "☁️",
      "name": "AWS Infrastructure Automation",
      "desc": "Student management app deployed on AWS with Terraform IaC, CodePipeline CI/CD, Elastic Load Balancer, and Auto Scaling for high availability.",
      "tags": [
        {
          "label": "Terraform",
          "color": "orange"
        },
        {
          "label": "AWS",
          "color": ""
        },
        {
          "label": "CodeDeploy",
          "color": ""
        }
      ],
      "github": "https://github.com/Lghthien/infrastructure_devops"
    },
    {
      "id": "p8",
      "icon": "🗂️",
      "name": "Portfolio CMS (this site)",
      "desc": "This website: an Express 5 API on Vercel serverless with MongoDB Atlas (Mongoose), a vanilla-JS front end rendered from the API, and an admin panel with token sessions for editing every section.",
      "tags": [
        {
          "label": "Express",
          "color": ""
        },
        {
          "label": "MongoDB",
          "color": "orange"
        },
        {
          "label": "Vercel",
          "color": ""
        }
      ],
      "github": "https://github.com/Lghthien/portfolio"
    }
  ],
  "schoolProjects": [
    {
      "id": "sp1",
      "icon": "📚",
      "subject": "Intro to SE",
      "name": "Library Management Website",
      "desc": "Full-stack library system: NestJS + MongoDB API with JWT/bcrypt, email OTP and 3 roles (admin, librarian, user); Next.js front end for books, readers, loans and automatic late fines, with a Recharts dashboard. Docker multi-stage builds and Compose.",
      "tags": [
        {
          "label": "NestJS",
          "color": ""
        },
        {
          "label": "Next.js",
          "color": ""
        },
        {
          "label": "MongoDB",
          "color": "orange"
        },
        {
          "label": "Docker",
          "color": "green"
        }
      ],
      "github": "https://github.com/Lghthien/library-management-website",
      "githubLabel": "library-management-website"
    },
    {
      "id": "sp6",
      "icon": "🗺️",
      "subject": "SE347 – Software Engineering",
      "name": "SE347 Learning Roadmap",
      "desc": "Web platform providing structured learning roadmaps and resources for software engineering topics, built as a team project for SE347.",
      "tags": [
        {
          "label": "React",
          "color": ""
        },
        {
          "label": "Node.js",
          "color": ""
        },
        {
          "label": "REST API",
          "color": "orange"
        }
      ],
      "github": "https://github.com/Lghthien/SE347_Roadmap",
      "githubLabel": "SE347_Roadmap"
    },
    {
      "id": "sp7",
      "icon": "⚙️",
      "subject": "NT548 – DevOps",
      "name": "NT548 DevOps Lab Practice",
      "desc": "Hands-on DevOps lab exercises covering Docker, Kubernetes, CI/CD pipelines, and infrastructure-as-code using Terraform and GitHub Actions.",
      "tags": [
        {
          "label": "Docker",
          "color": ""
        },
        {
          "label": "Kubernetes",
          "color": ""
        },
        {
          "label": "Terraform",
          "color": "orange"
        }
      ],
      "github": "https://github.com/Lghthien/NT548-DevOps-ThucHanh",
      "githubLabel": "NT548-DevOps-ThucHanh"
    },
    {
      "id": "sp2",
      "icon": "🌱",
      "subject": "IoT",
      "name": "Gardenice – Smart Garden IoT",
      "desc": "Team IoT project that detects lettuce diseases: an ESP32 camera feeds a FastAPI + PyTorch classifier (bacterial, fungal, healthy); results go to S3, Lambda and API Gateway behind a React dashboard on CloudFront, provisioned with Terraform. Sensor data over MQTT.",
      "tags": [
        {
          "label": "ESP32",
          "color": "orange"
        },
        {
          "label": "PyTorch",
          "color": "purple"
        },
        {
          "label": "AWS",
          "color": ""
        },
        {
          "label": "MQTT",
          "color": "green"
        }
      ],
      "github": "https://github.com/Lghthien/Gardenice-IoT",
      "githubLabel": "Gardenice-IoT"
    },
    {
      "id": "sp3",
      "icon": "🌐",
      "subject": "SDN / Programmable Networks",
      "name": "SDN Multi-Access-Point Controller",
      "desc": "Mininet-WiFi simulation of a resort Wi-Fi network (3 APs, 8 mobile clients) with a Ryu OpenFlow 1.3 controller that balances clients across APs by RSSI, detects failed APs and moves their clients, plus a Flask + Chart.js dashboard refreshed every 2 s.",
      "tags": [
        {
          "label": "OpenFlow",
          "color": "purple"
        },
        {
          "label": "Ryu SDN",
          "color": ""
        },
        {
          "label": "Mininet-WiFi",
          "color": ""
        },
        {
          "label": "Python",
          "color": ""
        }
      ],
      "github": "https://github.com/Lghthien/SDN_multi-access-point",
      "githubLabel": "SDN_multi-access-point"
    },
    {
      "id": "sp4",
      "icon": "🏨",
      "subject": "Network Design",
      "name": "Resort Network Design Project",
      "desc": "Team network design for a 4-star resort: Core–Distribution–Access architecture, IP plan and VLANs per user group (staff, guests, IoT, cameras), DHCP, NAT and ACLs, Wi-Fi 6 with captive portal and roaming, plus firewall, DMZ, VPN, SNMP and IDS/IPS, with a cost estimate.",
      "tags": [
        {
          "label": "VLAN",
          "color": "orange"
        },
        {
          "label": "Wi-Fi 6",
          "color": ""
        },
        {
          "label": "Firewall / DMZ",
          "color": "purple"
        },
        {
          "label": "VPN",
          "color": ""
        }
      ],
      "github": "https://github.com/Lghthien/Network-Design-Project-Resort",
      "githubLabel": "Network-Design-Project-Resort"
    },
    {
      "id": "sp9",
      "icon": "🖥️",
      "subject": "Network Programming",
      "name": "Remote Desktop Tool",
      "desc": "Custom remote desktop application allowing real-time screen sharing and keyboard/mouse control over a local network using socket programming in C#.",
      "tags": [
        {
          "label": "C#",
          "color": "purple"
        },
        {
          "label": "Sockets",
          "color": ""
        },
        {
          "label": "RDP",
          "color": ""
        }
      ],
      "github": "https://github.com/Lghthien/remotedesktop",
      "githubLabel": "remotedesktop"
    },
    {
      "id": "sp8",
      "icon": "🎲",
      "subject": "Basic Network Programming",
      "name": "Monopoly WinForms (LAN)",
      "desc": "Multiplayer Monopoly board game built in C# WinForms with real-time LAN networking using TCP/IP sockets for peer-to-peer game state synchronisation.",
      "tags": [
        {
          "label": "C#",
          "color": "purple"
        },
        {
          "label": "WinForms",
          "color": ""
        },
        {
          "label": "TCP/IP",
          "color": "green"
        }
      ],
      "github": "https://github.com/Lghthien/Monopoly_winform",
      "githubLabel": "Monopoly_winform"
    },
    {
      "id": "sp5",
      "icon": "📱",
      "subject": "Mobile App",
      "name": "English Manager App",
      "desc": "Mobile application for learning and managing English vocabulary. Features flashcards, progress tracking, and quiz modes built for Android.",
      "tags": [
        {
          "label": "Android",
          "color": "green"
        },
        {
          "label": "Java",
          "color": ""
        },
        {
          "label": "SQLite",
          "color": ""
        }
      ],
      "github": "https://github.com/Lghthien/App_EnglishManager",
      "githubLabel": "App_EnglishManager"
    }
  ],
  "awards": [
    {
      "id": "a1",
      "icon": "🏆",
      "kind": "Award · 2026",
      "title": "Finalist, 10th National Biomedical Engineering Innovation Competition",
      "desc": "Taipei Medical University (TMU), Taiwan",
      "url": "https://drive.google.com/file/d/1DvWU-zoSg5Psew3vQkC4C5wTMFI2O104/view?usp=sharing",
      "urlLabel": "Certificate"
    },
    {
      "id": "a2",
      "icon": "📄",
      "kind": "ISET 2026",
      "title": "Smartphone-based pose estimation for rehabilitation monitoring",
      "desc": "8th International Symposium on Engineering and Technology",
      "url": "https://drive.google.com/file/d/1n-x1KJwULaX-TdE2MN1aCaqqhdQCflgj/view?usp=sharing",
      "urlLabel": "Certificate"
    },
    {
      "id": "a3",
      "icon": "📄",
      "kind": "ISET 2026",
      "title": "Paediatric heart murmur classification on Cortex-M33",
      "desc": "8th International Symposium on Engineering and Technology",
      "url": "https://drive.google.com/file/d/1c5OxmaygShF5fZDEZVOeRxO6JgjP7no2/view?usp=sharing",
      "urlLabel": "Certificate"
    },
    {
      "id": "a4",
      "icon": "🎤",
      "kind": "MAMM 2026",
      "title": "8th International Conference on Microactuators, Microsensors and Micromechanisms",
      "desc": "Conference certificate",
      "url": "https://drive.google.com/file/d/1ojxDG4hWw8nvd7ndbvCjdILwEPXx1CO5/view?usp=sharing",
      "urlLabel": "Certificate"
    }
  ]
};
