// Fluffytail legal pages in Simplified Chinese: translated from the English in ../fluffytail.mjs.
export default {
  updated: '2026年12月17日',
  t: {
    locale: 'zh_CN',
    language: '语言',
    game: 'Fluffytail: 松鼠大冒险',
    skip: '跳到正文', home: 'Moon Arc Works 首页',
    nav: { game: '游戏', privacy: '隐私', terms: '条款', support: '支持' },
    foot: { studio: 'Moon Arc Works', contact: '联系我们', label: '页脚' },
    pages: {
      privacy: {
        title: '隐私政策 – Fluffytail: 松鼠大冒险 | Moon Arc Works',
        desc: 'Fluffytail: 松鼠大冒险不收集任何个人数据：没有广告、没有分析、没有追踪、没有账号。存档保存在设备上。',
      },
      terms: {
        title: '使用条款 – Fluffytail: 松鼠大冒险 | Moon Arc Works',
        desc: '面向家长的使用条款：许可、一次性购买完整冒险、家人共享、通过 Apple 或 Google 退款，以及你的消费者权利。',
      },
      support: {
        title: '支持 – Fluffytail: 松鼠大冒险 | Moon Arc Works',
        desc: '给家长的帮助：Fluffytail: 松鼠大冒险的完整冒险恢复、家人共享、删除存档、语言和设备要求。',
      },
    },
  },

  privacy: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: 松鼠大冒险</p>
  <h1>隐私政策</h1>
  <p class="updated">最后更新：<time datetime="${h.iso}">${h.updated}</time></p>

  <div class="box">
    <h2>简要说明</h2>
    <ul>
      <li>本游戏<strong>不收集任何人的个人数据</strong>，包括儿童。</li>
      <li>没有广告、没有分析、没有追踪、没有账号，也没有聊天。游戏可以离线游玩，不会向我们或任何其他人发送任何内容。</li>
      <li>进度和设置只保存在你的设备上（如果你使用 iCloud 或 Google 备份，也会保存在你自己的备份里），你可以随时删除。</li>
      <li>唯一的可选购买由 Apple 或 Google 处理。只有为此，游戏才会与设备上的 App Store 或 Google Play 通信。我们绝不会看到任何付款信息。</li>
    </ul>
  </div>

  <h2>我们是谁，如何联系我们</h2>
  <p><strong>Fluffytail: 松鼠大冒险</strong>（英文名 <span lang="en">Fluffytail: Squirrel Adventure</span>；以下简称“本游戏”）由 <strong>Moon Arc Works</strong>（以下简称“我们”）开发和发行。我们会收到的唯一个人数据是你发给我们的电子邮件，由 Moon Arc Works 负责（即 GDPR 中的“控制者”、土耳其 KVKK 中的“<span lang="tr">veri sorumlusu</span>”）。任何与隐私有关的问题，请写信至 ${h.mail}。</p>
  <p>本政策适用于 iPhone、iPad 和 Android 版游戏，以及这些网页。</p>

  <h2>游戏收集什么</h2>
  <p><strong>什么都不收集。</strong>本游戏不会收集、在我们这边存储、使用、分享或出售任何个人数据。具体来说，本游戏：</p>
  <ul>
    <li>从不询问姓名、年龄、生日、电子邮件地址、电话号码、照片、声音或位置，也没有可以输入这些信息的地方；</li>
    <li>没有账号、登录、聊天、好友列表或排行榜，也无法与其他玩家分享任何内容；</li>
    <li>不显示广告，不包含任何公司的广告、分析、崩溃报告、社交媒体或追踪软件（SDK）；</li>
    <li>不读取广告标识符（IDFA 或 Android 广告 ID）或任何其他设备标识符；</li>
    <li>不向我们或任何其他人发送任何内容，也没有需要连接的我们的服务器。它唯一的连接，是为下文所述的购买而连接设备上的 App Store 或 Google Play：游戏启动时（检查是否已购买完整冒险，并以你的货币显示价格），以及大人购买或恢复完整冒险时。没有网络时，游戏照样可以玩。</li>
  </ul>

  <h2>保存在你设备上的内容</h2>
  <p>为了让孩子能从上次停下的地方继续，游戏会在设备上它自己的私有存储空间里保存几项内容：</p>
  <ul>
    <li>最多三个孩子的进度（每人一个存档位）：已到达的章节、金橡果、星星、服装和贴纸；</li>
    <li>设置：音乐和音效音量、振动、操作和语言；</li>
    <li>完整冒险是否已解锁；</li>
    <li>用游戏的拍照模式拍下的图片。这些图片只留在游戏里，不会添加到你的照片图库中。</li>
  </ul>
  <p>这些内容都不会发送给我们或任何其他人，也都无法识别你孩子的身份。</p>
  <ul>
    <li><strong>iPhone 和 iPad：</strong>如果你使用 iCloud 云备份或备份到电脑，Apple 的备份可能会在你自己的账户下包含游戏存档<strong>和拍照模式图片</strong>。我们无法访问这些备份。</li>
    <li><strong>Android：</strong>如果开启了备份，Google 的备份可能会在你自己的 Google 账号下包含存档、设置以及完整冒险是否已解锁（绝不包括照片）。我们同样无法访问。</li>
  </ul>

  <h2>数据保存多久，如何删除</h2>
  <p>存档会一直保存在设备上，直到你删除为止。我们不保留任何关于你或你孩子的信息，因为游戏不会向我们发送任何内容。</p>
  <ul>
    <li><strong>重新开始：</strong>在主菜单中轻点齿轮（设置），然后轻点垃圾桶（删除存档），并回答家长问题。这会清除当前正在玩的孩子的进度；其他存档保留，完整冒险也保持解锁。</li>
    <li><strong>删除全部：</strong>从设备上删除游戏。这会移除存档、设置和所有拍照模式图片。购买永远不会丢失：它保留在你的 Apple ID 或 Google 账号中，可以恢复（见<a href="${p.support}">支持</a>）。</li>
  </ul>
  <p>由于游戏不收集个人数据，因此不存在需要给予或撤回的同意。如果你曾给我们发过邮件，可以随时要求我们删除这些邮件（见下文）。</p>

  <h2>购买</h2>
  <p>前两章无需购买即可游玩。一项可选的一次性购买“完整冒险”可解锁其余部分。购买或恢复前，会先出一道家长问题。</p>
  <ul>
    <li>购买通过 Apple 的 App Store 或 Google Play 进行。Apple 或 Google 根据各自的隐私政策处理付款（<a href="https://www.apple.com/legal/privacy/">Apple</a>、<a href="https://policies.google.com/privacy?hl=zh-CN">Google</a>）。</li>
    <li>为此，游戏通过一个开源插件包含了 Apple 和 Google 的购买组件。它们只与商店通信：在游戏启动时（检查购买并获取价格），以及购买或恢复时。</li>
    <li><strong>Android：</strong>Google 的购买库（Google Play Billing）本身会请求网络权限。Google 可能会根据其自己的隐私政策，接收有关该库运行情况的技术诊断信息。这些信息发给 Google，绝不会发给我们。</li>
    <li>我们绝不会看到你的姓名、账户、银行卡或任何其他付款信息。游戏只会从设备上的商店得知完整冒险是否已购买及其价格。Apple 和 Google 发给我们的销售报告无法识别你的身份。</li>
  </ul>

  <h2>第三方</h2>
  <p>我们不分享、出售或出租任何数据，也没有任何关于你或你孩子的数据从游戏发送给我们或任何其他第三方。本游戏使用开源的 Godot 引擎制作，Godot 不会发送任何内容。如果将来情况有变，任何合作方都必须至少按照本政策以及 Apple 和 Google 对儿童应用的规定所要求的标准保护数据，并且我们会先更新本政策和商店中的隐私标签。</p>
  <p>如果你在设备设置中开启了“与 App 开发者共享”，Apple 或 Google 可能会让我们看到匿名的崩溃和性能报告（例如设备型号、系统版本以及游戏在哪里停止运行）。这些报告由 Apple 和 Google 根据各自的政策收集，无法识别你或你孩子的身份，我们只用它们来修复错误。你可以随时关闭此功能：在 iPhone 和 iPad 上前往“设置”›“隐私与安全性”›“分析与改进”，在 Android 上前往设备的使用情况和诊断设置。</p>

  <h2>儿童隐私</h2>
  <p>Fluffytail 专为 6 至 8 岁的儿童打造，面向 App Store 的“儿童”类别和 Google Play 的“家庭”计划。我们遵守美国《儿童在线隐私保护法》（COPPA）、欧盟和英国 GDPR 中关于儿童数据的规定，以及土耳其 KVKK 等类似法律。由于游戏不收集个人信息，它从不需要向孩子或家长索取个人信息或同意。</p>
  <p>孩子无法输入个人信息、分享图片、与其他玩家交谈，也无法通过轻点链接离开游戏。购买、恢复购买、删除存档以及任何通往游戏之外的操作（包括本政策和商店的评分页面），都必须先回答一道专为大人准备的问题。</p>

  <h2>如果你给我们写信</h2>
  <p><strong>内容：</strong>你的电子邮件地址和你写的内容。<br><strong>目的和法律依据：</strong>回复你（GDPR 第 6 条第 1 款 (b) 项和 (f) 项，KVKK 第 5 条第 2 款 (c) 项和 (f) 项）。</p>
  <p>我们只用这些信息来回复你；绝不会把你加入邮件列表，也不会分享你的邮件。我们的电子邮件经由服务提供商送达：Cloudflare, Inc.（美国）转发发往我们地址的邮件，Google（美国、爱尔兰）托管邮箱，二者各自遵循自己的隐私政策。这意味着你的邮件会被传输到土耳其和欧洲经济区（EEA）以外的美国。从土耳其传输，是回复你的请求所必需的（KVKK 第 9 条第 6 款 (b) 项）。从欧洲经济区和英国传输，依据的是针对欧盟-美国数据隐私框架的充分性认定，或欧盟标准合同条款。</p>
  <p>支持往来邮件在不再需要时删除，最迟在最后一条消息后 12 个月删除；如果你要求，会更早删除。<strong>小朋友：请让大人帮你给我们写信。</strong></p>

  <h2>你的权利</h2>
  <p>根据你所在的地区（例如依据 GDPR、英国 GDPR、KVKK、COPPA 或美国各州法律），你或你孩子的父母或监护人可以询问我们是否处理与你有关的个人数据、处理目的以及接收方；要求更正或删除数据，或限制对数据的处理；反对数据的使用；索取副本；如果违法处理给你造成了损害，还可以要求赔偿。</p>
  <p>就游戏而言，答案很简单：我们什么都没有保存。关于你发给我们的邮件，请写信至 ${h.mail}，我们会在 <strong>30 天内</strong>免费回复。</p>
  <p><strong>投诉：</strong></p>
  <ul>
    <li>在欧洲经济区：向你居住或工作所在地的数据保护机构投诉（<a href="https://www.edpb.europa.eu/about-edpb/about-edpb/members_en">名单</a>）。</li>
    <li>在英国：向 <a href="https://ico.org.uk">ICO</a> 投诉。</li>
    <li>在美国：向联邦贸易委员会（FTC）或你所在州的总检察长投诉。</li>
    <li>在土耳其：你必须先向我们提出申请（KVKK 第 13 条）。如果我们拒绝、你认为我们的答复不充分，或者我们未在 30 天内答复，你可以在得知我们答复之日起 30 天内，且无论如何在提出申请之日起 60 天内，向<a href="https://www.kvkk.gov.tr">个人数据保护委员会</a>投诉（KVKK 第 14 条）。</li>
  </ul>

  <h2>安全</h2>
  <p>存档保存在游戏的私有存储空间中，操作系统会保护它不被其他应用访问。付款通过 Apple 和 Google 自己的安全系统进行，我们的电子邮件通过加密连接传输。</p>

  <h2>这些网页</h2>
  <p>moonarcworks.com 不使用 Cookie、分析工具或追踪器。网站托管在 GitHub Pages（GitHub, Inc.，美国）上，并通过 Cloudflare 提供；与任何网络服务器一样，它们可能会保留短期的技术日志（例如 IP 地址），以保障网站的安全和正常运行。我们的网页会在你自己的浏览器中记住一些选择，例如你选择的语言；这些信息绝不会离开你的设备。</p>

  <h2>本政策的变更</h2>
  <p>如果我们修改本政策，会更新本页面和顶部的日期。如果我们将来希望游戏收集任何数据，会在该更新送达你之前修改本政策和商店中的隐私标签，并在法律要求的情况下征得家长可验证的同意。</p>

  <h2>联系方式</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,

  terms: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: 松鼠大冒险</p>
  <h1>使用条款</h1>
  <p class="updated">最后更新：<time datetime="${h.iso}">${h.updated}</time></p>
  <p class="lead">本条款面向家长和监护人。</p>

  <h2>游戏由谁提供</h2>
  <p><strong>Fluffytail: 松鼠大冒险</strong>（以下简称“本游戏”）由 <strong>Moon Arc Works</strong>（以下简称“我们”）开发和发行。如有任何问题：${h.mail}。</p>
  <p>下载本游戏或让你的孩子玩本游戏，即表示你同意本条款。如果你是从 App Store 下载的本游戏，Apple 的<a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">标准最终用户许可协议</a>同样适用，本条款是对它的补充。<a href="${p.privacy}">隐私政策</a>说明了本游戏不收集任何个人数据。</p>

  <h2>使用许可</h2>
  <p>我们授予你一项个人的、不可转让的、非独占的许可，供你的家人出于个人、非商业目的在你的设备上玩本游戏。本游戏的代码、角色、美术作品、音乐和文字归我们所有。除非法律明确允许，请勿复制、修改、反向工程或转售本游戏。游戏中的开源组件和字体适用各自的许可，列于游戏的“设置”›“许可证”页面。</p>

  <h2>前几章与完整冒险</h2>
  <ul>
    <li>前两章无需购买即可游玩。没有广告，也没有订阅。</li>
    <li><strong>完整冒险</strong>是一项可选的一次性购买，可解锁其余章节。购买前，商店会以你的货币显示价格。确认购买时，费用将从你的 Apple 或 Google 账户扣除。</li>
    <li>购买和恢复都必须先回答一道专为大人准备的问题。你也可以开启 Apple 的“购买前询问”或 Google Family Link 的审批功能。</li>
    <li>购买保留在你的 Apple ID 或 Google 账号中，可在新设备上恢复。在 iPhone 和 iPad 上，可以通过 Apple 的“家人共享”与家人共享。</li>
    <li>购买通过 Apple 或 Google 进行。<strong>退款和撤回请求</strong>需按照它们的规则和法律，通过它们办理：<a href="https://reportaproblem.apple.com/">Apple</a>、<a href="https://support.google.com/googleplay/answer/2479637?hl=zh-CN">Google Play</a>。如果出了问题，请写信给我们，我们会帮忙。</li>
  </ul>

  <h2>更新与可用性</h2>
  <p>我们努力让游戏运行良好，但无法保证游戏没有错误。更新可能会添加或更改内容。我们不会收回你已购买的完整冒险中的内容。本游戏可离线游玩；只有购买和恢复需要连接商店。</p>

  <h2>责任</h2>
  <p>在法律允许的范围内，本游戏按“现状”提供。在法律允许的范围内，我们对因使用本游戏而产生的间接损失不承担责任。此限制不适用于我们故意或因重大过失造成的损害、对生命或健康造成的伤害，也不适用于法律不允许我们限制的任何其他责任。孩子玩游戏时，请留意屏幕使用时间和孩子周围的环境。</p>

  <h2>你的消费者权利</h2>
  <p><strong>本条款中的任何内容都不会取消或限制你作为消费者依法享有的权利。</strong></p>

  <h2>适用法律</h2>
  <p>本条款受土耳其共和国法律管辖。如果你是消费者，你居住国的强制性消费者保护规定仍然适用，你也可以向本国法院提起诉讼。在土耳其，你还可以向消费者仲裁委员会和消费者法院申请。如果出了问题，请先写信给我们；大多数问题都能这样很快解决。</p>

  <h2>条款的变更</h2>
  <p>我们可能会更新本条款。顶部的日期表示最新版本。如果你在变更后继续使用本游戏，即表示你接受新版本。</p>

  <h2>联系方式</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,

  support: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: 松鼠大冒险</p>
  <h1>支持</h1>
  <p class="lead">需要帮忙吗？请给我们写信；我们会阅读每一条消息，通常在几天内回复。</p>
  <div class="actions"><a class="btn btn-gold" href="mailto:${h.MAIL}?subject=Fluffytail">${h.MAIL}</a></div>
  <p class="muted">如果能告诉我们你的设备（例如 iPhone 13 或 Galaxy Tab A8）、系统版本以及发生了什么，会很有帮助。请不要发送我们不需要的个人信息。小朋友：请让大人帮你写信。</p>

  <h2>家长常见问题</h2>

  <details>
    <summary>如何恢复完整冒险？</summary>
    <div>
      <p>游戏启动时会检查商店，所以在新设备上或重新安装后，完整冒险通常会自动恢复。如果没有恢复：</p>
      <ol>
        <li>确认设备已登录购买时使用的同一个 Apple ID 或 Google 账号，并且已联网。</li>
        <li>打开游戏，在主菜单中轻点齿轮（设置），然后轻点圆形箭头（恢复购买）。</li>
        <li>回答家长问题。</li>
      </ol>
      <p>仍然没有解锁？请写信给我们，并附上商店收据的日期（请不要提供银行卡信息）。</p>
    </div>
  </details>

  <details>
    <summary>全家可以共用一次购买吗？</summary>
    <div>
      <p><strong>iPhone 和 iPad：</strong>可以。完整冒险支持 Apple 的“家人共享”，只要开启了购买项目共享，家人共享群组中的成员就可以用自己的 Apple ID 在自己的设备上恢复。</p>
      <p><strong>Android：</strong>Google Play 不会通过“家庭媒体库”共享应用内购买。在任何登录了购买时所用 Google 账号的 Android 设备上，购买都有效。</p>
    </div>
  </details>

  <details>
    <summary>完整冒险包含什么？有订阅吗？</summary>
    <div>
      <p>前两章无需购买即可游玩。只需一次性购买，即可解锁完整冒险：第 3 至 16 章，包括冬之国、海岛、城市和月亮。没有订阅，也没有其他需要购买的东西。价格会在商店中以你的货币显示，费用从你的 Apple 或 Google 账户扣除。</p>
    </div>
  </details>

  <details>
    <summary>如何防止孩子误购？</summary>
    <div>
      <p>每次购买和恢复前都会先出一道家长问题（一道乘法题）。你还可以开启“购买前询问”（Apple 家人共享）或 Google Family Link 中的购买审批，或在 App Store 或 Google Play 的设置中要求购买时输入密码。</p>
    </div>
  </details>

  <details>
    <summary>如何退款？</summary>
    <div>
      <p>付款是付给 Apple 或 Google 的，所以退款由它们处理：iPhone 和 iPad 请前往 <a href="https://reportaproblem.apple.com/">reportaproblem.apple.com</a>，Android 请在 Google Play 的订单记录中申请（<a href="https://support.google.com/googleplay/answer/2479637?hl=zh-CN">Google 退款帮助</a>）。我们自己无法办理退款，但如果出了问题，我们很乐意帮忙。</p>
    </div>
  </details>

  <details>
    <summary>如何删除存档并重新开始？</summary>
    <div>
      <p>在主菜单中轻点齿轮（设置），然后轻点垃圾桶（删除存档），并回答家长问题。只会清除当前正在玩的孩子的存档，这个孩子的游戏将从头开始。其他存档和完整冒险都会保留。从设备上删除游戏，会移除它保存的所有内容。</p>
    </div>
  </details>

  <details>
    <summary>兄弟姐妹可以各玩各的吗？</summary>
    <div>
      <p>可以。共有三个存档位，每个孩子一个，显示为三张脸。轻点主菜单左上角的脸，然后选择谁在玩。每个孩子保留自己的进度和星星；完整冒险、设置和照片由全家共享。</p>
    </div>
  </details>

  <details>
    <summary>可以用游戏手柄玩吗？</summary>
    <div>
      <p>可以。连接游戏手柄就能玩：左摇杆跑动，A 跳跃，X 甩尾巴，右摇杆转动镜头，Start 暂停。使用手柄时，屏幕上的按钮会隐藏，触摸屏幕后会重新出现。有些界面（例如家长问题）仍需轻点屏幕。</p>
    </div>
  </details>

  <details>
    <summary>需要联网吗？</summary>
    <div>
      <p>不需要。游戏可以完全离线游玩，在飞机上或车里都行。只有购买或恢复完整冒险时，才需要连接 App Store 或 Google Play。</p>
    </div>
  </details>

  <details>
    <summary>支持哪些语言？</summary>
    <div>
      <p>39 种语言。游戏会以设备的语言启动；如需更改，请轻点齿轮（设置），然后轻点地球图标。</p>
      <p class="langs">${h.langList}</p>
    </div>
  </details>

  <details>
    <summary>支持哪些设备？</summary>
    <div>
      <ul>
        <li>搭载 iOS 或 iPadOS 17 及以上版本的 <strong>iPhone 和 iPad</strong>。</li>
        <li>搭载 Android 10 及以上版本和 64 位处理器的 <strong>Android</strong> 手机和平板。</li>
      </ul>
      <p>这是一款 3D 游戏，所以在较新的设备上运行更流畅。游戏需横屏游玩。</p>
    </div>
  </details>

  <details>
    <summary>有广告吗？游戏会收集数据吗？</summary>
    <div>
      <p>没有广告、没有追踪、没有账号，也没有聊天，游戏不收集任何个人数据。存档保存在设备上。请阅读完整的<a href="${p.privacy}">隐私政策</a>。</p>
    </div>
  </details>

  <details>
    <summary>孩子卡关了，怎么办？</summary>
    <div>
      <p>如果某个谜题花的时间太长，一只小蓝鸟会飞过来指路，屏幕上的箭头也始终指向下一个目标。心用完了也没关系：游戏会从上一个检查点继续。</p>
    </div>
  </details>

  <div class="links">
    <a class="btn btn-ghost" href="${p.game}">关于游戏</a>
    <a class="btn btn-ghost" href="${p.privacy}">隐私政策</a>
  </div>`,
};
