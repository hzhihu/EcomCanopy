export type FeatureNoteSection = {
    id: string;
    number: string;
    title: string;
    tocTitle?: string;
    paragraphs: string[];
    paragraphsMobile?: string[];
    closing?: string;
    quote?: {
        text: string;
        source: string;
    };
    list?: string[];
    listMobile?: string[];
    image?: string;
    imageMobile?: string;
    imageAlt?: string;
    imageCaption?: string;
    imageBeforeQuote?: boolean;
};

export type FeatureNoteResult = {
    value: string;
    title: string;
    note: string;
};

export type FeatureNoteRelated = {
    slug: string;
    category: string;
    title: string;
    meta: string;
    image: string;
    imageMobile: string;
    imageAlt: string;
};

export type FeatureNoteArticle = {
    slug: string;
    eyebrow: string;
    eyebrowMobile?: string;
    fieldNote: string;
    fieldNoteMobile?: string;
    title: string;
    subtitle: string;
    intro: string;
    introMobile: string;
    // SEO 标题与描述单独维护：H1 面向阅读，meta 面向搜索结果，两者不必完全相同
    seoTitle: string;
    seoDescription: string;
    keywords: string[];
    author: string;
    date: string;
    readTime: string;
    category: string;
    status: string;
    sidebarReadTime: string;
    breadcrumbLabel: string;
    cover: string;
    coverMobile: string;
    coverVariant?: "wide" | "portrait";
    coverAlt: string;
    coverCaption: string;
    coverCaptionMobile?: string;
    lead: string;
    leadMobile?: string;
    sections: FeatureNoteSection[];
    tags: string[];
    results: FeatureNoteResult[];
    resultTitle: string;
    resultNote: string;
    sourceNotes: string[];
    sourceNotesMobile?: string[];
    previous: string;
    previousSlug: string;
    next: string;
    nextSlug: string;
    related: FeatureNoteRelated[];
    resultKicker: string;
    resultEyebrow: string;
    relatedKicker: string;
    relatedKickerMobile?: string;
    relatedTitle: string;
    relatedTitleMobile?: string;
    relatedMoreLabel: string;
    backLabel: string;
    ogImage: string;
};

// 三篇「方案拆解」共用同一组相关阅读；封面同时用于列表卡片，避免重复导出素材
const sharedRelated: FeatureNoteRelated[] = [
    {
        slug: "review-analysis",
        category: "方案拆解 / 01",
        title: "跨境电商差评分析工作流",
        meta: "约 5 分钟",
        image: "/images/related-boxes.jpg",
        imageMobile: "/images/related-notes-mobile.jpg",
        imageAlt: "仓库中的纸箱与记录板",
    },
    {
        slug: "inventory-alert",
        category: "方案拆解 / 02",
        title: "低库存预警与补货建议工作流",
        meta: "约 6 分钟",
        image: "/images/related-desk.jpg",
        imageMobile: "/images/related-ledger-mobile.jpg",
        imageAlt: "桌面电脑与仓库库存记录",
    },
    {
        slug: "rag-knowledge-base",
        category: "方案拆解 / 03",
        title: "RAG 在跨境电商的六类知识库场景",
        meta: "约 5 分钟",
        image: "/images/related-warehouse.jpg",
        imageMobile: "/images/related-aisle-mobile.jpg",
        imageAlt: "仓库货架之间的过道",
    },
];

export const featureNotes: FeatureNoteArticle[] = [
    {
        slug: "review-analysis",
        eyebrow: "方案拆解 / 01",
        eyebrowMobile: "方案拆解 / 01 · 差评分析",
        fieldNote: "约 5 分钟",
        fieldNoteMobile: "约 5 分钟",
        title: "差评分析如何接入跨境电商运营流程：一份 Agent 方案拆解",
        subtitle: "REVIEW ANALYSIS / AGENT WORKFLOW",
        intro: "把零散的低星评论整理成可复核的主题、频率与代表评论，再由运营人员判断下一步处理。",
        introMobile: "把低星评论整理成可复核的主题与频率，再由运营人员判断后续动作。",
        seoTitle: "跨境电商差评分析怎么做？Agent 工作流拆解｜EcomCanopy",
        seoDescription:
            "用 AI 做跨境电商差评分析：从低星评论中归类主题、统计频率、提取代表评论，再交给运营人员复核。附 Agent 工作流与自动化边界。",
        keywords: [
            "跨境电商差评分析",
            "差评分析",
            "AI 差评分析",
            "差评归类",
            "Agent 工作流",
            "人工审核",
        ],
        author: "文 / hzhihu",
        date: "",
        readTime: "约 5 分钟",
        category: "方案拆解",
        status: "",
        sidebarReadTime: "约 5 分钟",
        breadcrumbLabel: "NOTE 01 · 差评分析",
        cover: "/images/articles/note-review-cover.webp",
        coverMobile: "/images/articles/note-review-cover-mobile.webp",
        coverAlt: "米色桌面上摊开的评论卡片、咖啡与四步流程带",
        coverCaption: "图 01 / 差评分析流程：评论收集、主题归类、频率统计与人工复核。",
        lead:
            "差评既是客户反馈，也是产品与服务问题的线索。只要求模型做一段总结，往往难以支持后续处理。更实用的方案，是拆分主题归类、频率统计、代表评论提取和人工复核，让结论能够回到原始评论中检查。",
        sections: [
            {
                id: "process",
                number: "01 / 流程",
                title: "差评分析流程：从主题走向处理动作",
                tocTitle: "差评分析流程",
                paragraphs: [
                    "新评论可以触发单条分析，也可以按最近 60 天收集 1～3 星评论进行批量处理。参考方案还建议以 50 条以上低星评论作为批量输入，观察重复出现的问题主题。",
                    "流程可拆为四步：收集评论；识别主题并统计频率；输出痛点、代表评论、改进方向与优先级；再由运营人员审核分类和建议。模型负责整理与起草，人负责判断是否符合产品事实和售后政策。",
                ],
                paragraphsMobile: [
                    "参考方案可用新 Review 触发单条分析，也可按最近 60 天收集 1～3 星评论批量处理；批量输入建议超过 50 条，以便观察重复主题。",
                    "流程包括评论收集、主题归类与频率统计、结构化输出、运营审核。输出保留代表评论、改进方向和优先级；回复草稿在核对产品事实与售后政策后再使用。",
                ],
                quote: {
                    text: "主题标签之外，还要保留出现频率与代表评论，让审核者能回到原文核对归类是否合理。",
                    source: "阅读提示 / 主题要能回到原文",
                },
            },
            {
                id: "review",
                number: "02 / 复核",
                title: "差评归类结果如何复核",
                paragraphs: [
                    "结果可统一为情感、问题类别、关键痛点、严重程度、回复草稿和人工介入标记。批量分析时再分列短期应对、长期改善与优先级，使运营人员既看趋势，也能核对代表评论。",
                ],
                list: [
                    "主题分类与频次：先归纳常见问题，再按评论实际情况调整类别。",
                    "代表评论与原文：保留可回查内容，避免把不同原因合并成模糊标签。",
                    "回复草稿与改进建议分开处理，均交由相应人员审核。",
                ],
                image: "/images/articles/note-review-figure.webp",
                imageMobile: "/images/articles/note-review-figure-mobile.webp",
                imageAlt: "结构化评论结果：主题、代表评论、建议动作与审核状态",
                imageCaption: "图 02 / 结构化结果：主题、代表评论、建议动作与审核状态。",
            },
            {
                id: "boundary",
                number: "03 / 边界",
                title: "自动化负责整理，业务人员负责确认",
                tocTitle: "自动化的处理边界",
                paragraphs: [
                    "工作流可由采集、分析、结果分流和人工审核组成。回复草稿应受产品资料与售后政策约束；未提供的功能、材质、认证或效果不能被补写。涉及退款、赔偿、时效或政策例外时，应由有权限的人员确认。",
                ],
                closing: "让主题有频率、结论有依据，差评分析才更容易进入运营改进。",
            },
        ],
        tags: ["差评分析", "AI 运营", "人工审核"],
        results: [
            {
                value: "01",
                title: "结构化归类",
                note: "统一记录情感、类别、痛点与严重程度，方便跨批次比较。",
            },
            {
                value: "02",
                title: "证据可回查",
                note: "保留频率与代表评论，审核时能对照原文，避免模糊归类。",
            },
            {
                value: "03",
                title: "建议待复核",
                note: "回复草稿、售后承诺与产品改进建议分别审核后再使用。",
            },
        ],
        resultTitle: "让评论结论回到运营动作",
        resultNote: "流程示意为方案结构，具体分类与审核规则需结合业务资料调整。",
        sourceNotes: [
            "《10 个跨境电商 Agent 场景》· 场景 2 将新 Review 触发、情感与主题识别、回复草稿和运营审核串成一条处理链；素材也列出响应时长目标。",
            "《跨境电商场景 Prompt 模板库》· 模板 15 围绕最近 60 天的 1～3 星评论，要求归类、统计频率并区分短期应对与长期改善；模板 16 补充多语言回复和语气变体。",
            "《10 个电商自动化工作流的详细实现方案》· 工作流 1 展开定时采集、逐条分析、按状态分流、表格留档与通知等节点，并说明回复须符合产品资料和售后政策。",
        ],
        sourceNotesMobile: [
            "《10 个跨境电商 Agent 场景》· 场景 2 将新 Review 触发、情感与主题识别、回复草稿和运营审核串成一条处理链；素材也列出响应时长目标。",
            "《跨境电商场景 Prompt 模板库》· 模板 15 围绕最近 60 天的 1～3 星评论，要求归类、统计频率并区分短期应对与长期改善；模板 16 补充多语言回复和语气变体。",
            "《10 个电商自动化工作流的详细实现方案》· 工作流 1 展开定时采集、逐条分析、按状态分流、表格留档与通知等节点，并说明回复须符合产品资料和售后政策。",
        ],
        previous: "RAG 在跨境电商的六类知识库场景",
        previousSlug: "rag-knowledge-base",
        next: "低库存预警与补货建议工作流",
        nextSlug: "inventory-alert",
        related: sharedRelated,
        resultKicker: "04 / 方案要点",
        resultEyebrow: "WORKFLOW / REVIEW",
        relatedKicker: "05 / 继续阅读",
        relatedKickerMobile: "05 / 本组文章",
        relatedTitle: "继续阅读方案拆解",
        relatedTitleMobile: "三篇方案拆解",
        relatedMoreLabel: "查看全部文章",
        backLabel: "返回案例与笔记，看更多文章",
        ogImage: "/images/og-cases.jpg",
    },
    {
        slug: "inventory-alert",
        eyebrow: "方案拆解 / 02",
        eyebrowMobile: "方案拆解 / 02 · 库存",
        fieldNote: "约 6 分钟",
        fieldNoteMobile: "约 6 分钟",
        title: "低库存预警与补货建议：一条跨境电商自动化工作流拆解",
        subtitle: "INVENTORY ALERTS / REPLENISHMENT WORKFLOW",
        intro: "先用可售天数发现库存风险，再把销售、库存和供应商交期整理成供运营人员判断的补货建议。",
        introMobile: "先用可售天数发现库存风险，再把销售、库存和交期整理成补货建议。",
        seoTitle: "低库存预警与补货建议：跨境电商自动化工作流｜EcomCanopy",
        seoDescription:
            "低库存预警如何自动化？用可售天数发现风险，再结合销售、库存与供应商交期生成补货建议。拆解定时任务、阈值设置与人工确认边界。",
        keywords: [
            "低库存预警",
            "库存预警",
            "补货建议",
            "跨境电商自动化",
            "可售天数",
            "安全库存",
            "SP-API",
        ],
        author: "文 / hzhihu",
        date: "",
        readTime: "约 6 分钟",
        category: "方案拆解",
        status: "",
        sidebarReadTime: "约 6 分钟",
        breadcrumbLabel: "NOTE 02 · 低库存预警",
        cover: "/images/articles/note-inventory-cover.webp",
        coverMobile: "/images/articles/note-inventory-cover-mobile.webp",
        coverVariant: "wide",
        coverAlt: "可售天数刻度图与低库存预警规则示意",
        coverCaption:
            "图 01 / 每天 09:00 通过 SP-API 获取库存，以「当前库存 ÷ 日均销量」估算可售天数；少于 14 天即通知运营，并写入表格。阈值来自参考方案，应按商品与业务节奏调整。",
        coverCaptionMobile:
            "图 01 / 每天 09:00 通过 SP-API 读取库存，以「当前库存 ÷ 日均销量」估算可售天数；少于 14 天即通知运营，并写入表格。",
        lead:
            "库存预警的第一步不是让 AI 决定采购数量，而是尽早发现库存可能无法覆盖后续销售。参考材料从一个简单规则开始：定时获取库存数据，用当前库存和日均销量估算可售天数；低于阈值时提醒，并记录触发原因。",
        leadMobile:
            "库存预警的第一步不是让 AI 决定采购数量，而是尽早发现库存可能无法覆盖后续销售。定时获取库存，用当前库存和日均销量估算可售天数；低于阈值时提醒并记录原因。",
        sections: [
            {
                id: "alert",
                number: "01 / 预警",
                title: "库存预警：先发现风险，再谈补货",
                paragraphs: [
                    "参考方案每天上午 9 点通过 SP-API 获取库存，以“当前库存 ÷ 日均销量”计算可售天数，少于 14 天时通过 Slack 或邮件通知，并把结果写入 Google Sheets。",
                    "这条流程先回答一个具体问题：哪些商品需要运营人员尽快查看？阈值来自参考方案，应用时应根据商品和业务节奏调整；是否补货、补多少，则需要更多信息。",
                ],
                paragraphsMobile: [
                    "参考方案每天上午 9 点通过 SP-API 获取库存，以“当前库存 ÷ 日均销量”计算可售天数，低于 14 天后通知并写入表格。",
                    "阈值来自参考方案，应用时应按商品和业务节奏调整。是否补货、补多少，需要更多业务信息。",
                ],
                quote: {
                    text: "预警先回答哪些商品需要尽快查看；补货建议再回答是否需要补、补多少。",
                    source: "阅读提示 / 先显示风险，再给建议",
                },
            },
            {
                id: "replenish",
                number: "02 / 建议",
                title: "补货建议：从预警到判断依据",
                paragraphs: [
                    "补货建议需要比预警更多的业务信息。可以把近期销售数据、当前库存和供应商交期作为基础输入，计算安全库存与预计断货日期；当库存低于安全线时，再结合季节性和促销计划整理建议，并按紧急程度排序。",
                ],
                paragraphsMobile: [
                    "补货建议需要近期销售、当前库存和供应商交期。脚本可计算安全库存与预计断货日期；低于安全线时，再结合季节性和促销计划整理建议，并按紧急程度排序。",
                ],
                list: [
                    "输入：销售数据、库存与供应商交期。",
                    "计算：安全库存、断货日期与触发原因。",
                    "输出：补货时间、数量与风险提示。",
                ],
                image: "/images/articles/note-inventory-figure.webp",
                imageMobile: "/images/articles/note-inventory-figure-mobile.webp",
                imageAlt: "从预警到补货建议的三步判断链",
                imageCaption:
                    "图 02 / 销售、库存与交期进入计算，输出补货时间、数量与风险提示，按紧急程度排序。补货建议不等于采购指令，最终确认留给运营人员。",
            },
            {
                id: "notify",
                number: "03 / 提醒",
                title: "库存提醒应该包含哪些信息",
                tocTitle: "库存提醒包含什么",
                paragraphs: [
                    "预警通知可以包括当前库存、近期销售、可售天数和触发条件；进入补货建议阶段后，再附上供应商交期、安全库存和季节性或促销因素。接收者因此不只知道库存偏低，还能看见系统为什么提醒，以及还缺哪些信息才能判断是否补货。",
                ],
                paragraphsMobile: [
                    "预警通知可包括当前库存、近期销售、可售天数和触发条件；补货建议再附上供应商交期、安全库存与季节性或促销因素，让接收者看见判断依据和仍缺的信息。",
                ],
                closing: "先从简单规则开始，把风险显式呈现，再逐步增加辅助判断；补货建议不等于采购指令。",
            },
        ],
        tags: ["库存预警", "自动化", "补货建议"],
        results: [
            {
                value: "01",
                title: "先做预警",
                note: "用可售天数和明确阈值，让需要关注的商品先被看见。",
            },
            {
                value: "02",
                title: "再给建议",
                note: "加入销售、交期、季节性与促销信息，呈现判断依据。",
            },
            {
                value: "03",
                title: "确认留给人",
                note: "自动建议不直接转成采购动作，最终确认保留给运营人员。",
            },
        ],
        resultTitle: "把库存风险显式呈现",
        resultNote: "阈值与字段来自参考方案，实际应用需结合商品、交期和业务节奏调整。",
        sourceNotes: [
            "《10 个电商自动化工作流的详细实现方案》· 工作流 2 每天上午 9 点读取 SP-API 库存，以“当前库存 ÷ 日均销量”计算可售天数，低于阈值后通过 Slack 或邮件通知并写入表格；素材也给出每周节省工时的预估。",
            "《10 个跨境电商 Agent 场景》· 场景 3 以销售、库存和供应商交期为基础，计算安全库存和预计断货日期，再结合季节性与促销计划生成补货建议；素材列出对断货率和周转率的预期。",
            "《跨境电商场景 Prompt 模板库》· 模板 18 以过去 90 天销售、当前库存和供应商交期为输入，要求输出安全库存量、补货时间点、补货数量和风险提示，便于运营人员沿着依据检查建议。",
        ],
        sourceNotesMobile: [
            "《10 个电商自动化工作流的详细实现方案》· 工作流 2 每天上午 9 点读取 SP-API 库存，以“当前库存 ÷ 日均销量”计算可售天数，低于阈值后通知并写入表格；素材也给出节省工时的预估。",
            "《10 个跨境电商 Agent 场景》· 场景 3 将销售、库存和供应商交期用于计算安全库存与预计断货日期，再结合季节性和促销计划生成补货建议；素材列出断货率与周转率预期。",
            "《跨境电商场景 Prompt 模板库》· 模板 18 以过去 90 天销售、当前库存和供应商交期为输入，输出安全库存量、补货时间点、补货数量和风险提示。",
        ],
        previous: "跨境电商差评分析工作流",
        previousSlug: "review-analysis",
        next: "RAG 在跨境电商的六类知识库场景",
        nextSlug: "rag-knowledge-base",
        related: sharedRelated,
        resultKicker: "04 / 方案要点",
        resultEyebrow: "ALERT / REPLENISH",
        relatedKicker: "05 / 本组文章",
        relatedKickerMobile: "05 / 本组文章",
        relatedTitle: "三篇方案拆解",
        relatedTitleMobile: "三篇方案拆解",
        relatedMoreLabel: "查看全部文章",
        backLabel: "返回案例与笔记，看更多文章",
        ogImage: "/images/og-cases.jpg",
    },
    {
        slug: "rag-knowledge-base",
        eyebrow: "方案拆解 / 03",
        eyebrowMobile: "方案拆解 / 03 · RAG",
        fieldNote: "约 5 分钟",
        fieldNoteMobile: "约 5 分钟",
        title: "RAG 在跨境电商中的应用：六类知识库场景与方案边界",
        subtitle: "RETRIEVAL AUGMENTED GENERATION / USE CASES",
        intro: "先检索指定资料，再组织回答；覆盖产品 FAQ、内部政策、合规、竞品、运营 SOP 与供应商信息。",
        introMobile: "先检索指定资料，再组织回答；覆盖产品、政策、合规、竞品、SOP 与供应商信息。",
        seoTitle: "RAG 在跨境电商怎么用？六类知识库场景｜EcomCanopy",
        seoDescription:
            "RAG（检索增强生成）在跨境电商怎么用？梳理产品 FAQ、内部政策、合规、竞品、运营 SOP 与供应商信息六类知识库场景，以及回答来源与审核边界。",
        keywords: [
            "RAG",
            "跨境电商知识库",
            "检索增强生成",
            "RAG 应用场景",
            "客服知识库",
            "RAG 知识库",
        ],
        author: "文 / hzhihu",
        date: "",
        readTime: "约 5 分钟",
        category: "方案拆解",
        status: "",
        sidebarReadTime: "约 5 分钟",
        breadcrumbLabel: "NOTE 03 · RAG 知识库",
        cover: "/images/articles/note-rag-cover.webp",
        coverMobile: "/images/articles/note-rag-cover-mobile.webp",
        coverVariant: "portrait",
        coverAlt: "档案纸张与文件夹组成的 RAG 知识库封面",
        coverCaption: "图 01 / 封面图版：以资料档案为起点，让回答先找到依据。",
        lead:
            "RAG（检索增强生成）可以理解为：回答问题前，先从指定资料中查找相关内容，再根据检索结果组织回答。对跨境电商团队来说，它的价值不只是让 AI 知道更多，而是把产品、政策和运营知识放在一个可查询的工作入口中。",
        leadMobile:
            "RAG（检索增强生成）指回答问题前，先从指定资料中查找相关内容，再根据检索结果组织回答。它的价值不只是让 AI 知道更多，而是把产品、政策和运营知识放进一个可查询的工作入口。",
        sections: [
            {
                id: "scenarios",
                number: "01 / 场景",
                title: "RAG 的六类知识库场景",
                paragraphs: [
                    "参考材料列出产品 FAQ、内部政策、合规知识、竞品情报、运营 SOP 与供应商信息六类场景。资料可以是产品手册、退换货规则、认证文档、竞品评论与 Listing、操作手册或供应商报价。",
                    "这些场景既覆盖客户问答，也覆盖内部运营与决策支持。知识来源不同，回答的使用方式也不同：产品 FAQ 可辅助客服草稿，退换货政策用于内部查询，供应商报价则更适合内部使用。",
                ],
                paragraphsMobile: [
                    "参考材料列出产品 FAQ、内部政策、合规知识、竞品情报、运营 SOP 与供应商信息六类场景。资料可以是产品手册、退换货规则、认证文档、竞品评论与 Listing、操作手册或供应商报价。",
                    "这些场景覆盖客户问答、内部运营与决策支持。知识来源不同，回答的使用方式也不同：产品 FAQ 可辅助客服草稿，退换货政策用于内部查询，供应商报价更适合内部使用。",
                ],
                image: "/images/articles/note-rag-scenes.webp",
                imageMobile: "/images/articles/note-rag-scenes-mobile.webp",
                imageAlt: "产品 FAQ、内部政策与合规文档三类知识库场景",
                imageBeforeQuote: true,
                quote: {
                    text: "重点不是让模型回答所有问题，而是让回答尽量有来源；资料不足时，明确说明不足。",
                    source: "阅读提示 / 回答尽量有来源",
                },
            },
            {
                id: "workflow",
                number: "02 / 路径",
                title: "RAG 回答路径：从问题到审核",
                paragraphs: [
                    "以多语言客服为例，一条回答路径可拆为：识别问题语言并按需翻译；从产品知识库检索相关说明；依据资料生成目标语言草稿；附上参考资料来源，交客服审核后再发送。",
                ],
                paragraphsMobile: [
                    "以多语言客服为例：识别问题语言并按需翻译；从产品知识库检索相关说明；依据资料生成目标语言草稿；附上参考来源，交客服审核后再发送。",
                ],
                list: [
                    "识别与翻译：判断客户消息语言，需要时转成团队方便处理的语言。",
                    "检索与生成：先从产品资料中查找依据，再组织目标语言回复。",
                    "来源与审核：保留引用内容，客服核对产品资料和售后规则后发送。",
                ],
                listMobile: [
                    "识别与翻译：判断语言，需要时转成团队方便处理的语言。",
                    "检索与生成：先查产品资料，再组织目标语言回复。",
                    "来源与审核：保留引用内容，客服核对后再发送。",
                ],
                image: "/images/articles/note-rag-path.webp",
                imageMobile: "/images/articles/note-rag-path-mobile.webp",
                imageAlt: "RAG 回答路径：检索资料、生成草稿、附来源与人工审核",
            },
            {
                id: "boundary",
                number: "03 / 边界",
                title: "知识库边界：不同资料不同用法",
                tocTitle: "知识库使用边界",
                paragraphs: [
                    "产品规格、退换货政策、合规资料和供应商报价都可以进入知识库，但使用范围不同。面向客户的回答应以产品资料为依据；涉及政策或合规时，应帮助用户找到依据，不替代最终审核；供应商报价与沟通记录更适合内部查询。说明资料来源和使用范围，可以减少答复与业务规则脱节。",
                ],
                paragraphsMobile: [
                    "产品规格、退换货政策、合规资料和供应商报价都可以进入知识库，但使用范围不同。面向客户的回答应以产品资料为依据；涉及政策或合规时，应帮助用户找到依据，不替代最终审核；供应商报价更适合内部查询。",
                ],
                image: "/images/articles/note-rag-boundary.webp",
                imageMobile: "/images/articles/note-rag-boundary-mobile.webp",
                imageAlt: "按资料来源划分使用边界的文档示例",
                closing: "从一个边界明确的知识库开始，例如产品 FAQ 或运营 SOP 查询；先明确资料范围、问题类型和回答依据，再考虑扩展。",
            },
        ],
        tags: ["RAG", "知识库", "客服"],
        results: [
            {
                value: "01",
                title: "限定资料范围",
                note: "先从产品 FAQ 或运营 SOP 等边界清晰的资料集开始。",
            },
            {
                value: "02",
                title: "保留回答来源",
                note: "检索结果和引用内容与回答一起呈现，便于客服核对。",
            },
            {
                value: "03",
                title: "审核后再使用",
                note: "政策、合规和供应商信息的回答不替代业务审核。",
            },
        ],
        resultTitle: "让回答先找到依据",
        resultNote: "知识库范围与回答边界需按资料来源、使用者和业务规则确定。",
        sourceNotes: [
            "《RAG 在跨境电商中的应用场景》· 列出产品 FAQ、内部政策、合规知识、竞品情报、运营 SOP 与供应商信息六类知识库，并逐类说明资料范围、示例问题与价值；素材还列出客服效率提升幅度。",
            "《10 个跨境电商 Agent 场景》· 场景 4 拆解多语言客服：语言识别、按需翻译、知识库检索、目标语言草稿和参考来源审核；素材也列出回复时间与语言覆盖的变化预期。",
            "《跨境电商场景 Prompt 模板库》· 模板 16 将常见客户问题作为输入，生成多语言客服回复，并提供正式、友好、简洁三种语气，供客服按场景选择。",
        ],
        sourceNotesMobile: [
            "《RAG 在跨境电商中的应用场景》· 列出产品 FAQ、内部政策、合规知识、竞品情报、运营 SOP 与供应商信息六类知识库，并逐类说明资料范围、示例问题与价值；素材还列出客服效率提升幅度。",
            "《10 个跨境电商 Agent 场景》· 场景 4 拆解多语言客服：语言识别、按需翻译、知识库检索、目标语言草稿和参考来源审核；素材也列出回复时间与语言覆盖的变化预期。",
            "《跨境电商场景 Prompt 模板库》· 模板 16 将常见客户问题作为输入，生成多语言客服回复，并提供正式、友好、简洁三种语气。",
        ],
        previous: "低库存预警与补货建议工作流",
        previousSlug: "inventory-alert",
        next: "跨境电商差评分析工作流",
        nextSlug: "review-analysis",
        related: sharedRelated,
        resultKicker: "04 / 方案要点",
        resultEyebrow: "RETRIEVAL / REVIEW",
        relatedKicker: "05 / 继续阅读",
        relatedKickerMobile: "05 / 本组文章",
        relatedTitle: "继续阅读方案拆解",
        relatedTitleMobile: "三篇方案拆解",
        relatedMoreLabel: "查看全部文章",
        backLabel: "返回案例与笔记，看更多文章",
        ogImage: "/images/og-cases.jpg",
    },
];

export function getFeatureNoteBySlug(slug: string) {
    return featureNotes.find((item) => item.slug === slug);
}
