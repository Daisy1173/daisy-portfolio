window.portfolioContent = window.portfolioContent || {};

window.portfolioContent.film = {
  title: { zh: "编导与影像", en: "Film & video" },
  intro: {
    zh: "我用纪录片观察真实的人和地方，也用短剧、运镜和声音尝试不同的讲述方式。",
    en: "I use documentary to observe real people and places, and explore different ways of telling stories through short dramas, camera movement and sound.",
  },
  cover: "assets/doc-cover.jpg",
  projects: [
    {
      id: "life-on-the-clippers",
      title: { zh: "《深生不息》", en: "Life on the Clippers" },
      alternateTitle: { zh: "Life on the Clippers", en: "" },
      subtitle: {
        zh: "纪录片 · 15 分 36 秒 · 我的分工：策划、拍摄",
        en: "Documentary · 15:36 · My role: planning and cinematography",
      },
      cardMeta: {
        zh: "纪录片 · 15:36 · 策划、拍摄",
        en: "Documentary · 15:36 · Planning and cinematography",
      },
      tease: {
        zh: "跟着一位重庆理发师出门，走进深圳西乡桥下的十元理发街。",
        en: "Follow a hairdresser from Chongqing into a street of ten-yuan haircuts beneath the Xixiang flyover in Shenzhen.",
      },
      showTease: false,
      cover: "assets/doc-cover.jpg",
      blocks: [
        {
          type: "film-media",
          video: {
            src: "assets/documentary.mp4",
            feishuUrl: "https://uvzichdkrj.feishu.cn/minutes/obcnkbpt3mm4g6efiztvzytz?from=from_copylink",
            poster: "assets/doc-cover.jpg",
            caption: { zh: "《深生不息》成片", en: "Life on the Clippers · Full film" },
          },
          stills: {
            items: [
              { src: "assets/doc-street.jpg", caption: { zh: "深圳西乡立交桥下的理发摊", en: "A hairdressing stall beneath the Xixiang flyover in Shenzhen" } },
            ],
          },
        },
        {
          type: "p",
          zh: "深圳西乡立交桥下，有一条十元理发街。我们从重庆理发师李双英拍起，跟着她出门、摆摊、收摊，也看见了在这里谋生的同行和来剪头发的顾客。",
          en: "Under the Xixiang flyover in Shenzhen is a street of ten-yuan haircuts. We start with Li Shuangying, a hairdresser from Chongqing. We follow her out the door, as she sets up and as she packs away. Along the way, we meet the other hairdressers who make a living here and the customers who come for a cut.",
        },
        {
          type: "p",
          zh: "第一次到理发街，李双英的爽朗给我们留下了很深的印象。她在太阳底下给一个又一个顾客剪发、修面，聊起天来依然很有兴致。后来才知道，她从重庆来到深圳，丈夫和孩子都在别处生活。我们对她在这里的日子好奇起来：她是怎么在深圳扎下根的？这份乐观又从哪里来？",
          en: "On our first visit, Li’s open, cheerful manner stayed with us. She cut hair and shaved customer after customer in the sun, still finding plenty to talk about. We later learned that she had moved from Chongqing to Shenzhen while her husband and children lived elsewhere. We wanted to understand how she had put down roots here, and where her optimism came from.",
        },
        {
          type: "p",
          zh: "和街上的其他理发师接触后，我们也在他们身上看到了这股劲儿。于是我们跟着她，走进这条街，走进这条街上的人和他们背后的生活。",
          en: "As we met the other hairdressers on the street, we saw that same spirit in them. So we followed Li into the street to meet the people there and see what their lives were like beyond it.",
        },
        {
          type: "p",
          zh: "十元的背后，理发街未曾衰落的背后，也有着普通人之间的惺惺相惜。总而言之，幸好他们有努力生存的决心，幸好他们有好好生活的勇气，幸好深圳给了他们前行的机遇。",
          en: "Behind those ten-yuan haircuts and the street’s enduring life is a bond between ordinary people who recognize something of themselves in one another. They have the determination to make a living and the courage to live well, and Shenzhen has given them the chance to move forward.",
        },
        {
          type: "p",
          zh: "影片获第一届石河子青年电影展「优秀影片奖」。",
          en: "The film received the Outstanding Film Award at the first Shihezi Youth Film Exhibition.",
          emphasis: {
            zh: ["影片获第一届石河子青年电影展「优秀影片奖」。"],
            en: ["The film received the Outstanding Film Award at the first Shihezi Youth Film Exhibition."],
          },
        },
      ],
    },
    {
      id: "the-forgotten-iud",
      title: { zh: "《被遗忘的节育环》", en: "The Forgotten IUD" },
      alternateTitle: { zh: "The Forgotten IUD", en: "" },
      subtitle: {
        zh: "竖屏短剧 · 5 分 19 秒 · 联合策划、联合编剧、摄影",
        en: "Vertical short drama · 5:19 · Co-planning, co-writing and cinematography",
      },
      cardMeta: {
        zh: "竖屏短剧 · 5:19 · 联合策划、联合编剧、摄影",
        en: "Vertical drama · 5:19 · Co-developed, co-wrote and shot",
      },
      tease: {
        zh: "竖屏短剧。一枚多年未取出的节育环，串起母女两代人的故事。",
        en: "Vertical short drama. An IUD left in place for years connects the stories of a mother and daughter.",
      },
      showTease: false,
      cover: "assets/iud-official-poster.webp",
      blocks: [
        {
          type: "film-media",
          video: {
            src: "assets/iud.mp4?v=2",
            feishuUrl: "https://uvzichdkrj.feishu.cn/minutes/obcnkb413gd22a2x3qqhni8w?from=from_copylink",
            poster: "assets/iud-cover.jpg",
            portrait: true,
            caption: { zh: "《被遗忘的节育环》成片", en: "The Forgotten IUD · Full film" },
          },
          stills: {
            layout: "portrait-pair",
            items: [
              { src: "assets/iud-present.jpg", width: 1080, height: 1920, caption: { zh: "现在的吕玉环", en: "Lü Yuhuan in the present" } },
              { src: "assets/iud-past.jpg", width: 1080, height: 1920, caption: { zh: "年轻时的吕玉环", en: "Lü Yuhuan as a young woman" } },
            ],
          },
        },
        {
          type: "p",
          zh: "1985 年，刚生育不久的吕玉环被婆婆讽刺「还没生出个儿子」，但计划生育的广播已经响起，两种要求同时落到这一位妇女的身上。三十八年后，身体的不适让她再次面对这枚一直留在体内的节育环。我们想借她的经历问一件事：当时的她能知道什么，又有多少余地决定自己的身体？",
          en: "In 1985, not long after giving birth, Lü Yuhuan is taunted by her mother-in-law for not having had a son. A family-planning broadcast is already playing. Two demands fall on her at once. Thirty-eight years later, physical discomfort forces her to confront the IUD that is still inside her. Through her experience, we wanted to ask how much she could know at the time, and how much say she had over her own body.",
        },
        {
          type: "p",
          zh: "两次手术用了相近的竖屏俯拍。两个年龄的吕玉环躺在画面里几乎同一个位置，切换越来越快，让多年后的她和当年的记忆重叠。幻境中，年长的她与年轻的自己相遇——不同时代，同一个身体，绵延的伤痛——她拥抱了自己，拥抱了过去的痛苦。\n术后，女儿也和母亲谈起这件事。在关注时代的局限性为女性带来的伤痛的同时，我们想把这段曾经难以开口的经历带回家庭对话，让避孕和生育健康成为家人可以一起了解、一起承担的事。",
          en: "We filmed both procedures from similar overhead angles in the vertical frame. At both ages, Lü lies in nearly the same spot. The cuts get faster until the woman in the present overlaps with her memory. In a vision, her older and younger selves meet. Different times, the same body and pain that has lasted for years. She embraces her younger self and the pain she went through.\nAfter the procedure, her daughter talks with her about what happened. The film looks at the harm women experienced under the constraints of that time. We also wanted to bring this experience, once so hard to speak about, back into family conversation, so contraception and reproductive health could be things families learn about and take responsibility for together.",
        },
        {
          type: "p",
          zh: "获第二届「医学、人本与媒介」MHM2024 健康传播国际影像展优秀作品奖。",
          en: "The film received the Outstanding Work Award at the second Medicine, Humanity and Media International Health Communication Film Exhibition (MHM 2024).",
          emphasis: {
            zh: ["获第二届「医学、人本与媒介」MHM2024 健康传播国际影像展优秀作品奖。"],
            en: ["The film received the Outstanding Work Award at the second Medicine, Humanity and Media International Health Communication Film Exhibition (MHM 2024)."],
          },
        },
      ],
    },
    {
      id: "to-bear-to-raise",
      title: { zh: "《生之育之》", en: "To Bear, to Raise" },
      alternateTitle: { zh: "To Bear, to Raise", en: "" },
      subtitle: {
        zh: "健康知识公益短片 · 4 分 27 秒 · 联合策划、联合编剧、拍摄",
        en: "Public health education short · 4:27 · Co-planning, co-writing and cinematography",
      },
      cardMeta: {
        zh: "健康知识公益短片 · 4:27 · 联合策划、联合编剧、拍摄",
        en: "Public health education short · 4:27 · Co-developed, co-wrote and shot",
      },
      tease: {
        zh: "健康知识公益短片。用连续的遮挡转场，串起从孕前到产后的身体变化与生活处境。",
        en: "A short film for public health education. A series of foreground wipes connects the physical changes and everyday pressures from before pregnancy to after childbirth.",
      },
      showTease: false,
      cover: "assets/motherhood-web-poster.webp",
      blocks: [
        {
          type: "film-media",
          video: {
            src: "assets/motherhood.mp4?v=2",
            feishuUrl: "https://uvzichdkrj.feishu.cn/minutes/obcnkb9ae99z9898p45n2nnd?from=from_copylink",
            poster: "assets/motherhood-web-poster.webp",
            caption: { zh: "《生之育之》成片", en: "To Bear, to Raise · Full film" },
          },
          stills: {
            items: [
              { src: "assets/motherhood-before.jpg", caption: { zh: "生育前的生活", en: "Life before pregnancy" } },
              { src: "assets/motherhood-after.jpg", caption: { zh: "产后的照护", en: "Care after childbirth" } },
            ],
          },
        },
        {
          type: "p",
          zh: "从孕前被催生，到孕期的身体变化、分娩，再到产后照护和工作压力，我们把这些经历放在同一位女性的生活里。用连续的遮挡转场，把不同阶段串联起来。这种看似极端的安排，实则是大多数育龄女性可能经历或者正在经历的事情。",
          en: "We bring these experiences into one woman’s life: pressure to have a child, physical changes during pregnancy, childbirth, and the demands of care and work after the birth. A series of foreground wipes connects the different stages. Putting all of this into one story may seem extreme, yet these are experiences most women of reproductive age may face or are already facing.",
        },
      ],
    },
    {
      id: "mosquitoes",
      title: { zh: "《蚊子》", en: "Mosquitoes" },
      alternateTitle: { zh: "Mosquitoes", en: "" },
      subtitle: {
        zh: "声音实验短片 · 3 分 01 秒 · 联合拍摄",
        en: "Experimental sound short · 3:01 · Co-cinematography",
      },
      cardMeta: {
        zh: "声音实验短片 · 3:01 · 联合拍摄",
        en: "Sound experiment · 3:01 · Cinematography (shared credit)",
      },
      tease: {
        zh: "声音实验。把蚊鸣、拍打声和手机提示音编进同一个故事，让日常的消耗变成听得见的东西。",
        en: "Sound experiment. Buzzing, swats and phone alerts share a single story, giving everyday strain an audible form.",
      },
      showTease: false,
      cover: "assets/mosquitoes-official-poster.png",
      blocks: [
        {
          type: "video",
          src: "assets/mosquitoes.mp4?v=2",
          feishuUrl: "https://uvzichdkrj.feishu.cn/minutes/obcnkb87s76gcde6496zu47s?from=from_copylink",
          poster: "assets/mosquitoes-official-poster.png",
          caption: { zh: "《蚊子》成片 · 建议开声音观看", en: "Mosquitoes · Full film, best watched with sound" },
        },
        {
          type: "p",
          zh: "蚊子，吸血，挥之不去。然而在现实生活中，吸血的不只蚊子，还有一些事、一些人，他们像极了蚊子，肆无忌惮地吸走你的金钱、精力、时间，却怎么赶也赶不走。她尝试过驱除，温和的、猛烈的，物理的、心理的，最终也狠下心打死，但真的打死了吗？真的打得死吗？",
          en: "Mosquitoes suck your blood and won’t go away. Some things and people are just like them. They drain your money, energy and time without a second thought, and whatever you do, you can’t get rid of them. She tries to drive them away gently and forcefully, physically and mentally. Finally, she makes herself strike. Did she really kill it? Can it be killed at all?",
        },
        {
          type: "p",
          zh: "声音是这个比喻成立的地方。蚊子的嗡鸣既是物理存在，更成为压榨关系的听觉符号，其声效频率与消息提示音形成情绪共振，通过音画协同构建沉浸式焦虑场域。",
          en: "Sound makes the metaphor work. The mosquito’s buzz gives the insect a physical presence and makes the pressure of these relationships audible. The frequencies of the buzz and the notification sound play off each other. Together with the images, they draw the viewer into the character’s anxiety.",
        },
      ],
    },
  ],
};
