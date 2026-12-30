import { DIRECTIONS, PRODUCTS } from "@/data/portfolio";
import type { Direction, PortfolioVersion, Product } from "@/types";

const scientificAgents: Direction = {
  id: "ai4s",
  index: "02",
  title: "AI4S Agent Systems",
  subtitle: "科研智能体与工作流工程",
  intro:
    "面向生物医学科研中的生信数据分析、文献理解与知识检索，结合大模型、Agentic RAG 与专业分析方法，构建科研智能体系统。",
  image: "/images/proj-ai4s.png",
  tags: ["Bioinformatics", "Scientific Workflows", "Agentic RAG", "GraphRAG", "Biomedical Data Analysis"],
  modal: {
    overview:
      "围绕生物医学研究中的三类任务开发科研智能体，帮助研究人员复用分析流程、跨文献查找证据，并从非结构化资料中提取和整理研究数据。",
    keyWork: [
      {
        title: "BioLEGO · 生物信息学分析智能体平台",
        description:
          "负责分析组件的接口与工作流设计。以单细胞转录组学分析、蛋白质翻译后修饰（PTM）分析为例，梳理常用分析代码的输入、参数和输出，按步骤间的数据依赖组织成可复用的工作流。",
      },
      {
        title: "ArticleBase · 科研知识工程与 Agentic RAG",
        description:
          "利用大模型对科研文献分类，抽取实体及引用关系，构建领域知识图谱。将复杂科研问题拆分为检索任务，结合图谱和原文汇总多篇文献中的证据，回答科研问题。",
      },
      {
        title: "BioCurateGPT · 生物医学非结构化数据处理与挖掘",
        description:
          "面向生物医学数据库的审编需求，通过多智能体协作完成资料检索、信息抽取和数据审编，将分散在非结构化文本中的信息整理为结构化记录。",
      },
    ],
    expertise: ["Bioinformatics", "Workflow Design", "LLM Workflows", "Knowledge Graph", "Agentic RAG", "GraphRAG"],
    results: [
      "BioLEGO 支持单独运行分析组件，也能按相同参数重新执行整套工作流，便于复现和核对分析结果。",
      "ArticleBase 可按 3,800 多个细分领域自动归类文献。与早期 Naive RAG 相比，GraphRAG 的问答准确率和知识完整度提升了 20% 以上。",
      "BioCurateGPT 将原本依靠人工检索和整理的数据库审编任务串联成自动化流程。",
    ],
  },
};

const biolego: Product = {
  id: "biolego",
  name: "BioLEGO",
  en: "Bioinformatics agentic platform",
  desc: "生物信息学分析智能体平台，将常用分析方法封装为可复用的组件，支持按研究需求组合分析步骤、配置参数并复现分析流程。",
  tags: ["生信分析", "科研智能体", "工作流复用"],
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
};
