import type { Case } from '../types';

export const cases: Case[] = [
  {
    id: 'case-1',
    title: '大众捷达出租车队 CNG 改装',
    client: 'XX市出租车公司',
    product: 'CNG-80L',
    description: '为50辆捷达出租车统一安装CNG-80L储气桶，完成全部压力测试和安检认证。',
    images: ['/images/cases/case-1.webp'],
  },
  {
    id: 'case-2',
    title: '汽修厂集中供气系统',
    client: '高密市顺达汽修厂',
    product: 'AIR-200L',
    description: '为6工位汽修厂部署集中供气系统，安装2台AIR-200L储气罐，稳定供气压力。',
    images: ['/images/cases/case-2.webp'],
  },
  {
    id: 'case-3',
    title: '驾校教练车 LPG 改装',
    client: 'XX市驾校',
    product: 'LPG-60L',
    description: '为30辆驾校教练车改装LPG双燃料系统，降低运营成本约40%。',
    images: ['/images/cases/case-3.webp'],
  },
];
