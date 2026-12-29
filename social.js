window.portfolioContent = window.portfolioContent || {};

(() => {
  const introParagraphs = [
    {
      zh: '曾负责出海硬件品牌的海外社媒运营，也参与过《舌尖上的中国》 IP 的新媒体运营与品牌合作。',
      en: 'I ran international social media for a hardware brand and worked on social media and brand partnerships for A Bite of China.',
    },
    {
      zh: '再喜欢的点子，也得看它适不适合产品、合不合账号的气质。这里面有创作上的妥协，但也有意外破圈的惊喜。',
      en: 'Even with an idea I love, I have to ask whether it fits the product and feels right for the account. That can mean making creative compromises. Sometimes it also means reaching people we never expected.',
    },
    {
      zh: '创意、制作、复盘、优化、增长，每一个环节缺一不可。',
      en: 'Coming up with ideas, making the work, reviewing how it performed, and refining the approach all contribute to growth.',
    },
  ];

  const motherDayVideos = [
    {
      src: 'assets/xtool-photo-coaster.mp4',
      poster: 'assets/xtool-mother-1-poster.jpg',
      caption: { zh: '照片杯垫', en: 'Photo coaster' },
      date: '2025-04-25',
      url: 'https://www.tiktok.com/@xtoolprinter/video/7497079009902103838',
    },
    {
      src: 'assets/xtool-matching-shirts.mp4',
      poster: 'assets/xtool-mother-2-poster.jpg',
      caption: { zh: '家庭同款 T 恤', en: 'Matching family T-shirts' },
      date: '2025-04-29',
      url: 'https://www.tiktok.com/@xtoolprinter/video/7498550535558106399',
    },
    {
      src: 'assets/xtool-canvas-tote.mp4',
      poster: 'assets/xtool-mother-3-poster.jpg',
      caption: { zh: '定制帆布袋', en: 'Custom canvas tote' },
      date: '2025-05-04',
      dateSource: { zh: '导出记录日期', en: 'Export record date' },
      url: 'https://www.tiktok.com/@xtoolprinter/video/7499020986784746782',
    },
    {
      src: 'assets/xtool-cushion.mp4',
      poster: 'assets/xtool-mother-4-poster.jpg',
      caption: { zh: '母亲节抱枕', en: 'Mother’s Day cushion' },
      date: '2025-05-09',
      url: 'https://www.tiktok.com/@xtoolprinter/video/7502265209298504990',
    },
  ];

  const biteHeroIntro = {
    zh: '负责《舌尖》的全平台内容策划与发布，也和团队一起开发新选题、策划品牌定制短片。',
    en: 'I planned and published content across A Bite of China’s platforms and worked with the team on new topics and short films for brand partners.',
  };

  window.portfolioContent.social = {
    title: { zh: '社媒与增长', en: 'Social Media & Growth' },
    intro: introParagraphs[0],
    introParagraphs,
    cover: 'assets/xtool-printer.jpg',
    projects: [
      {
        id: 'xtool',
        title: { zh: 'xTool 海外社媒运营', en: 'xTool Global Social Media' },
        highlight: {
          zh: "负责两个海外 TikTok 账号的选题、拍摄和复盘，参与策划的母亲节系列获得 288 万次播放。",
          en: "I worked on two TikTok accounts, from concepts to performance reviews. The Mother’s Day series I helped plan drew 2.88M views.",
        },
        tease: {
          zh: '运营两个处在不同增长阶段的 TikTok 账号，测试选题和拍法，确定帐号内容支柱，也参与重要节日的营销策划。',
          en: 'I ran two TikTok accounts at different stages of growth, testing topics and formats to establish what each account should post. I also helped plan campaigns for major holidays.',
        },
        cardLogo: 'assets/xtool-printer-logo.png',
        archiveCover: { src: 'assets/xtool-archive-cover.webp' },
        cover: 'assets/xtool-printer.jpg',
        containCover: true,
        blocks: [
          {
            type: 'p',
            zh: '2025 年 3–6 月，我在 xTool 品牌营销团队实习，参与两个海外 TikTok 账号的选题、拍摄、剪辑和发布复盘。',
            en: 'From March to June 2025, I interned on xTool’s brand marketing team and worked on concepts, shooting, editing, and performance reviews for two international TikTok accounts.',
          },
          {
            type: 'accounts',
            items: [
              {
                phase: { zh: '早期增长', en: 'Early growth' },
                title: { zh: 'xTool Apparel Printer', en: 'xTool Apparel Printer' },
                renamed: { zh: '现更名 xTool Printer', en: 'Now xTool Printer' },
                cover: 'assets/xtool-printer.jpg',
                coverAlt: { zh: 'xTool Printer 账号主页截图。', en: 'Screenshot of the xTool Printer account.' },
                url: 'https://www.tiktok.com/@xtoolprinter',
                startingPoint: {
                  zh: '产品进入众筹后段。账号已有内容方向，正在验证哪些做法可以持续复用。',
                  en: 'The product was nearing the end of crowdfunding. The account already had a direction, and we were testing which approaches we could keep using.',
                },
                challenge: {
                  zh: '怎么从已有内容中找出值得放大的方向？众筹收尾后，怎样继续把产品卖点和应用场景讲清楚？',
                  en: 'Which existing formats were worth building on? After crowdfunding, how could we keep showing what the product does and where it fits?',
                },
                approach: [
                  { zh: '比较不同内容风格，确定 ASMR 为主要表达方式。', en: 'Compare content styles and settle on ASMR as the primary format.' },
                  { zh: '用同一种表达方式，分别做节日和小生意场景。', en: 'Use the same format for holidays and small-business projects.' },
                  { zh: '每周稳定更新 2–3 条。', en: 'Keep a steady cadence of two to three posts a week.' },
                ],
                stats: [
                  { value: '120K+', label: { zh: '账号新增粉丝', en: 'new account followers' } },
                  { value: { zh: '18 条', en: '18' }, label: { zh: '发布视频', en: 'videos posted' } },
                  { value: '7M+', label: { zh: '账号播放量', en: 'account views' } },
                ],
                samples: [
                  { src: 'assets/xtool-sample-X10.png', alt: { zh: '热转印产品演示封面，截图显示 4.6M 播放。', en: 'Heat-transfer demo cover showing 4.6M views.' } },
                  { src: 'assets/xtool-sample-X12.png', alt: { zh: '打印机开箱封面，截图显示 659.3K 播放。', en: 'Printer unboxing cover showing 659.3K views.' } },
                  { src: 'assets/xtool-sample-X13.png', alt: { zh: '母亲节帆布袋封面，截图显示 1.5M 播放。', en: 'Mother’s Day canvas tote cover showing 1.5M views.' } },
                ],
              },
              {
                phase: { zh: '冷启动', en: 'Account launch' },
                title: { zh: 'xToolLaserWorks', en: 'xToolLaserWorks' },
                renamed: { zh: '现更名 xTool MetalFab', en: 'Now xTool MetalFab' },
                cover: 'assets/xtool-metalfab.jpg',
                coverAlt: { zh: 'xTool MetalFab 账号主页截图。', en: 'Screenshot of the xTool MetalFab account.' },
                url: 'https://www.tiktok.com/@xtoolmetalfab',
                startingPoint: {
                  zh: '产品处于众筹前的定金预约期，账号还没有内容，也没有明确的内容方向。',
                  en: 'The product was taking deposits ahead of crowdfunding. The account had no posts or clear content direction yet.',
                },
                challenge: {
                  zh: '怎么在众筹前找到观众感兴趣的题材？怎么把陌生的技术能力讲成用户看得懂的应用场景？',
                  en: 'How could we find topics people cared about before crowdfunding? How could we explain unfamiliar technical capabilities through recognizable projects?',
                },
                approach: [
                  { zh: '跟着首批作品同步起步，先让观众知道产品能做什么。', en: 'Launch with the first finished pieces so people could see what the machine could make.' },
                  { zh: '并行测试两类内容：单项功能展示、加工过程与成品展示。', en: 'Test two formats in parallel: single-feature demos and videos showing both the machining process and the finished piece.' },
                  { zh: '高频更新，尽快积累选题反馈。', en: 'Post frequently to get early feedback on the topics.' },
                ],
                stats: [
                  { value: '1.5K+', label: { zh: '账号新增粉丝', en: 'new account followers' } },
                  { value: { zh: '19 条', en: '19' }, label: { zh: '发布视频', en: 'videos posted' } },
                  { value: '240K+', label: { zh: '账号播放量', en: 'account views' } },
                ],
                samples: [
                  { src: 'assets/xtool-sample-X14.png', alt: { zh: '金属灯罩作品封面，截图显示 42.9K 播放。', en: 'Metal lampshade cover showing 42.9K views.' } },
                  { src: 'assets/xtool-sample-X25.png', alt: { zh: '碳钢切割演示封面，截图显示 65.6K 播放。', en: 'Carbon steel cutting demo cover showing 65.6K views.' } },
                  { src: 'assets/xtool-sample-X26.png', alt: { zh: '金属挂饰作品封面，截图显示 11.6K 播放。', en: 'Metal ornament cover showing 11.6K views.' } },
                ],
              },
            ],
          },
          {
            type: 'h',
            sectionId: 'mothers-day',
            tocTitle: { zh: '母亲节系列', en: 'Mother’s Day series' },
            zh: '节日营销案例 · xTool Apparel Printer 母亲节系列',
            en: 'Holiday campaign · xTool Apparel Printer Mother’s Day series',
          },
          {
            type: 'h',
            level: 3,
            sectionId: 'campaign-planning',
            tocTitle: { zh: '策划', en: 'Planning' },
            zh: '策划｜产品卖点 × 送礼场景 × 平台趋势',
            en: 'Planning · Product benefits, gift ideas and platform trends',
          },
          {
            type: 'p',
            zh: '做重大节日内容时，我通常提前一个月排好选题、打样和发布。这次从一个具体问题出发：「我能亲手给妈妈做什么礼物？」',
            en: 'For major holidays, I usually schedule topics, sample-making and publishing a month in advance. This time I started with a specific question: what gift could I make for Mom myself?',
          },
          {
            type: 'p',
            zh: '我们选了照片、卡通角色、花朵和文字，分别做成木质杯垫、同款 T 恤、帆布袋和抱枕套。每条视频都用一个容易理解的送礼场景，展示同一套 DTF 流程怎样处理不同的图案和材质。到了 TikTok 上，再用低预算 DIY、同款穿搭、临时准备礼物这些熟悉的切口，把成品带出来。',
            en: 'We chose a photo, cartoon characters, flowers and lettering for a wooden coaster, matching T-shirts, a canvas tote and a cushion cover. Each video used a familiar reason to give a gift to show what the same DTF process could do with different designs and materials. On TikTok, we introduced the finished pieces through familiar formats such as budget DIY, matching outfits and last-minute gifts.',
          },
          {
            type: 'table',
            headers: {
              zh: ['送礼场景', '图案与载体', '对应产品卖点', 'TikTok 切入点'],
              en: ['Gift idea', 'Design and material', 'Product benefit', 'TikTok angle'],
            },
            rows: [
              {
                cells: {
                  zh: ['把一张合照做成纪念品', '家庭合照 × 木质杯垫', '全彩照片转印。 照片先印在 DTF 膜上，再热压到适合转印的平整木面。', '低预算 DIY，用一张合照做杯垫。'],
                  en: ['Turn a family photo into a keepsake', 'Family photo × wooden coaster', 'Full-color photo transfer. The photo is printed onto DTF film and then heat-pressed onto a suitable flat wood surface.', 'Budget DIY, using one family photo to make a coaster.'],
                },
                emphasis: [null, null, { zh: '全彩照片转印。', en: 'Full-color photo transfer.' }],
                links: [null, null, null, {
                  url: motherDayVideos[0].url,
                  title: { zh: '低预算 DIY', en: 'Budget DIY' },
                  suffix: { zh: '，用一张合照做杯垫。', en: ', using one family photo to make a coaster.' },
                }],
              },
              {
                cells: {
                  zh: ['给家人做一套同款', '姓名、家庭称谓和卡通角色 × T 恤', '单件定制、小批量多图。 每件衣服都可以换名字和角色，用同一套流程做出一组配套图案。', '家庭同款穿搭，一家人穿同款，每件又有自己的图案。'],
                  en: ['Make matching outfits for the family', 'Names, family roles and cartoon characters × T-shirts', 'One-off customization and small batches with multiple designs. Each shirt can have a different name and character while using the same process to make a coordinated set.', 'Matching outfits, with a different design for each family member.'],
                },
                emphasis: [null, null, { zh: '单件定制、小批量多图。', en: 'One-off customization and small batches with multiple designs.' }],
                links: [null, null, null, {
                  url: motherDayVideos[1].url,
                  title: { zh: '家庭同款穿搭', en: 'Matching outfits' },
                  suffix: { zh: '，一家人穿同款，每件又有自己的图案。', en: ', with a different design for each family member.' },
                }],
              },
              {
                cells: {
                  zh: ['送一件妈妈平时也会用的礼物', '花朵与 Best Mom Ever 字样 × 帆布袋', '全彩印花适用于帆布。 一张转印图里可以同时做出多色花朵和细笔画文字。', '实用又有心意，把祝福印在一个能天天背的包上。'],
                  en: ['Give Mom something she can use every day', 'Flowers and Best Mom Ever lettering × canvas tote', 'Full-color printing on canvas. A single transfer can contain both multicolored flowers and fine lettering.', 'A practical, personal gift that puts a message on a bag she can carry every day.'],
                },
                emphasis: [null, null, { zh: '全彩印花适用于帆布。', en: 'Full-color printing on canvas.' }],
                links: [null, null, null, {
                  url: motherDayVideos[2].url,
                  title: { zh: '实用又有心意', en: 'A practical, personal gift' },
                  suffix: { zh: '，把祝福印在一个能天天背的包上。', en: ' that puts a message on a bag she can carry every day.' },
                }],
              },
              {
                cells: {
                  zh: ['节日快到了，做一份家居礼物', '多款祝福文字 × 抱枕套', '从服装延展到家居织物。 同一套转印流程也能用在抱枕套上，换一组文字就能做出另一款。', '临时准备礼物，给临近节日还在挑礼物的人一个具体点子。'],
                  en: ['Make a gift for the home when the holiday is close', 'Several messages × cushion covers', 'From clothing to home textiles. The same transfer process works on the cushion covers. Change the lettering to make a different version.', 'Last-minute gift, with a specific idea for anyone still looking.'],
                },
                emphasis: [null, null, { zh: '从服装延展到家居织物。', en: 'From clothing to home textiles.' }],
                links: [null, null, null, {
                  url: motherDayVideos[3].url,
                  title: { zh: '临时准备礼物', en: 'Last-minute gift' },
                  suffix: { zh: '，给临近节日还在挑礼物的人一个具体点子。', en: ', with a specific idea for anyone still looking.' },
                }],
              },
            ],
          },
          {
            type: 'h',
            level: 3,
            sectionId: 'campaign-production',
            tocTitle: { zh: '制作与成片', en: 'Production and videos' },
            zh: '制作｜把揭膜的瞬间留给观众',
            en: 'Production · Letting viewers see the peel',
          },
          {
            type: 'p',
            zh: '剪辑沿用账号此前跑过的 ASMR＋快切。打印等待的部分剪短，揭膜时留住原声，也给图案显现留一点时间，让人看清照片、字和颜色转印到不同材质上是什么样。最后接一个上身或使用的镜头，交代这件礼物拿到手以后怎么用。',
            en: 'I reused the account’s established mix of ASMR and quick cuts. I trimmed the footage of the printing wait, kept the original sound of the peel, and gave the design time to appear so viewers could see how the photos, lettering and colors transferred onto different materials. Each clip ends by showing the gift being worn or used.',
            emphasis: { zh: 'ASMR＋快切', en: 'ASMR and quick cuts' },
          },
          { type: 'carousel', items: motherDayVideos },
          {
            type: 'h',
            level: 3,
            sectionId: 'campaign-results',
            zh: '系列表现与讨论反馈',
            en: 'Series performance and audience response',
          },
          {
            type: 'stats',
            items: [
              { value: '2.88M', label: { zh: '系列播放量', en: 'campaign views' } },
              { value: '62K', label: { zh: '系列点赞量', en: 'campaign likes' } },
              { value: '862', label: { zh: '系列评论数', en: 'campaign comments' } },
              { value: '23K', label: { zh: '系列收藏数', en: 'campaign saves' } },
            ],
          },
          { type: 'h', level: 4, zh: '评论区讨论方向', en: 'What people discussed in the comments' },
          {
            type: 'p',
            zh: '有人聊成品，也有人追问材料、制作步骤和设备配置。这些正是我们希望通过作品带出来的讨论。',
            en: 'Some viewers talked about the finished objects. Others asked about materials, production steps and the equipment setup. These were the conversations we wanted the projects to start.',
          },
          {
            type: 'list',
            items: [
              {
                lead: { zh: '功能价值。', en: 'Practical value.' },
                zh: ' 杯垫视频下，有人问用的是哪种膜、遇水要不要加保护层。抱枕视频下，有人直接问布料。观众在用这些具体问题判断，同样的做法能不能用在自己手头的材料上。',
                en: ' On the coaster video, viewers asked what film we used and whether the surface needed protection against water. On the cushion video, someone asked what fabric we used. These specific questions helped people work out whether the same process would work with materials they had.',
              },
              {
                lead: { zh: '情感价值。', en: 'Emotional value.' },
                zh: ' 合照、名字和家人之间的称呼，让礼物有了明确的对象。杯垫视频下，有观众说自己也会把照片转印到木片上，顺势分享了自己的做法。',
                en: ' Photos, names and what family members call each other made the gifts personal. One viewer on the coaster video said they also transferred photos onto wood and shared how they did it.',
              },
              {
                lead: { zh: '身份价值。', en: 'Seeing their own business in the project.' },
                zh: ' 做定制的小商家是我们重点想触达的人。同款 T 恤下面，有准备开始做定制的观众问设计软件和教程。帆布袋下面，也有人说自己手里有 100 个包，想知道去哪找类似的印花。对他们来说，视频里做的是母亲节礼物，也是一款可以放进自家店里的商品。',
                en: 'Small custom-product businesses were a key audience. On the matching T-shirt video, a viewer preparing to start a custom business asked about design software and tutorials. On the tote video, someone with 100 bags asked where to find similar prints. For them, the Mother’s Day gift was also a product they could add to their own shop.',
              },
            ],
          },
          { type: 'h', level: 4, zh: '复盘要点', en: 'Key takeaway' },
          {
            type: 'p',
            zh: '单讲全彩转印、适配多种材质，观众还得自己想象这些功能能用在哪。母亲节给了我们一个容易共情的起点：「我想亲手给妈妈做件礼物。」帆布袋又给做定制的小商家一个熟悉的场景，让他们想到手上的空白包能做成什么新款。',
            en: 'A list of features like full-color printing or support for several materials still leaves viewers to imagine how they would use them. Mother’s Day gave us a relatable starting point: I want to make Mom a gift myself. The tote gave small businesses a familiar object and a way to picture a new product made from their own blank bags.',
          },
          {
            type: 'p',
            zh: '这组内容最值得复用的做法，是先找一个观众能把自己放进去的场景，再用制作过程把卖点拍出来。当观众开始拿自己的材料、礼物或小店来想这件事，产品演示就有了继续看、继续问的理由。',
            en: 'The most reusable part of this campaign was starting with a situation viewers could picture themselves in and showing the product benefit through the making process. Once people related it to their own materials, gifts or shops, they had a reason to keep watching and ask questions.',
            emphasis: {
              zh: '先找一个观众能把自己放进去的场景，再用制作过程把卖点拍出来',
              en: 'starting with a situation viewers could picture themselves in and showing the product benefit through the making process',
            },
          },
        ],
      },
      {
        id: 'bite-of-china',
        title: { zh: '《舌尖上的中国》新媒体运营与品牌内容', en: 'A Bite of China · Social Media & Branded Content' },
        heroTitle: { zh: '《舌尖上的中国》', en: 'A Bite of China' },
        subtitle: { zh: '新媒体运营实习 · 2024.08–12', en: 'Social media internship · Aug–Dec 2024' },
        heroIntro: biteHeroIntro,
        highlight: {
          zh: "把纪录片片段剪成适合社媒的短视频，也参与品牌短片策划。实习期间，团队共创的 54 条视频累计播放超过 2.3 亿次。",
          en: "I recut documentary footage for social media and helped plan branded shorts. Our team’s 54 videos reached over 230M views across platforms.",
        },
        tease: {
          zh: '参与账号日常运营，也为合作品牌策划短片，寻找既能讲清产品卖点、又符合《舌尖》调性的创意。',
          en: 'I helped run the social accounts and develop short films for brand partners, finding ideas that communicated what makes a product distinctive in the show’s own voice.',
        },
        cardLogo: 'assets/a-bite-of-china-logo.png',
        archiveCover: {
          src: 'assets/a-bite-of-china-logo.png',
          background: 'linear-gradient(90deg, #432f28 24%, #413028 76%)',
        },
        cover: 'assets/bite-cover.jpg',
        blocks: [
          { type: 'h', sectionId: 'social-operations', zh: 'IP 账号运营', en: 'Social media operations' },
          {
            type: 'p',
            zh: '结合各平台的热点和节日节气排选题、定档期。从已有纪录片里挑出适合当下话题的片段，重新组织叙事、剪成短视频，再按平台撰写发布文案。',
            en: 'I scheduled topics and releases around each platform’s trends, holidays and seasonal dates. I selected relevant scenes from the existing documentaries, reworked the narrative into short videos and wrote post copy for each platform.',
          },
          {
            type: 'p',
            zh: '短视频保留《舌尖》从食材和做法讲到人的叙事习惯。发布后跟踪播放、互动和粉丝变化，用这些数据调整下一轮选题与排期。',
            en: 'The short videos kept the show’s way of moving from ingredients and preparation to the people behind the food. After publishing, I tracked views, engagement and changes in follower count to adjust the next set of topics and the release schedule.',
          },
          { type: 'h', sectionId: 'original-content', zh: '原创视频与品牌定制', en: 'Original video and branded content' },
          {
            type: 'p',
            lead: { zh: '自选题。', en: 'Self-initiated stories.' },
            zh: '从食材特色和制作工艺里找到值得展开的故事，做前期调研，把选题写成可以拍摄的脚本。',
            en: ' I found stories in ingredients and cooking techniques, researched the topics, and developed them into scripts the team could shoot.',
          },
          {
            type: 'p',
            lead: { zh: '品牌合作。', en: 'Brand partnerships.' },
            zh: '参与对接 5 家食品品牌的推广需求，从菜品出发找故事切口，让产品的特点通过食材、工艺和人的饮食经验说出来。',
            en: ' I helped address briefs from five food brands. Starting with the dish, I looked for stories that could show what made it distinctive through its ingredients, technique and the people who ate it.',
          },
          { type: 'h', level: 3, zh: '实习期间 · 团队与账号表现', en: 'Team and account performance during my internship' },
          {
            type: 'stats',
            items: [
              { value: { zh: '54 条', en: '54' }, label: { zh: '团队共创视频', en: 'videos made by the team' } },
              { value: { zh: '2.3 亿+', en: '230M+' }, label: { zh: '全平台累计播放', en: 'total views across platforms' } },
              { value: '↑ 20%', label: { zh: '全平台互动率', en: 'engagement rate across platforms' } },
              { value: '↑ 15%', label: { zh: '全平台粉丝增长', en: 'follower count across platforms' } },
              { value: { zh: '620 万', en: '6.2M+' }, label: { zh: '抖音主号粉丝突破', en: 'followers on the main Douyin account' } },
            ],
          },
          { type: 'p', variant: 'eyebrow', zh: '品牌合作短片 · 立冬', en: 'Branded short · Start of Winter' },
          { type: 'h', level: 3, zh: '《肥西老母鸡汤》', en: 'Feixi Hen Soup' },
          {
            type: 'p',
            zh: '围绕立冬，把品牌的招牌菜放进一个关于吃鸡、喝汤和想家的故事里。',
            en: 'For the traditional start of winter, we put the brand’s signature dish into a story about eating chicken, drinking soup and missing home.',
          },
          { type: 'h', sectionId: 'feixi-hen-soup', zh: '《肥西老母鸡汤》', en: 'Feixi Hen Soup' },
          { type: 'p', variant: 'eyebrow', zh: '《舌尖上的中国》· 立冬品牌合作短片', en: 'A Bite of China · Branded short for the Start of Winter' },
          {
            type: 'p',
            zh: '这支合作短片围绕立冬策划，在立冬期间发布。品牌在 brief 里明确了拍摄对象，是自家的招牌菜肥西老母鸡汤。我们根据品牌需求和能协调的拍摄资源出策划与分镜脚本。我参与了部分前期商务沟通，主要精力放在创意上，尤其是从哪里讲起，以及品牌想说的内容怎么放进《舌尖》的叙事里。',
            en: 'We planned and released this short around the traditional start of winter. The brand’s brief specified its signature dish, Feixi hen soup. We developed the concept and shooting script around the brief and the production resources we could arrange. I took part in some early client discussions and focused primarily on the creative work, including where to begin the story and how to carry the brand’s message in the voice of A Bite of China.',
          },
          {
            type: 'video',
            src: 'assets/bite-soup.mp4?v=2',
            feishuUrl: 'https://uvzichdkrj.feishu.cn/minutes/obcnkb2ow3fdss8w7m4hu762?from=from_copylink',
            poster: 'assets/bite-official-poster.jpg',
            caption: { zh: '《肥西老母鸡汤》成片', en: 'Feixi Hen Soup · Full film' },
          },
          { type: 'h', level: 3, zh: '成片导览', en: 'Viewing guide' },
          {
            type: 'list',
            items: [
              {
                lead: { zh: '00:09', en: '00:09' },
                zh: ' · 热气和油花，先让人想喝一口热汤。',
                en: ' · Rising steam and glistening oil make the hot soup appetizing.',
              },
              {
                lead: { zh: '00:27', en: '00:27' },
                zh: ' · 食客说「有妈妈的感觉」，把汤的味道接到家的记忆。',
                en: ' · A diner says it reminds them of Mom, linking the taste of the soup to memories of home.',
              },
              {
                lead: { zh: '00:30–00:31', en: '00:30–00:31' },
                zh: ' · 从围桌吃饭切到宴席上的鸡菜，引出「无鸡不成席」。',
                en: ' · A shared table and a banquet dish introduce the saying “No feast is complete without chicken.”',
              },
              {
                lead: { zh: '01:04', en: '01:04' },
                zh: ' · 鸡舍画面配合口述，交代汤用的是养足 180 天的肥西老母鸡。',
                en: ' · Henhouse footage accompanies the explanation that the soup uses Feixi hens raised for 180 days.',
              },
            ],
          },
          {
            type: 'h',
            level: 3,
            zh: '从地方故事找到全国观众熟悉的切口',
            en: 'Finding a way into a local story that viewers across China would recognize',
          },
          {
            type: 'p',
            zh: '前期我们查了中国各地吃鸡的习惯，也梳理了肥西老母鸡和这碗汤的地方背景。几版脚本里，一个方向是从地方俗语「从肥东到肥西，捡到一只老母鸡」讲起，另一个是从「无鸡不成席」讲起。地方俗语一开口就有安徽特色。「无鸡不成席」能让更多观众先想到自己熟悉的宴席和家常菜，再顺着这个经验认识肥西老母鸡。考虑到《舌尖》面向全国观众，我们最终选了后者，把肥西留在食材和做法里具体展开。',
            en: 'We researched how chicken is eaten across China and looked into the local history of Feixi hens and the soup. One script opened with the local rhyme, “From Feidong to Feixi, you’ll find an old hen.” Another used the saying, “No feast is complete without chicken.” The local rhyme immediately evokes Anhui. The second saying lets more viewers start with the banquets and home cooking they know, then get to know Feixi hens through that experience. Because the show reaches a nationwide audience, we chose the second opening and explored Feixi in the ingredients and cooking.',
          },
          {
            type: 'images',
            items: [
              { src: 'assets/bite-feast.jpg', caption: { zh: '00:30 · 从围桌吃饭切入「无鸡不成席」', en: '00:30 · A shared table introduces the saying “No feast is complete without chicken”' } },
              { src: 'assets/bite-feast-dish.jpg', caption: { zh: '00:31 · 接一道宴席上的鸡菜', en: '00:31 · Cut to a banquet dish made with chicken' } },
            ],
          },
          {
            type: 'h',
            level: 3,
            zh: '开头怎么把「暖胃」和「暖心」放在一起',
            en: 'How the opening warms the body and brings home to mind',
          },
          {
            type: 'p',
            zh: '「暖胃」有具体的东西可拍，从原料、火候到汤喝起来有多鲜甜。「暖心」更难，得让人想起自己家里的那一碗。开头试了几版，最后先用翻滚的砂锅、汤面的油花和舀汤的热气抓住食欲，再接店里食客的声音。从「很鲜甜，肉很足」到「挺有妈妈的感觉」，同一段话题就从汤的味道走到了家的味道。',
            en: 'Physical warmth gives you things to film, from ingredients and simmering stock to how the soup tastes. Emotional warmth is harder to show. It has to bring to mind the bowl you grew up with. After several versions of the opening, we went with the bubbling clay pot, the glistening broth and the steam from the ladle, then brought in the voices of diners. Their remarks moved from “It’s sweet and savory, with plenty of chicken” to “It reminds me of Mom,” taking us from the taste of the soup to the taste of home.',
          },
          {
            type: 'p',
            zh: '立冬也给了这段一个具体的场景。讲完宴席上的鸡，镜头切到冬日的枯枝，再回到店里的人捧起热汤。天气冷下来，为什么这时候特别想喝一碗汤，画面已经说清楚了。',
            en: 'The start of winter gave the sequence a setting. After the banquet dishes, we cut to bare winter branches, then back to people in the restaurant lifting bowls of hot soup. The images show why a bowl of soup feels especially welcome when the weather turns cold.',
          },
          {
            type: 'images',
            items: [
              { src: 'assets/bite-soup-heat.jpg', caption: { zh: '00:09 · 先让人看见鸡汤的热气和油花', en: '00:09 · Steam rises and drops of oil glisten on the surface of the soup' } },
              { src: 'assets/bite-warm.jpg', caption: { zh: '00:27 · 再由食客说出「有妈妈的感觉」', en: '00:27 · A diner says it “reminds me of Mom”' } },
            ],
          },
          {
            type: 'h',
            level: 3,
            zh: '品牌信息怎么进入故事',
            en: 'How the brand details fit into the story',
          },
          {
            type: 'p',
            zh: '早期分镜里有一段，让厨师直接回答「你们这快餐，能做出好鸡汤吗？」这个问法能很快切到品牌想回应的问题，也会把观众的注意力提前拉到品牌身上。成片换了一个入口，从「一碗鸡汤好不好，主要看老母鸡好不好」往下讲。观众刚看完一碗汤怎么端上桌，接着就能看这碗汤是怎么做出来的。',
            en: 'In an early storyboard, the chef answered a question directly: “Can a quick-service restaurant really make good chicken soup?” It got quickly to the point the brand wanted to address and drew attention to the brand early. The finished film starts that section with a different line: “Good chicken soup starts with a good hen.” Once viewers see how the soup reaches the table, they see how it’s made.',
          },
          {
            type: 'p',
            zh: '「180 天」先在锅身上一闪而过，到了选料段，再用鸡舍和员工口述交代品牌选用养足 180 天的肥西老母鸡。中央厨房和配送交代食材怎么到店，备料、入锅、滚汤的画面带出门店现炖。门店横幅上的品牌信息也留在了用餐场景里。脚本里每条信息的位置，都可以用一个问题来判断。观众看到这里，会想知道这件事吗？',
            en: '“180 days” appears briefly on the pot. Later, footage from the henhouse and an employee’s explanation show that the brand uses Feixi hens raised for a full 180 days. The central kitchen and delivery sequence show how the ingredients get to the restaurant. Scenes of prep, filling the pot and bubbling stock show how the restaurant simmers the soup fresh on site. The branded banner stays within the dining scene. One question helps decide where each detail belongs in the script. Will viewers want to know this at this point?',
            emphasis: {
              zh: '观众看到这里，会想知道这件事吗？',
              en: 'Will viewers want to know this at this point?',
            },
          },
          {
            type: 'images',
            items: [
              { src: 'assets/bite-pot-label.jpg', caption: { zh: '00:10 · 锅身先露出「180 天」', en: '00:10 · “180 days” first appears on the pot' } },
              { src: 'assets/bite-supply.jpg', caption: { zh: '01:04 · 到选料段，再交代用的是什么鸡', en: '01:04 · The sourcing sequence shows which hens are used' } },
            ],
          },
          { type: 'h', level: 3, sectionId: 'film-results', zh: '反馈与复盘', en: 'Audience response and what we learned' },
          {
            type: 'stats',
            items: [
              { value: { zh: '350 万', en: '3.5M' }, label: { zh: '全平台播放量', en: 'views across platforms' } },
              { value: { zh: '13 万', en: '130K' }, label: { zh: '全平台点赞量', en: 'likes across platforms' } },
              { value: { zh: '18 万', en: '180K' }, label: { zh: '全平台互动', en: 'interactions across platforms' } },
            ],
          },
          {
            type: 'p',
            zh: '抖音评论里，有人说「鸡汤还是妈妈炖的最香」，也有人写下「想回家了，安徽我好想你，这个冬天还没喝到老母鸡汤」。还有人提到，每次去品牌门店都会点鸡汤。',
            en: 'On Douyin, one viewer said, “Mom still makes the best chicken soup.” Another wrote, “I want to go home. Anhui, I miss you so much. I still haven’t had old hen soup this winter.” Someone else mentioned ordering the soup every time they visited one of the brand’s restaurants.',
          },
          {
            type: 'p',
            variant: 'strong',
            zh: '家的味道让观众有自己的故事可以讲，食材和做法也可以在评论区继续延展和互动。',
            en: 'The taste of home gives people stories of their own to share. The ingredients and cooking process give viewers something they can keep discussing in the comments.',
          },
        ],
      },
    ],
  };
})();
