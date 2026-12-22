import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { Globe2, Languages, Mail, MessageCircle, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Notice | Aiwei AMC Analytics — 艾为电商助理",
  description:
    "Consent Privacy Notice for Aiwei AMC Analytics and Aiwei E-Commerce Assistant (艾为电商助理), covering Login with Amazon (LWA), Amazon Ads API, and Amazon Marketing Cloud (AMC) data practices.",
};

const whatsappUrl = "https://wa.me/6281239313700";
const email = "hello@libingkun.com";
const emailUrl = `mailto:${email}`;
const siteUrl = "https://seller.woeau.com";

type NoticeSection = {
  id: string;
  title: string;
  body: ReactNode;
};

type Notice = {
  lang: "en" | "zh";
  anchor: string;
  label: string;
  heading: string;
  updatedLabel: string;
  updated: string;
  intro: ReactNode;
  tocLabel: string;
  sections: NoticeSection[];
};

const emailLink = (
  <a className="privacyInlineLink" href={emailUrl}>
    {email}
  </a>
);

const siteLink = (
  <a className="privacyInlineLink" href={siteUrl}>
    {siteUrl}
  </a>
);

const whatsappLink = (
  <a className="privacyInlineLink" href={whatsappUrl} target="_blank" rel="noreferrer">
    +62 81239313700
  </a>
);

const english: Notice = {
  lang: "en",
  anchor: "en",
  label: "English",
  heading: "Consent Privacy Notice",
  updatedLabel: "Effective Date / Last Updated",
  updated: "December 22, 2026",
  tocLabel: "Contents",
  intro: (
    <>
      <p>
        This Consent Privacy Notice explains how <strong>Aiwei AMC Analytics</strong>, a
        multi-store Amazon Ads and Amazon Marketing Cloud (AMC) analytics and reporting tool,
        operated by <strong>Aiwei E-Commerce Assistant (艾为电商助理)</strong> at {siteLink}{" "}
        (&ldquo;Aiwei&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;), collects,
        uses, protects, retains, and deletes information when you authorize access through Login
        with Amazon (LWA), the Amazon Ads API, and Amazon Marketing Cloud (AMC).
      </p>
      <p>
        By granting authorization through Login with Amazon, you consent to the data practices
        described in this notice. You may withdraw your consent at any time as described in
        Section 6.
      </p>
    </>
  ),
  sections: [
    {
      id: "en-scope",
      title: "1. Scope & Overview",
      body: (
        <>
          <p>
            This notice applies to merchants, advertisers, and authorized team members who
            authorize access via Login with Amazon (LWA) to use Aiwei AMC Analytics and Aiwei
            E-Commerce Assistant (艾为电商助理), including the website {siteLink} and related
            analytics, reporting, and support services.
          </p>
          <p>
            Aiwei AMC Analytics connects to the Amazon Ads API and Amazon Marketing Cloud (AMC) only
            with the merchant&rsquo;s explicit authorization, and only to provide analytics and
            reporting services to that authorizing merchant.
          </p>
        </>
      ),
    },
    {
      id: "en-collect",
      title: "2. Information We Collect",
      body: (
        <>
          <h3>2.1 Authorization & Account Data</h3>
          <p>
            Login with Amazon (LWA) OAuth authorization codes, access tokens, refresh tokens,
            Amazon Advertising Profile IDs, Advertiser Account IDs, AMC Instance IDs, and basic LWA
            account identifiers required solely for authentication and account linking.
          </p>
          <h3>2.2 Amazon Advertising & AMC Data</h3>
          <p>
            Campaign structure and performance metrics (such as impressions, clicks, spend,
            attributed sales, keywords, and targeting), and aggregated, privacy-safe Amazon
            Marketing Cloud (AMC) query outputs authorized by the merchant.
          </p>
          <h3>2.3 Support & Contact Data</h3>
          <p>
            Email address or inquiry details that you voluntarily share when contacting our
            support team.
          </p>
          <div className="privacyCommitment">
            <strong>Our commitments</strong>
            <ul>
              <li>We do NOT collect or store Amazon account passwords.</li>
              <li>
                We do NOT collect, access, or process end-consumer Personally Identifiable
                Information (PII) from AMC. All AMC analytics outputs are strictly aggregated and
                anonymized.
              </li>
            </ul>
          </div>
        </>
      ),
    },
    {
      id: "en-use",
      title: "3. How We Use Information",
      body: (
        <>
          <ul>
            <li>
              Authenticate and maintain authorized multi-store connections to the Amazon
              Advertising API and AMC APIs.
            </li>
            <li>
              Provide consolidated multi-store analytics dashboards, campaign reporting,
              attribution insights, and advertising optimization support strictly for the
              authorizing merchant.
            </li>
            <li>
              Maintain platform security, troubleshoot technical issues, and respond to merchant
              support requests.
            </li>
          </ul>
          <div className="privacyCommitment">
            <strong>Our commitments</strong>
            <ul>
              <li>We do NOT sell, rent, or trade Amazon data to third parties.</li>
              <li>
                We do NOT commingle, benchmark across, or share one merchant&rsquo;s Amazon data
                with any other merchant.
              </li>
            </ul>
          </div>
        </>
      ),
    },
    {
      id: "en-security",
      title: "4. Data Security, Isolation & Compliance",
      body: (
        <ul>
          <li>TLS/HTTPS encryption in transit for all web and API communications.</li>
          <li>Encryption at rest for stored OAuth tokens and sensitive credentials.</li>
          <li>
            Logical multi-tenant isolation per merchant and store, with role-based,
            least-privilege access control.
          </li>
          <li>
            Compliance with the Amazon Advertising API License Agreement, the Amazon Acceptable
            Use Policy (AUP), and the Amazon Data Protection Policy (DPP).
          </li>
        </ul>
      ),
    },
    {
      id: "en-sharing",
      title: "5. Data Sharing & Third-Party Service Providers",
      body: (
        <ul>
          <li>We do not sell personal information or Amazon API data.</li>
          <li>
            We disclose information only to essential cloud and infrastructure hosting providers
            that are bound by strict confidentiality and security obligations, or where disclosure
            is required by applicable law.
          </li>
        </ul>
      ),
    },
    {
      id: "en-retention",
      title: "6. Data Retention, Revocation & Deletion",
      body: (
        <>
          <p>
            We retain data only while the merchant&rsquo;s authorization is active and only as
            long as necessary to provide analytics and reporting services.
          </p>
          <h3>How to revoke access at any time</h3>
          <ol>
            <li>
              Sign in to your Amazon account and open the Login with Amazon app management page
              (Your Account &rarr; Login with Amazon / &ldquo;Apps and Services&rdquo;), or open
              the user and access settings of your Amazon Ads account.
            </li>
            <li>Find &ldquo;Aiwei AMC Analytics&rdquo; in the list of authorized applications.</li>
            <li>Select &ldquo;Remove&rdquo; or &ldquo;Revoke access&rdquo; and confirm.</li>
            <li>
              Alternatively, email {emailLink} from your registered email address and request
              revocation and deletion. We will process your request and confirm by email.
            </li>
          </ol>
          <p>
            Upon revocation or a deletion request, data synchronization stops immediately, OAuth
            tokens are revoked and purged, and associated stored data is permanently deleted
            within 30 days, unless retention is required by law.
          </p>
        </>
      ),
    },
    {
      id: "en-rights",
      title: "7. Your Privacy Rights",
      body: (
        <p>
          You may request access to, correction of, export of, or deletion of your data, and you
          may withdraw your consent at any time. To exercise these rights, contact us at{" "}
          {emailLink}. We will respond within a reasonable time and in accordance with applicable
          law.
        </p>
      ),
    },
    {
      id: "en-changes",
      title: "8. Changes to This Privacy Notice",
      body: (
        <p>
          We may update this Privacy Notice from time to time. Material updates will be reflected
          by updating the &ldquo;Last Updated&rdquo; date at the top of this page.
        </p>
      ),
    },
    {
      id: "en-contact",
      title: "9. Contact Us",
      body: (
        <dl className="privacyContact">
          <div>
            <dt>Operator</dt>
            <dd>Aiwei E-Commerce Assistant (艾为电商助理) / Aiwei AMC Analytics</dd>
          </div>
          <div>
            <dt>Website</dt>
            <dd>{siteLink}</dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>{emailLink}</dd>
          </div>
          <div>
            <dt>WhatsApp</dt>
            <dd>{whatsappLink}</dd>
          </div>
        </dl>
      ),
    },
  ],
};

const chinese: Notice = {
  lang: "zh",
  anchor: "zh",
  label: "中文版",
  heading: "授权隐私声明",
  updatedLabel: "生效日期 / 最后更新",
  updated: "2026 年 12 月 22 日",
  tocLabel: "目录",
  intro: (
    <>
      <p>
        本授权隐私声明说明由 <strong>艾为电商助理（Aiwei E-Commerce Assistant）</strong>{" "}
        在 {siteLink} 运营的 <strong>Aiwei AMC Analytics</strong>（一款多店铺 Amazon Ads 与
        Amazon Marketing Cloud（AMC）数据分析与报表工具，以下简称“艾为”或“我们”），在您通过
        Login with Amazon（LWA）、Amazon Ads API 及 Amazon Marketing Cloud（AMC）进行授权时，如何收集、使用、保护、保留和删除相关信息。
      </p>
      <p>
        当您通过 Login with Amazon 完成授权，即表示您同意本声明所述的数据处理方式。您可以随时按照第 6
        条所述方式撤回同意。
      </p>
    </>
  ),
  sections: [
    {
      id: "zh-scope",
      title: "1. 适用范围与概述",
      body: (
        <>
          <p>
            本声明适用于通过 Login with Amazon（LWA）授权访问，并使用 Aiwei AMC Analytics 及艾为电商助理的商家、广告主及其授权团队成员，涵盖网站{" "}
            {siteLink} 及相关的数据分析、报表与支持服务。
          </p>
          <p>
            Aiwei AMC Analytics 仅在获得商家明确授权的情况下连接 Amazon Ads API 与 Amazon Marketing
            Cloud（AMC），且仅用于向该授权商家提供数据分析与报表服务。
          </p>
        </>
      ),
    },
    {
      id: "zh-collect",
      title: "2. 我们收集的信息",
      body: (
        <>
          <h3>2.1 授权与账户数据</h3>
          <p>
            Login with Amazon（LWA）OAuth 授权码、访问令牌（Access Token）、刷新令牌（Refresh
            Token）、Amazon 广告 Profile ID、广告主账户 ID（Advertiser Account ID）、AMC 实例
            ID（AMC Instance ID），以及仅用于身份验证和账户关联所必需的基础 LWA 账户标识。
          </p>
          <h3>2.2 Amazon 广告与 AMC 数据</h3>
          <p>
            广告活动结构与效果指标（如曝光量、点击量、花费、归因销售额、关键词与投放定向），以及经商家授权的、经过聚合且符合隐私安全要求的
            Amazon Marketing Cloud（AMC）查询结果。
          </p>
          <h3>2.3 支持与联系数据</h3>
          <p>您在联系我们的支持团队时自愿提供的电子邮箱地址或咨询内容。</p>
          <div className="privacyCommitment">
            <strong>我们的承诺</strong>
            <ul>
              <li>我们不会收集或存储 Amazon 账户密码。</li>
              <li>
                我们不会从 AMC 收集、访问或处理终端消费者的个人身份信息（PII）。所有 AMC
                分析结果均严格经过聚合与匿名化处理。
              </li>
            </ul>
          </div>
        </>
      ),
    },
    {
      id: "zh-use",
      title: "3. 我们如何使用信息",
      body: (
        <>
          <ul>
            <li>验证身份，并维护已授权的多店铺 Amazon Advertising API 与 AMC API 连接。</li>
            <li>仅为授权商家本身提供多店铺汇总分析看板、广告活动报表、归因洞察及广告优化支持。</li>
            <li>维护平台安全、排查技术问题，并响应商家的支持请求。</li>
          </ul>
          <div className="privacyCommitment">
            <strong>我们的承诺</strong>
            <ul>
              <li>我们不会向任何第三方出售、出租或交易 Amazon 数据。</li>
              <li>我们不会混合使用、跨商家对标或将任一商家的 Amazon 数据分享给其他商家。</li>
            </ul>
          </div>
        </>
      ),
    },
    {
      id: "zh-security",
      title: "4. 数据安全、隔离与合规",
      body: (
        <ul>
          <li>所有网页与 API 通信在传输过程中均采用 TLS/HTTPS 加密。</li>
          <li>存储的 OAuth 令牌及敏感凭证均进行静态加密（Encryption at Rest）。</li>
          <li>按商家及店铺进行逻辑多租户隔离，并采用基于角色的最小权限访问控制。</li>
          <li>
            遵守 Amazon Advertising API 许可协议（License Agreement）、Amazon 可接受使用政策（AUP）及
            Amazon 数据保护政策（DPP）。
          </li>
        </ul>
      ),
    },
    {
      id: "zh-sharing",
      title: "5. 数据共享与第三方服务提供商",
      body: (
        <ul>
          <li>我们不会出售个人信息或 Amazon API 数据。</li>
          <li>
            我们仅会向受严格保密与安全义务约束的必要云服务及基础设施托管服务商披露信息，或在适用法律要求时进行披露。
          </li>
        </ul>
      ),
    },
    {
      id: "zh-retention",
      title: "6. 数据保留、撤销授权与删除",
      body: (
        <>
          <p>我们仅在商家授权有效期间、且为提供数据分析与报表服务所必需的期限内保留数据。</p>
          <h3>如何随时撤销授权</h3>
          <ol>
            <li>
              登录您的 Amazon 账户，进入 Login with Amazon 应用管理页面（您的账户 &rarr; Login with
              Amazon /“应用和服务”），或进入 Amazon Ads 账户的用户与访问权限设置。
            </li>
            <li>在已授权应用列表中找到“Aiwei AMC Analytics”。</li>
            <li>点击“移除”或“撤销访问权限”并确认。</li>
            <li>或者，使用您的注册邮箱发送邮件至 {emailLink}，申请撤销授权并删除数据。我们处理完成后将通过邮件确认。</li>
          </ol>
          <p>
            在您撤销授权或提出删除请求后，数据同步将立即停止，OAuth 令牌将被撤销并清除，相关存储数据将在
            30 天内被永久删除（法律要求保留的情况除外）。
          </p>
        </>
      ),
    },
    {
      id: "zh-rights",
      title: "7. 您的隐私权利",
      body: (
        <p>
          您可以申请访问、更正、导出或删除您的数据，也可以随时撤回同意。如需行使上述权利，请发送邮件至{" "}
          {emailLink}。我们将在合理期限内并依照适用法律进行回复。
        </p>
      ),
    },
    {
      id: "zh-changes",
      title: "8. 本隐私声明的变更",
      body: <p>我们可能会不时更新本隐私声明。如有重大更新，将通过更新本页顶部的“最后更新”日期予以体现。</p>,
    },
    {
      id: "zh-contact",
      title: "9. 联系我们",
      body: (
        <dl className="privacyContact">
          <div>
            <dt>运营方</dt>
            <dd>艾为电商助理（Aiwei E-Commerce Assistant）/ Aiwei AMC Analytics</dd>
          </div>
          <div>
            <dt>网站</dt>
            <dd>{siteLink}</dd>
          </div>
          <div>
            <dt>邮箱</dt>
            <dd>{emailLink}</dd>
          </div>
          <div>
            <dt>WhatsApp</dt>
            <dd>{whatsappLink}</dd>
          </div>
        </dl>
      ),
    },
  ],
};

function NoticeArticle({ notice }: { notice: Notice }) {
  return (
    <article className="privacyArticle" id={notice.anchor} lang={notice.lang}>
      <header className="privacyArticleHeader">
        <span className="sectionLabel">{notice.label}</span>
        <h2>{notice.heading}</h2>
        <p className="privacyUpdated">
          {notice.updatedLabel}: <strong>{notice.updated}</strong>
        </p>
        <div className="privacyIntro">{notice.intro}</div>
      </header>

      <nav className="privacyToc" aria-label={notice.tocLabel}>
        <strong>{notice.tocLabel}</strong>
        <ol>
          {notice.sections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`}>{section.title}</a>
            </li>
          ))}
        </ol>
      </nav>

      {notice.sections.map((section) => (
        <section className="privacySection" id={section.id} key={section.id}>
          <h2>{section.title}</h2>
          {section.body}
        </section>
      ))}
    </article>
  );
}

export default function PrivacyPage() {
  return (
    <main className="privacyPage">
      <section className="privacyHero" id="top">
        <nav className="nav" aria-label="主导航">
          <Link className="brand" href="/" aria-label="艾为电商助理首页">
            <span className="brandMark">艾</span>
            <span>艾为电商助理</span>
          </Link>
          <div className="navLinks">
            <Link href="/#services">服务项目</Link>
            <Link href="/#workflow">运营流程</Link>
            <Link href="/#contact">联系咨询</Link>
            <a href="#zh">中文版</a>
          </div>
          <a className="navAction" href={whatsappUrl} target="_blank" rel="noreferrer">
            <MessageCircle size={18} aria-hidden="true" />
            WhatsApp
          </a>
        </nav>

        <div className="privacyHeroInner">
          <div className="eyebrow">
            <ShieldCheck size={16} aria-hidden="true" />
            Login with Amazon · Amazon Ads API · Amazon Marketing Cloud
          </div>
          <h1>Privacy Notice</h1>
          <p className="lead">
            Aiwei AMC Analytics — a multi-store Amazon Ads and Amazon Marketing Cloud (AMC)
            analytics and reporting tool operated by Aiwei E-Commerce Assistant (艾为电商助理).
          </p>
          <p className="privacyUpdated">
            Effective Date / Last Updated: <strong>December 22, 2026</strong>
          </p>
          <div className="privacyLangToggle" aria-label="Language / 语言">
            <Languages size={18} aria-hidden="true" />
            <a href="#en">English</a>
            <a href="#zh">中文版</a>
          </div>
        </div>
      </section>

      <div className="privacyBody">
        <NoticeArticle notice={english} />
        <div className="privacyDivider" role="separator" aria-hidden="true">
          <span>中文版 · Chinese Version</span>
        </div>
        <NoticeArticle notice={chinese} />
        <a className="privacyBackTop" href="#top">
          Back to top / 返回顶部
        </a>
      </div>

      <footer className="footer">
        <Link className="brand" href="/">
          <span className="brandMark">艾</span>
          <span>艾为电商助理</span>
        </Link>
        <div className="footerLinks">
          <Link href="/">
            <Globe2 size={16} aria-hidden="true" />
            Home / 首页
          </Link>
          <a href={whatsappUrl} target="_blank" rel="noreferrer">
            <MessageCircle size={16} aria-hidden="true" />
            WhatsApp +62 81239313700
          </a>
          <a href={emailUrl}>
            <Mail size={16} aria-hidden="true" />
            {email}
          </a>
        </div>
      </footer>
    </main>
  );
}
