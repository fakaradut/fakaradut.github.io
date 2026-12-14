// Fluffytail legal pages in Traditional Chinese (Taiwan): translated from the English in ../fluffytail.mjs.
export default {
  updated: '2026年12月17日',
  t: {
    locale: 'zh_TW',
    language: '語言',
    game: 'Fluffytail: 松鼠大冒險',
    skip: '跳到主要內容', home: 'Moon Arc Works 首頁',
    nav: { game: '遊戲', privacy: '隱私', terms: '條款', support: '支援' },
    foot: { studio: 'Moon Arc Works', contact: '聯絡我們', label: '頁尾' },
    pages: {
      privacy: {
        title: '隱私權政策 – Fluffytail: 松鼠大冒險 | Moon Arc Works',
        desc: 'Fluffytail: 松鼠大冒險不收集任何個人資料：沒有廣告、沒有分析、沒有追蹤、沒有帳號。存檔保存在裝置上。',
      },
      terms: {
        title: '使用條款 – Fluffytail: 松鼠大冒險 | Moon Arc Works',
        desc: '給家長的使用條款：授權、一次性購買完整冒險、家人共享、透過 Apple 或 Google 退款，以及你的消費者權利。',
      },
      support: {
        title: '支援 – Fluffytail: 松鼠大冒險 | Moon Arc Works',
        desc: '給家長的說明：Fluffytail: 松鼠大冒險的完整冒險回復、家人共享、刪除存檔、語言和裝置需求。',
      },
    },
  },

  privacy: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: 松鼠大冒險</p>
  <h1>隱私權政策</h1>
  <p class="updated">最後更新：<time datetime="${h.iso}">${h.updated}</time></p>

  <div class="box">
    <h2>重點摘要</h2>
    <ul>
      <li>本遊戲<strong>不收集任何人的個人資料</strong>，包括兒童。</li>
      <li>沒有廣告、沒有分析、沒有追蹤、沒有帳號，也沒有聊天。遊戲可以離線遊玩，不會傳送任何內容給我們或其他任何人。</li>
      <li>進度和設定只儲存在你的裝置上（如果你使用 iCloud 或 Google 備份，也會儲存在你自己的備份裡），你可以隨時刪除。</li>
      <li>唯一的選購項目由 Apple 或 Google 處理。只有為了這項購買，遊戲才會與裝置上的 App Store 或 Google Play 連線。我們絕不會看到任何付款資料。</li>
    </ul>
  </div>

  <h2>我們是誰，如何聯絡我們</h2>
  <p><strong>Fluffytail: 松鼠大冒險</strong>（英文名稱 <span lang="en">Fluffytail: Squirrel Adventure</span>；以下簡稱「本遊戲」）由 <strong>Moon Arc Works</strong>（以下簡稱「我們」）開發及發行。我們唯一會收到的個人資料，是你寄給我們的電子郵件，由 Moon Arc Works 負責（即 GDPR 所稱的「控管者」、土耳其 KVKK 所稱的「<span lang="tr">veri sorumlusu</span>」）。任何與隱私有關的問題，請寫信至 ${h.mail}。</p>
  <p>本政策適用於 iPhone、iPad 和 Android 版遊戲，以及這些網頁。</p>

  <h2>遊戲收集哪些資料</h2>
  <p><strong>什麼都不收集。</strong>本遊戲不會收集、在我們這邊儲存、使用、分享或出售任何個人資料。具體來說，本遊戲：</p>
  <ul>
    <li>從不詢問姓名、年齡、生日、電子郵件地址、電話號碼、照片、聲音或位置，也沒有可以輸入這些資料的地方；</li>
    <li>沒有帳號、登入、聊天、好友名單或排行榜，也無法與其他玩家分享任何內容；</li>
    <li>不顯示廣告，不包含任何公司的廣告、分析、當機回報、社群媒體或追蹤軟體（SDK）；</li>
    <li>不讀取廣告識別碼（IDFA 或 Android 廣告 ID）或任何其他裝置識別碼；</li>
    <li>不傳送任何內容給我們或其他任何人，也沒有需要連線的我們的伺服器。它唯一的連線，是為了下文所述的購買而連線到裝置上的 App Store 或 Google Play：遊戲啟動時（檢查是否已購買完整冒險，並以你的貨幣顯示價格），以及大人購買或回復完整冒險時。沒有網路時，遊戲照樣可以玩。</li>
  </ul>

  <h2>留在你裝置上的內容</h2>
  <p>為了讓孩子能從上次停下的地方繼續，遊戲會在裝置上它自己的專屬儲存空間裡儲存幾項內容：</p>
  <ul>
    <li>最多三個孩子的進度（每人一個存檔欄位）：已到達的章節、金橡實、星星、服裝和貼紙；</li>
    <li>設定：音樂和音效音量、震動、操作和語言；</li>
    <li>完整冒險是否已解鎖；</li>
    <li>用遊戲的拍照模式拍下的圖片。這些圖片只留在遊戲裡，不會加入你的照片圖庫。</li>
  </ul>
  <p>這些內容都不會傳送給我們或其他任何人，也都無法識別你孩子的身分。</p>
  <ul>
    <li><strong>iPhone 和 iPad：</strong>如果你使用 iCloud 備份或備份到電腦，Apple 的備份可能會在你自己的帳號下包含遊戲存檔<strong>和拍照模式圖片</strong>。我們無法存取這些備份。</li>
    <li><strong>Android：</strong>如果開啟了備份，Google 的備份可能會在你自己的 Google 帳戶下包含存檔、設定以及完整冒險是否已解鎖（絕不包括照片）。我們同樣無法存取。</li>
  </ul>

  <h2>資料保存多久，如何刪除</h2>
  <p>存檔會一直保存在裝置上，直到你刪除為止。我們不保留任何關於你或你孩子的資訊，因為遊戲不會傳送任何內容給我們。</p>
  <ul>
    <li><strong>重新開始：</strong>在主選單點一下齒輪（設定），再點一下垃圾桶（刪除存檔），然後回答家長問題。這會清除目前正在玩的孩子的進度；其他存檔會保留，完整冒險也維持解鎖。</li>
    <li><strong>全部刪除：</strong>從裝置上刪除遊戲。這會移除存檔、設定和所有拍照模式圖片。購買絕不會遺失：它會保留在你的 Apple ID 或 Google 帳戶中，可以回復（請見<a href="${p.support}">支援</a>）。</li>
  </ul>
  <p>由於遊戲不收集個人資料，因此沒有需要給予或撤回的同意。如果你曾寄電子郵件給我們，可以隨時要求我們刪除這些郵件（請見下文）。</p>

  <h2>購買</h2>
  <p>前兩章不需購買即可遊玩。一項選購的一次性購買「完整冒險」可解鎖其餘部分。購買或回復前，會先出一道家長問題。</p>
  <ul>
    <li>購買透過 Apple 的 App Store 或 Google Play 進行。Apple 或 Google 依照各自的隱私權政策處理付款（<a href="https://www.apple.com/legal/privacy/">Apple</a>、<a href="https://policies.google.com/privacy?hl=zh-TW">Google</a>）。</li>
    <li>為此，遊戲透過一個開放原始碼外掛程式，內含 Apple 和 Google 的購買元件。它們只與商店連線：在遊戲啟動時（檢查購買並取得價格），以及購買或回復時。</li>
    <li><strong>Android：</strong>Google 的購買程式庫（Google Play Billing）本身會要求網際網路權限。Google 可能會依照其自己的隱私權政策，接收有關該程式庫運作情形的技術診斷資訊。這些資訊會傳給 Google，絕不會傳給我們。</li>
    <li>我們絕不會看到你的姓名、帳戶、信用卡或任何其他付款資料。遊戲只會從裝置上的商店得知完整冒險是否已購買及其價格。Apple 和 Google 寄給我們的銷售報告無法識別你的身分。</li>
  </ul>

  <h2>第三方</h2>
  <p>我們不分享、出售或出租任何資料，也沒有任何關於你或你孩子的資料從遊戲傳送給我們或任何其他第三方。本遊戲使用開放原始碼的 Godot 引擎製作，Godot 不會傳送任何內容。如果將來情況有變，任何合作夥伴都必須至少依照本政策以及 Apple 和 Google 對兒童 App 的規定所要求的標準保護資料，而且我們會先更新本政策和商店中的隱私權標籤。</p>
  <p>如果你在裝置設定中開啟了「與 App 開發者分享」，Apple 或 Google 可能會讓我們看到匿名的當機和效能報告（例如裝置型號、系統版本以及遊戲在哪裡停止運作）。這些報告由 Apple 和 Google 依照各自的政策收集，無法識別你或你孩子的身分，我們只用它們來修正錯誤。你可以隨時關閉此功能：在 iPhone 和 iPad 上前往「設定」›「隱私權與安全性」›「分析與改進項目」，在 Android 上前往裝置的使用情形與診斷設定。</p>

  <h2>兒童隱私</h2>
  <p>Fluffytail 專為 6 到 8 歲的兒童打造，以 App Store 的「兒童」類別和 Google Play 的「家庭」計畫為對象。我們遵守美國《兒童線上隱私保護法》（COPPA）、歐盟和英國 GDPR 中關於兒童資料的規定，以及土耳其 KVKK 等類似法律。由於遊戲不收集個人資訊，它從不需要向孩子或家長索取個人資訊或同意。</p>
  <p>孩子無法輸入個人資訊、分享圖片、與其他玩家交談，也無法點一下連結就離開遊戲。購買、回復購買、刪除存檔，以及任何通往遊戲之外的操作（包括本政策和商店的評分頁面），都必須先回答一道專為大人準備的問題。</p>

  <h2>如果你寫信給我們</h2>
  <p><strong>內容：</strong>你的電子郵件地址和你寫的內容。<br><strong>目的和法律依據：</strong>回覆你（GDPR 第 6 條第 1 項第 (b) 款及第 (f) 款，KVKK 第 5 條第 2 項第 (c) 款及第 (f) 款）。</p>
  <p>我們只用這些資料來回覆你；絕不會把你加入郵寄名單，也不會分享你的郵件。我們的電子郵件經由服務供應商送達：Cloudflare, Inc.（美國）轉寄寄到我們地址的郵件，Google（美國、愛爾蘭）代管信箱，兩者各自遵循自己的隱私權政策。這表示你的郵件會被傳輸到土耳其和歐洲經濟區（EEA）以外的美國。從土耳其傳輸，是回覆你的請求所必需（KVKK 第 9 條第 6 項第 (b) 款）。從歐洲經濟區和英國傳輸，依據的是針對歐盟-美國資料隱私框架的適足性認定，或歐盟標準契約條款。</p>
  <p>支援往來郵件會在不再需要時刪除，最遲在最後一則訊息後 12 個月刪除；如果你要求，會更早刪除。<strong>小朋友：請找大人幫你寫信給我們。</strong></p>

  <h2>你的權利</h2>
  <p>依你居住的地區（例如依據 GDPR、英國 GDPR、KVKK、COPPA 或美國各州法律），你或你孩子的父母或監護人可以詢問我們是否處理與你有關的個人資料、處理目的以及接收者；要求更正或刪除資料，或限制資料的處理；反對資料的使用；索取副本；如果違法處理對你造成損害，還可以請求賠償。</p>
  <p>就遊戲而言，答案很簡單：我們什麼都沒有保存。關於你寄給我們的郵件，請寫信至 ${h.mail}，我們會在 <strong>30 天內</strong>免費回覆。</p>
  <p><strong>申訴：</strong></p>
  <ul>
    <li>在歐洲經濟區：向你居住或工作所在地的資料保護機關申訴（<a href="https://www.edpb.europa.eu/about-edpb/about-edpb/members_en">名單</a>）。</li>
    <li>在英國：向 <a href="https://ico.org.uk">ICO</a> 申訴。</li>
    <li>在美國：向聯邦貿易委員會（FTC）或你所在州的總檢察長申訴。</li>
    <li>在土耳其：你必須先向我們提出申請（KVKK 第 13 條）。如果我們拒絕、你認為我們的答覆不充分，或我們未在 30 天內答覆，你可以在得知我們答覆之日起 30 天內，且無論如何在提出申請之日起 60 天內，向<a href="https://www.kvkk.gov.tr">個人資料保護委員會</a>申訴（KVKK 第 14 條）。</li>
  </ul>

  <h2>安全性</h2>
  <p>存檔保存在遊戲的專屬儲存空間中，作業系統會保護它不被其他 App 存取。付款透過 Apple 和 Google 自己的安全系統進行，我們的電子郵件透過加密連線傳送。</p>

  <h2>這些網頁</h2>
  <p>moonarcworks.com 不使用 Cookie、分析工具或追蹤器。網站代管於 GitHub Pages（GitHub, Inc.，美國），並透過 Cloudflare 提供；和任何網頁伺服器一樣，它們可能會保留短期的技術記錄（例如 IP 位址），以維持網站的安全和正常運作。我們的網頁會在你自己的瀏覽器中記住一些選擇，例如你選擇的語言；這些資訊絕不會離開你的裝置。</p>

  <h2>本政策的變更</h2>
  <p>如果我們修改本政策，會更新本頁面和頂端的日期。如果我們將來希望遊戲收集任何資料，會在該更新送達你之前修改本政策和商店中的隱私權標籤，並在法律要求的情況下取得家長可驗證的同意。</p>

  <h2>聯絡方式</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,

  terms: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: 松鼠大冒險</p>
  <h1>使用條款</h1>
  <p class="updated">最後更新：<time datetime="${h.iso}">${h.updated}</time></p>
  <p class="lead">本條款適用於家長和監護人。</p>

  <h2>遊戲由誰提供</h2>
  <p><strong>Fluffytail: 松鼠大冒險</strong>（以下簡稱「本遊戲」）由 <strong>Moon Arc Works</strong>（以下簡稱「我們」）開發及發行。如有任何問題：${h.mail}。</p>
  <p>下載本遊戲或讓你的孩子玩本遊戲，即表示你同意本條款。如果你是從 App Store 下載本遊戲，Apple 的<a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">標準終端使用者授權合約</a>也同樣適用，本條款是對它的補充。<a href="${p.privacy}">隱私權政策</a>說明了本遊戲不收集任何個人資料。</p>

  <h2>使用授權</h2>
  <p>我們授予你一項個人、不可轉讓、非專屬的授權，讓你的家人出於個人、非商業目的，在你的裝置上玩本遊戲。本遊戲的程式碼、角色、美術作品、音樂和文字皆屬於我們。除非法律明確允許，請勿複製、修改、還原工程或轉售本遊戲。遊戲中的開放原始碼元件和字型適用各自的授權，列於遊戲的「設定」›「授權條款」頁面。</p>

  <h2>前幾章與完整冒險</h2>
  <ul>
    <li>前兩章不需購買即可遊玩。沒有廣告，也沒有訂閱。</li>
    <li><strong>完整冒險</strong>是一項選購的一次性購買，可解鎖其餘章節。購買前，商店會以你的貨幣顯示價格。確認購買時，費用會從你的 Apple 或 Google 帳戶扣款。</li>
    <li>購買和回復都必須先回答一道專為大人準備的問題。你也可以開啟 Apple 的「購買前詢問」或 Google Family Link 的核准功能。</li>
    <li>購買會保留在你的 Apple ID 或 Google 帳戶中，可在新裝置上回復。在 iPhone 和 iPad 上，可以透過 Apple 的「家人共享」與家人共用。</li>
    <li>購買透過 Apple 或 Google 進行。<strong>退款和撤回請求</strong>須依照它們的規定和法律，透過它們辦理：<a href="https://reportaproblem.apple.com/">Apple</a>、<a href="https://support.google.com/googleplay/answer/2479637?hl=zh-TW">Google Play</a>。如果發生問題，請寫信給我們，我們會協助你。</li>
  </ul>

  <h2>更新與可用性</h2>
  <p>我們努力讓遊戲順利運作，但無法保證遊戲沒有錯誤。更新可能會新增或變更內容。我們不會收回你已購買的完整冒險中的內容。本遊戲可離線遊玩；只有購買和回復需要連線到商店。</p>

  <h2>責任</h2>
  <p>在法律允許的範圍內，本遊戲依「現狀」提供。在法律允許的範圍內，我們對因使用本遊戲而產生的間接損失不負責任。此限制不適用於我們故意或因重大過失造成的損害、對生命或健康造成的傷害，也不適用於法律不允許我們限制的任何其他責任。孩子玩遊戲時，請留意螢幕使用時間和孩子周遭的環境。</p>

  <h2>你的消費者權利</h2>
  <p><strong>本條款中的任何內容，都不會取消或限制你作為消費者依法享有的權利。</strong></p>

  <h2>準據法</h2>
  <p>本條款以土耳其共和國法律為準據法。如果你是消費者，你居住國家的強制性消費者保護規定仍然適用，你也可以向你本國的法院提起訴訟。在土耳其，你還可以向消費者仲裁委員會和消費者法院提出申請。如果發生問題，請先寫信給我們；大多數問題都能這樣很快解決。</p>

  <h2>條款的變更</h2>
  <p>我們可能會更新本條款。頂端的日期代表最新版本。如果你在變更後繼續使用本遊戲，即表示你接受新版本。</p>

  <h2>聯絡方式</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,

  support: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: 松鼠大冒險</p>
  <h1>支援</h1>
  <p class="lead">需要幫忙嗎？請寫信給我們；我們會閱讀每一則訊息，通常在幾天內回覆。</p>
  <div class="actions"><a class="btn btn-gold" href="mailto:${h.MAIL}?subject=Fluffytail">${h.MAIL}</a></div>
  <p class="muted">如果能告訴我們你的裝置（例如 iPhone 13 或 Galaxy Tab A8）、系統版本以及發生了什麼事，會很有幫助。請不要寄送我們不需要的個人資料。小朋友：請找大人幫你寫信。</p>

  <h2>家長常見問題</h2>

  <details>
    <summary>如何回復完整冒險？</summary>
    <div>
      <p>遊戲啟動時會檢查商店，所以在新裝置上或重新安裝後，完整冒險通常會自動回來。如果沒有：</p>
      <ol>
        <li>確認裝置已登入購買時使用的同一個 Apple ID 或 Google 帳戶，並且已連上網路。</li>
        <li>開啟遊戲，在主選單點一下齒輪（設定），再點一下圓形箭頭（回復購買）。</li>
        <li>回答家長問題。</li>
      </ol>
      <p>還是沒有解鎖？請寫信給我們，並附上商店收據的日期（請不要提供信用卡資料）。</p>
    </div>
  </details>

  <details>
    <summary>全家可以共用一次購買嗎？</summary>
    <div>
      <p><strong>iPhone 和 iPad：</strong>可以。完整冒險支援 Apple 的「家人共享」，只要開啟了購買項目分享，家人共享群組中的成員就可以用自己的 Apple ID 在自己的裝置上回復。</p>
      <p><strong>Android：</strong>Google Play 不會透過「家庭媒體庫」分享應用程式內購買項目。在任何已登入購買時所用 Google 帳戶的 Android 裝置上，購買都有效。</p>
    </div>
  </details>

  <details>
    <summary>完整冒險包含什麼？有訂閱嗎？</summary>
    <div>
      <p>前兩章不需購買即可遊玩。只要一次性購買，即可解鎖完整冒險：第 3 到 16 章，包括冬之國、海島、城市和月亮。沒有訂閱，也沒有其他需要購買的東西。價格會在商店中以你的貨幣顯示，費用會從你的 Apple 或 Google 帳戶扣款。</p>
    </div>
  </details>

  <details>
    <summary>如何避免孩子不小心購買？</summary>
    <div>
      <p>每次購買和回復前都會先出一道家長問題（一道乘法題）。你也可以開啟「購買前詢問」（Apple 家人共享）或 Google Family Link 中的購買核准，或在 App Store 或 Google Play 的設定中要求購買時輸入密碼。</p>
    </div>
  </details>

  <details>
    <summary>如何退款？</summary>
    <div>
      <p>款項是付給 Apple 或 Google，所以退款由它們處理：iPhone 和 iPad 請前往 <a href="https://reportaproblem.apple.com/">reportaproblem.apple.com</a>，Android 請在 Google Play 的訂單記錄中申請（<a href="https://support.google.com/googleplay/answer/2479637?hl=zh-TW">Google 退款說明</a>）。我們無法自行辦理退款，但如果發生問題，我們很樂意協助。</p>
    </div>
  </details>

  <details>
    <summary>如何刪除存檔並重新開始？</summary>
    <div>
      <p>在主選單點一下齒輪（設定），再點一下垃圾桶（刪除存檔），然後回答家長問題。只會清除目前正在玩的孩子的存檔，這個孩子的遊戲會從頭開始。其他存檔和完整冒險都會保留。從裝置上刪除遊戲，會移除它儲存的所有內容。</p>
    </div>
  </details>

  <details>
    <summary>兄弟姊妹可以各玩各的嗎？</summary>
    <div>
      <p>可以。共有三個存檔欄位，每個孩子一個，顯示為三張臉。點一下主選單左上角的臉，然後選擇誰在玩。每個孩子保有自己的進度和星星；完整冒險、設定和照片由全家共用。</p>
    </div>
  </details>

  <details>
    <summary>可以用遊戲手把玩嗎？</summary>
    <div>
      <p>可以。連接遊戲手把就能玩：左搖桿跑動，A 跳躍，X 甩尾巴，右搖桿轉動鏡頭，Start 暫停。使用手把時，螢幕上的按鈕會隱藏，觸碰螢幕後會重新出現。有些畫面（例如家長問題）仍需點一下螢幕。</p>
    </div>
  </details>

  <details>
    <summary>需要連網嗎？</summary>
    <div>
      <p>不需要。遊戲可以完全離線遊玩，在飛機上或車上都行。只有購買或回復完整冒險時，才需要連線到 App Store 或 Google Play。</p>
    </div>
  </details>

  <details>
    <summary>支援哪些語言？</summary>
    <div>
      <p>39 種語言。遊戲會以裝置的語言啟動；如要變更，請點一下齒輪（設定），再點一下地球圖示。</p>
      <p class="langs">${h.langList}</p>
    </div>
  </details>

  <details>
    <summary>支援哪些裝置？</summary>
    <div>
      <ul>
        <li>搭載 iOS 或 iPadOS 17 以上版本的 <strong>iPhone 和 iPad</strong>。</li>
        <li>搭載 Android 10 以上版本和 64 位元處理器的 <strong>Android</strong> 手機和平板電腦。</li>
      </ul>
      <p>這是一款 3D 遊戲，所以在較新的裝置上執行更流暢。遊戲以橫向畫面遊玩。</p>
    </div>
  </details>

  <details>
    <summary>有廣告嗎？遊戲會收集資料嗎？</summary>
    <div>
      <p>沒有廣告、沒有追蹤、沒有帳號，也沒有聊天，遊戲不收集任何個人資料。存檔保存在裝置上。請閱讀完整的<a href="${p.privacy}">隱私權政策</a>。</p>
    </div>
  </details>

  <details>
    <summary>孩子卡關了，怎麼辦？</summary>
    <div>
      <p>如果某個謎題花太久時間，一隻小藍鳥會飛過來指路，螢幕上的箭頭也一直指向下一個目標。愛心用完了也沒關係：遊戲會從上一個檢查點繼續。</p>
    </div>
  </details>

  <div class="links">
    <a class="btn btn-ghost" href="${p.game}">關於遊戲</a>
    <a class="btn btn-ghost" href="${p.privacy}">隱私權政策</a>
  </div>`,
};
