// 对 demo/public 产物做结构断言（相当于主题的集成测试）
import { readFileSync, existsSync } from 'node:fs';

const read = (p) => readFileSync(new URL(`../demo/public/${p}`, import.meta.url), 'utf8');
const fail = (msg) => { console.error(`✗ ${msg}`); process.exitCode = 1; };
const ok = (msg) => console.log(`✓ ${msg}`);

// 1. 四个核心页面存在
for (const p of ['index.html', 'archives/index.html', 'about/index.html', 'writing/shan-dao-bu-neng-zai-shan/index.html']) {
  existsSync(new URL(`../demo/public/${p}`, import.meta.url)) ? ok(`exists: ${p}`) : fail(`missing: ${p}`);
}

const index = read('index.html');
const archive = read('archives/index.html');
const post = read('writing/shan-dao-bu-neng-zai-shan/index.html');

// 2. 首页四幕
index.includes('gg-topbar') ? ok('topbar present') : fail('topbar missing');
index.includes('crazy ones') ? ok('hero default lines') : fail('hero lines missing');
index.includes('EXP-01') && index.includes('EXP-02') ? ok('works rendered') : fail('works missing');
index.includes('gg-inv') ? ok('white section class (topbar adaptive hook)') : fail('gg-inv missing');
index.includes('gg-contact') ? ok('contact act') : fail('contact missing');
// 移除的后端组件不得出现
!/状态卡|chatbot|terminal/i.test(index) ? ok('no backend components') : fail('backend component leaked');

// 3. 归档页：筛选按钮 + 全量行（无 JS 完整列表）+ 年份组
(archive.match(/data-tag="/g) || []).length >= 4 ? ok('filter buttons') : fail('filter buttons missing');
(archive.match(/data-tags=/g) || []).length === 6 ? ok('all 6 rows server-rendered') : fail('rows != 6');
archive.includes('data-year-group') ? ok('year groups') : fail('year groups missing');

// 4. 文章页：版式 + giscus 未配置时不渲染
post.includes('gg-post-body') ? ok('post body layout') : fail('post layout missing');
!post.includes('giscus.app') ? ok('giscus absent when unconfigured') : fail('giscus rendered without config');

// 5. 主题脚本/样式被引用
index.includes('js/garage.js') && index.includes('css/garage.css') ? ok('assets linked') : fail('assets missing');

process.exitCode ? console.error('\nFAILED') : console.log('\nALL CHECKS PASSED');
