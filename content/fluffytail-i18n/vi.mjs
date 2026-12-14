// Fluffytail legal pages in Vietnamese: translated from the English in ../fluffytail.mjs.
export default {
  updated: 'ngày 17 tháng 12 năm 2026',
  t: {
    locale: 'vi_VN',
    language: 'Ngôn ngữ',
    game: 'Fluffytail: Sóc Nhỏ Phiêu Lưu',
    skip: 'Chuyển đến nội dung', home: 'Trang chủ Moon Arc Works',
    nav: { game: 'Trò chơi', privacy: 'Quyền riêng tư', terms: 'Điều khoản', support: 'Hỗ trợ' },
    foot: { studio: 'Moon Arc Works', contact: 'Liên hệ', label: 'Chân trang' },
    pages: {
      privacy: {
        title: 'Chính sách quyền riêng tư – Fluffytail: Sóc Nhỏ Phiêu Lưu | Moon Arc Works',
        desc: 'Fluffytail: Sóc Nhỏ Phiêu Lưu không thu thập dữ liệu cá nhân: không quảng cáo, không phân tích, không theo dõi, không tài khoản. Dữ liệu lưu nằm trên thiết bị.',
      },
      terms: {
        title: 'Điều khoản sử dụng – Fluffytail: Sóc Nhỏ Phiêu Lưu | Moon Arc Works',
        desc: 'Điều khoản sử dụng dành cho ba mẹ: giấy phép, giao dịch mua một lần Trọn bộ phiêu lưu, Chia sẻ trong gia đình, hoàn tiền qua Apple hoặc Google và quyền người tiêu dùng của bạn.',
      },
      support: {
        title: 'Hỗ trợ – Fluffytail: Sóc Nhỏ Phiêu Lưu | Moon Arc Works',
        desc: 'Trợ giúp cho ba mẹ: khôi phục Trọn bộ phiêu lưu, Chia sẻ trong gia đình, xóa dữ liệu lưu, ngôn ngữ và yêu cầu thiết bị của Fluffytail: Sóc Nhỏ Phiêu Lưu.',
      },
    },
  },
  privacy: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Sóc Nhỏ Phiêu Lưu</p>
  <h1>Chính sách quyền riêng tư</h1>
  <p class="updated">Cập nhật lần cuối: <time datetime="${h.iso}">${h.updated}</time></p>

  <div class="box">
    <h2>Tóm tắt</h2>
    <ul>
      <li>Trò chơi <strong>không thu thập bất kỳ dữ liệu cá nhân nào</strong> của bất kỳ ai, kể cả trẻ em.</li>
      <li>Không quảng cáo, không phân tích, không theo dõi, không tài khoản và không trò chuyện. Trò chơi chơi được không cần mạng và không gửi gì cho chúng tôi hay cho bất kỳ ai khác.</li>
      <li>Tiến trình và cài đặt chỉ được lưu trên thiết bị của bạn (và trong bản sao lưu iCloud hoặc Google của chính bạn, nếu bạn dùng), và bạn có thể xóa chúng bất cứ lúc nào.</li>
      <li>Giao dịch mua không bắt buộc duy nhất do Apple hoặc Google xử lý. Trò chơi chỉ kết nối với App Store hoặc Google Play trên thiết bị cho việc này. Chúng tôi không bao giờ thấy thông tin thanh toán nào.</li>
    </ul>
  </div>

  <h2>Chúng tôi là ai và cách liên hệ</h2>
  <p><strong>Fluffytail: Sóc Nhỏ Phiêu Lưu</strong> (tên tiếng Anh <span lang="en">Fluffytail: Squirrel Adventure</span>; “trò chơi”) do <strong>Moon Arc Works</strong> (“chúng tôi”) phát triển và phát hành. Dữ liệu cá nhân duy nhất từng đến tay chúng tôi là email bạn gửi cho chúng tôi, và Moon Arc Works chịu trách nhiệm về dữ liệu đó (là “bên kiểm soát” theo GDPR, và “<span lang="tr">veri sorumlusu</span>” theo luật KVKK của Thổ Nhĩ Kỳ). Mọi điều liên quan đến quyền riêng tư, hãy viết cho chúng tôi tại ${h.mail}.</p>
  <p>Chính sách này áp dụng cho trò chơi trên iPhone, iPad và Android, và cho các trang web này.</p>

  <h2>Trò chơi thu thập những gì</h2>
  <p><strong>Không gì cả.</strong> Trò chơi không thu thập, không lưu trữ phía chúng tôi, không sử dụng, không chia sẻ và không bán bất kỳ dữ liệu cá nhân nào. Cụ thể, trò chơi:</p>
  <ul>
    <li>không bao giờ hỏi tên, tuổi, ngày sinh, địa chỉ email, số điện thoại, ảnh, giọng nói hay vị trí, và không có chỗ nào để nhập những thông tin đó;</li>
    <li>không có tài khoản, không đăng nhập, không trò chuyện, không danh sách bạn bè, không bảng xếp hạng và không có cách nào để chia sẻ bất cứ thứ gì với người chơi khác;</li>
    <li>không hiển thị quảng cáo và không chứa phần mềm (SDK) quảng cáo, phân tích, báo cáo sự cố, mạng xã hội hay theo dõi của bất kỳ ai;</li>
    <li>không đọc mã định danh quảng cáo (IDFA hoặc ID quảng cáo Android) hay bất kỳ mã định danh thiết bị nào khác;</li>
    <li>không gửi gì cho chúng tôi hay cho bất kỳ ai khác, và không có máy chủ nào của chúng tôi để kết nối. Kết nối duy nhất của trò chơi là với App Store hoặc Google Play trên thiết bị, cho giao dịch mua được mô tả bên dưới: khi trò chơi khởi động, để kiểm tra xem Trọn bộ phiêu lưu đã được mua chưa và hiển thị giá bằng đơn vị tiền tệ của bạn, và khi người lớn mua hoặc khôi phục nó. Không có kết nối, trò chơi vẫn chơi như bình thường.</li>
  </ul>

  <h2>Những gì ở lại trên thiết bị của bạn</h2>
  <p>Để con bạn có thể chơi tiếp từ chỗ đã dừng, trò chơi lưu một vài thứ trong bộ nhớ riêng của nó trên thiết bị:</p>
  <ul>
    <li>tiến trình của tối đa ba bé (mỗi bé một ô lưu): các chương đã đến, hạt sồi vàng, ngôi sao, trang phục và nhãn dán;</li>
    <li>cài đặt: âm lượng nhạc và âm thanh, rung, điều khiển và ngôn ngữ;</li>
    <li>Trọn bộ phiêu lưu đã được mở khóa hay chưa;</li>
    <li>ảnh chụp bằng chế độ chụp ảnh của trò chơi. Những ảnh này nằm trong trò chơi; chúng không được thêm vào thư viện ảnh của bạn.</li>
  </ul>
  <p>Không thứ gì trong số này được gửi cho chúng tôi hay cho bất kỳ ai khác, và không thứ gì cho biết danh tính con bạn.</p>
  <ul>
    <li><strong>iPhone và iPad:</strong> nếu bạn dùng Sao lưu iCloud hoặc sao lưu vào máy tính, bản sao lưu của Apple có thể bao gồm dữ liệu lưu của trò chơi <strong>và ảnh chụp ở chế độ chụp ảnh</strong> trong tài khoản của chính bạn. Chúng tôi không có quyền truy cập vào đó.</li>
    <li><strong>Android:</strong> nếu bật sao lưu, bản sao lưu của Google có thể bao gồm dữ liệu lưu, cài đặt và việc Trọn bộ phiêu lưu đã được mở khóa hay chưa (không bao giờ có ảnh) trong tài khoản Google của chính bạn. Chúng tôi cũng không có quyền truy cập vào đó.</li>
  </ul>

  <h2>Dữ liệu được giữ bao lâu và cách xóa</h2>
  <p>Dữ liệu lưu ở trên thiết bị cho đến khi bạn xóa. Chúng tôi không giữ gì về bạn hay con bạn, vì không có gì từ trò chơi đến tay chúng tôi.</p>
  <ul>
    <li><strong>Chơi lại từ đầu:</strong> ở menu chính, chạm vào bánh răng (Cài đặt), rồi thùng rác (Xóa dữ liệu), và trả lời câu hỏi dành cho người lớn. Thao tác này xóa tiến trình của bé đang chơi; các ô lưu khác vẫn còn, và Trọn bộ phiêu lưu vẫn được mở khóa.</li>
    <li><strong>Xóa tất cả:</strong> xóa trò chơi khỏi thiết bị. Thao tác này xóa dữ liệu lưu, cài đặt và mọi ảnh chụp ở chế độ chụp ảnh. Giao dịch mua không bao giờ mất: nó vẫn gắn với ID Apple hoặc tài khoản Google của bạn và có thể khôi phục (xem <a href="${p.support}">Hỗ trợ</a>).</li>
  </ul>
  <p>Vì trò chơi không thu thập dữ liệu cá nhân nên không có sự đồng ý nào cần cho hay rút lại. Nếu bạn từng gửi email cho chúng tôi, bạn có thể yêu cầu chúng tôi xóa các thư đó bất cứ lúc nào (xem bên dưới).</p>

  <h2>Giao dịch mua</h2>
  <p>Hai chương đầu chơi được mà không cần mua. Một giao dịch mua một lần, không bắt buộc – Trọn bộ phiêu lưu – sẽ mở khóa phần còn lại. Trước khi mua hoặc khôi phục, trò chơi sẽ hỏi một câu hỏi dành cho người lớn.</p>
  <ul>
    <li>Giao dịch mua được thực hiện qua App Store của Apple hoặc Google Play. Apple hoặc Google xử lý thanh toán theo chính sách quyền riêng tư của riêng họ (<a href="https://www.apple.com/legal/privacy/">Apple</a>, <a href="https://policies.google.com/privacy?hl=vi">Google</a>).</li>
    <li>Để làm việc này, trò chơi chứa các thành phần mua hàng của Apple và Google, thông qua một plugin mã nguồn mở. Chúng chỉ kết nối với cửa hàng: khi trò chơi khởi động (để kiểm tra giao dịch mua và lấy giá) và khi mua hoặc khôi phục.</li>
    <li><strong>Android:</strong> chính thư viện mua hàng của Google (Google Play Billing) yêu cầu quyền truy cập internet. Google có thể nhận dữ liệu chẩn đoán kỹ thuật về cách thư viện đó hoạt động, theo chính sách quyền riêng tư của Google. Dữ liệu này đi đến Google, không bao giờ đến chúng tôi.</li>
    <li>Chúng tôi không bao giờ thấy tên, tài khoản, thẻ hay bất kỳ thông tin thanh toán nào khác của bạn. Từ cửa hàng trên thiết bị, trò chơi chỉ biết Trọn bộ phiêu lưu đã được mua hay chưa, và giá của nó. Apple và Google gửi cho chúng tôi báo cáo doanh số không cho biết danh tính của bạn.</li>
  </ul>

  <h2>Bên thứ ba</h2>
  <p>Chúng tôi không chia sẻ, bán hay cho thuê bất kỳ dữ liệu nào, và không có dữ liệu nào về bạn hay con bạn đi từ trò chơi đến chúng tôi hay đến bất kỳ bên thứ ba nào khác. Trò chơi được làm bằng công cụ mã nguồn mở Godot, vốn không gửi gì cả. Nếu điều này có lúc thay đổi, mọi đối tác đều phải bảo vệ dữ liệu ít nhất ở mức mà chính sách này và các quy định của Apple và Google cho ứng dụng trẻ em yêu cầu, và chúng tôi sẽ cập nhật chính sách này cùng nhãn quyền riêng tư trên cửa hàng trước.</p>
  <p>Nếu bạn đã bật chia sẻ với nhà phát triển ứng dụng trong cài đặt thiết bị, Apple hoặc Google có thể cho chúng tôi xem các báo cáo sự cố và hiệu suất ẩn danh (ví dụ kiểu máy, phiên bản hệ thống và trò chơi dừng ở đâu). Apple và Google thu thập các báo cáo này theo chính sách của riêng họ; chúng không cho biết danh tính của bạn hay con bạn, và chúng tôi chỉ dùng chúng để sửa lỗi. Bạn có thể tắt tính năng này bất cứ lúc nào: trên iPhone và iPad trong Cài đặt › Quyền riêng tư &amp; Bảo mật › Phân tích &amp; Cải tiến, và trên Android trong phần cài đặt sử dụng và chẩn đoán của thiết bị.</p>

  <h2>Quyền riêng tư của trẻ em</h2>
  <p>Fluffytail được làm cho trẻ từ 6 đến 8 tuổi và dành cho danh mục Trẻ em của App Store và chương trình Gia đình của Google Play. Chúng tôi tuân thủ Đạo luật Bảo vệ Quyền riêng tư Trực tuyến của Trẻ em của Hoa Kỳ (COPPA), các quy định về dữ liệu trẻ em của GDPR của EU và GDPR của Vương quốc Anh, cùng các luật tương tự như KVKK của Thổ Nhĩ Kỳ. Vì trò chơi không thu thập thông tin cá nhân, nó không bao giờ cần xin trẻ hay ba mẹ thông tin cá nhân hoặc sự đồng ý.</p>
  <p>Trẻ không thể nhập thông tin cá nhân, chia sẻ ảnh, nói chuyện với người chơi khác hay rời khỏi trò chơi bằng cách chạm vào một liên kết. Việc mua, khôi phục giao dịch mua, xóa dữ liệu lưu và mọi thứ dẫn ra ngoài trò chơi (kể cả chính sách này và trang đánh giá trên cửa hàng) đều được chặn bằng một câu hỏi dành cho người lớn.</p>

  <h2>Nếu bạn viết thư cho chúng tôi</h2>
  <p><strong>Dữ liệu gì:</strong> địa chỉ email của bạn và nội dung bạn viết.<br><strong>Mục đích và cơ sở pháp lý:</strong> để trả lời bạn (GDPR Điều 6(1)(b) và (f), KVKK Điều 5(2)(c) và (f)).</p>
  <p>Chúng tôi chỉ dùng dữ liệu này để trả lời bạn; chúng tôi không bao giờ thêm bạn vào danh sách gửi thư hay chia sẻ thư của bạn. Email đến với chúng tôi qua các nhà cung cấp dịch vụ: Cloudflare, Inc. (Hoa Kỳ), bên chuyển tiếp thư gửi đến địa chỉ của chúng tôi, và Google (Hoa Kỳ, Ireland), bên lưu trữ hộp thư, mỗi bên theo chính sách quyền riêng tư của riêng mình. Điều này có nghĩa là email của bạn được chuyển ra ngoài Thổ Nhĩ Kỳ và Khu vực Kinh tế Châu Âu (EEA), đến Hoa Kỳ. Từ Thổ Nhĩ Kỳ, việc chuyển này là cần thiết để trả lời yêu cầu của bạn (KVKK Điều 9(6)(b)). Từ EEA và Vương quốc Anh, việc chuyển này dựa trên quyết định về mức độ bảo vệ đầy đủ đối với Khung Bảo mật Dữ liệu EU-Hoa Kỳ hoặc dựa trên các điều khoản hợp đồng tiêu chuẩn của EU.</p>
  <p>Chúng tôi xóa các cuộc trao đổi hỗ trợ khi không còn cần thiết, muộn nhất là 12 tháng sau thư cuối cùng, và sớm hơn nếu bạn yêu cầu. <strong>Các bé ơi: hãy nhờ một người lớn viết thư cho chúng tôi giúp con nhé.</strong></p>

  <h2>Quyền của bạn</h2>
  <p>Tùy nơi bạn sống (ví dụ theo GDPR, GDPR của Vương quốc Anh, KVKK, COPPA hoặc luật các tiểu bang Hoa Kỳ), bạn hoặc ba mẹ hay người giám hộ của con bạn có thể hỏi chúng tôi có xử lý dữ liệu cá nhân về bạn hay không, vì sao, và ai nhận dữ liệu đó; yêu cầu sửa hoặc xóa dữ liệu hay hạn chế việc xử lý; phản đối việc sử dụng dữ liệu; yêu cầu một bản sao; và đòi bồi thường nếu việc xử lý trái pháp luật gây thiệt hại cho bạn.</p>
  <p>Với trò chơi, câu trả lời rất đơn giản: chúng tôi không giữ dữ liệu nào. Với các email bạn đã gửi cho chúng tôi, hãy viết tới ${h.mail} và chúng tôi sẽ trả lời <strong>trong vòng 30 ngày</strong>, miễn phí.</p>
  <p><strong>Khiếu nại:</strong></p>
  <ul>
    <li>Tại EEA: gửi đến cơ quan bảo vệ dữ liệu nơi bạn sống hoặc làm việc (<a href="https://www.edpb.europa.eu/about-edpb/about-edpb/members_en">danh sách</a>).</li>
    <li>Tại Vương quốc Anh: gửi đến <a href="https://ico.org.uk">ICO</a>.</li>
    <li>Tại Hoa Kỳ: gửi đến Ủy ban Thương mại Liên bang (FTC) hoặc tổng chưởng lý tiểu bang của bạn.</li>
    <li>Tại Thổ Nhĩ Kỳ: trước tiên bạn phải gửi yêu cầu cho chúng tôi (KVKK Điều 13). Nếu chúng tôi từ chối, nếu bạn thấy câu trả lời của chúng tôi chưa thỏa đáng, hoặc nếu chúng tôi không trả lời trong vòng 30 ngày, bạn có thể khiếu nại lên <a href="https://www.kvkk.gov.tr">Ủy ban Bảo vệ Dữ liệu Cá nhân</a> trong vòng 30 ngày kể từ khi biết câu trả lời của chúng tôi, và trong mọi trường hợp trong vòng 60 ngày kể từ ngày bạn gửi yêu cầu (KVKK Điều 14).</li>
  </ul>

  <h2>Bảo mật</h2>
  <p>Dữ liệu lưu được giữ trong bộ nhớ riêng của trò chơi, nơi hệ điều hành bảo vệ khỏi các ứng dụng khác. Thanh toán được xử lý qua hệ thống an toàn của chính Apple và Google, và email của chúng tôi được truyền qua kết nối mã hóa.</p>

  <h2>Các trang web này</h2>
  <p>moonarcworks.com không dùng cookie, không phân tích và không có trình theo dõi. Trang web được lưu trữ trên GitHub Pages (GitHub, Inc., Hoa Kỳ) và được phân phối qua Cloudflare; như mọi máy chủ web, các bên này có thể giữ nhật ký kỹ thuật ngắn hạn, chẳng hạn như địa chỉ IP, để giữ cho trang web an toàn và hoạt động. Các trang của chúng tôi ghi nhớ một vài lựa chọn, chẳng hạn như ngôn ngữ bạn đã chọn, trong chính trình duyệt của bạn; thông tin đó không bao giờ rời khỏi thiết bị của bạn.</p>

  <h2>Thay đổi chính sách này</h2>
  <p>Nếu chúng tôi thay đổi chính sách này, chúng tôi sẽ cập nhật trang này và ngày ở trên cùng. Nếu có lúc chúng tôi muốn trò chơi thu thập bất kỳ dữ liệu nào, chúng tôi sẽ thay đổi chính sách này và nhãn quyền riêng tư trên cửa hàng trước khi bản cập nhật đó đến với bạn, và xin sự đồng ý có thể xác minh của ba mẹ ở bất cứ nơi nào luật pháp yêu cầu.</p>

  <h2>Liên hệ</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,
  terms: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Sóc Nhỏ Phiêu Lưu</p>
  <h1>Điều khoản sử dụng</h1>
  <p class="updated">Cập nhật lần cuối: <time datetime="${h.iso}">${h.updated}</time></p>
  <p class="lead">Các điều khoản này dành cho ba mẹ và người giám hộ.</p>

  <h2>Ai cung cấp trò chơi</h2>
  <p><strong>Fluffytail: Sóc Nhỏ Phiêu Lưu</strong> (“trò chơi”) do <strong>Moon Arc Works</strong> (“chúng tôi”) phát triển và phát hành. Mọi câu hỏi xin gửi về: ${h.mail}.</p>
  <p>Khi tải trò chơi xuống hoặc cho con bạn chơi, bạn đồng ý với các điều khoản này. Nếu bạn tải trò chơi từ App Store, <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Thỏa thuận cấp phép người dùng cuối tiêu chuẩn</a> của Apple cũng được áp dụng, và các điều khoản này bổ sung cho thỏa thuận đó. <a href="${p.privacy}">Chính sách quyền riêng tư</a> giải thích rằng trò chơi không thu thập dữ liệu cá nhân.</p>

  <h2>Giấy phép sử dụng</h2>
  <p>Chúng tôi cấp cho bạn một giấy phép cá nhân, không thể chuyển nhượng, không độc quyền để gia đình bạn chơi trò chơi trên các thiết bị của bạn cho mục đích cá nhân, phi thương mại. Mã nguồn, nhân vật, hình ảnh, âm nhạc và văn bản của trò chơi thuộc về chúng tôi. Không sao chép, chỉnh sửa, dịch ngược hay bán lại trò chơi, trừ khi luật pháp cho phép rõ ràng. Các thành phần mã nguồn mở và phông chữ trong trò chơi tuân theo giấy phép riêng của chúng, được liệt kê trên trang Cài đặt › Giấy phép của trò chơi.</p>

  <h2>Các chương đầu và Trọn bộ phiêu lưu</h2>
  <ul>
    <li>Hai chương đầu chơi được mà không cần mua. Không có quảng cáo và không có gói đăng ký.</li>
    <li><strong>Trọn bộ phiêu lưu</strong> là giao dịch mua một lần, không bắt buộc, giúp mở khóa các chương còn lại. Giá được hiển thị trên cửa hàng bằng đơn vị tiền tệ của bạn trước khi bạn mua. Khoản thanh toán được tính vào tài khoản Apple hoặc Google của bạn khi bạn xác nhận giao dịch mua.</li>
    <li>Việc mua và khôi phục được chặn bằng một câu hỏi dành cho người lớn. Bạn cũng có thể bật Yêu cầu mua của Apple hoặc tính năng phê duyệt của Google Family Link.</li>
    <li>Giao dịch mua gắn với ID Apple hoặc tài khoản Google của bạn và có thể khôi phục trên thiết bị mới. Trên iPhone và iPad, bạn có thể chia sẻ nó với gia đình qua tính năng Chia sẻ trong gia đình của Apple.</li>
    <li>Giao dịch mua được thực hiện với Apple hoặc Google. <strong>Yêu cầu hoàn tiền và yêu cầu rút lại giao dịch</strong> được xử lý qua họ, theo quy định của họ và theo luật: <a href="https://reportaproblem.apple.com/">Apple</a>, <a href="https://support.google.com/googleplay/answer/2479637?hl=vi">Google Play</a>. Nếu có trục trặc, hãy viết cho chúng tôi và chúng tôi sẽ giúp.</li>
  </ul>

  <h2>Cập nhật và tính khả dụng</h2>
  <p>Chúng tôi cố gắng giữ cho trò chơi hoạt động tốt, nhưng không thể hứa rằng trò chơi sẽ không có lỗi. Các bản cập nhật có thể thêm hoặc thay đổi nội dung. Chúng tôi sẽ không lấy lại nội dung của Trọn bộ phiêu lưu mà bạn đã mua. Trò chơi chơi được không cần mạng; chỉ việc mua và khôi phục mới cần kết nối với cửa hàng.</p>

  <h2>Trách nhiệm pháp lý</h2>
  <p>Trong phạm vi luật pháp cho phép, trò chơi được cung cấp “nguyên trạng”. Trong phạm vi luật pháp cho phép, chúng tôi không chịu trách nhiệm về các tổn thất gián tiếp phát sinh từ việc sử dụng trò chơi. Giới hạn này không áp dụng cho thiệt hại do chúng tôi cố ý hoặc do lỗi vô ý nghiêm trọng gây ra, cho tổn hại đến tính mạng hoặc sức khỏe, hay cho bất kỳ trách nhiệm nào khác mà luật pháp không cho phép chúng tôi giới hạn. Hãy để ý đến thời gian dùng màn hình và không gian xung quanh con bạn khi bé chơi.</p>

  <h2>Quyền người tiêu dùng của bạn</h2>
  <p><strong>Không điều gì trong các điều khoản này loại bỏ hay hạn chế các quyền mà bạn có với tư cách người tiêu dùng theo luật pháp.</strong></p>

  <h2>Luật điều chỉnh</h2>
  <p>Các điều khoản này chịu sự điều chỉnh của luật pháp nước Cộng hòa Thổ Nhĩ Kỳ. Nếu bạn là người tiêu dùng, các quy định bắt buộc về bảo vệ người tiêu dùng của quốc gia nơi bạn sống vẫn được áp dụng, và bạn có thể khởi kiện tại tòa án ở quốc gia của mình. Tại Thổ Nhĩ Kỳ, bạn cũng có thể gửi yêu cầu đến hội đồng trọng tài người tiêu dùng và tòa án người tiêu dùng. Nếu có trục trặc, hãy viết cho chúng tôi trước; phần lớn vấn đề được giải quyết nhanh chóng theo cách đó.</p>

  <h2>Thay đổi các điều khoản này</h2>
  <p>Chúng tôi có thể cập nhật các điều khoản này. Ngày ở trên cùng cho biết phiên bản mới nhất. Nếu bạn tiếp tục dùng trò chơi sau khi có thay đổi, bạn chấp nhận phiên bản mới.</p>

  <h2>Liên hệ</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,
  support: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Sóc Nhỏ Phiêu Lưu</p>
  <h1>Hỗ trợ</h1>
  <p class="lead">Cần giúp đỡ? Hãy viết cho chúng tôi; chúng tôi đọc mọi thư và thường trả lời trong vài ngày.</p>
  <div class="actions"><a class="btn btn-gold" href="mailto:${h.MAIL}?subject=Fluffytail">${h.MAIL}</a></div>
  <p class="muted">Sẽ rất hữu ích nếu bạn cho biết thiết bị (ví dụ iPhone 13 hoặc Galaxy Tab A8), phiên bản hệ thống và chuyện gì đã xảy ra. Xin đừng gửi thông tin cá nhân mà chúng tôi không cần. Các bé: hãy nhờ người lớn viết giúp con nhé.</p>

  <h2>Câu hỏi của ba mẹ</h2>

  <details>
    <summary>Làm sao để khôi phục Trọn bộ phiêu lưu?</summary>
    <div>
      <p>Trò chơi kiểm tra với cửa hàng mỗi khi khởi động, nên trên thiết bị mới hoặc sau khi cài lại, Trọn bộ phiêu lưu thường tự trở lại. Nếu không:</p>
      <ol>
        <li>Đảm bảo thiết bị đã đăng nhập bằng đúng ID Apple hoặc tài khoản Google đã mua, và đang kết nối mạng.</li>
        <li>Mở trò chơi, chạm vào bánh răng ở menu chính (Cài đặt), rồi mũi tên tròn (Khôi phục mua hàng).</li>
        <li>Trả lời câu hỏi dành cho người lớn.</li>
      </ol>
      <p>Vẫn bị khóa? Hãy viết cho chúng tôi kèm ngày trên biên lai của cửa hàng (xin đừng gửi thông tin thẻ).</p>
    </div>
  </details>

  <details>
    <summary>Cả gia đình có dùng chung một lần mua được không?</summary>
    <div>
      <p><strong>iPhone và iPad:</strong> được. Trọn bộ phiêu lưu hỗ trợ Chia sẻ trong gia đình của Apple, nên các thành viên trong nhóm Chia sẻ trong gia đình của bạn có thể khôi phục nó trên thiết bị của họ bằng ID Apple của chính họ, miễn là chia sẻ giao dịch mua đang bật.</p>
      <p><strong>Android:</strong> Google Play không chia sẻ giao dịch mua trong ứng dụng qua Thư viện gia đình. Giao dịch mua dùng được trên mọi thiết bị Android đăng nhập bằng tài khoản Google đã mua.</p>
    </div>
  </details>

  <details>
    <summary>Trọn bộ phiêu lưu gồm những gì? Có gói đăng ký không?</summary>
    <div>
      <p>Hai chương đầu chơi được mà không cần mua. Chỉ một lần mua duy nhất là mở khóa Trọn bộ phiêu lưu: các chương 3 đến 16, với Xứ Mùa Đông, hòn đảo, thành phố và Mặt Trăng. Không có gói đăng ký và không phải mua thêm gì. Giá được hiển thị trên cửa hàng bằng đơn vị tiền tệ của bạn, và khoản thanh toán được tính vào tài khoản Apple hoặc Google của bạn.</p>
    </div>
  </details>

  <details>
    <summary>Làm sao để con tôi không lỡ tay mua?</summary>
    <div>
      <p>Mỗi lần mua và khôi phục đều hỏi trước một câu hỏi dành cho người lớn (một phép nhân). Bạn cũng có thể bật Yêu cầu mua (Chia sẻ trong gia đình của Apple) hoặc phê duyệt mua hàng trong Google Family Link, hoặc yêu cầu mật khẩu khi mua trong cài đặt App Store hoặc Google Play.</p>
    </div>
  </details>

  <details>
    <summary>Làm sao để được hoàn tiền?</summary>
    <div>
      <p>Khoản thanh toán được trả cho Apple hoặc Google, nên họ là bên xử lý hoàn tiền: trên iPhone và iPad tại <a href="https://reportaproblem.apple.com/">reportaproblem.apple.com</a>, trên Android từ lịch sử đặt hàng trong Google Play (<a href="https://support.google.com/googleplay/answer/2479637?hl=vi">trợ giúp hoàn tiền của Google</a>). Chúng tôi không thể tự hoàn tiền giao dịch mua, nhưng rất sẵn lòng giúp nếu có gì trục trặc.</p>
    </div>
  </details>

  <details>
    <summary>Làm sao để xóa dữ liệu lưu và chơi lại từ đầu?</summary>
    <div>
      <p>Ở menu chính, chạm vào bánh răng (Cài đặt), rồi thùng rác (Xóa dữ liệu), và trả lời câu hỏi dành cho người lớn. Chỉ dữ liệu lưu của bé đang chơi bị xóa, và trò chơi của bé bắt đầu lại từ đầu. Các ô lưu khác và Trọn bộ phiêu lưu vẫn còn. Xóa trò chơi khỏi thiết bị sẽ xóa mọi thứ trò chơi đã lưu.</p>
    </div>
  </details>

  <details>
    <summary>Anh chị em có thể mỗi người một bản lưu riêng không?</summary>
    <div>
      <p>Có. Có ba ô lưu, mỗi bé một ô, hiển thị thành ba khuôn mặt. Chạm vào khuôn mặt ở góc trên bên trái của menu chính, rồi chọn ai đang chơi. Mỗi bé giữ tiến trình và ngôi sao của riêng mình; Trọn bộ phiêu lưu, cài đặt và ảnh được cả gia đình dùng chung.</p>
    </div>
  </details>

  <details>
    <summary>Có chơi bằng tay cầm được không?</summary>
    <div>
      <p>Có. Kết nối tay cầm và chơi ngay: cần trái để chạy, A để nhảy, X để xoay đuôi, cần phải để xoay camera và Start để tạm dừng. Các nút trên màn hình sẽ ẩn khi đang dùng tay cầm và hiện lại khi bạn chạm vào màn hình. Một số màn hình, như câu hỏi dành cho người lớn, vẫn cần chạm.</p>
    </div>
  </details>

  <details>
    <summary>Có cần mạng không?</summary>
    <div>
      <p>Không. Trò chơi chơi được hoàn toàn không cần mạng, trên máy bay hay trong xe hơi. Chỉ khi mua hoặc khôi phục Trọn bộ phiêu lưu mới cần kết nối với App Store hoặc Google Play.</p>
    </div>
  </details>

  <details>
    <summary>Trò chơi có những ngôn ngữ nào?</summary>
    <div>
      <p>39 ngôn ngữ. Trò chơi khởi động bằng ngôn ngữ của thiết bị; để đổi, hãy chạm vào bánh răng (Cài đặt) rồi quả địa cầu.</p>
      <p class="langs">${h.langList}</p>
    </div>
  </details>

  <details>
    <summary>Trò chơi chạy trên thiết bị nào?</summary>
    <div>
      <ul>
        <li><strong>iPhone và iPad</strong> chạy iOS hoặc iPadOS 17 trở lên.</li>
        <li>Điện thoại và máy tính bảng <strong>Android</strong> chạy Android 10 trở lên, có bộ xử lý 64-bit.</li>
      </ul>
      <p>Đây là trò chơi 3D, nên thiết bị càng mới chạy càng mượt. Trò chơi được chơi ở chế độ màn hình ngang.</p>
    </div>
  </details>

  <details>
    <summary>Có quảng cáo không? Trò chơi có thu thập dữ liệu không?</summary>
    <div>
      <p>Không quảng cáo, không theo dõi, không tài khoản và không trò chuyện, và trò chơi không thu thập dữ liệu cá nhân. Dữ liệu lưu nằm trên thiết bị. Đọc toàn bộ <a href="${p.privacy}">chính sách quyền riêng tư</a>.</p>
    </div>
  </details>

  <details>
    <summary>Con tôi bị kẹt. Phải làm sao?</summary>
    <div>
      <p>Nếu một câu đố kéo dài quá lâu, một chú chim xanh nhỏ sẽ bay đến chỉ đường, và một mũi tên trên màn hình luôn chỉ về mục tiêu tiếp theo. Hết tim cũng không sao: trò chơi tiếp tục từ điểm lưu gần nhất.</p>
    </div>
  </details>

  <div class="links">
    <a class="btn btn-ghost" href="${p.game}">Về trò chơi</a>
    <a class="btn btn-ghost" href="${p.privacy}">Chính sách quyền riêng tư</a>
  </div>`,
};
