// Simplified Chinese, made from the Hong Kong text: characters by OpenCC, then Hong Kong wording to Mainland wording.
// Without `opencc` the last result (copy/zh-hans.generated.json) is used.
import { readFileSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';

const WORDS = [
  ['程式码', '代码'], ['原始码', '源代码'], ['程式', '程序'], ['伺服器', '服务器'], ['资料库', '数据库'], ['结构化资料', '结构化数据'],
  ['电邮', '邮件'], ['短讯', '短信'], ['视像', '视频'], ['寄存', '托管'], ['登入', '登录'], ['帐户', '账户'],
  ['点拣', '怎么选'], ['几钱', '多少钱'], ['度身订造', '量身定制'], ['中小企', '中小企业'], ['中小企业业', '中小企业'], ['社企', '社会企业'], ['社会企业业', '社会企业'],
  ['非牟利机构', '非营利机构'], ['质素', '质量'], ['私隐', '隐私'], ['档案', '文件'], ['工作天', '工作日'],
  ['支援', '支持'], ['保养', '维护'], ['讯号', '信号'], ['旅游巴', '旅游大巴'], ['巴士', '公交车'], ['相片', '照片'],
  ['分判', '分包'], ['金钥', '密钥'], ['唯读', '只读'], ['压缩档', '压缩包'], ['上载', '上传'], ['网域', '域名'], ['搜寻', '搜索'], ['保安', '安全'], ['帐单', '账单'], ['汇出', '导出'], ['汇入', '导入'], ['甚么', '什么'], ['纪录', '记录'], ['讯息', '消息'], ['落单', '下单'], ['执货', '拣货'], ['谘询', '咨询'], ['视乎', '取决于'], ['规例', '法规'], ['资讯', '信息'], ['储存', '存储'], ['载入', '加载'], ['开启你', '打开你'], ['营运商', '运营商'], ['营运', '运营'], ['套件', '组件'], ['预设', '默认'], ['介面', '界面'],
  ['记忆体', '内存'], ['资料表', '数据表'], ['资料列权限', '行级权限'], ['秘密密钥', '私有密钥'], ['卷动', '滚动'], ['在背景执行', '在后台运行'], ['重复呼叫', '重复调用'], ['身分证', '身份证'], ['存取控制', '访问控制'], ['用哪个邮件', '用哪个邮箱'], ['私人邮件名下', '私人邮箱名下'], ['效能', '性能'], ['字型', '字体'],
];

// Hong Kong uses one word for a customer's enquiry and for looking something up; the Mainland has two. A look-up is the
// default, because articles about databases are full of them; what stands here is an enquiry.
const ENQUIRY = [
  [/查询表格/g, '咨询表单'], [/查询(?=单(?!号)|已写好|内容|托管)/g, '咨询'],
  [/(?<=送出|发出|提交|网站|这次|想|都可以|就可以|合作|常见|客户的|你的|客人|WhatsApp |Odoo |Zoho |分类|最近的|真实|公司|请在)查询/g, '咨询'],
];

// words that need a look at what stands beside them
const NEAR = [[/(?<!铁路)接驳(?!巴士|公交)/g, '连接']];

export function toHans(obj, root) {
  const cache = join(root, 'src/copy/zh-hans.generated.json');
  const run = spawnSync('opencc', ['-c', 'hk2s.json'], { input: JSON.stringify(obj, null, 1), maxBuffer: 1 << 28 });
  if (run.status !== 0) { console.warn('! opencc not found: using the last Simplified Chinese text'); return JSON.parse(readFileSync(cache, 'utf8')); }
  let s = run.stdout.toString(); for (const [a, b] of WORDS) s = s.split(a).join(b); for (const [a, b] of [...ENQUIRY, ...NEAR]) s = s.replace(a, b);
  const out = JSON.parse(s); writeFileSync(cache, JSON.stringify(out, null, 1) + '\n'); return out;
}
