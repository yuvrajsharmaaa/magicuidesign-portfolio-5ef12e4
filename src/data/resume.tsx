import { Icons } from "@/components/icons";
import {
  HomeIcon,
  NotebookIcon,
  DownloadIcon,
  ScanTextIcon,
  BrainCircuitIcon,
  DatabaseIcon,
  ActivityIcon,
  FileCode2Icon,
} from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Docker } from "@/components/ui/svgs/docker";
import {
  PyTorch,
  TensorFlow,
  FastAPI,
  Cpp,
  JavaScript,
  Threejs,
  Azure,
  Aws,
  Oracle,
  OpenCV,
  Git,
  Unity,
  Godot,
} from "@/components/ui/svgs/tech-icons";

export const DATA = {
  name: "Yuvraj Sharma",
  initials: "YS",
  url: "https://yuvrajwork.vercel.app",
  location: "Delhi NCR, India",
  locationLink: "https://www.google.com/maps/place/Delhi+NCR,+India",
  description: "I make AI that people can use.",
  summary:
    "I'm an ML-focused software engineer who builds AI systems that make it from prototype to production. My background spans **machine learning**, **full-stack engineering**, and **visual computing**, and I use all three to ship products people actually use.\n\nToday, my focus is on building reliable, end-to-end ML pipelines—covering data preprocessing, model training, and inference optimization—and wrapping them in asynchronous APIs that run smoothly on real-world hardware. My toolkit includes **Python, C/C++, PyTorch, TensorFlow, OpenCV, and FastAPI**, paired with the web stack needed to deploy models as usable services rather than static notebooks.\n\nAlongside my AI work, I've delivered **30+ web applications** for local and international clients using **React, Node.js, and Three.js**. That experience taught me to start with the problem, not the model, and it shapes how I approach every ML build: define the real need, build the simplest thing that works, then iterate.\n\nOutside work, I build side projects and compete in hackathons. My process is to try something new, break it, work out why it broke, and build it better the next time.\n\nI'm graduating in **May 2027** and looking for ML engineering internships or entry-level roles where I can help take models from idea to production. If that's what your team needs, let's connect.",
  avatarUrl: "/me.png",
  skills: [
    { name: "Python", icon: Python },
    { name: "C/C++", icon: Cpp },
    { name: "PyTorch", icon: PyTorch },
    { name: "TensorFlow", icon: TensorFlow },
    { name: "OpenCV", icon: OpenCV },
    { name: "Scikit-learn", icon: BrainCircuitIcon },
    { name: "Computer Vision & NLP", icon: BrainCircuitIcon },
    { name: "Reinforcement Learning", icon: ActivityIcon },
    { name: "PaddleOCR & PP-StructureV3", icon: ScanTextIcon },
    { name: "FastAPI", icon: FastAPI },
    { name: "Pydantic & PyMuPDF", icon: FileCode2Icon },
    { name: "SQL & SQLite", icon: DatabaseIcon },
    { name: "Oracle Database", icon: Oracle },
    { name: "Docker", icon: Docker },
    { name: "AWS (EC2, ECS)", icon: Aws },
    { name: "Microsoft Azure", icon: Azure },
    { name: "Git", icon: Git },
    { name: "Grafana", icon: ActivityIcon },
    { name: "React", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "Node.js", icon: Nodejs },
    { name: "TypeScript", icon: Typescript },
    { name: "JavaScript", icon: JavaScript },
    { name: "Three.js", icon: Threejs },
    { name: "Unity", icon: Unity },
    { name: "Godot", icon: Godot },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
    {
      href: "https://drive.google.com/file/d/1b1CG3_gh19gc-7g_UOMv6-bPV0NgIerL/view?usp=sharing",
      icon: DownloadIcon,
      label: "Resume",
    },
  ],
  contact: {
    email: "yuvrajsharmaa2022@gmail.com",
    tel: "+91-99589-10083",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/yuvrajsharmaaa",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/yuvrajsharma03",
        icon: Icons.linkedin,
        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/bacardisharma",
        icon: Icons.x,
        navbar: true,
      },
      Youtube: {
        name: "Youtube",
        url: "https://www.youtube.com/@TheEngineeRooom",
        icon: Icons.youtube,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:yuvrajsharmaa2022@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Volks Energies",
      badges: ["Internship"],
      href: "https://volksenergie.in/",
      location: "New Delhi, India",
      title: "Software Developer Intern",
      logoUrl: "/volksenergie.png",
      start: "Jul 2026",
      end: "Present",
      description:
        "- Designed and deployed a multilingual OCR pipeline using **PaddleOCR** and **PP-StructureV3** to extract structured information from scanned and digital government tender documents.\n- Automated extraction of EMD, Tender Fee, NIT Number, Submission Dates, Organization Details, and procurement metadata using OCR and rule-based parsing.\n- Developed asynchronous **FastAPI** microservices with background job processing and live status tracking for the company's Tender Management System.",
    },
    {
      company: "ArchDo",
      badges: ["Freelance"],
      href: "https://www.instagram.com/archdo.in/",
      location: "New Delhi, India",
      title: "Freelance Full-Stack Developer",
      logoUrl: "/archdo.png",
      start: "Sep 2024",
      end: "Present",
      description:
        "- Delivered **30+ production web applications** for local and international clients using **React**, **Node.js**, and **Three.js**.\n- Built responsive user interfaces and deployment-ready web features for client projects involving AR/VR, interactive 3D visualization, and real-world architecture workflows.",
    },
  ],

  leadership: [
    {
      organization: "TheEngineeRoom",
      href: "https://www.youtube.com/@TheEngineeRooom",
      location: "New Delhi, India",
      role: "Founder & Community Lead",
      logoUrl: "/engineeroom.png",
      dates: "Jan 2025 - Present",
      description:
        "Founded and led a community of **300+ developers** focused on AI, game development, and emerging technologies. Conducted **7+ technical workshops** on Unity, Godot, Blender, and parametric design while mentoring **100+ students**.",
    },
    {
      organization: "Dr. OP Bhalla Foundation",
      href: "https://dropbhallafoundation.org/student-platforms/#council",
      location: "Faridabad, Haryana",
      role: "Literacy Coordinator",
      logoUrl: "",
      dates: "2024 - Present",
      description:
        "Mentored over **200 underprivileged students** in digital literacy and information technology.",
    },
  ],

  education: [
    {
      school: "Manav Rachna International Institute of Research & Studies",
      href: "https://manavrachna.edu.in/mriirs",
      degree: "B.Tech in Computer Science & Engineering (AI & ML)",
      logoUrl: "/mriirs.png",
      start: "2023",
      end: "Expected May 2027",
    },
    {
      school: "Apeejay School, Faridabad",
      href: "https://www.apeejay.edu/",
      degree: "CBSE Class XII (Non-Medical)",
      logoUrl: "/apeejay.png",
      start: "Graduated",
      end: "Mar 2023",
    },
  ],

  certifications: [
    {
      title: "Azure Data Scientist Associate",
      issuer: "Microsoft",
      date: "May 2026",
      href: "https://learn.microsoft.com/en-gb/users/YUVRAJSHARMA-1131/credentials/281AE992E0773A84",
      icon: Azure,
    },
    {
      title: "Oracle Database Fundamentals",
      issuer: "Oracle",
      date: "May 2025",
      href: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=2B7DD0C9A3C6E0C0B1E4E23E0BCDAF120A95634EEBBBFC250C0EBFB08388788A",
      icon: Oracle,
    },
    {
      title: "Azure AI Fundamentals",
      issuer: "Microsoft",
      date: "Feb 2025",
      href: "https://www.certiport.com/portal/Pages/PrintTranscriptInfo.aspx?action=Cert&id=455&cvid=gnWkOtsrGD5reUV8ga1I9Q==",
      icon: Azure,
    },
  ],

  projects: [
    {
      title: "TENDER_VOLKS — AI Tender Document Intelligence",
      href: "https://github.com/yuvrajsharmaaa/TENDER_VOLKS",
      dates: "2026",
      active: true,
      description:
        "Designed an end-to-end multilingual (Hindi-English) document intelligence pipeline featuring PDF preprocessing, layout analysis, table extraction, and structured JSON generation for scanned government tender documents. Processes typical 6–8 page GeM tender documents in under **81 seconds** on CPU-only hardware with confidence scores and block-level traceability.",
      technologies: [
        "Python",
        "FastAPI",
        "PaddleOCR",
        "PP-StructureV3",
        "PyMuPDF",
        "Pydantic",
        "SQLite",
      ],
      links: [
        {
          type: "Case Study",
          href: "/blog/tender-volks-document-intelligence",
          icon: <NotebookIcon className="size-3" />,
        },
        {
          type: "GitHub",
          href: "https://github.com/yuvrajsharmaaa/TENDER_VOLKS",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/tender-volks.png",
      video: "",
    },
    {
      title: "RL Traffic Signal Optimization",
      href: "https://github.com/yuvrajsharmaaa/RLTrafficManagment",
      dates: "Dec 2025",
      active: true,
      description:
        "Trained a Q-learning & deep reinforcement learning agent (DQN/PPO) for multi-intersection traffic signal optimization in SUMO simulator, **reducing average vehicle waiting time by 23%** across varying traffic scenarios and reward functions.",
      technologies: [
        "Python",
        "SUMO",
        "Q-learning",
        "PyTorch",
        "DQN",
        "PPO",
        "Gymnasium",
      ],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/yuvrajsharmaaa/RLTrafficManagment",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/Rltraffic.png",
      video: "",
    },
    {
      title: "4Walls — Interior Visualization Platform",
      href: "https://4walls-dusky.vercel.app/",
      dates: "2026",
      active: true,
      description:
        "Interactive web application for real-time visualization of wall layouts, interior finishes, and AI-generated photorealistic 3D interior renders from 2D floor plans. Built with responsive React interfaces and dynamic rendering for architecture and interior design workflows.",
      technologies: [
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Puter.js SDK",
        "AI Renders",
      ],
      links: [
        {
          type: "Live Demo",
          href: "https://4walls-dusky.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "GitHub",
          href: "https://github.com/yuvrajsharmaaa/4walls",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/4wall.png",
      video: "",
    },
    {
      title: "Kitchen AI",
      href: "https://github.com/yuvrajsharmaaa/kitchenai",
      dates: "Feb 2026 - Apr 2026",
      active: true,
      description:
        "A local-first redesign tool that combines semantic segmentation (SegFormer) with Stable Diffusion inpainting to swap out kitchen surfaces — floors, cabinets, backsplash, countertops — based on a text-driven style. Runs entirely on local hardware.",
      technologies: [
        "Python",
        "FastAPI",
        "Next.js",
        "Stable Diffusion",
        "SegFormer",
        "PyTorch",
        "Tailwind CSS",
        "TypeScript",
      ],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/yuvrajsharmaaa/kitchenai",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Demo Video",
          href: "https://drive.google.com/file/d/1A-Nrth29YXSgPVSNeFM0EsnOMUIb_Ztl/view?usp=sharing",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/kitcheAi.png",
      video: "",
    },
    {
      title: "ResuMax",
      href: "https://resu-max-omega.vercel.app/",
      dates: "Nov 2025 - Jan 2026",
      active: true,
      description:
        "An intelligent web application that automates resume evaluation using NLP and Machine Learning. Extracts skills, experience, and education, predicts ATS scores, and provides personalized feedback using NER, TF-IDF, and semantic analysis.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Machine Learning",
        "NLP",
        "TF-IDF",
        "NER",
        "Semantic Analysis",
      ],
      links: [
        {
          type: "Website",
          href: "https://resu-max-omega.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "GitHub",
          href: "https://github.com/yuvrajsharmaaa/ResuMax",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/resumax.png",
      video: "",
    },
    {
      title: "Lorri",
      href: "https://github.com/yuvrajsharmaaa/Lorri",
      dates: "Jan 2025 - Mar 2025",
      active: true,
      description:
        "Platform combining AI-powered music generation with Solana blockchain to create unique music tracks from text descriptions and mint them as verifiable NFTs.",
      technologies: [
        "AI Music Generation",
        "Solana Blockchain",
        "NFT Minting",
        "Node.js",
        "PostgreSQL",
        "Next.js",
      ],
      links: [
        {
          type: "Website",
          href: "https://lorri-6td5.vercel.app/auth/sign-in",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "GitHub",
          href: "https://github.com/yuvrajsharmaaa/Lorri",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/lorri.png",
      video: "",
    },
    {
      title: "TerminalCraft",
      href: "https://github.com/yuvrajsharmaaa/Terminacraft",
      dates: "Feb 2025 - Apr 2025",
      active: true,
      description:
        "Interactive Minecraft-style terminal game for the web. Chat with a sassy version of Steve who roasts users, triggers random Minecraft events, and responds to commands in a retro terminal interface.",
      technologies: ["HTML", "CSS", "JavaScript", "Node.js"],
      links: [
        {
          type: "Website",
          href: "https://terminalcraft-azure.vercel.app/mc-terminal.html",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "GitHub",
          href: "https://github.com/yuvrajsharmaaa/Terminacraft",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/terminalcraft.png",
      video: "",
    },
    {
      title: "Cattle Classification using DL",
      href: "https://colab.research.google.com/drive/1yg7HOjnf747Lv9Y6uCdBjK5XLdjmtPHL?usp=sharing",
      dates: "Apr 2024 - Sep 2025",
      active: true,
      description:
        "Deep learning–based cow patch detection system using a fine-tuned ResNet50 model. Implemented image preprocessing, Adam optimization with learning rate scheduling, and evaluated accuracy, precision, recall, F1-score, and confusion matrices.",
      technologies: [
        "Python",
        "PyTorch",
        "Torchvision",
        "NumPy",
        "Matplotlib",
        "Scikit-learn",
      ],
      links: [
        {
          type: "Colab Notebook",
          href: "https://colab.research.google.com/drive/1yg7HOjnf747Lv9Y6uCdBjK5XLdjmtPHL?usp=sharing",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/cattle.png",
      video: "",
    },
  ],
  hackathons: [
    {
      title: "Monad Blitz Delhi",
      dates: "January 2026",
      location: "New Delhi, India",
      description:
        "A full-stack decentralized platform for music remix competitions built on the Monad blockchain, featuring on-chain voting, prize pools, and real-time leaderboards. Includes NFT remix minting, automatic prize distribution, and IPFS integration.",
      image:
        "https://opengraph.githubassets.com/c621d169d611c44c1dd9c946f41e505ca65e7d8a311e64fb62a9badfada9c76b/yuvrajsharmaaa/Sonad",
      links: [
        {
          title: "GitHub",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/yuvrajsharmaaa/Sonad",
        },
        {
          title: "Site",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://monad-blitz-delhi-bacardisharma.vercel.app/",
        },
      ],
    },
    {
      title: "Aptos Hackathon",
      dates: "October 2025",
      location: "New Delhi, India",
      description:
        "SplitWise DApp makes it easy to split expenses with friends using blockchain technology. No more awkward conversations about who owes what — let the blockchain handle it with gasless transactions!",
      image: "",
      links: [
        {
          title: "GitHub",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/yuvrajsharmaaa/SmoothSplit",
        },
        {
          title: "Site",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://smooth-split.vercel.app/",
        },
      ],
    },
    {
      title: "TON Hackathon",
      dates: "October 2025",
      location: "Online",
      description:
        "A blockchain-based job platform connecting daily wage workers with employers via the TON blockchain. Enables trusted job postings, on-chain reputation, and escrowed Toncoin payments through Telegram integration.",
      image:
        "https://imgs.search.brave.com/2sERYmkVoaytGKKyhO10mOcSzZ2ohV06JRpgnl0swWg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hbHRj/b2luc2JveC5jb20v/d3AtY29udGVudC91/cGxvYWRzLzIwMjMv/MDEvdG9uLWZ1bGwt/dG9uY29pbi1sb2dv/LTMwMHgxMTUud2Vi/cA",
      links: [
        {
          title: "GitHub",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/yuvrajsharmaaa/WajoB",
        },
      ],
    },
    {
      title: "ETHGlobal New Delhi",
      dates: "September 2025",
      location: "New Delhi, India",
      description:
        "A dynamic blockchain platform for real estate tokenization with ERC-3643 compliance and advanced lease management. Features configurable property creation, rent-to-own conversions, and real-time compliance tracking.",
      image:
        "https://imgs.search.brave.com/8-DIpegUueTv2c8c16ewrFdUV3MeNkE1sn9Yt5Bzymw/rs:fit:200:200:1:0/g:ce/aHR0cHM6Ly95dDMu/Z29vZ2xldXNlcmNv/bnRlbnQuY29tL3l0/Yy9BSWRyb19rYUp0/VVVpQ2lMOGhKZVRu/VEJkN2NoVXJoWm5l/ZHVWRnljRVVFeG1l/UVpwekk9czkwMC1j/LWstYzB4MDBmZmZm/ZmYtbm8tcmo",
      links: [
        {
          title: "GitHub",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/yuvrajsharmaaa/ArEstate",
        },
        {
          title: "Site",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://ar-estate.vercel.app",
        },
      ],
    },
  ],
} as const;
