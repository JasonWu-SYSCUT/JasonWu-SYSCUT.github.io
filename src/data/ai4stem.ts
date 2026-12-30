import { DIRECTIONS } from "@/data/portfolio";
import type { Direction, PortfolioVersion } from "@/types";

const bioinformatics: Direction = {
  id: "bioinformatics",
  index: "02",
  title: "Bioinformatics Workflows",
  subtitle: "生信分析工作流与科研智能体",
  intro:
    "为单细胞转录组和蛋白质翻译后修饰（PTM）分析设计组件接口，把团队常用的分析代码组织成可复现的工作流。",
  image: "/images/proj-bioinformatics.svg",
  tags: ["单细胞转录组", "蛋白质翻译后修饰", "工具接口", "工作流设计"],
  modal: {
    overview:
      "实验室的同事负责单细胞转录组和蛋白质翻译后修饰（PTM）的具体数据分析。我负责设计工具接口与工作流，和他们一起把不同课题中反复用到的分析代码封装成可复用的组件。",
    keyWork: [
      "与分析同事梳理每个步骤需要的数据、可调参数和输出结果，据此设计组件的调用接口。",
      "根据分析步骤之间的数据依赖编排工作流，明确上一步的结果如何传给下一步。",
      "在科研智能体项目中，用大模型抽取文献中的实体和引用关系，构建领域知识图谱，并用多智能体协作完成生物医学数据审编。",
    ],
    expertise: ["Bioinformatics", "Workflow Design", "Tool Integration", "GraphRAG", "Multi-Agent Systems"],
    results: [
      "实验室成员可以单独调用分析组件，也可以用相同的数据和参数重跑整套流程，便于复现和核对分析结果。",
      "ArticleBase 支持 3,800 多个细分领域的文献归类。与早期 Naive RAG 相比，GraphRAG 的问答准确率和知识完整度提升了 20% 以上。",
      "BioCurateGPT 将生物医学数据库的资料检索与数据审编串联为自动化工作流。",
    ],
  },
};

export const AI4STEM: PortfolioVersion = {
  hero: {
    focus: "AI for Science · STEM Agents",
    headline: "生物信息学 × 科研智能体",
    subtitle: "中山大学生命科学学院 · 博士在读",
    intro:
      "我负责生信工具接口与工作流设计，帮助团队复用单细胞转录组和蛋白质翻译后修饰的分析代码。我曾训练和评测 1,800 多个药物活性预测模型，并在腾讯参与多智能体系统研发。",
    tags: ["Bioinformatics", "Scientific Workflows", "AI for Science", "Molecular ML", "Agent Systems", "Model Evaluation"],
  },
  directionIntro: "从药物分子活性预测到生信分析工作流，再到腾讯的智能体工具调用与多智能体协作。",
  directions: DIRECTIONS.map((direction) => {
    if (direction.id === "ai4s") return bioinformatics;
    if (direction.id === "aidd") {
      return {
        ...direction,
        intro: "面向抗肿瘤、抗病毒和激酶相关药物研发，整理多源分子数据，比较不同分子表征与模型在生物活性预测任务中的表现。",
      };
    }
    return direction;
  }),
};
