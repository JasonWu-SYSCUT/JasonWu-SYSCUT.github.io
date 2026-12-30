import { DIRECTIONS, EXPERIENCE, PRODUCTS } from "@/data/portfolio";
import type { Direction, PortfolioVersion, Product } from "@/types";

const scientificAgents: Direction = {
  id: "ai4s",
  index: "02",
  title: "AI4S Agent Systems",
  subtitle: "科研智能体与工作流工程",
  intro:
    "面向生物医学科研中的生信数据分析、文献理解与科研绘图，结合大模型、Agentic RAG 与专业分析方法，构建科研智能体系统。",
  image: "/images/proj-ai4s.png",
  tags: ["Bioinformatics", "Scientific Workflows", "Agentic RAG", "GraphRAG", "Biomedical Data"],
  compactTags: true,
  modal: {
    overview:
      "研究人工智能技术在生物医学领域的文献研读、生信数据分析、科研绘图与模型训练等科研流程中的应用。结合大语言模型、智能体、知识检索与专业分析方法，将科研领域的传统处理流程转化为更加智能、自动化的 AI 工作流。",
    keyWork: [
      {
        title: "科研智能体与 Agentic RAG",
        description:
          "基于领域语料库与知识图谱构建 RAG 和 GraphRAG 智能体，通过复杂科研问题拆解、意图识别、多轮检索与证据整合，实现跨文献的知识发现与科研问答。",
      },
      {
        title: "生物信息学分析与工作流工程",
        description:
          "面向单细胞转录组、Bulk RNA-seq 等组学数据分析，将数据质控、细胞注释、差异表达、功能富集等分析方法封装为可热插拔的组件，按需组合成科研工作流。规范数据输入输出与参数配置，通过 MCP 接口接入科研智能体，支持分析流程的灵活组合、复用与稳定复现。",
      },
      {
        title: "生物医学数据挖掘与知识工程",
        description:
          "面向大规模生物医学文献等非结构化数据，开展自动化采集、解析与信息抽取，对多源异构数据进行规范化处理。结合实体关系与文献引用网络构建知识图谱，形成持续自动化更新的高质量领域知识库。",
      },
      {
        title: "科研绘图与数据可视化",
        description:
          "围绕生物医学科研插图与生信数据可视化需求，探索自然语言交互、绘图代码生成与执行、多轮图表调整等智能化科研绘图方式。",
      },
    ],
    expertise: ["Bioinformatics", "Biomedical Data Engineering", "Scientific Workflows", "Agentic RAG", "GraphRAG", "Knowledge Graph"],
    results: [
      "将生信分析方法沉淀为可复用的专业分析插件与工作流，支持不同科研场景下的分析流程构建与复现。",
      "在涵盖 3,800+ 细分领域的标准化知识框架下，实现大规模科研文献的自动化归类与知识组织。",
      "GraphRAG 系统相关评估中，整体问答准确率及知识完整度相对早期 Naive RAG 提升 20% 以上。",
    ],
  },
};

const biolego: Product = {
  id: "biolego",
  name: "BioLEGO",
  en: "Bioinformatics agentic platform",
  desc: "将生物信息学分析方法封装为可组合的专业分析组件，支持组学数据分析工作流的灵活构建、稳定复现及科研智能体应用。",
  tags: ["组学数据分析", "科研智能体", "工作流工程"],
  icon: "/images/icon-biolego.svg",
  href: "https://hub.rjmart.cn/",
  hrefLabel: "Visit Site",
};

const plotgdp: Product = {
  id: "plotgdp",
  name: "PlotGDP",
  en: "AI Agent for Bioinformatics Plotting",
  desc: "上传生信数据并用自然语言描述绘图需求，智能体会生成并运行绘图代码。支持通过多轮对话调整图表，也可在浏览器中编辑和调试代码。",
  tags: ["生信可视化", "对话式编程", "代码生成"],
  icon: "/images/icon-plotgdp.svg",
  href: "https://plotgdp.biogdp.com/",
  hrefLabel: "Visit Site",
};

const kipp: Product = {
  id: "kipp",
  name: "KIPP",
  en: "Kinase Inhibition Profile Prediction",
  desc: "基于覆盖 354 种激酶的活性数据，系统比较分子表征和机器学习方法，预测化合物的激酶抑制谱与选择性。",
  tags: ["激酶抑制剂", "活性谱预测", "模型评测"],
  icon: "/images/icon-kipp.svg",
  paper: "https://link.springer.com/article/10.1186/s13321-023-00799-5",
  impactFactor: "7.1",
  citations: 52,
};

const parpi: Product = {
  id: "parpi-predict",
  name: "PARPi-Predict",
  en: "Multi-task FP-GNN for Selective PARP Inhibitors",
  desc: "融合分子指纹与图神经网络，通过多任务学习预测化合物对 4 种 PARP 亚型的抑制活性，并识别与亚型选择性相关的分子结构片段。",
  tags: ["PARP 抑制剂", "多任务学习", "FP-GNN"],
  icon: "/images/icon-parpi.svg",
  paper: "https://www.frontiersin.org/journals/pharmacology/articles/10.3389/fphar.2022.971369/full",
  impactFactor: "5.6",
  citations: 30,
};

export const AI4STEM: PortfolioVersion = {
  hero: {
    intro:
      "具备生物制药本科与生物信息学博士专业背景训练，兼具生物医学数据理解、机器学习建模及 Agent 系统工程经验。关注从科学问题抽象、分子表征与模型评测，到生物信息学分析方法的组件化、科研工作流与智能体系统落地。",
    tags: [
      "AI for Science",
      "Bioinformatics",
      "Machine Learning",
      "Agentic Workflows",
      "Harness Engineering",
      "Research Translation",
    ],
  },
  directions: DIRECTIONS.map((direction) => {
    if (direction.id === "ai4s") return scientificAgents;
    if (direction.id === "aidd") {
      return {
        ...direction,
        intro:
          "面向抗肿瘤、抗病毒及激酶相关药物发现任务，开展多来源分子数据治理、SMILES分子表征、多任务建模及系统评测，探索算法辅助药物分子筛选",
      };
    }
    return direction;
  }),
  products: PRODUCTS.flatMap((product) => {
    switch (product.id) {
      case "wenxian-toutiao": return [product, biolego];
      case "biogdp": return [{ ...product, citations: 2459 }];
      case "biotreasury": return [{ ...product, impactFactor: "8.0" }, plotgdp];
      case "vddb": return [kipp, parpi, product];
      default: return [product];
    }
  }),
  experience: EXPERIENCE.map((item) => {
    if (item.org !== "广州锐竞信息科技有限责任公司") return item;
    return {
      ...item,
      desc: "参与 ArticleBase、BioLEGO 与 BioCurateGPT 的研发，涵盖科研文献知识工程、Agentic RAG、生信分析工作流与生物医学数据审编。",
    };
  }),
};
