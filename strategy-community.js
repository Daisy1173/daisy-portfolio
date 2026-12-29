window.portfolioContent = window.portfolioContent || {};

const palmXCover = "assets/palmx-prototyping.webp";
const palmXCoverCaption = { zh: "珠宝打样场景示意", en: "Jewelry prototyping illustration" };

window.portfolioContent.strategy = {
  title: { zh: "品牌策略", en: "Brand Strategy" },
  intro: {
    zh: "从用户的真实制作任务出发，梳理品牌定位、产品表达和上市前的传播节奏。",
    en: "I start with what people make, then use those tasks to shape positioning, product messaging and pre-launch communications.",
  },
  cover: palmXCover,
  projects: [
    {
      id: "palmx",
      title: { zh: "PalmX 品牌策略与上市前规划", en: "PalmX Brand Strategy and Pre-launch Planning" },
      highlight: {
        zh: "从珠宝打样等使用场景切入，梳理桌面 CNC 的品牌定位。同期从零搭建五个海外账号，三个月自然播放量超过 42 万。",
        en: "I shaped the positioning for a desktop CNC brand around real uses like jewelry prototyping. I also launched five social accounts that drew 420K+ organic views in three months.",
      },
      tease: {
        zh: "为桌面 CNC 品牌梳理双语品牌定位、产品表达，以及从 CES 到 Kickstarter 的传播方案。",
        en: "Bilingual positioning and product messaging for a desktop CNC brand, with a communications plan from CES to Kickstarter.",
      },
      showTease: false,
      cover: palmXCover,
      coverCaption: palmXCoverCaption,
      blocks: [
        {
          type: "p",
          zh: "PalmX 面向个人制作者与小型工作室开发桌面级 CNC 设备。我在已有的产品方向与目标人群基础上，交付了中英文品牌屋与品牌故事、产品卖点和验证方案。从 CES 亮相到 Kickstarter 众筹是我制定的分阶段传播计划。",
          en: "PalmX set out to develop desktop CNC equipment for individual makers and small studios. Building on the initial product direction and audience, I delivered a bilingual brand framework and story, product messaging and a validation plan. I also drafted a phased communications plan for a proposed CES debut and Kickstarter campaign.",
        },
        {
          type: "p",
          zh: "项目推进期间，硬件已完成工程验证，配套软件已实现交互界面、3D 模型导入和自动刀路生成。下一步是软硬件联调，验证从软件到实机加工的完整流程。",
          en: "During the project, the hardware completed engineering validation. The companion software had a working interface, 3D model import and automatic toolpath generation. The next planned step was to integrate the hardware and software and test the full machining workflow.",
        },
        {
          type: "h",
          sectionId: "positioning",
          tocTitle: { zh: "品牌定位", en: "Brand positioning" },
          zh: "品牌定位｜从用户手上的项目出发",
          en: "Brand positioning | Start with what users are making",
        },
        {
          type: "p",
          zh: "我先对照了 8 家竞品的公开表达，再从 9,333 条社区记录里归纳出 15 类用户关注点。社区里有位研发工程师，工作中用 CNC 试制零件，下班后也在自家车库做设备。对他来说，同一类工具既能用来解决工作里的问题，也能让他继续做自己想做的东西。",
          en: "I compared the public messaging of eight competitors, then identified 15 categories of user concerns across 9,333 community records. One R&D engineer used CNC to prototype parts at work and went home to build equipment in his garage. The same kind of tool could solve a work problem and help him make the things he wanted to build for himself.",
        },
        {
          type: "p",
          zh: "这让我用 Work / Play 来组织品牌表达。Work 从实际任务讲起，比如一件零件要解决什么问题、最后能不能装上去。Play 从个人项目讲起，比如为什么想做这个形状、想保留哪处细节。我把这个判断写进中英文品牌屋和品牌故事。PalmX 的定位是以创作者为中心的制造科技品牌，用专业的制造能力支持他们把自己的想法做出来。到了产品层，每个卖点都要讲清楚一件事：它适合什么任务，能在哪一步帮上忙，用户可以看什么来判断。",
          en: "I used Work / Play to organize the brand messaging. Work starts with a practical task: what problem does a part solve, and will it fit in the assembly? Play starts with a personal project: why make this shape, and which details are worth keeping? I built that distinction into the brand framework and story in Chinese and English. PalmX was positioned as a manufacturing technology brand that puts makers first and gives them professional tools to bring their own ideas to life. Each product claim had to establish which task it suits, where it helps and what evidence users can check.",
          emphasis: {
            zh: ["Work / Play", "它适合什么任务，能在哪一步帮上忙，用户可以看什么来判断。"],
            en: ["Work / Play", "which task it suits, where it helps and what evidence users can check."],
          },
        },
        {
          type: "h",
          sectionId: "jewelry-prototyping",
          tocTitle: { zh: "珠宝打样与产品卖点", en: "Jewelry prototyping and product messaging" },
          zh: "产品卖点｜珠宝工作室在哪一步需要 CNC？",
          en: "Product messaging | Where does CNC fit in a jewelry studio?",
        },
        {
          type: "p",
          zh: "调研时，我看到一些竞品用「一块坯料怎么切成戒指或吊坠」来展示设备能力。在核心场景相似的情况下，我选择再往前问一步：一位首饰设计师会在什么时候把桌面级 CNC 用进自己的工作流程？",
          en: "Some competitors demonstrated their machines by cutting a ring or pendant from a blank. Given the overlap in how the tools were used, I asked a more specific question: when would a jewelry designer bring a desktop CNC machine into their own workflow?",
          emphasis: {
            zh: ["一位首饰设计师会在什么时候把桌面级 CNC 用进自己的工作流程？"],
            en: ["when would a jewelry designer bring a desktop CNC machine into their own workflow?"],
          },
        },
        {
          type: "p",
          zh: "我访谈了一位有自己工作室的首饰从业者。她提到，即使和熟悉的建模伙伴合作，复杂款式的比例和细节也常常要来回确认。她会用文件、效果图或自己做的首版和师傅对接，再交给对方批量制作。聊到直接从整块金属加工时，她也会算材料损耗和单件工时。有些款式做成一件没问题，批量时就要考虑别的工艺。",
          en: "I interviewed a jewelry maker who runs her own studio. Even with a modeling partner she knew well, the proportions and details of a complex design often took several rounds to get right. She would share a file, a rendering or a first piece she had made before handing it to a workshop for batch production. When machining directly from a solid metal blank, she also weighed material loss and time per piece. Some designs were feasible as one-offs but called for a different process at production scale.",
        },
        {
          type: "p",
          zh: "这次访谈让我把卖点落在了前期打样。\n传统的打样工作流中，和不同节点的供应商对接、阐述创意、再进行修改的沟通和时间成本很高。\n但如果有了我们的产品，设计师可以把 3D 模型导入软件，借助自动生成的刀路做首件，在正式交给加工方之前，先把比例、结构和细节拿在手上核对，再看看哪儿还要改。",
          en: "That interview led me to focus the product message on early prototyping.\nTraditional prototyping takes time, especially when designers have to explain their ideas and coordinate revisions with different suppliers at each stage.\nWith our product, a designer could import a 3D model and use automatic toolpaths to make a first piece. They could hold it in their hands, check its proportions, structure and details, and see what still needed changing before handing it to a workshop.",
          emphasis: { zh: ["前期打样"], en: ["early prototyping"] },
        },
        {
          type: "p",
          zh: "对于复杂款式，我建议选真实设计做试件，明确设备在哪些结构和工序里能帮上忙。她提到的贵金属废料收集与回收，也成了我反馈给产品设计团队的一项需求。",
          en: "For complex pieces, I proposed testing real designs to see which shapes and processes the machine could support. I also passed her request about collecting and recovering precious-metal waste to the product design team.",
        },
        { type: "images", items: [{ src: palmXCover, caption: palmXCoverCaption }] },
        {
          type: "h",
          sectionId: "launch",
          tocTitle: { zh: "从 CES 到 Kickstarter", en: "From CES to Kickstarter" },
          zh: "上市前传播｜从 CES 亮相到 Kickstarter 众筹",
          en: "Pre-launch communications | From CES to Kickstarter",
        },
        {
          type: "p",
          zh: "竞品社区里，有人看到成品后追问实际切了多久，也有人想听不配乐的切削声。对于一个要上众筹的产品，用户实际并不关心你构图多么精美、视频多么有创意，大家更在意：",
          en: "In competitor communities, people saw finished pieces and asked how long they took to machine or what the cut sounded like without music. When people are considering backing a product, they have more practical questions than whether the video is beautifully framed or creative:",
        },
        {
          type: "list",
          items: [
            {
              zh: "我能不能通过官方的视觉内容，获得我关注的、想要的产品能力",
              en: "Does the official footage show me the product capabilities I care about?",
            },
            {
              zh: "视觉内容能否与官方的营销文字交叉验证，我提前给出去的钱到底值不值",
              en: "Does it back up the official marketing claims, and is this worth paying for in advance?",
            },
          ],
        },
        {
          type: "p",
          zh: "而这些问题影响了我对演示内容的设计。\n我在方案里安排用同一件作品做短片和完整加工记录。短片会更结合社媒 trend，呈现会更加有创意，先讲清楚为什么做这件东西，完整记录则交代材料、装夹、人工操作、实际加工时间和成品测量，并配上标注清楚的原速片段与切削原声。",
          en: "Those questions shaped the demonstrations I planned.\nI proposed a short video and a full machining record for the same piece. The short would draw on social trends and use a more creative format to show why the piece was made. The full record would cover materials, workholding, manual steps, actual machining time and measurements, with clearly labelled real-time clips and original cutting sounds.",
          emphasis: {
            zh: ["用同一件作品做短片和完整加工记录"],
            en: ["a short video and a full machining record for the same piece"],
          },
        },
        {
          type: "steps",
          items: [
            {
              title: { zh: "CES 前", en: "Before CES" },
              text: {
                zh: "先露出成品和制作片段，让观众从自己想做的东西认识 PalmX。",
                en: "Show finished pieces and process clips first, so people discover PalmX through things they would like to make.",
              },
            },
            {
              title: { zh: "CES 期间", en: "During CES" },
              text: {
                zh: "公开设备，用现场运行和实际工件解释它能做什么，同时收集现场提问。",
                en: "Unveil the machine, show what it can do through live operation and actual parts, and collect questions from visitors.",
              },
            },
            {
              title: { zh: "CES 之后", en: "After CES" },
              text: {
                zh: "用品牌片讲创作者如何做选择，再围绕同一件作品陆续发布过程短片、原声和完整制作记录。",
                en: "Use the brand film to show how a maker makes choices, then release process clips, original sound and the full record for the same piece.",
              },
            },
            {
              title: { zh: "Kickstarter 众筹前", en: "Before Kickstarter" },
              text: {
                zh: "把用户购前需要核对的信息补齐，包括适合加工的项目、操作条件、软件版本和费用，以及如何关注众筹。",
                en: "Give prospective backers what they need to check, including suitable projects, operating conditions, software versions, costs and how to follow the campaign.",
              },
            },
          ],
        },
        {
          type: "h",
          sectionId: "social-launch",
          tocTitle: { zh: "海外社媒冷启动", en: "Early social media results" },
          zh: "海外社媒冷启动｜三个月的实际成果",
          en: "Social media launch | Three months of results",
        },
        {
          type: "p",
          zh: "同期，产品尚在开发，我从零搭建了 Instagram、YouTube、TikTok、Facebook 和 X 的官方账号，用自有工厂和精密制造内容吸引早期用户。这五个平台在三个月内获得了以下自然增长。",
          en: "While the product was still in development, I set up official accounts on Instagram, YouTube, TikTok, Facebook and X. I used content about our factory and precision manufacturing to attract early followers. These results came from organic reach across the five platforms over three months.",
        },
        {
          type: "stats",
          items: [
            { value: "420K+", label: { zh: "自然播放量", en: "organic views" } },
            { value: "980+", label: { zh: "粉丝", en: "followers" } },
          ],
        },
      ],
    },
  ],
};

window.portfolioContent.community = {
  title: { zh: "海外社区运营", en: "Community Operations" },
  intro: {
    zh: "在 Reddit 和 Discord 运营品牌社区，并把有价值的用户讨论整理成团队可以跟进的反馈。",
    en: "I run brand communities on Reddit and Discord and turn useful discussions into feedback teams can act on.",
  },
  cover: "assets/bambu-archive-cover.webp",
  projects: [
    {
      id: "bambu-lab",
      title: { zh: "Bambu Lab · 海外社区运营", en: "Bambu Lab · Overseas Community Operations" },
      highlight: {
        zh: "运营 Reddit 和 Discord 社区，把用户反馈整理成日报。与团队策划执行的三场活动累计吸引 6,000 多人参与。",
        en: "I ran Reddit and Discord communities and turned user feedback into a daily digest. Three events I co-organized drew over 6,000 participants.",
      },
      tease: {
        zh: "在 Bambu Lab，我负责 Reddit 和 Discord 的日常运营，也参与社区活动、创作者合作和用户反馈跟进。",
        en: "At Bambu Lab, I ran day-to-day operations on Reddit and Discord and worked on community events, creator partnerships and user feedback.",
      },
      cover: "assets/bambu-archive-cover.webp",
      blocks: [
        { type: "h", sectionId: "community-events", zh: "社区日常与活动", en: "Day-to-day operations and events" },
        {
          type: "p",
          zh: "策划和撰写英文官帖，与社区成员互动，也独立运营两个 Reddit UGC 账号。我与团队共同策划执行了三场作品展示和竞赛等活动，累计有 6,000+ 用户参与。\n实习期间，所运营的社区规模增长 75K。",
          en: "I planned and wrote official posts in English, engaged with community members and independently ran two Reddit UGC accounts. I co-planned and ran three events with the team, including showcases and contests, with more than 6,000 participants in total.\nThe communities I worked on grew by 75K members during my internship.",
        },
        {
          type: "images",
          layout: "stacked",
          items: [
            {
              src: "assets/bambu-community-original.png",
              width: 2256,
              height: 914,
              caption: { zh: "Bambu Lab 官方社区", en: "Official Bambu Lab community" },
            },
            {
              src: "assets/bambu-event-original.png",
              width: 1080,
              height: 324,
              caption: { zh: "Bambu Lab 官方社区活动", en: "Bambu Lab community event" },
            },
          ],
        },
        { type: "h", sectionId: "creator-partnerships", zh: "创作者合作", en: "Creator partnerships" },
        {
          type: "p",
          zh: "我搭建了海外社区创作者资源库，为新品推广、拓展新用户群和测试等四个项目筛选、邀约合适的社区创作者，并跟进他们的内容产出。",
          en: "I built a roster of creators from our international communities. For four projects, including product launches, audience expansion and beta testing, I selected and invited creators and followed up on the content they produced.",
        },
        { type: "h", sectionId: "user-insights", zh: "用户洞察与舆情监测", en: "User insights and social listening" },
        {
          type: "p",
          zh: "我用 Claude Code 搭建了 Reddit 舆情监测与分发工具，每天把值得关注的讨论整理成飞书日报。需要进一步处理的反馈，我回到原帖核实后转给负责跟进的同事。讨论里反复出现的需求和典型使用场景，也会整理成用户洞察、内容选题或产品建议。",
          en: "I used Claude Code to build a Reddit monitoring and reporting tool that compiles noteworthy discussions into a daily Feishu digest. I check feedback that needs further attention against the original posts, then share it with the colleagues who can follow up. Recurring needs and common use cases inform user research, content ideas and product suggestions.",
        },
        { type: "h", sectionId: "reddit-monitoring", zh: "Reddit 舆情监测", en: "Reddit monitoring" },
        {
          type: "p",
          variant: "subtitle",
          zh: "Bambu Lab · 海外社区运营 · Vibe Coding",
          en: "Bambu Lab · Overseas community operations · Vibe coding",
        },
        { type: "h", level: 3, zh: "为什么做", en: "Why I built it" },
        {
          type: "p",
          zh: "每天看 Reddit，我要找两类信息。一类是需要尽快核实的设备反馈，另一类是能帮助团队理解用户的讨论。\n但是有些有价值的线索藏在长评论里。有篇帖子，楼主只是说自己买了 70 多卷耗材，评论区却聊起了不同品牌的价格和质量，后者对于研发与 GTM 的同事的价值高于帖子正文。",
          en: "Every day on Reddit, I looked for two things: feedback about a machine that needed prompt verification and discussions that could help the team understand users.\nSome of the best leads were buried in long threads. One person posted that they had bought more than 70 rolls of filament. In the comments, people compared prices and quality across brands. That discussion was more valuable to R&D and go-to-market colleagues than the post itself.",
        },
        {
          type: "p",
          zh: "所以我想把看帖、读评论交给自动化工具，把时间留给回原帖核实、判断影响、高价值 VOC 挖掘，以及联系能处理问题的人。",
          en: "I wanted to automate scanning posts and comments so I could spend more time checking the original material, assessing the impact, finding useful voice-of-customer insights and reaching the people who could handle each issue.",
        },
        { type: "h", level: 3, sectionId: "monitoring-flow", zh: "从巡帖到日报", en: "From scanning threads to a daily digest" },
        {
          type: "p",
          zh: "我把巡帖顺序、筛选规则和想收到的日报样例交给 Claude Code，再把采集、分析和飞书推送串成一个每天早上自动运行的任务。",
          en: "I gave Claude Code my browsing sequence, screening rules and a sample of the digest I wanted to receive. Then I connected collection, analysis and Feishu delivery into a single task that runs automatically each morning.",
        },
        {
          type: "p",
          zh: "工具先合并重复命中的帖子，再筛出值得细读的讨论。入选后，AI 结合正文与评论整理摘要、标记跟进优先级。群日报汇总当天重点，飞书多维表格记录原帖和跟进状态。我按优先级回原帖核实，按需转给技术或客服，再更新状态。",
          en: "The tool merges duplicate matches and screens for discussions worth a closer read. AI summarizes each selected thread and flags its priority for follow-up. A group digest highlights the day’s findings, and Feishu Bitable tracks the original threads and follow-up status. I check priority items against the original threads, hand them over to engineering or customer support as needed, and update the status.",
        },
        {
          type: "flow",
          items: [
            {
              title: { zh: "采集", en: "Collect" },
              text: { zh: "定时采集帖子，合并重复命中。", en: "Collect posts on a schedule and merge duplicate matches." },
            },
            {
              title: { zh: "初筛", en: "Screen" },
              branch: true,
              text: { zh: "筛出值得细读的讨论。", en: "Identify discussions worth a closer read." },
            },
            {
              title: { zh: "深析", en: "Analyze" },
              text: { zh: "结合正文与评论生成摘要，标记跟进优先级。", en: "Summarize the post and comments and flag the follow-up priority." },
            },
            {
              title: { zh: "飞书分发", en: "Send to Feishu" },
              text: { zh: "群日报汇总重点，飞书多维表格记录原帖与跟进状态。", en: "Send a group digest and track original threads and follow-up status in Feishu Bitable." },
            },
          ],
          review: {
            title: { zh: "人工复核", en: "Human review" },
            text: { zh: "回原帖核实，按需转交并更新状态。", en: "Check the original post, route it as needed and update the status." },
          },
        },
        { type: "h", level: 3, sectionId: "monitoring-iterations", zh: "三次迭代", en: "Three iterations" },
        { type: "h", level: 4, zh: "第一次 · 把初筛提前", en: "First · Screen before deeper analysis" },
        {
          type: "p",
          zh: "第一版把采集到的帖子全部送去分析。有价值的帖子混在大量普通讨论里，团队打开日报以后还要再找一遍。全量采集加全量分析也拉长了运行时间，中间遇到网络波动，分析就可能中断。我保留较广的采集范围，把初筛放在深度分析之前，让值得跟进的帖子更容易被看到，也减少每次需要逐条分析的内容。重点事件和与品牌直接相关的讨论另有入口，互动少也能纳入。",
          en: "The first version analyzed every post it collected. Useful posts were mixed in with routine discussion, so colleagues still had to look through the digest to find them. Collecting and analyzing everything also lengthened each run, and a shaky connection could interrupt the analysis. I kept collection broad and moved screening ahead of deeper analysis. That made relevant posts easier to find and reduced the number of posts that needed an individual review. I kept a separate route for important events and discussions directly related to the brand, even when engagement was low.",
        },
        { type: "h", level: 4, zh: "第二次 · 完善分析 Skill", en: "Second · Refine the analysis skill" },
        {
          type: "p",
          zh: "同样写着「卡料」，可能是偶发问题，也可能已经影响设备正常使用。评论里有很多调参建议，也不等于有很多人遇到了同一个故障。",
          en: "A post about a filament jam might describe a one-off problem or an issue that prevents normal use. A thread full of settings advice offers no count of how many people have experienced the same fault.",
        },
        {
          type: "p",
          zh: "我把 3D 打印术语、拓竹社区里的常见表达和真实帖子补进语料。遇到判断不准的例子，就补充情境和限定条件，比如怎么区分一位用户报告多台设备，与多位用户各自遇到同一个问题。经过几轮调整，这些语料和规则逐渐形成了一套面向拓竹社区的分析 Skill，让 AI 能结合具体使用情境判断哪条反馈值得优先核实。",
          en: "I added 3D printing terminology, common Bambu community expressions and real posts to the reference material. When the system misread an example, I added context and clearer criteria, such as how to distinguish one person reporting an issue on several machines from separate users encountering it independently. Over several rounds, the examples and rules became a Skill tailored to the Bambu community. It uses the specifics of each situation to identify which feedback should be checked first.",
        },
        { type: "h", level: 4, zh: "第三次 · 给集中反馈单独开专题", en: "Third · Track clusters of feedback separately" },
        {
          type: "p",
          zh: "当同一类异常或者新品上市需要连续跟进时，我在日常任务结束后加了一轮专题搜索。工具按机型或者异常描述的关键词找新帖，再结合正文与评论整理当天新增的反馈和原帖。结果单独推给负责跟进的团队，他们打开消息就能看到当天新增了什么、用户的反馈是什么。",
          en: "When a recurring issue or a product launch needed ongoing follow-up, I added a focused search after the daily run. The tool searches new posts for the model or words describing the issue, then pulls together the day’s new feedback and source links from the posts and comments. The team handling the issue gets a separate message with what is new and what users are reporting.",
        },
        { type: "h", level: 3, sectionId: "daily-report", zh: "飞书日报示例", en: "Sample Feishu daily digest" },
        {
          type: "voc-report",
          title: { zh: "Reddit 用户反馈日报", en: "Reddit voice-of-customer digest" },
          note: {
            zh: "根据原日报的结构和反馈类型重构，示例内容已脱敏。",
            en: "Reconstructed from the original report structure and feedback categories, with anonymized examples.",
          },
          sections: [
            {
              title: { zh: "今日概况", en: "Today’s overview" },
              fieldLabel: { zh: "统计字段", en: "Report fields" },
              items: [
                { label: { zh: "采集帖文量", en: "Posts collected" }, detail: { zh: "统计采集覆盖的讨论。", en: "Count the threads covered by the collection run." } },
                { label: { zh: "负面反馈占比", en: "Share of negative feedback" }, detail: { zh: "查看负面反馈在统计范围内的比例。", en: "Show the share of feedback marked negative." } },
                { label: { zh: "紧急度分布", en: "Urgency breakdown" }, detail: { zh: "按跟进优先级汇总反馈。", en: "Summarize feedback by follow-up priority." } },
              ],
            },
            {
              title: { zh: "社区趋势与洞察", en: "Community trends and insights" },
              items: [
                { label: { zh: "模型展示", en: "Model showcases" }, detail: { zh: "记录用户用设备做出了什么，以及评论里对模型来源、耗材和制作方法的追问。", en: "Capture what users made and what others asked about the model, materials and techniques." } },
                { label: { zh: "功能深度讨论", en: "Feature discussions" }, detail: { zh: "整理功能体验与兼容性反馈，例如不同打印设置或设备组合的实际取舍。", en: "Summarize feature and compatibility feedback, including trade-offs across print settings or equipment combinations." } },
                { label: { zh: "行业动向", en: "Industry developments" }, detail: { zh: "记录社区关注的行业动态和用户对相关变化的看法。", en: "Capture industry developments that drew attention and how users responded." } },
                { label: { zh: "使用技巧", en: "Practical tips" }, detail: { zh: "整理耗材、参数和打印技巧，例如围绕首层附着的讨论，为新手教程提供选题。", en: "Turn shared advice on materials and print settings, such as first-layer adhesion tips, into ideas for beginner guides." } },
              ],
            },
            {
              title: { zh: "热点议题归纳", en: "Hot topic clusters" },
              items: [
                { label: { zh: "反复出现的话题", en: "Recurring topics" }, detail: { zh: "把多篇讨论里的共性问题和用户关切放在一起看。", en: "Group related questions and concerns raised across threads." } },
                { label: { zh: "不同使用场景", en: "Different use cases" }, detail: { zh: "保留同一议题下因材料、设备和使用场景不同而出现的反馈差异。", en: "Keep feedback distinct when it varies by material, equipment or use case." } },
              ],
            },
            {
              title: { zh: "需优先核实", en: "Needs prompt verification" },
              items: [
                { label: { zh: "设备使用反馈", en: "Equipment feedback" }, detail: { zh: "记录用户描述的现象和使用情境，列出仍待确认的信息。", en: "Summarize what the user experienced and note what still needs checking." } },
                { label: { zh: "后续跟进", en: "Follow-up" }, detail: { zh: "记录核实进展和下一步处理事项。", en: "Record verification progress and next steps." } },
              ],
            },
            {
              title: { zh: "竞品比较与购买决策", en: "Competitor comparisons and purchase decisions" },
              items: [
                { label: { zh: "产品与耗材比较", en: "Product and material comparisons" }, detail: { zh: "整理用户在不同设备和耗材之间比较的功能、使用体验与成本。", en: "Capture how users compare features, experience and cost across equipment and materials." } },
                { label: { zh: "购前取舍", en: "Purchase trade-offs" }, detail: { zh: "归纳影响选购和升级决定的因素，例如预算、兼容性和实际用途。", en: "Summarize factors shaping purchases and upgrades, such as budget, compatibility and intended use." } },
              ],
            },
          ],
        },
      ],
    },
  ],
};
