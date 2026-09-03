import MotionController from "./motion-controller";
import type { CSSProperties } from "react";

const projects = [
  {
    index: "01",
    title: "品牌设计",
    category: "品牌策略 · 标志系统 · 视觉应用",
    description:
      "以 TideRiot 街头服饰品牌为核心，从品牌定位、标志语言到服装标签与材质应用，构建具有速度感、反叛气质和识别度的完整视觉系统。",
    tags: ["BRAND DESIGN", "VISUAL IDENTITY", "FASHION"],
    visual: "visual-grid",
  },
  {
    index: "02",
    title: "平面设计汇总",
    category: "品牌视觉 · 宣传物料 · 编辑排版",
    description:
      "收录品牌视觉、角色排版、活动宣传与社媒物料等平面设计实践。根据不同内容与传播场景，建立清晰的层级、风格与视觉重点。",
    tags: ["GRAPHIC DESIGN", "KEY VISUAL", "EDITORIAL"],
    visual: "visual-type",
  },
  {
    index: "03",
    title: "锈湖主题同人展",
    category: "活动策划 · 视觉设计 · 项目执行",
    description:
      "三人团队完成的线下同人项目。负责整体策划、主视觉、社媒发布、社群建立、制品背调与现场执行。",
    tags: ["EVENT", "SOCIAL", "PROJECT"],
    visual: "visual-orbit",
  },
];

const facts = [
  ["身份定位", "视觉设计 × 内容策划的复合型创作者"],
  ["关注方向", "ACG 视觉 / 品牌内容 / 社媒传播"],
  ["专业背景", "数字媒体艺术 · 新闻传播"],
  ["能力范围", "视觉系统 / 品牌内容 / 项目执行"],
];

const practiceWorks = [
  {
    no: "01",
    title: "个人说明书网站",
    type: "WEB / SELF KNOWLEDGE",
    background: "把抽象的自我介绍改造成团队真正能使用的协作说明书。",
    role: "内容架构、视觉方向、交互判断与最终验收",
    ai: "用 Codex 将自然语言需求转成页面结构、交互组件与可部署网站，并持续迭代。",
    judgment: "删掉空泛性格标签，保留协作偏好、支持条件、反馈方式和团队价值。",
    result: "完成可交互个人网站，并同步部署至 GitHub、Sites 与 Vercel。",
    redo: "更早建立内容清单与验收标准，减少后期反复补板块。",
  },
  {
    no: "02",
    title: "校园招新视觉物料",
    type: "VISUAL / RECRUITMENT",
    background: "为北辰青年招新建立统一、可延展的像素视觉表达。",
    role: "封面体系、五组人物页面、正文母版与动效设计",
    ai: "辅助拆解风格、生成实现方案、整理素材结构并完成网页动效。",
    judgment: "统一像素语言与信息层级，同时让不同组别保留辨识度。",
    result: "交付开屏、组别封面、正文模板及可继续整合的网页版本。",
    redo: "先锁定母版网格与组件规范，再展开多人并行制作。",
  },
  {
    no: "03",
    title: "岗位分析与准备清单",
    type: "RESEARCH / WORKFLOW",
    background: "将岗位要求、候选人信息与面试准备从散乱材料整理为可执行文档。",
    role: "信息归纳、岗位拆解、问题设计与文档完善",
    ai: "协助归类材料、提炼能力维度、生成初版问题，并检查遗漏。",
    judgment: "根据真实岗位和团队需求删改 AI 输出，不照搬通用模板。",
    result: "形成岗位分析、面试准备、协作分工与复盘记录的完整清单。",
    redo: "增加统一评分锚点，让不同面试官的判断更容易对齐。",
  },
  {
    no: "04",
    title: "副面试官实践",
    type: "INTERVIEW / EVALUATION",
    background: "以副面试官身份负责协作与责任感维度，参与真实候选人评估。",
    role: "会前对齐、现场追问、过程记录与评价整理",
    ai: "用于准备追问题库、整理访谈原文与辅助结构化复盘。",
    judgment: "追问依据来自候选人的具体回答；最终评价由我结合现场信息完成。",
    result: "完成面试执行及两份过程与评价文档，理解了评估者视角。",
    redo: "减少预设题量，把更多精力留给现场追问和证据记录。",
  },
];

export default function Home() {
  return (
    <main>
      <MotionController />
      <nav className="nav shell" aria-label="主导航">
        <a className="brand" href="#top" aria-label="回到首页">
          GALI<span>®</span>
        </a>
        <div className="nav-links">
          <a href="#about">ABOUT</a>
          <a href="#manual">PROCESS</a>
          <a href="#review">REVIEW</a>
        </div>
        <a className="availability" href="#contact">
          <i /> AVAILABLE FOR WORK
        </a>
      </nav>

      <section className="hero shell" id="top">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-kicker">
          <span>GALI / PERSONAL ARCHIVE</span>
          <span>SYS.2026 / ONLINE</span>
        </div>

        <div className="hero-canvas">
          <div className="hero-rail rail-left" aria-hidden="true" />
          <div className="hero-rail rail-right" aria-hidden="true" />
          <div className="hero-blueprint" aria-hidden="true"><span /><span /></div>
          <div className="hero-code">[ ID—00 ]</div>
          <div className="hero-cross cross-a">+</div>
          <div className="hero-cross cross-b">+</div>
          <div className="hero-name" aria-label="Gali">GALI</div>
          <div className="hero-ghost" aria-hidden="true">PORTFOLIO</div>

          <div className="hero-statement">
            <span className="statement-en">GALI / PERSONAL MANUAL / 2026</span>
            <h1 aria-label="portfolio">
              <span className="screen-line" data-text="port">port</span>
              <span className="screen-line" data-text="folio">folio</span>
            </h1>
            <p>VISUAL DESIGN　/　CONTENT　/　PROJECT</p>
          </div>

          <div className="hero-index" aria-hidden="true">
            <b>03</b>
            <span>PERSONAL<br />SYSTEM<br />REVIEW</span>
          </div>

          <div className="composition-sheet">
            <div><b>PROFILE</b><span>GALI / VISUAL DESIGNER</span></div>
            <div><b>FOCUS</b><span>ACG · BRAND · CONTENT</span></div>
            <div><b>STATUS</b><span>AVAILABLE FOR WORK</span></div>
            <strong>IDEAS INTO VISIBLE SYSTEMS.</strong>
          </div>

          <div className="composition-disc" aria-hidden="true">
            <span>PORTFOLIO</span>
            <i /><b>GALI<br />2026</b>
          </div>

          <div className="composition-label" aria-hidden="true">VISUAL / CONTENT / SYSTEM</div>

          <div className="hero-mini-copy">
            <span>ABOUT / GALI　—　PROFILE 01</span>
            <p>VISUAL DESIGN × CONTENT PLANNING<br />IDEAS / IMAGES / SYSTEMS</p>
            <small>BASED IN JIANGSU<br />AVAILABLE IN SHANGHAI</small>
          </div>

          <a className="hero-enter" href="#review" aria-label="查看三周结营复盘">
            VIEW THREE-WEEK REVIEW <b>↘</b>
          </a>
        </div>

        <div className="hero-ticker" aria-hidden="true">
          <span>GALI—GALI—GALI—GALI—GALI—GALI—GALI—GALI—GALI—</span>
        </div>
      </section>

      <section className="intro" id="about">
        <div className="shell intro-frame">
          <aside className="profile-rail" aria-hidden="true">
            <span>01</span>
            <b>PROFILE<br />FILE</b>
            <i>GALI—2026</i>
          </aside>

          <div className="intro-main">
            <header className="archive-head">
              <p className="section-label">01 / PERSONAL PROFILE</p>
              <span><i /> FILE ACTIVE</span>
            </header>
            <div className="intro-copy">
              <p className="identity-label">IDENTITY POSITIONING / 视觉设计 × 内容策划</p>
              <h2>
                不只把画面做好看，
                <br />
                <span>也把内容组织得更清楚。</span>
              </h2>
              <p>
                我是兼具视觉设计与内容策划能力的复合型创作者。数字媒体艺术训练让我处理图形、
                字体与版式，新闻传播背景则让我更在意信息如何被理解、传播并形成记忆。我的工作，
                是在内容与视觉之间建立一套准确、清晰且能落地的表达。
              </p>
            </div>

            <div className="profile-mark" aria-hidden="true">
              <span>G</span><small>VISUAL<br />CONTENT<br />PROJECT</small>
            </div>

            <div className="fact-list">
              {facts.map(([label, value], index) => (
                <div className="fact" key={label}>
                  <b>0{index + 1}</b>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="manual" id="manual">
        <div className="shell manual-inner">
          <header className="manual-title">
            <div>
              <p className="section-label">02 / HOW TO WORK WITH ME</p>
              <span className="manual-status">DIRECT / TEXT FIRST / ASYNC / FOCUSED</span>
            </div>
            <h2>如何与我协作，<br /><span>清楚、直接、少内耗。</span></h2>
          </header>

          <div className="collab-console system-active" aria-label="协作模式可视化">
            <div className="collab-console-bar">
              <span>COLLABORATION PREFERENCES / LIVE</span>
              <i><b /> SYSTEM READY</i>
            </div>
            <div className="collab-console-body">
              <div className="collab-steps" role="tablist" aria-label="选择协作偏好">
                <button className="is-active" type="button" role="tab" aria-selected="true" data-code="01 / BE DIRECT" data-title="请直白地告诉我，要做什么。" data-copy="比起铺垫很久或让我猜需求，我更喜欢清楚地知道工作内容、优先级、截止时间和预期结果。直接不等于不礼貌，它会让我更安心、更快进入状态。" data-signal="100"><b>01</b><span>明确任务<small>BE DIRECT</small></span><i>→</i></button>
                <button type="button" role="tab" aria-selected="false" data-code="02 / TEXT FIRST" data-title="能用文字解决的事情，不必开语音。" data-copy="我更习惯文字沟通。它方便我整理信息、确认细节并随时回看。除非问题复杂到文字难以说明，否则即时语音和临时会议会增加压力。" data-signal="90"><b>02</b><span>文字优先<small>TEXT FIRST</small></span><i>→</i></button>
                <button type="button" role="tab" aria-selected="false" data-code="03 / CLEAR WORDS" data-title="有问题请直接说，不需要委婉暗示。" data-copy="我接受明确的不同意见，也愿意讨论判断依据。相比模糊暗示、反复试探或只说“感觉不对”，具体说明问题会让合作更轻松。" data-signal="95"><b>03</b><span>直接沟通<small>CLEAR WORDS</small></span><i>→</i></button>
                <button type="button" role="tab" aria-selected="false" data-code="04 / FOCUSED" data-title="信息和反馈尽量集中，不要碎片化轰炸。" data-copy="可以给我一点时间阅读和消化，再把同一轮意见集中发来。频繁催促、连续弹消息或不断临时改变方向，会打断我的思考节奏。" data-signal="85"><b>04</b><span>集中反馈<small>FOCUSED</small></span><i>✓</i></button>
              </div>
              <div className="collab-readout" aria-live="polite">
                <div className="collab-readout-top"><span className="collab-code">01 / BE DIRECT</span><b>GALI × YOU</b></div>
                <div className="collab-signal" style={{ "--signal": "100%" } as CSSProperties}><i /><i /><i /><i /></div>
                <h3 className="collab-title">请直白地告诉我，要做什么。</h3>
                <p className="collab-copy">比起铺垫很久或让我猜需求，我更喜欢清楚地知道工作内容、优先级、截止时间和预期结果。直接不等于不礼貌，它会让我更安心、更快进入状态。</p>
                <div className="collab-data"><span>CHANNEL / TEXT</span><span>STYLE / DIRECT</span><span>PACE / ASYNC</span></div>
              </div>
            </div>
          </div>

          <div className="manual-grid">
            <article>
              <span>01 / MESSAGE　信息</span>
              <h3>结论先说，<br />重点写清楚。</h3>
              <p>我喜欢先看到要做什么、什么时候需要，以及哪些内容最重要。清楚的文字和必要的上下文，比长时间铺垫更有效。</p>
              <div className="card-viz task-viz" aria-hidden="true">
                <i /><i /><i /><i />
                <small>WHAT → WHEN → PRIORITY</small>
              </div>
              <b aria-hidden="true">↘</b>
            </article>
            <article>
              <span>02 / CHANNEL　渠道</span>
              <h3>文字优先，<br />语音必要时再用。</h3>
              <p>文字让我有时间理解、整理和确认，也方便回溯。如果消息已经能说清楚，就不需要临时语音或为了同步而开会。</p>
              <div className="card-viz communication-viz" aria-hidden="true">
                <i>TXT</i><span /><i>READ</i><span /><i>REPLY</i>
              </div>
              <b aria-hidden="true">↘</b>
            </article>
            <article>
              <span>03 / BOUNDARY　边界</span>
              <h3>可以直接，<br />但不要连续催促。</h3>
              <p>我不介意被指出问题，也不需要过度委婉；但更适合在明确节点集中交流。给我一点独立处理时间，通常会得到更完整的回应。</p>
              <div className="card-viz feedback-viz" aria-hidden="true">
                <span>01</span><i /><span>02</span><i /><span>OK</span>
              </div>
              <b aria-hidden="true">↘</b>
            </article>
          </div>

          <div className="process-flow" aria-label="理想协作节奏：明确任务、文字说明、留出处理时间、集中反馈、确认结果">
            <p>PREFERRED RHYTHM / LOW FRICTION COLLABORATION</p>
            <ol>
              <li><b>01</b><span>明确任务</span><small>BE DIRECT</small></li>
              <li><b>02</b><span>文字说明</span><small>TEXT FIRST</small></li>
              <li><b>03</b><span>留出时间</span><small>ASYNC</small></li>
              <li><b>04</b><span>集中反馈</span><small>FOCUSED</small></li>
              <li><b>05</b><span>确认结果</span><small>CONFIRM</small></li>
            </ol>
          </div>
        </div>
      </section>

      <section className="support-system" id="support">
        <div className="shell support-inner">
          <header className="support-title">
            <div>
              <p className="section-label">02B / MY SUPPORT SYSTEM</p>
              <span>PRESSURE SIGNAL / RECOVERY NETWORK</span>
            </div>
            <h2>我的支持系统，<br /><span>让工作重新稳定。</span></h2>
          </header>

          <div className="support-layout">
            <article className="warning-panel">
              <header>
                <div><span>PRESSURE SIGNAL</span><b>EARLY WARNING</b></div>
                <strong>LOAD<br />MONITOR</strong>
              </header>

              <div className="load-monitor" data-level="35" aria-live="polite">
                <div className="load-dial">
                  <strong className="load-value">35%</strong>
                  <span>LOAD INDEX</span>
                </div>
                <div className="load-display">
                  <div className="load-scale" aria-label="当前压力指数 35%">
                    <i /><i /><i /><i /><i /><i /><i /><i /><i /><i />
                  </div>
                  <div className="load-legend"><span>NORMAL</span><span>WATCH</span><span>OVERLOAD</span></div>
                  <p><b className="load-title">INFO OVERLOAD</b><span className="load-copy">信息散乱，判断顺序开始模糊。</span></p>
                </div>
              </div>

              <ol className="warning-list">
                <li>
                  <button type="button" className="is-active" aria-pressed="true" data-level="35" data-title="INFO OVERLOAD" data-copy="信息散乱，判断顺序开始模糊。">
                    <b>01</b><span><em>INFO OVERLOAD / 信息散乱</em><small>背景、目标与优先级同时不清晰，输入持续增加。</small></span><i>35%</i>
                  </button>
                </li>
                <li>
                  <button type="button" aria-pressed="false" data-level="68" data-title="REVISION LOOP" data-copy="反馈失焦，修改开始进入无效循环。">
                    <b>02</b><span><em>REVISION LOOP / 反馈失焦</em><small>反馈碎片化、方向频繁变化，缺少原因与场景。</small></span><i>68%</i>
                  </button>
                </li>
                <li>
                  <button type="button" aria-pressed="false" data-level="92" data-title="TIME COMPRESSION" data-copy="时间与质量冲突，需要立刻重排边界。">
                    <b>03</b><span><em>TIME COMPRESSION / 时间挤压</em><small>素材延迟，但交付范围、质量与时间保持不变。</small></span><i>92%</i>
                  </button>
                </li>
              </ol>
            </article>

            <article className="support-panel">
              <header>
                <div><span>SUPPORT SYSTEM</span><b>WHAT HELPS</b></div>
                <strong>04<br />NODES</strong>
              </header>

              <div className="support-map" aria-label="支持系统：明确目标、稳定优先级、及时决策与信任空间">
                <div className="support-core"><b>GALI</b><span>STABLE<br />WORK MODE</span></div>
                <button type="button" className="support-node node-a is-active" aria-pressed="true" data-step="0" data-title="01 / CLEAR TARGET" data-copy="告诉我最终要解决什么问题、服务谁，以及判断完成的标准。目标清楚时，我可以迅速拆解并主动推进。"><b>A</b><span>明确目标<br />和完成标准</span><small>TARGET</small></button>
                <button type="button" className="support-node node-b" aria-pressed="false" data-step="1" data-title="02 / STABLE PRIORITY" data-copy="给出真实的优先级，并在变化时及时说明。稳定的排序能让我把精力放在最重要的部分，而不是同时救火。"><b>B</b><span>稳定且真实<br />的优先级</span><small>PRIORITY</small></button>
                <button type="button" className="support-node node-c" aria-pressed="false" data-step="2" data-title="03 / DECISION" data-copy="遇到关键分歧时，希望负责人及时给出选择或明确边界，避免任务长期停留在等待与反复猜测中。"><b>C</b><span>关键节点<br />及时决策</span><small>DECISION</small></button>
                <button type="button" className="support-node node-d" aria-pressed="false" data-step="3" data-title="04 / TRUST" data-copy="确认方向后，给我连续处理和独立判断的空间。不需要频繁催促，我会在约定节点主动同步进展。"><b>D</b><span>信任、空间<br />不过度催促</span><small>TRUST</small></button>
              </div>

              <div className="support-readout" aria-live="polite">
                <b className="support-readout-title">01 / CLEAR TARGET</b>
                <p className="support-readout-copy">告诉我最终要解决什么问题、服务谁，以及判断完成的标准。目标清楚时，我可以迅速拆解并主动推进。</p>
                <span>SELECT NODE ↗</span>
              </div>

              <div className="reset-route">
                <span>RESET ROUTE</span>
                <ol><li className="is-active">PAUSE</li><li>ALIGN</li><li>REDUCE</li><li>RESUME</li></ol>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="feedback-system" id="feedback">
        <div className="shell feedback-inner">
          <header className="system-section-head">
            <div><p className="section-label">02C / FEEDBACK SYSTEM</p><span>USEFUL SIGNAL / NO EMPTY PRAISE</span></div>
            <h2>反馈不用好听，<br /><span>但要有信息量。</span></h2>
          </header>

          <div className="feedback-console">
            <div className="feedback-selector" role="tablist" aria-label="选择反馈类型">
              <button className="is-active" type="button" role="tab" aria-selected="true" data-tone="positive" data-label="POSITIVE / 有效正反馈" data-title="告诉我，具体哪里做对了。" data-copy="不需要过度夸赞，也不需要长篇情绪价值。指出哪一部分有效、为什么有效、希望继续保留什么，就已经足够。" data-score="92"><b>01</b><span>有效正反馈<small>SPECIFIC POSITIVE</small></span><i>+92</i></button>
              <button type="button" role="tab" aria-selected="false" data-tone="corrective" data-label="CORRECTIVE / 修正反馈" data-title="直接指出问题，并给出判断依据。" data-copy="我可以接受明确的否定。请说明哪里不符合目标、影响了什么，以及优先修改哪一项；比“感觉怪怪的”更容易转化为行动。" data-score="88"><b>02</b><span>有效修正反馈<small>ACTIONABLE</small></span><i>+88</i></button>
              <button type="button" role="tab" aria-selected="false" data-tone="noise" data-label="NOISE / 无效表达" data-title="客套话、空泛夸赞和模糊否定都会制造噪声。" data-copy="“太棒了绝绝子”“你自己看着办”“反正就是不对”都无法帮助判断。请删掉废话，留下事实、标准和下一步。" data-score="12"><b>03</b><span>无效反馈<small>NOISE</small></span><i>+12</i></button>
            </div>

            <div className="feedback-screen" data-tone="positive" aria-live="polite">
              <div className="feedback-screen-top"><span className="feedback-label">POSITIVE / 有效正反馈</span><b>INPUT QUALITY</b></div>
              <div className="feedback-meter"><i style={{ "--feedback-score": "92%" } as CSSProperties} /><strong className="feedback-score">92</strong><small>/100</small></div>
              <h3 className="feedback-title">告诉我，具体哪里做对了。</h3>
              <p className="feedback-copy">不需要过度夸赞，也不需要长篇情绪价值。指出哪一部分有效、为什么有效、希望继续保留什么，就已经足够。</p>
              <div className="feedback-example"><span>BETTER EXAMPLE</span><p>“信息层级很清楚，标题和正文的区分有效，这个方向继续保留。”</p></div>
              <div className="feedback-rule"><b>具体</b><i>→</i><b>说明原因</b><i>→</i><b>给出行动</b></div>
            </div>
          </div>
        </div>
      </section>

      <section className="team-system" id="team">
        <div className="shell team-inner">
          <header className="system-section-head team-head">
            <div><p className="section-label">02D / TEAM SYSTEM</p><span>WHAT I BRING / TEAM VALUE</span></div>
            <h2>我能为团队带来，<br /><span>不止一种能力。</span></h2>
          </header>

          <div className="team-dashboard">
            <div className="team-map" aria-label="团队价值：视觉、内容、结构与执行">
              <div className="team-core"><b>GALI</b><span>COMPOSITE<br />CREATOR</span></div>
              <button className="team-node team-a is-active" type="button" aria-pressed="true" data-code="01 / VISUAL" data-title="把抽象想法变成可见的视觉语言。" data-copy="能够处理图形、字体、版式和视觉风格，让团队的内容拥有清晰、一致且可延展的表达。" data-value="94"><b>V</b><span>视觉转译</span><small>VISUAL</small></button>
              <button className="team-node team-b" type="button" aria-pressed="false" data-code="02 / CONTENT" data-title="不仅做画面，也理解内容为什么被传播。" data-copy="新闻传播背景让我关注受众、信息重点与传播场景，能在设计之前帮助团队厘清“要说什么”。" data-value="88"><b>C</b><span>内容理解</span><small>CONTENT</small></button>
              <button className="team-node team-c" type="button" aria-pressed="false" data-code="03 / STRUCTURE" data-title="把散乱信息整理成可以推进的结构。" data-copy="擅长发现信息之间的关系、建立层级并拆分步骤，减少团队在模糊需求和重复讨论中的消耗。" data-value="91"><b>S</b><span>结构整理</span><small>STRUCTURE</small></button>
              <button className="team-node team-d" type="button" aria-pressed="false" data-code="04 / OWNERSHIP" data-title="接住一块工作，并把它完整推进下去。" data-copy="在目标和边界明确后，我可以独立判断、主动查漏补缺，在关键节点同步，而不是等待每一步指令。" data-value="90"><b>O</b><span>独立推进</span><small>OWNERSHIP</small></button>
            </div>

            <div className="team-readout" aria-live="polite">
              <div><span className="team-code">01 / VISUAL</span><b>TEAM CONTRIBUTION</b></div>
              <strong className="team-value">94<small>%</small></strong>
              <div className="team-bars"><i /><i /><i /><i /><i /><i /><i /><i /></div>
              <h3 className="team-title">把抽象想法变成可见的视觉语言。</h3>
              <p className="team-copy">能够处理图形、字体、版式和视觉风格，让团队的内容拥有清晰、一致且可延展的表达。</p>
              <ul><li>视觉设计</li><li>内容策划</li><li>信息组织</li><li>项目执行</li></ul>
            </div>
          </div>
        </div>
      </section>

      <section className="growth-review" id="review">
        <div className="shell growth-inner">
          <header className="system-section-head growth-head">
            <div><p className="section-label">03 / THREE-WEEK REVIEW</p><span>REAL TASKS / REAL CHANGES</span></div>
            <h2>三周不是“学会使用 AI”，<br /><span>而是开始学会对结果负责。</span></h2>
          </header>

          <div className="change-statement">
            <span>BEFORE / AFTER</span>
            <div><b>从等待明确指令</b><i>→</i><strong>到主动定义问题、拆解任务并验证结果</strong></div>
            <p>四周前，我更容易把 AI 当作快速生成答案的工具；现在我会先判断任务目标、信息边界和验收标准，再让 AI 参与检索、整理、生成与执行。变化不在于“做得更快”，而在于我开始知道哪些环节可以交给 AI，哪些判断必须由自己完成。</p>
          </div>

          <div className="practice-grid">
            {practiceWorks.map((item) => (
              <details className="practice-card" key={item.no} open={item.no === "01"}>
                <summary><span>{item.no}</span><div><small>{item.type}</small><h3>{item.title}</h3></div><b>＋</b></summary>
                <div className="practice-body">
                  <dl>
                    <div><dt>任务是什么</dt><dd>{item.background}</dd></div>
                    <div><dt>我负责什么</dt><dd>{item.role}</dd></div>
                    <div><dt>AI 如何参与</dt><dd>{item.ai}</dd></div>
                    <div><dt>我的判断</dt><dd>{item.judgment}</dd></div>
                    <div><dt>最终结果</dt><dd>{item.result}</dd></div>
                    <div><dt>如果重做</dt><dd>{item.redo}</dd></div>
                  </dl>
                  {item.no === "01" && (
                    <div className="evidence-block">
                      <div className="evidence-head"><span>OUTPUT / 成果证据</span><b>01 FILE</b></div>
                      <a className="evidence-feature site-evidence" href="#top">
                        <div><span>LIVE WEBSITE</span><strong>GALI PERSONAL MANUAL</strong><small>个人说明书、协作偏好、支持系统、反馈系统与团队系统</small></div><b>回到网站首页 ↑</b>
                      </a>
                    </div>
                  )}
                  {item.no === "02" && (
                    <div className="evidence-block">
                      <div className="evidence-head"><span>OUTPUT / 成果证据</span><b>02 FILES</b></div>
                      <div className="evidence-gallery single">
                        <a className="evidence-feature prototype-evidence" href="https://kaoru-manual.shuyanzhou924.chatgpt.site/review/prototypes/snail-tree-interaction.html" target="_blank" rel="noreferrer">
                          <div><span>INTERACTIVE HTML</span><strong>树屋 × 蜗牛交互原型</strong><small>开屏动效、树屋入口、蜗牛行走与根部交互的可运行版本</small></div><b>打开原型 ↗</b>
                        </a>
                      </div>
                      <a className="evidence-image document-cover" href="https://kaoru-manual.shuyanzhou924.chatgpt.site/review/docs/campus-research-review.docx"><img src="https://kaoru-manual.shuyanzhou924.chatgpt.site/review/images/campus-research-cover.jpg" alt="校园业务语料分析与个人复盘文档封面" /><span>研究文档封面 / 点击下载 ↗</span></a>
                      <a className="file-download" href="https://kaoru-manual.shuyanzhou924.chatgpt.site/review/docs/campus-research-review.docx"><span>DOCX</span><div><b>校园业务语料分析与个人复盘</b><small>事实分级、真实任务、内容边界及个人贡献</small></div><i>下载 ↓</i></a>
                    </div>
                  )}
                  {item.no === "03" && (
                    <div className="evidence-block">
                      <div className="evidence-head"><span>OUTPUT / 成果证据</span><b>01 DOC + 01 IMAGE</b></div>
                      <a className="evidence-image document-cover" href="https://kaoru-manual.shuyanzhou924.chatgpt.site/review/docs/job-analysis-checklist.docx"><img src="https://kaoru-manual.shuyanzhou924.chatgpt.site/review/images/job-analysis-cover.jpg" alt="游戏视觉设计师岗位分析与准备清单封面" /><span>岗位分析文档封面 / 点击下载 ↗</span></a>
                      <a className="file-download" href="https://kaoru-manual.shuyanzhou924.chatgpt.site/review/docs/job-analysis-checklist.docx"><span>DOCX</span><div><b>游戏视觉设计师岗位分析与准备清单</b><small>岗位拆解、证据矩阵、作品集排序、面试题与 AI Skill</small></div><i>下载 ↓</i></a>
                    </div>
                  )}
                  {item.no === "04" && (
                    <div className="evidence-block">
                      <div className="evidence-head"><span>OUTPUT / 成果证据</span><b>03 IMAGES + 02 DOCS</b></div>
                      <div className="evidence-gallery">
                        <a className="evidence-image" href="https://kaoru-manual.shuyanzhou924.chatgpt.site/review/images/interviewer-guide-cover.jpg" target="_blank" rel="noreferrer"><img src="https://kaoru-manual.shuyanzhou924.chatgpt.site/review/images/interviewer-guide-cover.jpg" alt="副面试官准备与提问手册封面" /><span>提问手册</span></a>
                        <a className="evidence-image" href="https://kaoru-manual.shuyanzhou924.chatgpt.site/review/images/interview-flow.png" target="_blank" rel="noreferrer"><img src="https://kaoru-manual.shuyanzhou924.chatgpt.site/review/images/interview-flow.png" alt="副面试官面试流程截图" /><span>面试流程</span></a>
                        <a className="evidence-image" href="https://kaoru-manual.shuyanzhou924.chatgpt.site/review/images/interview-technique.png" target="_blank" rel="noreferrer"><img src="https://kaoru-manual.shuyanzhou924.chatgpt.site/review/images/interview-technique.png" alt="副面试官追问技巧截图" /><span>追问技巧</span></a>
                        <a className="evidence-image" href="https://kaoru-manual.shuyanzhou924.chatgpt.site/review/images/interview-review.png" target="_blank" rel="noreferrer"><img src="https://kaoru-manual.shuyanzhou924.chatgpt.site/review/images/interview-review.png" alt="面试复盘问题截图" /><span>面试复盘</span></a>
                      </div>
                      <div className="evidence-files">
                        <a className="file-download" href="https://kaoru-manual.shuyanzhou924.chatgpt.site/review/docs/deputy-interviewer-guide.docx"><span>DOCX</span><div><b>副面试官准备与提问手册</b><small>协作与责任感维度</small></div><i>下载 ↓</i></a>
                        <a className="file-download" href="https://kaoru-manual.shuyanzhou924.chatgpt.site/review/docs/interviewer-role-plan.docx"><span>DOCX</span><div><b>面试官任务分工方案</b><small>角色边界与现场协作</small></div><i>下载 ↓</i></a>
                      </div>
                      <p className="privacy-note">完整面试原文含候选人个人信息，仅保留在内部材料中；公开页面展示的是不含个人身份信息的流程与复盘证据。</p>
                    </div>
                  )}
                </div>
              </details>
            ))}
          </div>

          <div className="reflection-grid">
            <article className="breakthrough-panel">
              <header><span>KEY BREAKTHROUGHS</span><b>02</b></header>
              <ol>
                <li><b>01</b><div><h3>从“让 AI 做”到“管理 AI 的工作”</h3><p>我开始用目标、限制、参考和验收标准描述任务，并通过多轮验证修正结果。AI 不再替我做决定，而是放大我的判断与执行能力。</p></div></li>
                <li><b>02</b><div><h3>从单点设计到完整任务推进</h3><p>我不只关注画面，也开始处理版本整合、协作分工、部署、面试记录和成果说明，理解一项工作如何从需求走到交付。</p></div></li>
              </ol>
            </article>
            <article className="boundary-panel">
              <header><span>JUDGMENT & LIMITS</span><b>SELF CHECK</b></header>
              <div className="boundary-row"><b>可以交给 AI</b><p>信息整理、方案发散、初稿生成、代码实现、格式检查与重复性操作。</p></div>
              <div className="boundary-row"><b>必须自己判断</b><p>任务是否值得做、信息是否真实、表达是否合适、视觉是否成立，以及最终结果是否能被真实使用。</p></div>
              <div className="boundary-row alert"><b>目前不足</b><p>前期定义问题还不够稳定；有时边做边补标准，导致返工。对于 AI 输出的事实核验和版本管理，也需要形成更固定的流程。</p></div>
            </article>
          </div>

          <div className="skill-track">
            <div className="skill-track-copy"><span>AI SKILL / GROWTH TRACK</span><h3>我正在形成的，不是一串工具名，<br />而是一条可重复的解决路径。</h3></div>
            <ol><li><b>01</b><span>定义问题</span><small>DEFINE</small></li><li><b>02</b><span>组织信息</span><small>STRUCTURE</small></li><li><b>03</b><span>协同生成</span><small>CO-CREATE</small></li><li><b>04</b><span>验证修正</span><small>VERIFY</small></li><li><b>05</b><span>交付复盘</span><small>DELIVER</small></li></ol>
          </div>

          <div className="next-thirty">
            <div><span>NEXT 30 DAYS</span><h3>把“会做”变成稳定、可复用的能力。</h3></div>
            <ol>
              <li><b>01</b><p>完成一份可复用的视觉项目 AI 工作流，明确输入、检查点与交付规范。</p></li>
              <li><b>02</b><p>继续优化一个真实作品，并完整记录任务背景、判断过程与迭代证据。</p></li>
              <li><b>03</b><p>把信息整理与网页实现能力用于求职材料，更新简历和线上作品集。</p></li>
              <li><b>04</b><p>每周复盘一次 AI 输出错误，建立个人核验清单与知识库。</p></li>
            </ol>
          </div>
        </div>
      </section>

      {false && (<section className="work" id="work">
        <div className="shell work-inner">
          <header className="section-head">
            <div>
              <p className="section-label">04 / SELECTED WORK</p>
              <h2>PROJECT<br /><span>INDEX.</span></h2>
            </div>
            <div className="work-intro">
              <b>SELECTED PROJECTS / 2024—2026</b>
              <p>从视觉系统、平面设计到线下活动执行，<br />这里记录的是想法如何被组织、落地与看见。</p>
            </div>
          </header>

          <div className="project-list">
            {projects.map((project) => (
              <article className="project" key={project.title}>
                <div className={`project-visual ${project.visual}`} aria-hidden="true">
                  <span className="project-number">NO. {project.index}</span>
                  {project.index === "01" ? (
                    <img className="project-cover-image" src="/portfolio/brand-design/tideriot-cover.png" alt="" />
                  ) : project.index === "03" ? (
                    <img className="project-cover-image" src="/portfolio/rusty-lake/campaign-cover.png" alt="" />
                  ) : (
                    <><div className="shape shape-a" /><div className="shape shape-b" /><div className="shape shape-c" /><strong>{project.title}</strong></>
                  )}
                  <small>GALI / ARCHIVE / {project.index}</small>
                </div>
                <div className="project-copy">
                  <div className="project-code"><span>{project.index}</span><b>CASE FILE</b></div>
                  <p>{project.category}</p>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="tags">
                    {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                  {(project.index === "01" || project.index === "03") && (
                    <button className="open-case" type="button" aria-haspopup="dialog" aria-controls={project.index === "01" ? "brand-case-dialog" : "rust-case-dialog"}>
                      <span>OPEN CASE STUDY</span><b>查看完整作品</b><i>↗</i>
                    </button>
                  )}
                </div>
                {project.index === "01" && (
                  <div className="rust-case brand-case" id="brand-case-dialog" role="dialog" aria-modal="true" aria-hidden="true" aria-label="TideRiot 品牌设计作品展示">
                    <button className="rust-backdrop" type="button" aria-label="关闭作品展示" />
                    <div className="rust-modal-shell">
                    <div className="rust-modal-bar">
                      <span>GALI / CASE FILE 01 / BRAND DESIGN</span>
                      <button className="close-case" type="button" aria-label="关闭作品展示"><span>CLOSE CASE</span><b>×</b></button>
                    </div>
                    <header className="rust-case-head">
                      <div>
                        <span>CASE 01 / BRAND IDENTITY & APPLICATION</span>
                        <h4>TIDERIOT<br /><em>BRAND SYSTEM.</em></h4>
                      </div>
                      <div className="rust-case-meta">
                        <b>品牌概念</b>
                        <p>为面向极限运动与街头竞技人群的服饰品牌 TideRiot 建立视觉身份。以水母的流动形态连接速度感字标，并通过黑、黄、红的高对比色彩形成鲜明、反叛且可持续延展的品牌语言。</p>
                        <dl><div><dt>ROLE</dt><dd>品牌策划 / 视觉设计</dd></div><div><dt>OUTPUT</dt><dd>标志系统 / 标签 / 服装应用</dd></div></dl>
                      </div>
                    </header>

                    <div className="rust-gallery" data-active="0">
                      <figure className="rust-stage">
                        <div className="rust-image-wrap">
                          <img className="rust-main-image" src="/portfolio/brand-design/tideriot-cover.png" alt="TideRiot 品牌设计封面" />
                          <span className="rust-scan" aria-hidden="true" />
                        </div>
                        <figcaption>
                          <span className="rust-counter">01 / 03</span>
                          <div><b className="rust-caption-title">TIDERIOT / BRAND COVER</b><small className="rust-caption-copy">以街头拼贴、速度感字标与水母图形建立品牌的第一视觉印象。</small></div>
                          <i>VIEW / SELECT ↘</i>
                        </figcaption>
                      </figure>

                      <div className="rust-thumbs" role="tablist" aria-label="选择 TideRiot 品牌设计作品图">
                        <button className="is-active" type="button" role="tab" aria-selected="true" data-index="0" data-src="/portfolio/brand-design/tideriot-cover.png" data-alt="TideRiot 品牌设计封面" data-title="TIDERIOT / BRAND COVER" data-copy="以街头拼贴、速度感字标与水母图形建立品牌的第一视觉印象。">
                          <span>01</span><img src="/portfolio/brand-design/tideriot-cover.png" alt="" /><b>BRAND COVER</b>
                        </button>
                        <button type="button" role="tab" aria-selected="false" data-index="1" data-src="/portfolio/brand-design/tideriot-system.png" data-alt="TideRiot 品牌标志系统与标签设计" data-title="IDENTITY / SYSTEM" data-copy="从水母形态提炼品牌符号，并延展字标、配色和吊牌等基础识别组件。">
                          <span>02</span><img src="/portfolio/brand-design/tideriot-system.png" alt="" /><b>IDENTITY SYSTEM</b>
                        </button>
                        <button type="button" role="tab" aria-selected="false" data-index="2" data-src="/portfolio/brand-design/tideriot-applications.png" data-alt="TideRiot 服装标签与材质应用展示" data-title="FASHION / APPLICATION" data-copy="通过织唛、皮标与服装吊牌验证标志在不同材质、工艺和尺度中的适应性。">
                          <span>03</span><img src="/portfolio/brand-design/tideriot-applications.png" alt="" /><b>APPLICATIONS</b>
                        </button>
                      </div>
                    </div>

                    <footer className="rust-case-foot">
                      <span>BRAND STRATEGY / IDENTITY / FASHION / APPLICATION</span>
                      <b>DESIGNED BY GALI　↗</b>
                    </footer>
                    </div>
                  </div>
                )}
                {project.index === "03" && (
                  <div className="rust-case" id="rust-case-dialog" role="dialog" aria-modal="true" aria-hidden="true" aria-label="锈湖主题同人展作品展示">
                    <button className="rust-backdrop" type="button" aria-label="关闭作品展示" />
                    <div className="rust-modal-shell">
                    <div className="rust-modal-bar">
                      <span>GALI / CASE FILE 03 / RUSTY LAKE</span>
                      <button className="close-case" type="button" aria-label="关闭作品展示"><span>CLOSE CASE</span><b>×</b></button>
                    </div>
                    <header className="rust-case-head">
                      <div>
                        <span>CASE 03 / ART DIRECTION & EDITORIAL</span>
                        <h4>RUSTY LAKE<br /><em>FIELD ARCHIVE.</em></h4>
                      </div>
                      <div className="rust-case-meta">
                        <b>视觉概念</b>
                        <p>围绕《锈湖》世界观，将“疗愈指南”与“异常机构档案”作为视觉母题，把角色信息、叙事线索和活动物料组织成一套带有剧情感的编辑系统。</p>
                        <dl><div><dt>ROLE</dt><dd>主策划 / 视觉设计</dd></div><div><dt>OUTPUT</dt><dd>指南 / 海报 / 活动物料</dd></div></dl>
                      </div>
                    </header>

                    <div className="rust-gallery" data-active="0">
                      <figure className="rust-stage">
                        <div className="rust-image-wrap">
                          <img className="rust-main-image" src="/portfolio/rusty-lake/campaign-cover.png" alt="锈湖主题同人展宣图封面" />
                          <span className="rust-scan" aria-hidden="true" />
                        </div>
                        <figcaption>
                          <span className="rust-counter">01 / 10</span>
                          <div><b className="rust-caption-title">RUSTY LAKE / CAMPAIGN COVER</b><small className="rust-caption-copy">以拼贴档案、红色线索与白门符号建立整套项目的第一视觉入口。</small></div>
                          <i>VIEW / SELECT ↘</i>
                        </figcaption>
                      </figure>

                      <div className="rust-thumbs" role="tablist" aria-label="选择锈湖项目作品图">
                        <button className="is-active" type="button" role="tab" aria-selected="true" data-index="0" data-src="/portfolio/rusty-lake/campaign-cover.png" data-alt="锈湖主题同人展宣图封面" data-title="RUSTY LAKE / CAMPAIGN COVER" data-copy="以拼贴档案、红色线索与白门符号建立整套项目的第一视觉入口。">
                          <span>01</span><img src="/portfolio/rusty-lake/campaign-cover.png" alt="" /><b>PROJECT COVER</b>
                        </button>
                        <button type="button" role="tab" aria-selected="false" data-index="1" data-src="/portfolio/rusty-lake/archive-envelope.png" data-alt="锈湖限制档案袋样机" data-title="RESTRICTED ARCHIVE" data-copy="牛皮纸档案袋将患者记录与机构保密文件转化为可触摸的叙事物件。">
                          <span>02</span><img src="/portfolio/rusty-lake/archive-envelope.png" alt="" /><b>ARCHIVE BAG</b>
                        </button>
                        <button type="button" role="tab" aria-selected="false" data-index="2" data-src="/portfolio/rusty-lake/hotel-guide-cover.png" data-alt="锈湖旅馆指南封面样机" data-title="RUSTY LAKE HOTEL" data-copy="深红色旅馆指南以安静的封面建立阴郁、克制的叙事氛围。">
                          <span>03</span><img src="/portfolio/rusty-lake/hotel-guide-cover.png" alt="" /><b>HOTEL GUIDE</b>
                        </button>
                        <button type="button" role="tab" aria-selected="false" data-index="3" data-src="/portfolio/rusty-lake/hotel-guide-spread.png" data-alt="锈湖旅馆指南内页展示" data-title="HOTEL GUIDE / SPREAD" data-copy="三折页承载旅馆介绍、入住规则与隐藏谜题，将信息阅读转化为探索过程。">
                          <span>04</span><img src="/portfolio/rusty-lake/hotel-guide-spread.png" alt="" /><b>TRI-FOLD</b>
                        </button>
                        <button type="button" role="tab" aria-selected="false" data-index="4" data-src="/portfolio/rusty-lake/coaster-set.png" data-alt="锈湖主题杯垫组合展示" data-title="MEMORY COASTER SET" data-copy="杯垫正反面引用游戏台词与啤酒标签，让日常物件成为记忆碎片。">
                          <span>05</span><img src="/portfolio/rusty-lake/coaster-set.png" alt="" /><b>COASTER SET</b>
                        </button>
                        <button type="button" role="tab" aria-selected="false" data-index="5" data-src="/portfolio/rusty-lake/coaster-mockup.jpg" data-alt="锈湖主题杯垫样机" data-title="PILSENER / COASTER" data-copy="复古酒标色彩与手写信息形成角色化的收藏周边。">
                          <span>06</span><img src="/portfolio/rusty-lake/coaster-mockup.jpg" alt="" /><b>COASTER MOCKUP</b>
                        </button>
                        <button type="button" role="tab" aria-selected="false" data-index="6" data-src="/portfolio/rusty-lake/harvey-guide-stack.png" data-alt="哈维喂养指南叠放样机" data-title="HARVEY FEEDING GUIDE" data-copy="角色叙事被拆解为一份可阅读、可收藏的异常喂养档案。">
                          <span>07</span><img src="/portfolio/rusty-lake/harvey-guide-stack.png" alt="" /><b>STACKED FILE</b>
                        </button>
                        <button type="button" role="tab" aria-selected="false" data-index="7" data-src="/portfolio/rusty-lake/harvey-guide-spread.png" data-alt="哈维喂养指南双页展示" data-title="INSTRUCTION SPREAD" data-copy="双页并置展示信息层级、角色插图与路线式阅读结构。">
                          <span>08</span><img src="/portfolio/rusty-lake/harvey-guide-spread.png" alt="" /><b>EDITORIAL</b>
                        </button>
                        <button type="button" role="tab" aria-selected="false" data-index="8" data-src="/portfolio/rusty-lake/white-door-sealed.png" data-alt="白门精神康复指南密封样机" data-title="WHITE DOOR / SEALED" data-copy="透明密封材质强化机构物件的冷感、距离感与叙事悬念。">
                          <span>09</span><img src="/portfolio/rusty-lake/white-door-sealed.png" alt="" /><b>SEALED OBJECT</b>
                        </button>
                        <button type="button" role="tab" aria-selected="false" data-index="9" data-src="/portfolio/rusty-lake/white-door-poster.png" data-alt="白门精神康复指南正反面海报" data-title="RECOVERY MANUAL" data-copy="以极简灰阶系统重构精神康复中心的宣传与患者指南。">
                          <span>10</span><img src="/portfolio/rusty-lake/white-door-poster.png" alt="" /><b>POSTER SYSTEM</b>
                        </button>
                      </div>
                    </div>

                    <footer className="rust-case-foot">
                      <span>VISUAL LANGUAGE / ARCHIVE / INSTRUCTION / NARRATIVE</span>
                      <b>DESIGNED BY GALI　↗</b>
                    </footer>
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>)}

      <section className="contact" id="contact">
        <div className="shell contact-inner">
          <div className="contact-side">
            <p className="section-label">04 / NEXT</p>
            <b>OPEN FOR<br />COLLABORATION</b>
            <span>ACG VISUAL / BRAND CONTENT / OPERATION</span>
          </div>
          <div className="contact-main">
            <p><i /> AVAILABLE FOR WORK　/　2026</p>
            <h2>LET’S MAKE<br />SOMETHING<br /><em>WORTH SEEING.</em></h2>
            <div className="contact-note">
              <span>如果你也在做一件需要被认真组织、表达和看见的事，<br />我们或许可以一起工作。</span>
              <a href="#top" aria-label="回到顶部">BACK TO<br />TOP <b>↑</b></a>
            </div>
          </div>
        </div>
        <div className="contact-ticker" aria-hidden="true">GALI / VISUAL DESIGN / CONTENT / PROJECT / GALI / VISUAL DESIGN / CONTENT / PROJECT /</div>
      </section>

      <footer className="shell mini-footer">
        <span>GALI / PERSONAL ARCHIVE © 2026</span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
