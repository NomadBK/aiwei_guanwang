import {
  Bot,
  CheckCircle2,
  ClipboardList,
  Clock3,
  Globe2,
  Headphones,
  LineChart,
  Mail,
  MessageCircle,
  Rocket,
  Search,
  ShieldCheck,
  Sparkles,
  Store,
  Target,
  Wand2,
} from "lucide-react";
import Link from "next/link";

const whatsappUrl = "https://wa.me/6281239313700";
const emailUrl = "mailto:hello@libingkun.com";

const services = [
  {
    icon: Search,
    title: "竞品分析",
    text: "跟踪竞品价格、卖点、关键词、评价和类目动态，帮助卖家快速判断机会点。",
  },
  {
    icon: ClipboardList,
    title: "Listing 生成和自动刊登",
    text: "基于产品资料自动生成标题、五点、描述和关键词，并衔接刊登流程减少重复录入。",
  },
  {
    icon: Bot,
    title: "AI 辅助自动化运营",
    text: "把选品、调价、库存提醒、广告建议和运营日报集中到一个可执行的工作台。",
  },
  {
    icon: Headphones,
    title: "AI 客服",
    text: "沉淀常见问题、订单沟通和售后话术，让客服回复更稳定、更及时。",
  },
];

const metrics = [
  ["24h", "运营状态监控"],
  ["4+", "核心服务模块"],
  ["AI", "内容与流程协同"],
];

const workflow = [
  "导入店铺与产品资料",
  "生成竞品与关键词洞察",
  "创建并优化 Listing",
  "持续跟踪运营动作",
];

const audiences = [
  "刚开始做亚马逊、需要快速搭建运营流程的团队",
  "SKU 增长后，Listing 与客服工作量明显上升的卖家",
  "希望用 AI 把竞品分析、刊登和日报标准化的运营负责人",
];

export default function Home() {
  return (
    <main>
      <section className="hero" id="top">
        <nav className="nav" aria-label="主导航">
          <a className="brand" href="#top" aria-label="艾为电商助理首页">
            <span className="brandMark">艾</span>
            <span>艾为电商助理</span>
          </a>
          <div className="navLinks">
            <a href="#services">服务项目</a>
            <a href="#workflow">运营流程</a>
            <a href="#contact">联系咨询</a>
            <Link href="/privacy">隐私政策</Link>
          </div>
          <a className="navAction" href={whatsappUrl} target="_blank" rel="noreferrer">
            <MessageCircle size={18} aria-hidden="true" />
            WhatsApp
          </a>
        </nav>

        <div className="heroGrid">
          <div className="heroCopy">
            <div className="eyebrow">
              <Sparkles size={16} aria-hidden="true" />
              面向亚马逊商家的 AI 运营助手 SaaS
            </div>
            <h1>艾为电商助理</h1>
            <p className="lead">
              把竞品分析、Listing 生成与自动刊登、AI 自动化运营和 AI
              客服整合在一个工作台，帮助亚马逊团队更快发现机会、更稳定执行运营动作。
            </p>
            <div className="heroActions">
              <a className="primaryButton" href={whatsappUrl} target="_blank" rel="noreferrer">
                <MessageCircle size={20} aria-hidden="true" />
                WhatsApp 咨询
              </a>
              <a className="secondaryButton" href={emailUrl}>
                <Mail size={20} aria-hidden="true" />
                发送邮件
              </a>
            </div>
            <div className="trustRow" aria-label="服务亮点">
              <span>
                <CheckCircle2 size={16} aria-hidden="true" />
                中文运营团队可用
              </span>
              <span>
                <CheckCircle2 size={16} aria-hidden="true" />
                支持跨站点流程
              </span>
            </div>
          </div>

          <div className="productVisual" aria-label="亚马逊运营工作台示意">
            <div className="visualTop">
              <div>
                <span>Amazon Ops Console</span>
                <strong>今日运营概览</strong>
              </div>
              <div className="statusPill">
                <Clock3 size={14} aria-hidden="true" />
                Live
              </div>
            </div>
            <div className="visualMetrics">
              {metrics.map(([value, label]) => (
                <div className="metricCard" key={label}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
            <div className="chartPanel">
              <div className="chartHeader">
                <LineChart size={18} aria-hidden="true" />
                竞品价格与关键词趋势
              </div>
              <div className="chartBars" aria-hidden="true">
                <span style={{ height: "42%" }} />
                <span style={{ height: "68%" }} />
                <span style={{ height: "51%" }} />
                <span style={{ height: "82%" }} />
                <span style={{ height: "64%" }} />
                <span style={{ height: "90%" }} />
                <span style={{ height: "73%" }} />
              </div>
            </div>
            <div className="taskList">
              {[
                ["Listing 标题已生成", "等待人工确认"],
                ["差评关键词聚类完成", "建议更新 FAQ"],
                ["库存风险提醒", "7 天内需补货"],
              ].map(([title, note]) => (
                <div className="taskItem" key={title}>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <div>
                    <strong>{title}</strong>
                    <span>{note}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="services">
        <div className="sectionHeader">
          <span className="sectionLabel">服务项目</span>
          <h2>围绕亚马逊卖家的日常运营构建</h2>
          <p>
            从分析到刊登，从执行到客服，艾为电商助理把高频、重复、依赖经验的工作变成可复用流程。
          </p>
        </div>
        <div className="serviceGrid">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article className="serviceCard" key={service.title}>
                <div className="iconBox">
                  <Icon size={24} aria-hidden="true" />
                </div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="band" id="workflow">
        <div className="bandInner">
          <div className="sectionHeader alignLeft">
            <span className="sectionLabel">运营流程</span>
            <h2>把运营动作从“人盯人”变成“系统提醒 + AI 协同”</h2>
          </div>
          <div className="workflowGrid">
            {workflow.map((item, index) => (
              <div className="workflowItem" key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{item}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section split">
        <div>
          <span className="sectionLabel">适用商家</span>
          <h2>适合希望提高运营效率的亚马逊团队</h2>
          <div className="audienceList">
            {audiences.map((item) => (
              <div className="audienceItem" key={item}>
                <ShieldCheck size={20} aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="capabilityPanel">
          <div className="capability">
            <Target size={22} aria-hidden="true" />
            <div>
              <strong>发现机会</strong>
              <span>围绕竞品、关键词和评价建立判断依据。</span>
            </div>
          </div>
          <div className="capability">
            <Wand2 size={22} aria-hidden="true" />
            <div>
              <strong>减少重复劳动</strong>
              <span>让 Listing、客服话术和运营日报更快产出。</span>
            </div>
          </div>
          <div className="capability">
            <Rocket size={22} aria-hidden="true" />
            <div>
              <strong>提升执行稳定性</strong>
              <span>用提醒、模板和 AI 建议降低漏项风险。</span>
            </div>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contactInner">
          <div>
            <span className="sectionLabel">联系咨询</span>
            <h2>想把亚马逊运营流程交给 AI 协同处理？</h2>
            <p>
              发送你的店铺阶段、主要站点和当前运营痛点，我们会根据你的业务情况给出服务建议。
            </p>
          </div>
          <div className="contactActions">
            <a className="primaryButton" href={whatsappUrl} target="_blank" rel="noreferrer">
              <MessageCircle size={20} aria-hidden="true" />
              +62 81239313700
            </a>
            <a className="secondaryButton light" href={emailUrl}>
              <Mail size={20} aria-hidden="true" />
              hello@libingkun.com
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="brand">
          <span className="brandMark">艾</span>
          <span>艾为电商助理</span>
        </div>
        <div className="footerLinks">
          <span>
            <Store size={16} aria-hidden="true" />
            Amazon Seller SaaS
          </span>
          <span>
            <Globe2 size={16} aria-hidden="true" />
            WhatsApp +62 81239313700
          </span>
          <a href={emailUrl}>
            <Mail size={16} aria-hidden="true" />
            hello@libingkun.com
          </a>
          <Link href="/privacy">
            <ShieldCheck size={16} aria-hidden="true" />
            Privacy Notice / 隐私政策
          </Link>
        </div>
      </footer>
    </main>
  );
}
