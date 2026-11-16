/* Versioned demo catalog. All institutions, requirements and financial figures are fictional. */
(function (root) {
  const taxonomy = {
    '计算机与信息': ['计算机科学', '人工智能', '数据科学', '信息系统'],
    '商科与管理': ['数字创新', '商业分析'],
    '工程与设计': ['人机交互', '软件工程']
  };
  const countries = [
    {id:'uk',name:'英国',region:'欧洲',summary:'探索一年制与研究型路线。',notes:'真实申请需核对院校背景要求、课程匹配和语言单项。'},
    {id:'hk',name:'中国香港',region:'亚洲',summary:'探索授课型硕士与研究衔接。',notes:'真实申请需核对申请批次、专业背景及语言要求。'},
    {id:'au',name:'澳大利亚',region:'大洋洲',summary:'探索不同学制与转专业路线。',notes:'真实申请需核对学分减免、实际学制与总费用。'},
    {id:'sg',name:'新加坡',region:'亚洲',summary:'探索计算机、数据与数字创新方向。',notes:'真实申请需核对课程先修要求与项目类型。'}
  ];
  const rows = [
    ['demo-01','北岸虚构大学','计算机科学硕士','uk','计算机科学','海岬城',1,18,12,75,6.5,90,['编程基础'],'employment',['算法设计','软件系统','毕业项目']],
    ['demo-02','白石虚构学院','人工智能硕士','uk','人工智能','白石城',1,22,13,82,7,100,['编程基础','线性代数','微积分'],'research',['机器学习','模型评估','研究方法']],
    ['demo-03','海湾虚构大学','信息系统硕士','hk','信息系统','星湾城',1,16,10,72,6.5,85,[],'employment',['信息系统设计','数字化转型','产品实践']],
    ['demo-04','南原虚构大学','数据科学硕士','au','数据科学','南原城',2,32,24,78,6.5,90,['统计学','编程基础'],'research',['统计建模','数据工程','研究项目']],
    ['demo-05','云港虚构理工','软件工程硕士','sg','软件工程','云港城',1.5,25,18,80,6.5,92,['编程基础','数据结构'],'employment',['软件架构','软件测试','工程实践']],
    ['demo-06','灰岩虚构大学','数字创新硕士','uk','数字创新','灰岩城',1,15,11,70,6,80,[],'employment',['创新管理','数字产品','企业项目']],
    ['demo-07','镜湖虚构学院','人机交互硕士','au','人机交互','镜湖城',1.5,23,18,76,6.5,88,[],'research',['交互设计','用户研究','原型开发']],
    ['demo-08','星桥虚构大学','商业分析硕士','hk','商业分析','星湾城',1,20,10,77,6.5,90,['统计学'],'employment',['决策分析','数据可视化','商业项目']]
  ];
  const programs = rows.map((r,i) => ({
    id:r[0],institution:r[1],title:r[2],country:r[3],direction:r[4],city:r[5],degree:'master',
    durationYears:r[6],tuitionCnyWan:r[7],livingCnyWan:r[8],currency:'CNY',
    requirements:{grade:{scale:'100',minimum:r[9]},language:{ielts:r[10],toefl:r[11],subscores:null},courses:r[12],institutionPolicy:null,experiencePolicy:null},
    goal:r[13],curriculum:r[14],scholarship:'演示：可申请校内奖学金，金额与资格待确认；不从预算中扣除。',
    deadline:i===1?null:'2027-03-31',deadlineNote:'虚构日期，仅供界面演示',
    officialNames:{institution:{en:null},title:{en:null}},officialSources:[],lastVerifiedAt:null,dataType:'fictional-demo',catalogVersion:'1.0.0',
    feeNote:'演示人民币估算，学费为全学程；生活费为全学程；未含签证、交通及其他费用。'
  }));
  root.Catalog = {taxonomy,countries,programs,courseOptions:['编程基础','数据结构','线性代数','微积分','统计学']};
})(globalThis);
