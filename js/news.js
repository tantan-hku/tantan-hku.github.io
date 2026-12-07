(function () {
  "use strict";

  const fallbackItems = [
    {
      id: "2026-12-04-yalan-talic-poster-showcase", date: "2026-12-04", type: "talk", featured: true,
      cover: "images/news/2026-12-tdg-ar-embodiment-poster.jpg",
      en: { title: "Yalan Mei Presents TDG AR Learning Poster at HKU Teaching & Learning Exploration Week", summary: "Yalan Mei presented the TDG project poster on embodied AR learning at HKU Teaching & Learning Exploration Week 2026 and received very good closing feedback.", url: "news/articles/2026-12-04-yalan-talic-poster-showcase.html" },
      cn: { title: "梅亞嵐於港大教與學探索周展示 TDG AR 學習海報", summary: "梅亞嵐於港大 Teaching and Learning Exploration Week 2026 展示 TDG 具身 AR 學習結題海報，並獲 very good 結題反饋。", url: "news/articles/2026-12-04-yalan-talic-poster-showcase_cn.html" },
      sc: { title: "梅亚岚于港大教与学探索周展示 TDG AR 学习海报", summary: "梅亚岚于港大 Teaching and Learning Exploration Week 2026 展示 TDG 具身 AR 学习结题海报，并获 very good 结题反馈。", url: "news/articles/2026-12-04-yalan-talic-poster-showcase_sc.html" }
    },
    {
      id: "2026-12-01-zhuoran-riba-asia-ai-forum", date: "2026-12-01", type: "meeting", featured: true,
      cover: "images/news/2026-12-zhuoran-riba-asia-ai-forum.jpg",
      en: { title: "Zhuoran Zhang Attends RIBA Asia AI in Architecture Forum 2026", summary: "Zhuoran Zhang attended the RIBA Asia AI in Architecture Forum 2026 in Hong Kong, engaging with regional discussions on AI in architectural practice.", url: "news/articles/2026-12-01-zhuoran-riba-asia-ai-forum.html" },
      cn: { title: "張卓然出席 RIBA Asia AI in Architecture Forum 2026", summary: "張卓然出席在香港舉行的 RIBA Asia AI in Architecture Forum 2026，參與人工智能與建築實踐的區域交流。", url: "news/articles/2026-12-01-zhuoran-riba-asia-ai-forum_cn.html" },
      sc: { title: "张卓然出席 RIBA Asia AI in Architecture Forum 2026", summary: "张卓然出席在香港举行的 RIBA Asia AI in Architecture Forum 2026，参与人工智能与建筑实践的区域交流。", url: "news/articles/2026-12-01-zhuoran-riba-asia-ai-forum_sc.html" }
    },
    {
      id: "2026-11-27-russell-loveridge-digital-fabrication", date: "2026-11-27", type: "lecture", featured: true,
      cover: "images/news/2026-11-russell-loveridge-seminar-group.jpg",
      en: { title: "Research Group Hosts Russell Loveridge on Digital Fabrication in AEC", summary: "Tan Tan hosted Dr. Russell Loveridge (ETH Zurich / NCCR Digital Fabrication) for the REC seminar Digital Fabrication as a Catalyst for Innovation in AEC.", url: "news/articles/2026-11-27-russell-loveridge-digital-fabrication.html" },
      cn: { title: "研究團隊接待 Russell Loveridge 數字建造創新講座", summary: "譚坦主持接待 ETH Zurich / NCCR Digital Fabrication 的 Russell Loveridge 博士，舉辦 REC 研討會 Digital Fabrication as a Catalyst for Innovation in AEC。", url: "news/articles/2026-11-27-russell-loveridge-digital-fabrication_cn.html" },
      sc: { title: "研究团队接待 Russell Loveridge 数字建造创新讲座", summary: "谭坦主持接待 ETH Zurich / NCCR Digital Fabrication 的 Russell Loveridge 博士，举办 REC 研讨会 Digital Fabrication as a Catalyst for Innovation in AEC。", url: "news/articles/2026-11-27-russell-loveridge-digital-fabrication_sc.html" }
    },
    {
      id: "2026-11-20-iccrem-hong-kong", date: "2026-11-20", type: "talk", featured: true,
      cover: "images/news/2026-11-iccrem-group.jpg",
      en: { title: "Research Group Presents at ICCREM 2026 in Hong Kong", summary: "Tan Tan, Yalan Mei, and Zhuoran Zhang attended ICCREM 2026 in Hong Kong; Tan Tan chaired a session, and Yalan Mei presented two papers on MiC safety and accessibility.", url: "news/articles/2026-11-20-iccrem-hong-kong.html" },
      cn: { title: "研究團隊參加香港 ICCREM 2026", summary: "譚坦、梅亞嵐與張卓然出席香港 ICCREM 2026；譚坦擔任 session chair，梅亞嵐匯報兩篇 MiC 安全與可達性論文。", url: "news/articles/2026-11-20-iccrem-hong-kong_cn.html" },
      sc: { title: "研究团队参加香港 ICCREM 2026", summary: "谭坦、梅亚岚与张卓然出席香港 ICCREM 2026；谭坦担任 session chair，梅亚岚汇报两篇 MiC 安全与可达性论文。", url: "news/articles/2026-11-20-iccrem-hong-kong_sc.html" }
    },
    {
      id: "2026-11-18-liz-varga-systems-thinking", date: "2026-11-18", type: "lecture", featured: true,
      cover: "images/news/2026-11-liz-varga-seminar-group.jpg",
      en: { title: "Research Group Hosts Liz Varga CBE for Visiting Professor Visit and Seminar", summary: "Tan Tan hosted Professor Liz Varga CBE for a 12-day HKU Visiting Professor Scheme visit, including the REC seminar Systems Thinking and Digitalisation.", url: "news/articles/2026-11-18-liz-varga-systems-thinking.html" },
      cn: { title: "研究團隊接待 Liz Varga CBE 訪問教授來訪並舉辦研討會", summary: "譚坦主持接待 Liz Varga CBE 教授為期12天的港大訪問教授計劃來訪，並舉辦 REC 研討會 Systems Thinking and Digitalisation。", url: "news/articles/2026-11-18-liz-varga-systems-thinking_cn.html" },
      sc: { title: "研究团队接待 Liz Varga CBE 访问教授来访并举办研讨会", summary: "谭坦主持接待 Liz Varga CBE 教授为期12天的港大访问教授计划来访，并举办 REC 研讨会 Systems Thinking and Digitalisation。", url: "news/articles/2026-11-18-liz-varga-systems-thinking_sc.html" }
    },
    {
      id: "2026-11-02-daniela-mendez-internship", date: "2026-11-02", type: "visit", featured: true,
      cover: "images/news/2026-11-daniela-internship-group.jpg",
      en: { title: "Daniela Méndez López Completes ANID Doctoral Research Internship", summary: "Supported by Chile’s ANID Doctoral Research Internship Scholarship, Daniela Méndez López completed a visit from 3 August to 2 November 2026 and contributed to DfMA and generative design research.", url: "news/articles/2026-11-02-daniela-mendez-internship.html" },
      cn: { title: "Daniela Méndez López 完成 ANID 博士研究實習訪問", summary: "獲智利 ANID 博士國際研究實習獎學金資助，Daniela Méndez López 於 2026年8月3日至11月2日來訪課題組，協助 DfMA 與生成式設計研究並順利結束訪問。", url: "news/articles/2026-11-02-daniela-mendez-internship_cn.html" },
      sc: { title: "Daniela Méndez López 完成 ANID 博士研究实习访问", summary: "获智利 ANID 博士国际研究实习奖学金资助，Daniela Méndez López 于 2026年8月3日至11月2日来访课题组，协助 DfMA 与生成式设计研究并顺利结束访问。", url: "news/articles/2026-11-02-daniela-mendez-internship_sc.html" }
    },
    {
      id: "2026-10-28-material-intelligence-cuhk", date: "2026-10-28", type: "meeting", featured: true,
      cover: "images/news/2026-10-material-intelligence-seminar.jpg",
      en: { title: "Tan Tan Invited as Discussant at CUHK Material Intelligence Seminar", summary: "Tan Tan served as an invited discussant at CUHK’s research seminar Material Intelligence: AI and the Making of Architecture.", url: "news/articles/2026-10-28-material-intelligence-cuhk.html" },
      cn: { title: "譚坦受邀擔任中大 Material Intelligence 研討會 Discussant", summary: "譚坦受邀擔任香港中文大學建築學院研討會 Material Intelligence: AI and the Making of Architecture 的 discussant。", url: "news/articles/2026-10-28-material-intelligence-cuhk_cn.html" },
      sc: { title: "谭坦受邀担任中大 Material Intelligence 研讨会 Discussant", summary: "谭坦受邀担任香港中文大学建筑学院研讨会 Material Intelligence: AI and the Making of Architecture 的 discussant。", url: "news/articles/2026-10-28-material-intelligence-cuhk_sc.html" }
    },
    {
      id: "2026-10-16-wuhan-engineering-management-forum", date: "2026-10-16", type: "meeting", featured: true,
      cover: "images/news/2026-10-wuhan-engineering-management-forum.jpg",
      en: { title: "Tan Tan Chairs Green and Sustainable Engineering Management Session in Wuhan", summary: "Tan Tan chaired Session 4 on green, low-carbon and sustainable engineering management at the Engineering Management Youth Academic Forum in Wuhan.", url: "news/articles/2026-10-16-wuhan-engineering-management-forum.html" },
      cn: { title: "譚坦於工程管理青年學術論壇主持綠色低碳專題", summary: "譚坦在武漢參加工程管理青年學術論壇，擔任專題4：綠色低碳與可持續工程管理論壇主持人。", url: "news/articles/2026-10-16-wuhan-engineering-management-forum_cn.html" },
      sc: { title: "谭坦于工程管理青年学术论坛主持绿色低碳专题", summary: "谭坦在武汉参加工程管理青年学术论坛，担任专题4：绿色低碳与可持续工程管理论坛主持人。", url: "news/articles/2026-10-16-wuhan-engineering-management-forum_sc.html" }
    },
    {
      id: "2026-09-15-cib-w096-ai-era-seminar", date: "2026-09-15", type: "meeting", featured: true,
      cover: "images/news/2026-09-zhuoran-human-ai-presentation.png",
      en: { title: "CIB W096 Seminar: Managing Design and Construction in the AI Era", summary: "Tan Tan and Charmaine co-organized the online seminar, with Zhuoran Zhang supporting coordination and presenting on human–AI coopetition and knowledge co-creation.", url: "news/articles/2026-09-15-cib-w096-ai-era-seminar.html" },
      cn: { title: "CIB W096 線上研討會：人工智能時代的設計與建造管理", summary: "譚坦 與 Charmaine 共同組織研討會，張卓然協助會議組織並匯報人機競合與知識共創研究。", url: "news/articles/2026-09-15-cib-w096-ai-era-seminar_cn.html" },
      sc: { title: "CIB W096 线上研讨会：人工智能时代的设计与建造管理", summary: "谭坦 与 Charmaine 共同组织研讨会，张卓然协助会议组织并汇报人机竞合与知识共创研究。", url: "news/articles/2026-09-15-cib-w096-ai-era-seminar_sc.html" }
    },
    {
      id: "2026-09-11-mei-yalan-safety-seminar", date: "2026-09-11", type: "talk", featured: true,
      cover: "images/news/2026-09-mei-yalan-forum-certificate.jpg",
      en: { title: "Mei Yalan Presents at the 3rd CRIOCM Construction Safety Symposium", summary: "PhD researcher Mei Yalan presented at the graduate forum and joined the roundtable discussion at Tsinghua University.", url: "news/articles/2026-09-11-mei-yalan-safety-seminar.html" },
      cn: { title: "梅亞嵐參加第三屆中華建設管理研究會建築安全學術研討會", summary: "博士研究生梅亞嵐在清華大學舉行的研究生論壇作匯報，並參與圓桌論壇提問交流。", url: "news/articles/2026-09-11-mei-yalan-safety-seminar_cn.html" },
      sc: { title: "梅亚岚参加第三届中华建设管理研究会建筑安全学术研讨会", summary: "博士研究生梅亚岚在清华大学举行的研究生论坛作汇报，并参与圆桌论坛提问交流。", url: "news/articles/2026-09-11-mei-yalan-safety-seminar_sc.html" }
    },
    {
      id: "2026-09-08-nanjing-wuhu-academic-exchange", date: "2026-09-08", type: "talk", featured: true,
      cover: "images/news/2026-09-nanjing-wuhu-group-photo.jpg",
      en: { title: "Academic Exchanges in Nanjing and NSFC Meeting in Wuhu", summary: "Tan Tan visited four schools in Nanjing for academic exchanges and presentations, then presented his research at an NSFC young scientists project meeting in Wuhu.", url: "news/articles/2026-09-08-nanjing-wuhu-academic-exchange.html" },
      cn: { title: "譚坦 赴南京開展學術交流並參加蕪湖自然科學基金交流會", summary: "譚坦 到訪南京四所院系交流匯報，並在蕪湖青年科學基金項目交流會介紹生成式 AI 工程設計與管理研究。", url: "news/articles/2026-09-08-nanjing-wuhu-academic-exchange_cn.html" },
      sc: { title: "谭坦 赴南京开展学术交流并参加芜湖自然科学基金交流会", summary: "谭坦 到访南京四所院系交流汇报，并在芜湖青年科学基金项目交流会介绍生成式 AI 工程设计与管理研究。", url: "news/articles/2026-09-08-nanjing-wuhu-academic-exchange_sc.html" }
    },
    {
      id: "2026-08-12-dxm-workshop-cityu", date: "2026-08-12", type: "talk", featured: true,
      cover: "images/news/2026-08-tan-dfma-presentation.jpg",
      en: { title: "Tan Tan Speaks at the 2nd International Workshop on Design × Manufacturing", summary: "Invited by Jianxi Luo and Yi Xiong, Tan Tan shared construction design challenges, DfMA research, and ideas for new projects with manufacturing scholars at CityU.", url: "news/articles/2026-08-12-dxm-workshop-cityu.html" },
      cn: { title: "譚坦 參加第二屆設計 × 製造國際工作坊", summary: "應 Luo Jianxi 與 Xiong Yi 邀請，譚坦 在香港城市大學與製造領域學者分享建築業設計問題、DfMA 研究及新項目構想。", url: "news/articles/2026-08-12-dxm-workshop-cityu_cn.html" },
      sc: { title: "谭坦 参加第二届设计 × 制造国际工作坊", summary: "应 Luo Jianxi 与 Xiong Yi 邀请，谭坦 在香港城市大学与制造领域学者分享建筑业设计问题、DfMA 研究及新项目构想。", url: "news/articles/2026-08-12-dxm-workshop-cityu_sc.html" }
    },
    {
      id: "2026-07-08-ucl-researchers-visit", date: "2026-07-08", type: "visit", featured: true,
      cover: "images/news/2026-07-ucl-research-seminar-group.jpg",
      en: { title: "Research Group Hosts Three Visiting Scholars from UCL", summary: "Stergios Aristoteles Mitoulis, Weiwei Chen, and Yiming Xiang visited the research group for two seminars and discussions on resilient infrastructure and AI-enabled digital twins.", url: "news/articles/2026-07-08-ucl-researchers-visit.html" },
      cn: { title: "研究團隊接待三位 UCL 學者來訪", summary: "Stergios Aristoteles Mitoulis、Weiwei Chen 與 Yiming Xiang 到訪研究團隊，並圍繞韌性基礎設施及 AI 數字孿生開展兩場學術報告與討論。", url: "news/articles/2026-07-08-ucl-researchers-visit_cn.html" },
      sc: { title: "研究团队接待三位 UCL 学者来访", summary: "Stergios Aristoteles Mitoulis、Weiwei Chen 与 Yiming Xiang 到访研究团队，并围绕韧性基础设施及 AI 数字孪生开展两场学术报告与讨论。", url: "news/articles/2026-07-08-ucl-researchers-visit_sc.html" }
    },
    {
      id: "2026-06-22-isarc-nus-singapore", date: "2026-06-22", type: "talk", featured: true,
      cover: "images/news/2026-06-nus-seminar-presentation.jpg",
      en: { title: "Research Group Presents at ISARC 2026 and NUS Seminar", summary: "Tan Tan, Zhuoran Zhang, Yalan Mei, and Mudasir Hussain attended ISARC 2026 at NUS, presenting RAG-LLM and BIM research on fall-hazard detection, with Tan Tan also delivering an NUS seminar.", url: "news/articles/2026-06-22-isarc-nus-singapore.html" },
      cn: { title: "研究團隊參加 ISARC 2026 並於 NUS 舉辦研討會", summary: "譚坦、張卓然、梅亞嵐與 Mudasir Hussain 赴新加坡國立大學參加 ISARC 2026，宣講 RAG-LLM 與 BIM 墜落風險研究，譚坦 亦作 NUS 研討會分享。", url: "news/articles/2026-06-22-isarc-nus-singapore_cn.html" },
      sc: { title: "研究团队参加 ISARC 2026 并于 NUS 举办研讨会", summary: "谭坦、张卓然、梅亚岚与 Mudasir Hussain 赴新加坡国立大学参加 ISARC 2026，宣讲 RAG-LLM 与 BIM 坠落风险研究，谭坦 亦作 NUS 研讨会分享。", url: "news/articles/2026-06-22-isarc-nus-singapore_sc.html" }
    },
    {
      id: "2026-06-07-epoc-tu-delft", date: "2026-06-07", type: "talk", featured: true,
      cover: "images/news/2026-06-epoc-conference-group.jpg",
      en: { title: "Research Group Presents at EPOC 2026 and Visits TU Delft", summary: "Yalan Mei and Zhuoran Zhang presented at EPOC 2026 on AR embodiment and human–AI coopetition, Tan Tan joined PhD Day, and the team visited TU Delft.", url: "news/articles/2026-06-07-epoc-tu-delft.html" },
      cn: { title: "研究團隊參加 EPOC 2026 並訪問代爾夫特理工大學", summary: "梅亞嵐與張卓然於 EPOC 2026 匯報 AR 具身認知與人機競合研究，譚坦 參與 PhD Day 分享，團隊並訪問 TU Delft。", url: "news/articles/2026-06-07-epoc-tu-delft_cn.html" },
      sc: { title: "研究团队参加 EPOC 2026 并访问代尔夫特理工大学", summary: "梅亚岚与张卓然于 EPOC 2026 汇报 AR 具身认知与人机竞合研究，谭坦 参与 PhD Day 分享，团队并访问 TU Delft。", url: "news/articles/2026-06-07-epoc-tu-delft_sc.html" }
    },
    {
      id: "2026-04-16-martina-huemann-visit", date: "2026-04-16", type: "visit", featured: true,
      cover: "images/news/2026-04-martina-rec-wall-group.jpg",
      en: { title: "Research Group Hosts Martina Huemann for Workshop and Industry Visits", summary: "IJPM Editor-in-Chief Professor Martina Huemann joined a REC workshop and industry visits with WU Vienna EMBA students to Light Public Housing, AECOM Asia, and The Henderson.", url: "news/articles/2026-04-16-martina-huemann-visit.html" },
      cn: { title: "研究團隊接待 Martina Huemann 教授舉辦工作坊並開展業界參訪", summary: "IJPM 主編 Martina Huemann 教授出席 REC 工作坊，並與維也納經濟與商業大學 EMBA 學生聯合參訪簡約公屋、艾亦康亞洲總部及 The Henderson。", url: "news/articles/2026-04-16-martina-huemann-visit_cn.html" },
      sc: { title: "研究团队接待 Martina Huemann 教授举办工作坊并开展业界参访", summary: "IJPM 主编 Martina Huemann 教授出席 REC 工作坊，并与维也纳经济与商业大学 EMBA 学生联合参访简约公屋、艾亦康亚洲总部及 The Henderson。", url: "news/articles/2026-04-16-martina-huemann-visit_sc.html" }
    },
    {
      id: "2026-03-09-zhuoran-rpg-symposium-award", date: "2026-03-09", type: "talk", featured: true,
      cover: "images/news/2026-03-zhuoran-rpg-symposium-award.jpg",
      en: { title: "Zhuoran Zhang Receives Poster Presentation Merit Award at HKU Research Postgraduate Symposium 2026", summary: "As an HKPFS awardee, Zhuoran Zhang received the Poster Presentation Merit Award for research on cognitive outsourcing to Generative AI in design workflows.", url: "news/articles/2026-03-09-zhuoran-rpg-symposium-award.html" },
      cn: { title: "張卓然於港大研究生學術研討會獲海報展示優異獎", summary: "張卓然以 HKPFS 得主身份參加港大研究生學術研討會，憑生成式 AI 認知外包研究獲海報展示優異獎。", url: "news/articles/2026-03-09-zhuoran-rpg-symposium-award_cn.html" },
      sc: { title: "张卓然于港大研究生学术研讨会获海报展示优异奖", summary: "张卓然以 HKPFS 得主身份参加港大研究生学术研讨会，凭生成式 AI 认知外包研究获海报展示优异奖。", url: "news/articles/2026-03-09-zhuoran-rpg-symposium-award_sc.html" }
    },
    {
      id: "2025-12-15-zhuoran-ncti-dchk-conference", date: "2025-12-15", type: "talk", featured: true,
      cover: "images/news/2025-12-zhuoran-ncti-dchk-presentation.jpg",
      en: { title: "Zhuoran Zhang Presents Research on Cognitive Outsourcing at NCTI-DCHK Conference 2025", summary: "Zhuoran Zhang presented research on cognitive outsourcing to Generative AI and supported NCTI-DCHK Conference 2025 as a student helper.", url: "news/articles/2025-12-15-zhuoran-ncti-dchk-conference.html" },
      cn: { title: "張卓然於 NCTI-DCHK 2025 會議匯報生成式 AI 認知外包研究", summary: "張卓然於 NCTI-DCHK 2025 匯報生成式 AI 認知外包研究，並擔任學生志願者協助會議。", url: "news/articles/2025-12-15-zhuoran-ncti-dchk-conference_cn.html" },
      sc: { title: "张卓然于 NCTI-DCHK 2025 会议汇报生成式 AI 认知外包研究", summary: "张卓然于 NCTI-DCHK 2025 汇报生成式 AI 认知外包研究，并担任学生志愿者协助会议。", url: "news/articles/2025-12-15-zhuoran-ncti-dchk-conference_sc.html" }
    },
    {
      id: "2025-11-07-criocm-hangzhou", date: "2025-11-07", type: "talk", featured: true,
      cover: "images/news/2025-11-criocm-certificate-group.jpg",
      en: { title: "Research Group Attends CRIOCM 2025 in Hangzhou", summary: "The research group attended the 30th CRIOCM symposium hosted by Zhejiang University City College, with an invited lecture at Zhejiang University of Technology.", url: "news/articles/2025-11-07-criocm-hangzhou.html" },
      cn: { title: "研究團隊參加杭州 CRIOCM 2025", summary: "研究團隊赴浙大城院參加第三十屆 CRIOCM，並感謝浙江工業大學設計與建築學院邀請講座分享。", url: "news/articles/2025-11-07-criocm-hangzhou_cn.html" },
      sc: { title: "研究团队参加杭州 CRIOCM 2025", summary: "研究团队赴浙大城院参加第三十届 CRIOCM，并感谢浙江工业大学设计与建筑学院邀请讲座分享。", url: "news/articles/2025-11-07-criocm-hangzhou_sc.html" }
    },
    {
      id: "2025-10-27-eth-dillenburger-visit", date: "2025-10-27", type: "visit", featured: true,
      cover: "images/news/2025-10-eth-lab-group.jpg",
      en: { title: "Research Group Hosts Benjamin Dillenburger from ETH Zurich", summary: "Professor Benjamin Dillenburger delivered a REC seminar on large-scale additive manufacturing, joined by Professor Ming Shan Ng from Kyoto Institute of Technology.", url: "news/articles/2025-10-27-eth-dillenburger-visit.html" },
      cn: { title: "研究團隊接待蘇黎世聯邦理工學院 Benjamin Dillenburger 教授來訪", summary: "Benjamin Dillenburger 教授主講大規模增材製造 REC 研討會，來訪亦包括京都工藝纖維大學 Ming Shan Ng 教授。", url: "news/articles/2025-10-27-eth-dillenburger-visit_cn.html" },
      sc: { title: "研究团队接待苏黎世联邦理工学院 Benjamin Dillenburger 教授来访", summary: "Benjamin Dillenburger 教授主讲大规模增材制造 REC 研讨会，来访亦包括京都工艺纤维大学 Ming Shan Ng 教授。", url: "news/articles/2025-10-27-eth-dillenburger-visit_sc.html" }
    },
    {
      id: "2025-07-18-zhuoran-young-scholars-forum", date: "2025-07-18", type: "talk", featured: true,
      cover: "images/news/2025-07-zhuoran-young-scholars-presentation.jpg",
      en: { title: "Zhuoran Zhang Presents at the 2025 Young Scholars Forum on Project Management", summary: "In Baotou, Zhuoran Zhang presented research on Generative AI’s dual effects on design knowledge conversion and design fixation.", url: "news/articles/2025-07-18-zhuoran-young-scholars-forum.html" },
      cn: { title: "張卓然參加 2025 項目管理青年學者論壇並作匯報", summary: "張卓然於包頭項目管理青年學者論壇匯報生成式 AI 對設計知識轉化與設計固化的雙重影響。", url: "news/articles/2025-07-18-zhuoran-young-scholars-forum_cn.html" },
      sc: { title: "张卓然参加 2025 项目管理青年学者论坛并作汇报", summary: "张卓然于包头项目管理青年学者论坛汇报生成式 AI 对设计知识转化与设计固化的双重影响。", url: "news/articles/2025-07-18-zhuoran-young-scholars-forum_sc.html" }
    },
    {
      id: "2025-07-09-hust-summer-camp", date: "2025-07-09", type: "visit", featured: true,
      cover: "images/news/2025-07-hust-summer-camp-group.jpg",
      en: { title: "HKU–HUST Summer Camp on Smart Construction and Smart Cities", summary: "Supported by the Ministry of Education Hong Kong–Mainland exchange programme, Tan Tan led HKU students to HUST; Zhuoran Zhang joined as summer camp tutor.", url: "news/articles/2025-07-09-hust-summer-camp.html" },
      cn: { title: "港大–華中科大智能建造與智慧城市暑期夏令營", summary: "譚坦 獲教育部香港與內地高校師生交流計劃支持，帶領港大學生赴華中科大參加暑期夏令營；張卓然同行並擔任 tutor。", url: "news/articles/2025-07-09-hust-summer-camp_cn.html" },
      sc: { title: "港大–华中科大智能建造与智慧城市暑期夏令营", summary: "谭坦 获教育部香港与内地高校师生交流计划支持，带领港大学生赴华中科大参加暑期夏令营；张卓然同行并担任 tutor。", url: "news/articles/2025-07-09-hust-summer-camp_sc.html" }
    },
    {
      id: "2025-06-10-dfx-special-issue", date: "2025-06-10", type: "other", featured: true,
      cover: "images/news/2025-06-dfx-special-issue-cfp.jpg",
      en: { title: "Special Issue: Design for X (DfX) in Digital Construction", summary: "Tan Tan is Managing Guest Editor of a Developments in the Built Environment special issue on Design for X in digital construction (submission deadline 1 July 2026).", url: "news/articles/2025-06-10-dfx-special-issue.html" },
      cn: { title: "專刊徵稿：數字建造中的 Design for X（DfX）", summary: "譚坦 擔任 Elsevier《Developments in the Built Environment》專刊 Managing Guest Editor，誠邀數字建造 DfX 相關投稿（截稿 2026年7月1日）。", url: "news/articles/2025-06-10-dfx-special-issue_cn.html" },
      sc: { title: "专刊征稿：数字建造中的 Design for X（DfX）", summary: "谭坦 担任 Elsevier《Developments in the Built Environment》专刊 Managing Guest Editor，诚邀数字建造 DfX 相关投稿（截稿 2026年7月1日）。", url: "news/articles/2025-06-10-dfx-special-issue_sc.html" }
    },
    {
      id: "2025-05-10-xian-green-forum", date: "2025-05-10", type: "talk", featured: true,
      cover: "images/news/2025-05-xian-green-forum-certificate.jpg",
      en: { title: "Tan Tan Presents at the 2025 Engineering Management Conference and Green Engineering Forum", summary: "Tan Tan presented generative AI-driven engineering design research at the 2025 Management Science and Engineering Society Engineering Management Branch annual conference and the First Academic Forum on Green Engineering and Sustainable Development in Xi'an.", url: "news/articles/2025-05-10-xian-green-forum.html" },
      cn: { title: "譚坦參加2025管理科學與工程學會工程管理分會年會暨首屆綠色工程與可持續發展學術論壇", summary: "譚坦於西安參加2025管理科學與工程學會工程管理分會年會暨首屆綠色工程與可持續發展學術論壇，匯報生成式 AI 驅動的工程設計研究。", url: "news/articles/2025-05-10-xian-green-forum_cn.html" },
      sc: { title: "谭坦参加2025管理科学与工程学会工程管理分会年会暨首届绿色工程与可持续发展学术论坛", summary: "谭坦于西安参加2025管理科学与工程学会工程管理分会年会暨首届绿色工程与可持续发展学术论坛，汇报生成式 AI 驱动的工程设计研究。", url: "news/articles/2025-05-10-xian-green-forum_sc.html" }
    },
    {
      id: "2025-05-09-liz-varga-seminar", date: "2025-05-09", type: "visit", featured: true,
      cover: "images/news/2025-05-liz-varga-seminar.jpg",
      en: { title: "Research Group Hosts Liz Varga CBE Seminar and Secures Visiting Professor Scheme", summary: "UCL Professor of Complex Systems Liz Varga CBE presented Infrastructure: A systems approach at HKU REC and began a one-year Visiting Professorship with the group.", url: "news/articles/2025-05-09-liz-varga-seminar.html" },
      cn: { title: "研究團隊接待 Liz Varga CBE 教授基礎設施研討會並獲訪問教授計劃資助", summary: "UCL 複雜系統教授 Liz Varga CBE 於港大 REC 主講 Infrastructure: A systems approach，並開始為期一年的訪問教授交流。", url: "news/articles/2025-05-09-liz-varga-seminar_cn.html" },
      sc: { title: "研究团队接待 Liz Varga CBE 教授基础设施研讨会并获访问教授计划资助", summary: "UCL 复杂系统教授 Liz Varga CBE 于港大 REC 主讲 Infrastructure: A systems approach，并开始为期一年的访问教授交流。", url: "news/articles/2025-05-09-liz-varga-seminar_sc.html" }
    }

  ];

  const labels = {
    en: { more: "Read more", all: "All", talk: "Talk", meeting: "Meeting", visit: "Visit", other: "Other", locale: "en-GB" },
    cn: { more: "閱讀更多", all: "全部", talk: "報告", meeting: "會議", visit: "訪問", other: "其他", locale: "zh-HK" },
    sc: { more: "阅读更多", all: "全部", talk: "报告", meeting: "会议", visit: "访问", other: "其他", locale: "zh-CN" }
  };

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[character];
    });
  }

  function joinPath(root, path) {
    return (root === "." ? "" : root + "/") + path;
  }

  function localized(item, language) {
    return item[language] && item[language].title ? item[language] : item.en;
  }

  function card(item, language, root) {
    const text = localized(item, language);
    const words = labels[language] || labels.en;
    const date = new Intl.DateTimeFormat(words.locale, { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" }).format(new Date(item.date + "T00:00:00Z"));
    const url = joinPath(root, text.url);
    return '<article class="news-card" data-news-type="' + escapeHtml(item.type) + '">' +
      '<a class="news-card__image-link" href="' + escapeHtml(url) + '" aria-label="' + escapeHtml(text.title) + '">' +
      '<img class="news-card__image" src="' + escapeHtml(joinPath(root, item.cover)) + '" alt="" loading="lazy"></a>' +
      '<div class="news-card__body"><div class="news-card__meta"><span class="news-type">' + escapeHtml(words[item.type] || words.other) + '</span><time datetime="' + escapeHtml(item.date) + '">' + escapeHtml(date) + '</time></div>' +
      '<h2 class="news-card__title"><a href="' + escapeHtml(url) + '">' + escapeHtml(text.title) + '</a></h2>' +
      '<p class="news-card__summary">' + escapeHtml(text.summary) + '</p><a class="news-card__more" href="' + escapeHtml(url) + '">' + escapeHtml(words.more) + ' &rarr;</a></div></article>';
  }

  function render(container, items) {
    const language = container.dataset.lang || "en";
    const root = container.dataset.root || ".";
    const limit = Number(container.dataset.limit || 0);
    let selected = items.slice().sort(function (a, b) { return b.date.localeCompare(a.date); });
    if (container.dataset.featured === "true") selected = selected.filter(function (item) { return item.featured; });
    if (limit) selected = selected.slice(0, limit);
    container.innerHTML = selected.map(function (item) { return card(item, language, root); }).join("");
  }

  function setupFilters(container, items) {
    const filters = document.querySelector("[data-news-filters]");
    if (!filters) return;
    filters.addEventListener("click", function (event) {
      const button = event.target.closest("[data-filter]");
      if (!button) return;
      filters.querySelectorAll("[data-filter]").forEach(function (item) { item.classList.toggle("is-active", item === button); });
      const type = button.dataset.filter;
      const filtered = type === "all" ? items : items.filter(function (item) { return item.type === type; });
      render(container, filtered);
    });
  }

  document.querySelectorAll("[data-news-grid]").forEach(function (container) {
    const root = container.dataset.root || ".";
    fetch(joinPath(root, "news/news.json"))
      .then(function (response) { if (!response.ok) throw new Error("News data unavailable"); return response.json(); })
      .catch(function () { return fallbackItems; })
      .then(function (items) { render(container, items); setupFilters(container, items); });
  });
}());
