// Simplified Chinese, made from the Hong Kong text: characters by OpenCC, then Hong Kong wording to Mainland wording.
// Without `opencc` the last result (copy/zh-hans.generated.json) is used.
import { readFileSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';

// 電郵 is a message, a mailbox and a verb in Hong Kong; the Mainland has a word for each. And email is 发送, not 寄.
const MAIL = [
  [/"电邮"/g, '"邮箱"'], [/(直接|请)电邮(?:至|到)?(?=\s?[{h<])/g, '$1发邮件至'], [/(公司|自己的|哪一个|其他|有效的|私人|哪个)电邮/g, '$1邮箱'], [/电邮(?=帐户|地址|收不到)/g, '邮箱'], [/寄电邮/g, '发邮件'],
  [/预览及寄出/g, '预览并发送'], [/寄出/g, '发出'], [/寄到/g, '发送到'], [/寄给/g, '发给'], [/不要寄/g, '不要发送'],
];
const WORDS = [
  ['程式码', '代码'], ['原始码', '源代码'], ['程式', '程序'], ['伺服器', '服务器'], ['资料库', '数据库'], ['结构化资料', '结构化数据'],
  ['电邮', '邮件'], ['短讯', '短信'], ['视像', '视频'], ['寄存', '托管'], ['登入', '登录'], ['登出', '退出登录'],
  ['点拣', '怎么选'], ['几钱', '多少钱'], ['度身订造', '量身定制'], ['订造', '定制'], ['中小企', '中小企业'], ['中小企业业', '中小企业'], ['社企', '社会企业'], ['社会企业业', '社会企业'],
  ['非牟利机构', '非营利机构'], ['质素', '质量'], ['私隐', '隐私'], ['简报档', '演示文稿'], ['简报', '演示文稿'], ['档案', '文件'], ['工作天', '工作日'],
  ['支援', '支持'], ['保养', '维护'], ['讯号', '信号'], ['旅游巴', '旅游大巴'], ['巴士公司', '公交公司'], ['巴士', '公交车'], ['相片', '照片'],
  ['承办商', '承包商'], ['分判', '分包'], ['外判', '外包'], ['金钥', '密钥'], ['唯读', '只读'], ['压缩档', '压缩包'], ['上载', '上传'], ['网域', '域名'], ['搜寻', '搜索'], ['保安', '安全'], ['汇出', '导出'], ['汇入', '导入'], ['甚么', '什么'], ['纪录', '记录'], ['讯息', '消息'], ['落单', '下单'], ['执货', '拣货'], ['谘询', '咨询'], ['视乎', '取决于'], ['规例', '法规'], ['资讯', '信息'], ['储存', '存储'], ['载入', '加载'], ['开启你', '打开你'], ['营运商', '运营商'], ['营运', '运营'], ['套件', '组件'], ['预设', '默认'], ['介面', '界面'],
  ['记忆体', '内存'], ['资料表', '数据表'], ['资料列权限', '行级权限'], ['秘密密钥', '私有密钥'], ['卷动', '滚动'], ['在背景执行', '在后台运行'], ['重复呼叫', '重复调用'], ['身分证', '身份证'], ['存取控制', '访问控制'], ['效能', '性能'], ['字型', '字体'],
  ['帐', '账'], ['选单', '菜单'], ['范本', '模板'], ['连结', '链接'], ['连线', '连接'], ['货仓', '仓库'], ['列印', '打印'], ['回传', '返回'], ['空的阵列', '空数组'], ['空阵列', '空数组'], ['阵列', '数组'], ['字元', '字符'], ['闸道', '网关'], ['自订栏位', '自定义字段'], ['自订栏', '自定义字段'], ['自订', '自定义'], ['栏位', '字段'],
  ['联络', '联系'], ['营业员', '业务员'], ['营业部', '销售部'], ['写字楼', '办公室'], ['跟客', '跟进客户'], ['入货', '进货'], ['门市', '门店'], ['价钱', '价格'], ['尾数', '尾款'], ['年缴', '年付'], ['月缴', '月付'], ['一次过', '一次性'], ['计出', '算出'], ['即场', '现场'], ['计算机', '计算器'], ['帖文', '帖子'],
  ['补习社', '补习班'], ['班别', '班级'], ['Google 试算表', 'Google 表格'], ['试算表', '电子表格'],
  ['合约', '合同'], ['容许', '允许'], ['取价', '询价'], ['升上', '升级到'], ['订明', '写明'], ['拥有权', '所有权'], ['覆核', '复核'], ['对数', '对账'], ['剔选', '勾选'], ['重设密码', '重置密码'], ['设定服务', '设置服务'], ['回收筒', '回收站'], ['压缩成一个档', '压缩成一个文件'],
  ['半日', '半天'], ['平日', '平时'], ['堂课', '节课'], ['家私', '家具'], ['办公室家具', '办公家具'],
];

// Hong Kong uses one word for a customer's enquiry and for looking something up; the Mainland has two. A look-up is the
// default, because articles about databases are full of them; what stands here is an enquiry.
const ENQUIRY = [
  [/如有查询/g, '如有疑问'], [/写查询时/g, '填写咨询时'], [/查询表格/g, '咨询表单'], [/查询(?=单(?!号)|已写好|内容|托管|由你|会发|发送到|页|吗？)/g, '咨询'],
  [/(?<=送出|发出|提交|网站|这次|想|都可以|就可以|合作|常见|客户的|你的|客人|WhatsApp |Odoo |Zoho |Salesforce |分类|最近的|真实|公司|请在|写好的|更新及|是否|值得|银行|其他|用于回复|存货或回复|由)查询/g, '咨询'],
];
// words that need a look at what stands beside them
const NEAR = [
  [/(?<!铁路)接驳(?!巴士|公交)/g, '连接'], [/(三|几|不同的)栏(?!目)/g, '$1列'], [/十个栏(?!目)/g, '十个字段'],
  [/"人手"/g, '"人员"'], [/(?<!私)人手(?!机)/g, '人工'], [/([一二两三四五六七八九十几哪另每])间(?!办公室|房|教室|课室|仓)/g, '$1家'],
];
const QUOTES = [['「', '“'], ['」', '”'], ['『', '‘'], ['』', '’']];

export function toHans(obj, root) {
  const cache = join(root, 'src/copy/zh-hans.generated.json');
  const run = spawnSync('opencc', ['-c', 'hk2s.json'], { input: JSON.stringify(obj, null, 1), maxBuffer: 1 << 28 });
  if (run.status !== 0) { console.warn('! opencc not found: using the last Simplified Chinese text'); return JSON.parse(readFileSync(cache, 'utf8')); }
  let s = run.stdout.toString(); const swap = (list) => { for (const [a, b] of list) s = s.replace(a, b); };
  swap(MAIL); for (const [a, b] of WORDS) s = s.split(a).join(b); swap(ENQUIRY); swap(NEAR); for (const [a, b] of QUOTES) s = s.split(a).join(b);
  const out = JSON.parse(s); writeFileSync(cache, JSON.stringify(out, null, 1) + '\n'); return out;
}
