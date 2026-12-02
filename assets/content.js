export const labels = {
  zh: {
    skip:'跳到主要内容', navWork:'作品',navAbout:'关于',navExperience:'经历',navContact:'联系我',
    heroTitle:'把想法，做成<br><span>可用的软件。</span>',heroDescription:'我做 AI 应用、原生移动端和桌面软件，<br>也关心它们背后的系统如何可靠运行。',
    heroCaption:'应用、交互与系统，在这里连接。',seeWork:'看看我的作品',viewResume:'查看简历',
    backgroundTitle:'企业技术背景，个人产品实践。',backgroundOne:'网络与云计算',backgroundTwo:'产品设计与开发',backgroundThree:'从方案到交付',
    workTitle:'一些做过的作品。',workDescription:'从已上架的移动应用，到探索人与计算机交互的研究原型。',
    filterAll:'全部作品',filterAI:'AI 与研究',filterMobile:'移动应用',filterSystems:'桌面与系统',
    aboutLabel:'关于我',aboutTitle:'理解系统，<br>也把细节做好。',fullResume:'完整工作简历',
    aboutLead:'你好，我是黄鹏，一名有企业技术与项目交付背景的软件开发者。',
    aboutBody:'从中国移动的网络建设与维护，到中兴的数通产品、南瑞的云计算方案，再到企业数字化项目，我一直在技术与业务需求之间工作。个人开发让我可以把这些经验用到具体产品里：写代码、连接服务，完成发布，再打磨使用体验。',
    capabilityOne:'AI 应用',capabilityOneBody:'大模型 API、流式交互、数据与模型集成。',capabilityTwo:'移动与桌面',capabilityThree:'系统与交付',capabilityThreeBody:'网络与云、企业项目规划、系统集成与交付。',
    experienceTitle:'一路走来的经历。',experienceDescription:'从运营商网络，到企业数字化，再到自己动手做产品。',
    contactLabel:'聊聊你的想法',contactTitle:'下一件作品，<br>或许我们一起做。',contactDescription:'欢迎交流 AI 应用、移动端、桌面软件及系统开发需求。',emailMe:'发邮件给我',footerNote:'用心做软件，也持续学习。',backTop:'回到顶部',
    contactDialogTitle:'联系我',contactDialogDescription:'复制邮箱后，就可以在你常用的邮箱中写信。',contactEmailLabel:'收件邮箱',copyEmail:'复制邮箱',mailCopied:'邮箱已复制，粘贴到收件人即可。',mailSelected:'邮箱已选中，请手动复制。',webmailHint:'或打开网页版邮箱',qqWebmail:'打开 QQ 邮箱',gmailWebmail:'打开 Gmail',localMail:'使用本机邮件应用',closeContact:'关闭联系窗口',
    projectDetails:'了解项目',storeLink:'在 Google Play 查看',research:'研究原型',published:'已上架',project:'开发项目',role:'我的工作',close:'关闭项目详情',skills:'技术与方向',resumeTitle:'工作简历',print:'打印 / 保存为 PDF',home:'返回作品集',educationLabel:'教育经历',selectedWork:'个人项目',contact:'联系',professional:'软件开发 · AI 应用 · 企业系统',resultCount:'个项目'
  },
  en: {
    skip:'Skip to content',navWork:'Work',navAbout:'About',navExperience:'Experience',navContact:'Get in touch',
    heroTitle:'Ideas into<br><span>working software.</span>',heroDescription:'I build AI applications, native mobile experiences<br> and desktop software, with the systems behind them.',
    heroCaption:'Connecting applications, interactions and systems.',seeWork:'Explore my work',viewResume:'View résumé',
    backgroundTitle:'Enterprise experience. Independent products.',backgroundOne:'Networks & cloud',backgroundTwo:'Product development',backgroundThree:'Planning to delivery',
    workTitle:'A selection of my work.',workDescription:'Published mobile applications and research prototypes exploring human–computer interaction.',
    filterAll:'All projects',filterAI:'AI & research',filterMobile:'Mobile apps',filterSystems:'Desktop & systems',
    aboutLabel:'A little about me',aboutTitle:'Systems thinking.<br>Care for the details.',fullResume:'Read my full résumé',
    aboutLead:'I’m Peng Huang, a software developer with a background in enterprise technology and project delivery.',
    aboutBody:'My work has taken me from network operations at China Mobile to data communications products at ZTE, cloud presales at NARI, and enterprise digitalization. Independent development brings that experience into products I can build, connect, release and refine myself.',
    capabilityOne:'AI applications',capabilityOneBody:'LLM APIs, streaming interfaces, and data/model integration.',capabilityTwo:'Mobile & desktop',capabilityThree:'Systems & delivery',capabilityThreeBody:'Networks, cloud solutions, project planning and systems integration.',
    experienceTitle:'The experience behind the work.',experienceDescription:'A path through telecommunications, enterprise digitalization and independent development.',
    contactLabel:'Have something in mind?',contactTitle:'Let’s build<br>something useful.',contactDescription:'Open to conversations about AI applications, mobile, desktop and systems development.',emailMe:'Send me an email',footerNote:'Building thoughtfully. Always learning.',backTop:'Back to top',
    contactDialogTitle:'Get in touch',contactDialogDescription:'Copy my email address, then write to me using your preferred email service.',contactEmailLabel:'Email address',copyEmail:'Copy email',mailCopied:'Email copied. Paste it into the recipient field.',mailSelected:'Email selected. Please copy it manually.',webmailHint:'Or open your webmail',qqWebmail:'Open QQ Mail',gmailWebmail:'Open Gmail',localMail:'Use your email app',closeContact:'Close contact dialog',
    projectDetails:'Project details',storeLink:'View on Google Play',research:'Research prototype',published:'Published app',project:'Development project',role:'My contribution',close:'Close project details',skills:'Technologies & focus',resumeTitle:'Résumé',print:'Print / Save as PDF',home:'Back to portfolio',educationLabel:'Education',selectedWork:'Independent projects',contact:'Contact',professional:'Software development · AI applications · Enterprise systems',resultCount:'projects'
  }
};

export const projects = [
 { id:'openclass',categories:['ai','mobile'],status:'published',tags:['Capacitor','Android','LLM API','SSE'],visual:'openclass',href:'https://play.google.com/store/apps/details?id=com.ounashuang.openclass&hl=en',
   zh:{title:'Openclass',subtitle:'让一个问题，成为一门课。',description:'由关键词生成课程大纲、章节内容和练习题的 AI 学习应用，已上架 Google Play。',role:'主导架构与应用开发，完成 API 集成、Android 打包及 Google Play 发布。',details:['接入大模型 API，以 SSE 流式呈现课程内容。','基于 WebView + Capacitor 构建 Android APK/AAB。','实现课程大纲、分章节内容和配套练习的生成流程。']},
   en:{title:'Openclass',subtitle:'From a question to a course.',description:'An AI learning app that turns keywords into course outlines, lessons and exercises. Published on Google Play.',role:'Led architecture and development, integrated APIs, packaged the Android app and completed the Google Play release.',details:['Integrated LLM APIs with SSE streaming for generated content.','Built Android APK/AAB packages using WebView and Capacitor.','Implemented the course-outline, lesson and exercise generation flow.']} },
 { id:'bci',categories:['ai','systems'],status:'research',tags:['Electron','EEG','Godot','Machine learning'],visual:'bci',
   zh:{title:'脑机接口平台',subtitle:'让意图，成为交互。',description:'连接 EEG 信号处理、运动想象解码与 3D 交互的桌面研究原型。',role:'独立开发桌面主控、信号与模型处理流程，以及 Godot 3D 交互场景。',details:['Electron 桌面程序集成信号可视化、模型训练管理和训练记录。','探索 EEG 预处理、CSP 特征与运动想象分类。','将模型解码结果连接到 Godot 3D 场景。','项目为研究原型，尚未作为经认证的医疗设备投入商用。']},
   en:{title:'Brain–computer interface',subtitle:'Intent becomes interaction.',description:'A desktop research prototype connecting EEG processing, motor-imagery decoding and 3D interaction.',role:'Independently developed the desktop controller, signal/model pipeline and Godot 3D interaction scenes.',details:['An Electron desktop app for signal visualization, training management and session records.','Explored EEG preprocessing, CSP features and motor-imagery classification.','Connected decoded model outputs to Godot-based 3D scenes.','A research prototype; not commercially deployed as a certified medical device.']} },
 { id:'braintraining',categories:['mobile'],status:'published',tags:['HarmonyOS','ArkTS','ArkUI','Local database'],visual:'braintraining',
   zh:{title:'BrainTraining',subtitle:'每天，练一点脑力。',description:'鸿蒙原生脑力训练应用，覆盖记忆、专注、反应和逻辑四类训练。',role:'独立完成 ArkTS / ArkUI 原生开发、本地数据存储与应用市场发布。',details:['以原生 ArkUI 构建训练交互。','通过本地数据库记录训练成绩，无需后端服务。','根据表现调整训练难度。','已上架华为应用市场。']},
   en:{title:'BrainTraining',subtitle:'A little training, every day.',description:'A native HarmonyOS app with memory, attention, reaction and logic exercises.',role:'Independently developed the ArkTS/ArkUI app, local persistence and AppGallery release.',details:['Native training interactions built with ArkUI.','Local database for training results, without a backend dependency.','Adaptive difficulty based on performance.','Published on Huawei AppGallery.']} },
 { id:'files',categories:['systems'],status:'project',tags:['Distributed systems','File sharing'],visual:'files',
   zh:{title:'分布式文件共享系统',subtitle:'让文件，在设备之间流动。',description:'围绕分布式文件共享与跨设备访问开展的系统开发项目。',role:'参与项目的系统开发与实现。',details:['项目方向：分布式文件共享。','关注文件访问与协作使用场景。']},
   en:{title:'Distributed file sharing',subtitle:'Files, across devices.',description:'A systems development project focused on distributed file sharing and cross-device access.',role:'Worked on system development and implementation.',details:['Project focus: distributed file sharing.','Explored file access and collaborative usage scenarios.']} },
 { id:'magicbox',categories:['mobile'],status:'project',tags:['HarmonyOS','Native apps'],visual:'magicbox',
   zh:{title:'多多魔术盒',subtitle:'鸿蒙应用的更多探索。',description:'鸿蒙应用开发作品之一，与脑力训练应用一起探索原生应用体验。',role:'鸿蒙应用开发。',details:['面向 HarmonyOS 的应用开发项目。','个人原生移动应用实践的一部分。']},
   en:{title:'Duoduo Magic Box',subtitle:'More native possibilities.',description:'A HarmonyOS application project, part of my ongoing exploration of native mobile experiences.',role:'HarmonyOS application development.',details:['An application development project for HarmonyOS.','Part of my independent native mobile development work.']} },
 { id:'face',categories:['ai','systems'],status:'project',tags:['Computer vision','Face recognition'],visual:'face',
   zh:{title:'人脸识别系统',subtitle:'让视觉能力，进入应用。',description:'围绕人脸识别能力开展的计算机视觉应用开发项目。',role:'人脸识别系统开发。',details:['项目方向：人脸识别应用。','个人 AI 与系统开发实践的一部分。']},
   en:{title:'Face recognition system',subtitle:'Vision, put into practice.',description:'A computer vision application project focused on face recognition.',role:'Face recognition system development.',details:['Project focus: face recognition applications.','Part of my independent AI and systems development work.']} }
];

export const experience = [
 {date:'2025.04 — Present',zh:{date:'2025.04 — 至今',company:'京疆科技股份有限公司',title:'数字化事业部总经理',body:'统筹信息化与数字化项目，覆盖项目获取、前期方案和落地交付。'},en:{company:'Jingjiang Technology Co., Ltd.',title:'General Manager, Digitalization Division',body:'Lead enterprise digitalization and information technology projects, from proposals through delivery.'}},
 {date:'2019.09 — 2025.04',zh:{company:'南瑞集团 · 信息系统集成分公司',title:'云计算售前技术经理',body:'面向国家电网体系开展信息化项目售前支持、业务拓展与项目管理。'},en:{company:'NARI Group · Information Systems Integration',title:'Cloud Solutions Presales Technical Manager',body:'Supported information technology projects within the State Grid ecosystem through presales, business development and project management.'}},
 {date:'2016.12 — 2019.08',zh:{company:'中兴通讯',title:'数通产品经理 · 广东片区',body:'负责广东、海南、香港及澳门的数通产品方案推广，涵盖路由器、交换机及 SDN/NFV 产品。'},en:{company:'ZTE Corporation',title:'Regional Data Communications Product Manager',body:'Worked on data communications solutions across Guangdong, Hainan, Hong Kong and Macau, covering routing, switching and SDN/NFV products.'}},
 {date:'2015.07 — 2016.11',zh:{company:'中国移动 · 重庆巴南分公司',title:'政企专线建设项目经理',body:'负责政企专线售前支撑、组网方案、建设进度与质量，以及施工和监理协调。'},en:{company:'China Mobile · Chongqing Banan Branch',title:'Enterprise Network Construction Project Manager',body:'Managed enterprise network proposals, construction progress and quality, and coordination with contractors and supervisors.'}},
 {date:'2009.07 — 2015.06',zh:{company:'中国移动 · 陕西汉中分公司',title:'网络部数据班长',body:'参与城域网规划建设与维护，覆盖 PON 接入、业务控制层、核心网络及政企业务网络。'},en:{company:'China Mobile · Shaanxi Hanzhong Branch',title:'Network Operations Team Lead',body:'Worked on metropolitan network planning and operations, including PON access, service control, core networks and enterprise connectivity.'}}
];

export const education = {
 date:'2005.07 — 2009.07',
 zh:{school:'西安邮电大学',degree:'通信工程 · 全日制本科'},
 en:{school:'Xi’an University of Posts and Telecommunications',degree:'Bachelor’s degree · Communication Engineering'}
};
