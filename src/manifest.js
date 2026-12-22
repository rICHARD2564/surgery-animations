// 页面清单：代号（网址与文件名）、标题（也是 Obsidian 笔记名）、首页说明、用到的共用脚本
const A = ['kit', 'sx', 'anat'], B = ['kit', 'sx'], R = ['kit', 'anat', 'mini', 'trap'];
module.exports = {
  order: [
    ['考前冲刺', ['sx-cases', 'sx-qa', 'sx-calc', 'sx-recall1', 'sx-recall2', 'sx-a2', 'sx-mock']],
    ['外科总论', ['sx-fluid', 'sx-acid', 'sx-shock', 'sx-infect', 'sx-burn', 'sx-base', 'sx-tumor']],
    ['麻醉与复苏', ['sx-ga', 'sx-la', 'sx-cpr']],
    ['神经外科', ['sx-icp', 'sx-head', 'sx-cva']],
    ['颈部与乳房', ['sx-neck', 'sx-breast']],
    ['胸心外科', ['sx-chest', 'sx-lung', 'sx-heart', 'sx-aorta']],
    ['泌尿外科', ['sx-uro', 'sx-urotrauma', 'sx-bph', 'sx-urotumor']]
  ],
  pages: [
    { id: 'sx-cases', title: '外科学病例分析大题拆解', libs: ['kit', 'sx', 'anat', 'cases'], desc: '10 分病例题实战：真题和题库 5 例 + 预测 8 例，题干线索逐句连到答题纸的得分点' },
    { id: 'sx-qa', title: '外科学简答题思维导图', libs: ['kit', 'mind'], css: '.root{fill:var(--pan2);stroke:var(--acc);stroke-width:2}\n.link{fill:none;stroke-width:2;opacity:.55}\n.cov{fill:var(--acc2);stroke:var(--acc);stroke-width:1;stroke-dasharray:3 2;cursor:pointer}\n.tog rect{fill:var(--pan2);stroke:var(--line)}\n.tog{cursor:pointer}\n.tog.on rect{fill:var(--acc2);stroke:var(--acc)}', desc: '近年实考 12 题 + 高频 22 题：逐条展开得分点，可遮住关键词自测' },
    { id: 'sx-calc', title: '外科学计算题与关键数字速练', libs: A, desc: '补钠补水补钾、烧伤补液、休克指数、基础代谢率、GCS、脑灌注压、氧合指数：可拖动数字的计算器，加随机出题和 60 个关键数字抽查' },
    { id: 'sx-recall1', title: '外科学原题陷阱速刷·上（总论与麻醉）', libs: R, desc: '2025–2026 回忆题和经典原题 27 道：先作答，再看每个干扰项错在哪' },
    { id: 'sx-recall2', title: '外科学原题陷阱速刷·下（神外颈乳胸心泌尿）', libs: R, desc: '2025–2026 回忆题和经典原题 52 道：先作答，再看每个干扰项错在哪' },
    { id: 'sx-a2', title: '外科学病例选择题速刷', libs: R, desc: '自编 A3 串题 18 道 + A2 单题 35 道：先作答，再看线索怎样指向答案，附教材页码' },
    { id: 'sx-mock', title: '外科学限时模拟卷', custom: true, libs: [], desc: '按 2026 年题型：70 道选择 + 4 道简答 + 1 道病例，限时交卷；选择题自动评分，简答和病例对照得分点自评' },
    { id: 'sx-fluid', title: '水电解质紊乱图解', libs: A, desc: '体液分布、三型脱水对比、补钠与补水、高渗转低渗的真题病例、低钾与高钾的心电图和处理、钙镁磷' },
    { id: 'sx-acid', title: '酸碱失衡图解', libs: A, desc: '血气三步判读器、四种单纯型失衡、反常性酸性尿、混合型失衡与两道病例（2026 真题、历年题库）' },
    { id: 'sx-shock', title: '外科休克图解', libs: A, desc: '微循环三期、五类休克、监测指标、中心静脉压与血压四格表、补液试验、失血性与感染性休克的治疗' },
    { id: 'sx-infect', title: '外科感染图解', libs: A, desc: '疖痈丹毒蜂窝织炎的层次、手部感染、脓毒症、破伤风与气性坏疽、抗菌药物' },
    { id: 'sx-burn', title: '创伤与烧伤图解', libs: A, desc: '九分法体表图、三度四分法、补液公式、吸入性损伤与电烧伤、清创与创伤评估' },
    { id: 'sx-base', title: '无菌术输血与围手术期图解', libs: A, desc: '灭菌与消毒参数、手术区消毒范围、输血反应、术前准备、切口愈合与拆线、术后并发症' },
    { id: 'sx-tumor', title: '外科肿瘤总论图解', libs: A, desc: '良恶性鉴别、TNM 分期、三级预防、综合治疗、放化疗敏感性、常见体表肿瘤' },
    { id: 'sx-ga', title: '全身麻醉图解', libs: A, desc: '术前评估与禁食、吸入与静脉麻醉药、肌松药、气管插管、全麻并发症、恶性高热' },
    { id: 'sx-la', title: '局部麻醉与椎管内麻醉图解', libs: A, desc: '局麻药分类与限量、毒性反应、腰麻与硬膜外的层次、并发症、神经阻滞' },
    { id: 'sx-cpr', title: '心肺脑复苏与重症监测图解', libs: A, desc: '胸外按压、除颤、复苏流程与用药、脑复苏、急性肾损伤、ARDS、ICU 监测' },
    { id: 'sx-icp', title: '颅内压增高与脑疝图解', libs: A, desc: '颅腔容积与压力曲线、三主征、库欣反应、小脑幕切迹疝与枕骨大孔疝、降颅压治疗' },
    { id: 'sx-head', title: '颅脑损伤图解', libs: A, desc: '颅底骨折三窝、脑震荡与脑挫裂伤、硬膜外与硬膜下血肿、GCS、手术指征' },
    { id: 'sx-cva', title: '颅内血管性疾病图解', libs: A, desc: '蛛网膜下腔出血、动脉瘤、动静脉畸形、烟雾病、高血压脑出血、缺血性脑卒中' },
    { id: 'sx-neck', title: '颈部疾病图解', libs: A, desc: '甲状腺与神经、甲亢手术与术前准备、术后五大并发症、甲状腺癌四型、甲旁亢、颈部肿块' },
    { id: 'sx-breast', title: '乳房疾病图解', libs: A, desc: '乳房检查与征象、急性乳腺炎、良性病、乳腺癌转移与分期、手术与综合治疗' },
    { id: 'sx-chest', title: '胸部损伤图解', libs: A, desc: '肋骨骨折与连枷胸、三种气胸、血胸与进行性出血、闭式引流、心脏压塞、创伤性窒息、开胸指征' },
    { id: 'sx-lung', title: '肺胸膜与食管疾病图解', libs: A, desc: '脓胸、肺大疱、支气管扩张、肺癌分型分期与治疗、食管癌与钡餐、贲门失弛缓、食管灼伤' },
    { id: 'sx-heart', title: '心脏疾病图解', libs: A, desc: '体外循环、房缺、室缺、动脉导管未闭、法洛四联症、主动脉缩窄、窦瘤、杂音地图、瓣膜病、冠脉搭桥、黏液瘤、缩窄性心包炎' },
    { id: 'sx-aorta', title: '主动脉夹层与主动脉瘤图解', libs: A, desc: 'Stanford 与 DeBakey 分型、三大后果、胸痛鉴别、治疗原则、主动脉瘤、大动脉炎' },
    { id: 'sx-uro', title: '泌尿总论与感染图解', libs: A, desc: '血尿与尿三杯、排尿症状与尿失禁、检查选择、尿路感染、脓肾、肾结核' },
    { id: 'sx-urotrauma', title: '泌尿系损伤图解', libs: A, desc: '肾损伤分级与处理、输尿管损伤、膀胱破裂与注水试验、前后尿道损伤、睾丸阴茎损伤' },
    { id: 'sx-bph', title: '前列腺增生与尿石症图解', libs: A, desc: '前列腺增生的症状、尿潴留与手术指征，上尿路结石与双侧结石原则' },
    { id: 'sx-urotumor', title: '泌尿系肿瘤图解', libs: A, desc: '无痛血尿、肾癌、肾母细胞瘤、膀胱癌、前列腺癌、睾丸肿瘤、阴茎癌' }
  ]
};
