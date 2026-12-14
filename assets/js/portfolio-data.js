// ============================================================================
// DỮ LIỆU PORTFOLIO HỌC TẬP — VĂN MAI KHÁNH HƯNG (MSSV: 25002713)
// Học phần: Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo — VNU-HUS
// ============================================================================

window.PORTFOLIO_DATA = {
  student: {
    name: "Văn Mai Khánh Hưng",
    mssv: "25002713",
    className: "K70 Khí tượng và Khí hậu học",
    faculty: "Khoa Khí tượng Thủy văn và Hải dương học",
    university: "Trường Đại học Khoa học Tự nhiên – ĐHQGHN (VNU-HUS)",
    course: "Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo",
    semester: "Học kỳ I • Năm học 2026–2027",
    email: "25002713@vnu.edu.vn",
    avatar: "assets/images/avatar_khanhhung.jpg",
    orientation: [
      "Nghiên cứu Khí tượng số trị (WRF, ECMWF-IFS) và phân tích dao động khí quyển nhiệt đới (MJO, ENSO, bão Biển Đông).",
      "Khai thác dữ liệu Viễn thám vệ tinh thế hệ mới (Himawari-8/9, TRMM, GSMaP) phục vụ giám sát mưa lớn và cảnh báo thiên tai.",
      "Ứng dụng Trí tuệ nhân tạo và Công nghệ số có trách nhiệm nhằm nâng cao hiệu quả cộng tác nghiên cứu và dự báo thời tiết cực đoan."
    ]
  },

  projects: [
    // ========================================================================
    // BÀI 1: QUẢN LÝ TỆP & THƯ MỤC
    // ========================================================================
    {
      id: "bai-1",
      num: "Bài 01",
      shortTitle: "Quản lý Tệp & Thư mục Khoa học",
      title: "Tổ Chức Cây Thư Mục & Làm Chủ Vòng Đời Quản Trị Tệp Tin Trên Windows",
      subtitle: "Thực hành chuẩn hóa không gian lưu trữ trên phân vùng DATA (D:), quy tắc đặt tên PascalCase nhất quán và kiểm soát an toàn thao tác Sao chép – Di chuyển – Xóa mềm – Xóa vĩnh viễn – Khôi phục.",
      categoryLabel: "Quản lý tệp & thư mục",
      themeClass: "theme-blue",
      coverImage: "assets/images/bai1_img05_857x536.png",
      pdfFile: "assets/docs/Bai1_QuanLyTepVaThuMuc_25002713.pdf",
      pdfName: "Bai1_QuanLyTepVaThuMuc_25002713.pdf (966 KB • 6 trang • 32 ảnh chụp)",
      tags: ["Cấu trúc Thư mục", "PascalCase Naming", "File Lifecycle", "Soft vs. Hard Delete", "Windows Explorer"],
      summary: "Thực hiện chuẩn xác quy trình 12 bước quản trị vòng đời tệp tin tại phân vùng D:\\ThucHanh_VanMaiKhanhHung; thiết lập cấu trúc phân cấp, quy tắc đặt tên không dấu nhất quán và phân tích sâu cơ chế bảo toàn dữ liệu trên hệ thống tệp NTFS.",

      part1ObjectiveHtml: `
        <h2>🎯 1. Mục Tiêu Bài Tập</h2>
        <p>Quản trị tệp và thư mục là năng lực nền tảng đầu tiên của sinh viên khoa học tự nhiên khi làm việc với học liệu số, mã nguồn và chuỗi dữ liệu quan trắc khí tượng. Bài tập đặt ra ba mục tiêu trọng tâm:</p>
        <ul>
          <li><strong>Về kỹ năng thao tác hệ thống:</strong> Thực hành thành thạo, chính xác toàn bộ vòng đời thao tác tệp tin trên Windows File Explorer thông qua tổ hợp phím tắt chuẩn (<code>Win + E</code>, <code>Ctrl + C</code>, <code>Ctrl + X</code>, <code>Ctrl + V</code>, <code>Delete</code>, <code>Shift + Delete</code>) và cơ chế khôi phục (<code>Restore</code>) từ Thùng rác (<em>Recycle Bin</em>).</li>
          <li><strong>Về tư duy thiết kế cấu trúc &amp; định danh:</strong> Xây dựng cây thư mục phân cấp logic tách biệt trên phân vùng dữ liệu độc lập (ổ đĩa <code>DATA D:</code>) và áp dụng quy tắc đặt tên tệp/thư mục kiểu <em>PascalCase</em> không dấu tiếng Việt, giàu ngữ nghĩa, tương thích đa nền tảng.</li>
          <li><strong>Về nhận thức an toàn dữ liệu:</strong> Hiểu sâu sự khác biệt ở cấp độ hệ điều hành giữa nhân bản dữ liệu (Copy) với di chuyển nguyên tử (Move), cũng như ranh giới rủi ro giữa xóa tạm thời có vùng đệm với xóa vĩnh viễn không qua thùng rác.</li>
        </ul>
      `,

      part2ProcessAnalysisHtml: `
        <h2>⚙️ 2. Tóm Tắt Quá Trình Thực Hiện & Phân Tích Chuyên Sâu</h2>
        <h3>2.1. Tóm tắt quy trình thực nghiệm 12 bước trên File Explorer</h3>
        <p>Quá trình thực hành được triển khai tuần tự qua <strong>12 bước chuẩn hóa</strong> trên máy tính cá nhân và ghi nhận đầy đủ bằng 32 ảnh chụp màn hình theo thời gian thực:</p>
        <div class="table-wrap">
          <table class="academic-table">
            <thead>
              <tr>
                <th>Giai đoạn</th>
                <th>Các bước thao tác thực tế</th>
                <th>Lệnh / Tổ hợp phím</th>
                <th>Ý nghĩa quản trị dữ liệu</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1. Khởi tạo Không gian gốc (Bước 1–4)</strong></td>
                <td>Mở File Explorer → Truy cập <code>This PC</code> → Chọn phân vùng <code>DATA (D:)</code> → Tạo và mở thư mục gốc <code>ThucHanh_VanMaiKhanhHung</code>.</td>
                <td><code>Win + E</code><br/><code>New &gt; Folder</code></td>
                <td>Cô lập dữ liệu học tập sang ổ <code>D:</code>, tránh mất mát khi ổ hệ điều hành <code>C:</code> gặp sự cố cài lại Windows.</td>
              </tr>
              <tr>
                <td><strong>2. Tạo tệp, Đổi tên &amp; Phân cấp (Bước 5–7)</strong></td>
                <td>Tạo tệp văn bản <code>GhiChu.txt</code> → Đổi tên thành <code>GhiChuQuanTrong.txt</code> → Tạo thư mục con phân loại <code>TaiLieu</code>.</td>
                <td><code>New &gt; Text Document</code><br/><code>Rename (F2)</code></td>
                <td>Chuyển từ tên chung chung sang định danh có trọng số ưu tiên (<code>QuanTrong</code>) và tách tầng lưu trữ chuyên biệt.</td>
              </tr>
              <tr>
                <td><strong>3. Nhân bản &amp; Di chuyển (Bước 8–9)</strong></td>
                <td>Sao chép <code>GhiChuQuanTrong.txt</code> vào <code>TaiLieu</code> (Bước 8.1–8.2); tạo mới <code>DiChuyen.txt</code> tại thư mục gốc rồi cắt chuyển hẳn sang <code>TaiLieu</code> (Bước 9.1–9.3).</td>
                <td>Sao chép: <code>Ctrl + C / V</code><br/>Di chuyển: <code>Ctrl + X / V</code></td>
                <td>Kiểm chứng sự khác biệt giữa <em>lưu bản sao dự phòng ở 2 vị trí</em> và <em>tái phân bổ vị trí duy nhất (Single Source of Truth)</em>.</td>
              </tr>
              <tr>
                <td><strong>4. Xóa mềm, Xóa cứng &amp; Khôi phục (Bước 10–12)</strong></td>
                <td>Xóa tạm <code>GhiChuQuanTrong.txt</code> vào <code>Recycle Bin</code> (Bước 10); xóa vĩnh viễn <code>DiChuyen.txt</code> kèm xác nhận hộp thoại cảnh báo (Bước 11); mở <code>Recycle Bin</code> chọn <code>Restore</code> khôi phục tệp về lại <code>TaiLieu</code> (Bước 12).</td>
                <td>Xóa mềm: <code>Delete</code><br/>Xóa cứng: <code>Shift + Delete</code><br/>Khôi phục: <code>Restore</code></td>
                <td>Thực hành chốt chặn an toàn: khôi phục nguyên vẹn đường dẫn gốc cho tệp quan trọng và giải phóng triệt để tệp nháp không cần thiết.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>2.2. Thiết kế kiến trúc cây thư mục khoa học &amp; Quy tắc đặt tên tệp nhất quán</h3>
        <p>Từ bài thực hành lõi tại <code>D:\\ThucHanh_VanMaiKhanhHung</code> kết hợp với hệ thống thư mục học tập thực tế trên máy cá nhân (như <code>Khí Tượng Vật Lý</code>, <code>Cơ Học Chất Lỏng</code> được ghim trên thanh điều hướng nhanh Quick Access), tôi chuẩn hóa kiến trúc lưu trữ học thuật theo mô hình phân cấp 3–4 tầng và quy ước đặt tên <strong>PascalCase kết hợp dấu gạch dưới <code>_</code></strong>:</p>

        <div class="mono-box"><span class="hl-folder">DATA (D:)/</span>
├── <span class="hl-folder">ThucHanh_VanMaiKhanhHung/</span>          <span class="hl-comment"># Không gian thực hành chuẩn hóa theo cú pháp [Loai]_[HoTenSV]</span>
│   ├── GhiChuQuanTrong.txt            <span class="hl-comment"># Bản gốc giữ tại thư mục cha (đối chứng thao tác Copy Bước 8)</span>
│   └── <span class="hl-folder">TaiLieu/</span>                       <span class="hl-comment"># Thư mục con phân loại học liệu chuyên biệt</span>
│       ├── GhiChuQuanTrong.txt        <span class="hl-comment"># Bản sao đã xóa mềm (Bước 10) và khôi phục thành công (Bước 12)</span>
│       └── [DiChuyen.txt]             <span class="hl-comment"># Đã di chuyển (Bước 9) và xóa vĩnh viễn bằng Shift+Delete (Bước 11)</span>
└── <span class="hl-folder">HocTap_K70_KhiTuong/</span>               <span class="hl-comment"># Mở rộng áp dụng cho toàn bộ học phần chuyên ngành tại VNU-HUS</span>
    ├── <span class="hl-folder">01_NhapMonCongNgheSo_AI/</span>       <span class="hl-comment"># Tiền tố số (01, 02...) cố định thứ tự ưu tiên học kỳ</span>
    ├── <span class="hl-folder">02_KhiTuongVatLy/</span>
    └── <span class="hl-folder">03_CoHocChatLong/</span></div>

        <div class="callout">
          <div class="callout-title">🧠 Phân tích chuyên sâu: Lý do thiết kế &amp; Cơ chế hoạt động của hệ thống tệp (File System)</div>
          <ul style="margin-bottom:0">
            <li><strong>Tại sao đặt tên chuẩn <code>PascalCase</code> không dấu &amp; không khoảng trắng (<code>ThucHanh_VanMaiKhanhHung</code>, <code>GhiChuQuanTrong.txt</code>)?</strong> Trong lập trình khoa học khí tượng (Python, Fortran, GrADS, Linux Server chạy mô hình WRF), đường dẫn chứa dấu tiếng Việt hoặc khoảng trắng rất dễ gây lỗi đứt gãy tham số dòng lệnh (CLI parsing error) hoặc lỗi mã hóa ký tự Unicode khi nén/đồng bộ đám mây. Viết liền hoa chữ cái đầu mỗi từ giúp mắt người đọc tách từ cực nhanh mà vẫn an toàn 100% với mọi hệ điều hành.</li>
            <li><strong>Bản chất kỹ thuật trên phân vùng NTFS giữa <code>Copy (Ctrl+C)</code> và <code>Move (Ctrl+X)</code>:</strong> Khi sao chép (Bước 8), hệ điều hành cấp phát vùng cụm nhớ vật lý mới (<em>clusters</em>) làm nhân đôi dung lượng lưu trữ — phù hợp để tạo bản sao lưu dự phòng. Ngược lại, khi di chuyển tệp trong cùng ổ đĩa <code>D:</code> (Bước 9), NTFS chỉ cập nhật lại <em>con trỏ đường dẫn trong bảng Master File Table (MFT)</em> gần như tức thời mà không phải ghi lại dữ liệu vật lý, vừa tiết kiệm ổ cứng vừa chống trùng lặp phiên bản.</li>
            <li><strong>Quản trị rủi ro giữa <code>Delete</code> và <code>Shift + Delete</code>:</strong> Thao tác <code>Delete</code> (Bước 10) thực chất là gắn cờ ẩn và chuyển siêu dữ liệu tệp vào vùng cách ly <code>$Recycle.Bin</code> kèm đường dẫn gốc, cho phép <code>Restore</code> (Bước 12) cứu nguy tức thì khi xóa nhầm tài liệu quan trọng. Trong khi đó, <code>Shift + Delete</code> (Bước 11) hủy trực tiếp liên kết chỉ mục khỏi MFT để thu hồi dung lượng ngay lập tức — chỉ nên áp dụng có kiểm soát đối với tệp tạm/tệp rác chắc chắn không còn giá trị.</li>
          </ul>
        </div>
      `,

      part3ProductEvidenceHtml: `
        <h2>🏆 3. Sản Phẩm Cuối Cùng & Minh Chứng Đính Kèm</h2>
        <div class="callout emerald">
          <div class="callout-title">✅ Kết quả đầu ra hoàn thiện</div>
          <p style="margin-bottom:0">Hoàn thành chính xác 100% chuỗi 12 bước quản trị không gian thư mục <code>D:\\ThucHanh_VanMaiKhanhHung\\TaiLieu</code>; bảo toàn đúng tệp mục tiêu <code>GhiChuQuanTrong.txt</code> sau quy trình kiểm thử xóa–khôi phục và loại bỏ triệt để tệp nháp <code>DiChuyen.txt</code> khỏi bộ nhớ.</p>
        </div>

        <h3>Bộ sưu tập ảnh chụp màn hình minh chứng thực tế (12 mốc thao tác tiêu biểu từ báo cáo gốc)</h3>
        <p><em>Nhấp vào bất kỳ ảnh chụp màn hình nào để phóng to xem rõ đường dẫn thanh địa chỉ và hộp thoại hệ thống:</em></p>
        <div class="gallery-grid">
          <div class="evidence-item" onclick="openLightbox('assets/images/bai1_img01_735x459.png', 'Bước 1: Nhấn tổ hợp phím Windows + E khởi động nhanh trình quản lý File Explorer')">
            <img src="assets/images/bai1_img01_735x459.png" alt="Bước 1 mở File Explorer" />
            <div class="evidence-caption">Bước 1: Mở nhanh File Explorer bằng tổ hợp <code>Win + E</code></div>
          </div>
          <div class="evidence-item" onclick="openLightbox('assets/images/bai1_img02_776x487.png', 'Bước 2: Chọn This PC và truy cập phân vùng dữ liệu độc lập DATA (D:)')">
            <img src="assets/images/bai1_img02_776x487.png" alt="Bước 2 chọn ổ D" />
            <div class="evidence-caption">Bước 2: Phân tách lưu trữ trên phân vùng <code>DATA (D:)</code></div>
          </div>
          <div class="evidence-item" onclick="openLightbox('assets/images/bai1_img05_857x536.png', 'Bước 3 & 4: Khởi tạo thành công thư mục chuẩn định danh ThucHanh_VanMaiKhanhHung trên ổ D:')">
            <img src="assets/images/bai1_img05_857x536.png" alt="Bước 3 tạo thư mục gốc" />
            <div class="evidence-caption">Bước 3–4: Tạo thư mục gốc <code>ThucHanh_VanMaiKhanhHung</code></div>
          </div>
          <div class="evidence-item" onclick="openLightbox('assets/images/bai1_img08_834x519.png', 'Bước 5: Khởi tạo tệp văn bản GhiChu.txt bên trong thư mục thực hành')">
            <img src="assets/images/bai1_img08_834x519.png" alt="Bước 5 tạo GhiChu.txt" />
            <div class="evidence-caption">Bước 5: Khởi tạo tệp văn bản ban đầu <code>GhiChu.txt</code></div>
          </div>
          <div class="evidence-item" onclick="openLightbox('assets/images/bai1_img10_829x518.png', 'Bước 6: Đổi tên tệp (Rename) sang định danh rõ mức độ ưu tiên GhiChuQuanTrong.txt')">
            <img src="assets/images/bai1_img10_829x518.png" alt="Bước 6 đổi tên tệp" />
            <div class="evidence-caption">Bước 6: Chuẩn hóa tên tệp thành <code>GhiChuQuanTrong.txt</code></div>
          </div>
          <div class="evidence-item" onclick="openLightbox('assets/images/bai1_img12_844x527.png', 'Bước 7: Thiết lập cấu trúc phân cấp với thư mục con TaiLieu')">
            <img src="assets/images/bai1_img12_844x527.png" alt="Bước 7 tạo thư mục con TaiLieu" />
            <div class="evidence-caption">Bước 7: Tạo thư mục phân cấp con <code>TaiLieu</code></div>
          </div>
          <div class="evidence-item" onclick="openLightbox('assets/images/bai1_img15_840x525.png', 'Bước 8: Sao chép (Ctrl + C -> Ctrl + V) bản sao GhiChuQuanTrong.txt vào thư mục TaiLieu')">
            <img src="assets/images/bai1_img15_840x525.png" alt="Bước 8 sao chép tệp" />
            <div class="evidence-caption">Bước 8: Nhân bản tệp vào <code>TaiLieu</code> bằng <code>Ctrl+C / Ctrl+V</code></div>
          </div>
          <div class="evidence-item" onclick="openLightbox('assets/images/bai1_img19_863x540.png', 'Bước 9.1 & 9.2: Tạo tệp DiChuyen.txt và thực hiện lệnh cắt (Ctrl + X)')">
            <img src="assets/images/bai1_img19_863x540.png" alt="Bước 9.2 cắt tệp DiChuyen.txt" />
            <div class="evidence-caption">Bước 9.1–9.2: Tạo và cắt (<code>Ctrl+X</code>) tệp <code>DiChuyen.txt</code></div>
          </div>
          <div class="evidence-item" onclick="openLightbox('assets/images/bai1_img22_777x486.png', 'Bước 9.3: Dán vào TaiLieu – tệp DiChuyen.txt đã rời hẳn khỏi thư mục gốc')">
            <img src="assets/images/bai1_img22_777x486.png" alt="Bước 9.3 hoàn tất di chuyển" />
            <div class="evidence-caption">Bước 9.3: Tệp gốc biến mất khỏi thư mục cũ sau khi Move</div>
          </div>
          <div class="evidence-item" onclick="openLightbox('assets/images/bai1_img25_672x420.png', 'Bước 10: Xóa mềm GhiChuQuanTrong.txt – tệp được lưu giữ an toàn trong Recycle Bin')">
            <img src="assets/images/bai1_img25_672x420.png" alt="Bước 10 xóa vào Recycle Bin" />
            <div class="evidence-caption">Bước 10: Xóa tạm (<code>Delete</code>) chuyển tệp vào Thùng rác</div>
          </div>
          <div class="evidence-item" onclick="openLightbox('assets/images/bai1_img26_840x525.png', 'Bước 11: Nhấn Shift + Delete hiện cảnh báo xóa vĩnh viễn tệp DiChuyen.txt không qua Recycle Bin')">
            <img src="assets/images/bai1_img26_840x525.png" alt="Bước 11 xóa vĩnh viễn Shift Delete" />
            <div class="evidence-caption">Bước 11: Cảnh báo xóa vĩnh viễn <code>Shift + Delete</code></div>
          </div>
          <div class="evidence-item" onclick="openLightbox('assets/images/bai1_img32_738x462.png', 'Bước 12: Chọn Restore trong Recycle Bin – tệp GhiChuQuanTrong.txt quay trở lại đúng thư mục TaiLieu')">
            <img src="assets/images/bai1_img32_738x462.png" alt="Bước 12 khôi phục tệp thành công" />
            <div class="evidence-caption">Bước 12: Khôi phục (<code>Restore</code>) tệp về đúng <code>TaiLieu</code></div>
          </div>
        </div>
      `
    },

    // ========================================================================
    // BÀI 2: TÌM KIẾM & ĐÁNH GIÁ THÔNG TIN HỌC THUẬT
    // ========================================================================
    {
      id: "bai-2",
      num: "Bài 02",
      shortTitle: "Tìm kiếm & Đánh giá Thông tin Học thuật",
      title: "Chiến Lược Tìm Kiếm Nâng Cao & Thẩm Định Học Liệu Khí Tượng",
      subtitle: "Chủ đề nghiên cứu: “Đánh giá xu hướng bão mạnh ở miền Trung Việt Nam từ năm 1980 và ảnh hưởng đến các đặc trưng khí tượng”.",
      categoryLabel: "Tra cứu & đánh giá nguồn tin",
      themeClass: "theme-teal",
      coverImage: "assets/images/bai2_typhoon_central_vn.jpg",
      pdfFile: "assets/docs/Bai2_TimKiemDanhGiaHocThuat_25002713.pdf",
      pdfName: "Bai2_TimKiemDanhGiaHocThuat_25002713.pdf (303 KB • 8 trang)",
      tags: ["6 Toán tử Tìm kiếm", "Mô hình T-C-P-D-U & CRAAP", "14 Nguồn Học Thuật", "Trích dẫn Harvard", "Bão Miền Trung"],
      summary: "Phối hợp 6 toán tử truy vấn nâng cao khai thác 14 nguồn khoa học uy tín (SOLA, Springer, AMS, MDPI, VNU-EES, WMO, Tổng cục KTTV); chấm điểm độ tin cậy thang 25 đối sánh CRAAP và phân tích phản biện khoảng trống nghiên cứu.",

      part1ObjectiveHtml: `
        <h2>🎯 1. Mục Tiêu Bài Tập</h2>
        <div class="project-banner-visual" onclick="openLightbox('assets/images/bai2_typhoon_central_vn.jpg', 'Minh họa mô phỏng vệ tinh bão nhiệt đới tiến vào bờ biển miền Trung Việt Nam')">
          <img src="assets/images/bai2_typhoon_central_vn.jpg" alt="Minh họa bão miền Trung Việt Nam" />
        </div>
        <p>Thực hiện tổng quan học liệu chuyên ngành Khí tượng cho đề tài <strong>“Đánh giá xu hướng bão mạnh (từ cấp 10 trở lên theo phân loại Việt Nam) ảnh hưởng đến miền Trung từ năm 1980 đến nay và tác động lên các đặc trưng khí tượng (lượng mưa, phân bố mưa, gió mạnh và khả năng dự báo)”</strong>, bài tập hướng tới 3 mục tiêu cốt lõi:</p>
        <ul>
          <li><strong>Xác lập phạm vi &amp; câu hỏi nghiên cứu chặt chẽ:</strong> Giới hạn không gian tại dải ven biển Bắc – Nam Trung Bộ (đối chiếu với miền Bắc và miền Nam), chuỗi thời gian kỷ nguyên vệ tinh đồng nhất <code>1980 – nay</code> (ưu tiên công bố mới <code>2019–2025</code>), tập trung trả lời 3 câu hỏi về <em>xu hướng biến đổi mưa bão</em>, <em>vai trò chi phối của ENSO/hướng đổ bộ/SST</em> và <em>năng lực dự báo cực đoan của mô hình số trị WRF, ECMWF-IFS</em>.</li>
          <li><strong>Làm chủ kỹ thuật truy vấn nâng cao:</strong> Vận dụng linh hoạt trên 4 toán tử tìm kiếm học thuật để lọc chính xác công trình bình duyệt quốc tế, sách chuyên khảo và báo cáo kỹ thuật, loại bỏ hoàn toàn nhiễu tin tức báo chí kinh tế – xã hội.</li>
          <li><strong>Xây dựng quy trình thẩm định nguồn tin định lượng:</strong> Thiết lập thang đo độ tin cậy đa tiêu chí 25 điểm kết hợp chuẩn trích dẫn khoa học <strong>Harvard</strong> nhằm phân tầng giá trị sử dụng và phát hiện khoảng trống nghiên cứu.</li>
        </ul>
      `,

      part2ProcessAnalysisHtml: `
        <h2>🔎 2. Tóm Tắt Quá Trình Thực Hiện & Phân Tích Chuyên Sâu</h2>
        <h3>2.1. Chiến lược truy vấn đa cơ sở dữ liệu với 6 Toán tử tìm kiếm nâng cao</h3>
        <p>Để xử lý tính thách thức của chủ đề (sự không đồng nhất giữa các bộ số liệu quỹ đạo bão <em>JMA, JTWC, Việt Nam</em> và nhiễu dao động tự nhiên ENSO che lấp tín hiệu biến đổi khí hậu), tôi triển khai chiến lược tìm kiếm trên 5 tầng dữ liệu (Google Scholar, Springer, MDPI, AMS, J-STAGE, tạp chí ĐHQGHN &amp; VAST, cổng WMO và Tổng cục KTTV) bằng cách phối hợp <strong>6 toán tử tìm kiếm nâng cao</strong>:</p>

        <div class="mono-box"><span class="hl-comment"># Toán tử 1 & 2 & 3: Ngoặc kép "..." (khớp cụm chính xác) + OR (đồng nghĩa) + AND (giao tập chuyên môn)</span>
(<span class="hl-op">"tropical cyclone"</span> <span class="hl-op">OR</span> <span class="hl-op">"typhoon"</span>) <span class="hl-op">AND</span> (<span class="hl-op">"Central Vietnam"</span> <span class="hl-op">OR</span> <span class="hl-op">"Indochina Peninsula"</span>) <span class="hl-op">AND</span> <span class="hl-op">"TC-induced rainfall"</span>

<span class="hl-comment"># Toán tử 4: Dấu trừ - (loại bỏ triệt để tài liệu thiệt hại kinh tế - xã hội ngoài phạm vi khí tượng vật lý)</span>
<span class="hl-op">"tropical cyclone trend Vietnam"</span> <span class="hl-op">AND</span> <span class="hl-op">"ENSO"</span> <span class="hl-op">-"economic damage"</span> <span class="hl-op">-tourism</span> <span class="hl-op">-agriculture</span>

<span class="hl-comment"># Toán tử 5 & 6: site: (giới hạn tên miền tổ chức khí tượng uy tín) + filetype:pdf (thu thập báo cáo gốc)</span>
<span class="hl-op">site:vnmha.gov.vn</span> <span class="hl-op">"báo cáo tổng kết công tác dự báo, cảnh báo thiên tai"</span> <span class="hl-op">filetype:pdf</span>
<span class="hl-op">site:wmo.int</span> <span class="hl-op">"Guidelines on ensemble prediction systems"</span> <span class="hl-op">filetype:pdf</span>

<span class="hl-comment"># Truy vấn đối sánh mô hình dự báo mưa cực đoan & tài liệu thống kê tiếng Việt</span>
<span class="hl-op">"extreme rainfall forecast"</span> <span class="hl-op">AND</span> (<span class="hl-op">"WRF"</span> <span class="hl-op">OR</span> <span class="hl-op">"ECMWF"</span>) <span class="hl-op">AND</span> <span class="hl-op">"Vietnam"</span>
<span class="hl-op">"bão mạnh miền Trung"</span> <span class="hl-op">OR</span> <span class="hl-op">"thống kê khí hậu"</span> <span class="hl-op">AND</span> <span class="hl-op">"xu hướng"</span> <span class="hl-op">-thiệt hại</span></div>

        <h3>2.2. Quy trình đánh giá độ tin cậy T-C-P-D-U (Thang 25 điểm) đối sánh mô hình CRAAP</h3>
        <p>Sau khi lọc sơ bộ được <strong>14 tài liệu</strong> (8 bài báo bình duyệt, 1 kỷ yếu hội nghị quốc tế EGU, 3 sách chuyên khảo, 2 nguồn mở chính phủ/tổ chức quốc tế), tôi đánh giá từng nguồn trên thang 1–5 điểm ở 5 chiều đo, tương ứng chặt chẽ với chuẩn quốc tế <strong>CRAAP</strong>:</p>
        <ul>
          <li><strong>(T) Tác giả ↔ <em>Authority</em> (1–5đ):</strong> Chuyên môn khí tượng học và uy tín cơ quan nghiên cứu (Trường ĐH KHTN – ĐHQGHN, Viện Scripps Hoa Kỳ, GIST Hàn Quốc, WMO).</li>
          <li><strong>(C) Cơ quan xuất bản ↔ <em>Accuracy &amp; Peer-Review</em> (1–5đ):</strong> Chuẩn phản biện kín của tạp chí quốc tế (AMS <em>Monthly Weather Review</em>, <em>SOLA</em> Nhật Bản, Springer, MDPI) hoặc thẩm quyền pháp lý nhà nước.</li>
          <li><strong>(P) Phương pháp nghiên cứu ↔ <em>Relevance &amp; Purpose</em> (1–5đ):</strong> Độ dài chuỗi trạm quan trắc/dữ liệu vệ tinh TRMM–GSMaP (20–40 năm), tính minh bạch của mô hình và mức gắn kết trực tiếp với bão miền Trung.</li>
          <li><strong>(D) Trích dẫn ↔ <em>Academic Impact</em> (1–5đ):</strong> Mức độ được cộng đồng khoa học kế thừa và kiểm chứng chéo.</li>
          <li><strong>(U) Tính cập nhật ↔ <em>Currency</em> (1–5đ):</strong> Năm công bố và độ mới của chuỗi số liệu khí hậu (đặc biệt giai đoạn sau năm 2000 đến 2025).</li>
        </ul>

        <div class="callout amber">
          <div class="callout-title">🧠 Phân tích phản biện học thuật: Giải mã điểm mâu thuẫn &amp; Khoảng trống nghiên cứu</div>
          <ul style="margin-bottom:0">
            <li><strong>Tổng hợp quy luật vật lý:</strong> Các nguồn đạt mức <em>Rất cao (22–23/25đ)</em> chỉ ra bão đóng góp <strong>25%–27% lượng mưa năm</strong> ở ven biển miền Trung với đỉnh tháng 10–11 (<em>Nguyen-Thi et al., 2012; Ho, Wang &amp; Yoon, 2024</em>). Pha <strong>La Niña</strong> làm tăng mưa bão mạnh hơn El Niño, song <strong>hướng đổ bộ</strong> tương tác địa hình mới là biến số chi phối cấu trúc tâm mưa mạnh hơn cả pha ENSO (<em>Vu et al., 2025</em>). Trong dự báo nghiệp vụ, ECMWF-IFS và hạ quy mô WRF đạt kỹ năng cao nhất tại miền Trung nhưng vẫn tồn tại sai số hệ thống ở ngưỡng mưa cực đoan (<em>Duc et al., 2025</em>).</li>
            <li><strong>Phản biện điểm mâu thuẫn giữa hai nguồn tin:</strong> Tóm tắt hội nghị EGU của <em>Ho &amp; Yoon (2023)</em> (16/25đ – Khá) cho rằng xu hướng tăng mưa do bão chỉ có ý nghĩa ở miền Bắc, còn miền Trung không rõ rệt; trái lại, bài báo bình duyệt đầy đủ của <em>Ho, Wang &amp; Yoon (2024)</em> trên Springer (22/25đ – Rất cao) khẳng định xu hướng tăng trên toàn Việt Nam do SST, độ ẩm khả giáng và gió Tây tăng mạnh sau năm 2000. Điều này chứng minh giá trị sống còn của thẩm định nguồn tin: <em>bài báo bình duyệt hoàn chỉnh luôn có trọng số bằng chứng cao hơn báo cáo tóm tắt hội nghị, và mọi kết luận khí hậu phải xét kỹ cách phân ranh giới vùng</em>.</li>
            <li><strong>Nhận diện khoảng trống nghiên cứu (Research Gap):</strong> Đa số công trình mới tập trung vào <em>mưa do bão</em>, chưa có nghiên cứu chuyên biệt tách riêng <strong>xu hướng cường độ bão mạnh (≥ cấp 10) tại miền Trung xuyên suốt chuỗi 1980–nay</strong> — mở ra hướng đề xuất dùng chuỗi quỹ đạo JMA/JTWC kết hợp kiểm định xu hướng phi tham số <strong>Mann–Kendall</strong> (<em>Phan Văn Tân, 2003</em>).</li>
          </ul>
        </div>
      `,

      part3ProductEvidenceHtml: `
        <h2>🏆 3. Sản Phẩm Cuối Cùng & Minh Chứng Đính Kèm</h2>
        <h3>3.1. Biểu đồ trực quan hóa xếp hạng độ tin cậy nhóm nguồn trụ cột</h3>
        <div style="background:var(--bg-body);border:1px solid var(--border-light);border-radius:14px;padding:18px 22px;margin-bottom:20px">
          <div class="score-bar-row"><strong>1. Pham-Thanh et al. (2020) [SOLA]</strong><div class="score-bar-track"><div class="score-bar-fill very-high" style="width:92%"></div></div><span><strong>23/25</strong></span></div>
          <div class="score-bar-row"><strong>2. Vu et al. (2025) [VNU-EES]</strong><div class="score-bar-track"><div class="score-bar-fill very-high" style="width:88%"></div></div><span><strong>22/25</strong></span></div>
          <div class="score-bar-row"><strong>3. Ho, Wang &amp; Yoon (2024) [Springer]</strong><div class="score-bar-track"><div class="score-bar-fill very-high" style="width:88%"></div></div><span><strong>22/25</strong></span></div>
          <div class="score-bar-row"><strong>4. Ghazvinian et al. (2024) [AMS]</strong><div class="score-bar-track"><div class="score-bar-fill very-high" style="width:88%"></div></div><span><strong>22/25</strong></span></div>
          <div class="score-bar-row"><strong>5. Nguyen-Thi et al. (2012) [SOLA]</strong><div class="score-bar-track"><div class="score-bar-fill" style="width:84%"></div></div><span><strong>21/25</strong></span></div>
          <div class="score-bar-row"><strong>6. Ha et al. (2024) &amp; Duc et al. (2025)</strong><div class="score-bar-track"><div class="score-bar-fill" style="width:84%"></div></div><span><strong>21/25</strong></span></div>
          <div class="score-bar-row"><strong>7. WMO (2012) &amp; Tổng cục KTTV (2024)</strong><div class="score-bar-track"><div class="score-bar-fill" style="width:78%"></div></div><span><strong>19–21</strong></span></div>
          <div class="score-bar-row" style="margin-bottom:0"><strong>8. Sách nền tảng &amp; Kỷ yếu EGU (5 nguồn)</strong><div class="score-bar-track"><div class="score-bar-fill" style="width:68%"></div></div><span><strong>16–18</strong></span></div>
        </div>

        <h3>3.2. Bảng tổng hợp chấm điểm &amp; đánh giá chi tiết 14 nguồn tài liệu học thuật</h3>
        <div class="table-wrap">
          <table class="academic-table">
            <thead>
              <tr>
                <th>Hạng</th>
                <th>Tài liệu &amp; Nguồn xuất bản</th>
                <th>T</th><th>C</th><th>P</th><th>D</th><th>U</th>
                <th>Tổng</th>
                <th>Mức &amp; Nhận xét cốt lõi</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>01</strong></td>
                <td><strong>Pham-Thanh et al. (2020)</strong> – <em>SOLA (Hội Khí tượng Nhật Bản)</em></td>
                <td>5</td><td>5</td><td>5</td><td>4</td><td>4</td>
                <td><strong>23</strong></td>
                <td><strong>Rất cao:</strong> Chuỗi thống kê 40 năm (1979–2019) chuẩn mực; dừng ở 2019.</td>
              </tr>
              <tr>
                <td><strong>02</strong></td>
                <td><strong>Vu et al. (2025)</strong> – <em>VNU Journal of Science: EES</em></td>
                <td>5</td><td>4</td><td>5</td><td>3</td><td>5</td>
                <td><strong>22</strong></td>
                <td><strong>Rất cao:</strong> Phân tích vệ tinh TRMM 3B42 cho 63 cơn bão theo ENSO &amp; hướng đổ bộ.</td>
              </tr>
              <tr>
                <td><strong>03</strong></td>
                <td><strong>Ho, Wang &amp; Yoon (2024)</strong> – <em>Theoretical and Applied Climatology (Springer)</em></td>
                <td>4</td><td>5</td><td>5</td><td>3</td><td>5</td>
                <td><strong>22</strong></td>
                <td><strong>Rất cao:</strong> Giải thích rõ cơ chế vật lý SST, hơi nước &amp; gió Tây 1979–2021.</td>
              </tr>
              <tr>
                <td><strong>04</strong></td>
                <td><strong>Ghazvinian et al. (2024)</strong> – <em>Monthly Weather Review (AMS)</em></td>
                <td>5</td><td>5</td><td>4</td><td>3</td><td>5</td>
                <td><strong>22</strong></td>
                <td><strong>Rất cao:</strong> Học sâu hậu xử lý dự báo tổ hợp 200 thành phần mưa cực đoan.</td>
              </tr>
              <tr>
                <td><strong>05</strong></td>
                <td><strong>Nguyen-Thi et al. (2012)</strong> – <em>SOLA</em></td>
                <td>5</td><td>5</td><td>4</td><td>5</td><td>2</td>
                <td><strong>21</strong></td>
                <td><strong>Cao:</strong> Công trình nền tảng xác lập đỉnh mưa bão tháng 10–11 miền Trung.</td>
              </tr>
              <tr>
                <td><strong>06</strong></td>
                <td><strong>Ha et al. (2024)</strong> – <em>Vietnam Journal of Earth Sciences (VAST)</em></td>
                <td>4</td><td>4</td><td>5</td><td>3</td><td>5</td>
                <td><strong>21</strong></td>
                <td><strong>Cao:</strong> Dùng 169 trạm mặt đất kiểm định dữ liệu mưa bão vệ tinh TRMM &amp; GSMaP.</td>
              </tr>
              <tr>
                <td><strong>07</strong></td>
                <td><strong>Duc et al. (2025)</strong> – <em>Atmosphere (MDPI)</em></td>
                <td>4</td><td>4</td><td>5</td><td>3</td><td>5</td>
                <td><strong>21</strong></td>
                <td><strong>Cao:</strong> Kiểm định nghiệp vụ mô hình ECMWF-IFS và WRF giai đoạn 2019–2025.</td>
              </tr>
              <tr>
                <td><strong>08</strong></td>
                <td><strong>WMO (2012)</strong> – <em>Guidelines WMO-No. 1091 (Geneva)</em></td>
                <td>5</td><td>5</td><td>3</td><td>5</td><td>3</td>
                <td><strong>21</strong></td>
                <td><strong>Cao:</strong> Khuôn khổ kỹ thuật chuẩn toàn cầu về hệ thống dự báo tổ hợp.</td>
              </tr>
              <tr>
                <td><strong>09</strong></td>
                <td><strong>Tổng cục KTTV (2024)</strong> – <em>Báo cáo tổng kết thiên tai KTTV 2023</em></td>
                <td>4</td><td>5</td><td>3</td><td>2</td><td>5</td>
                <td><strong>19</strong></td>
                <td><strong>Cao:</strong> Số liệu thiên tai chính thống nhà nước; phạm vi theo từng năm.</td>
              </tr>
              <tr>
                <td><strong>10</strong></td>
                <td><strong>Phan Văn Tân (2003)</strong> – <em>Các phương pháp thống kê trong khí hậu (NXB ĐHQGHN)</em></td>
                <td>5</td><td>4</td><td>4</td><td>4</td><td>1</td>
                <td><strong>18</strong></td>
                <td><strong>Khá:</strong> Nền tảng toán thống kê &amp; kiểm định xu hướng Mann–Kendall.</td>
              </tr>
              <tr>
                <td><strong>11</strong></td>
                <td><strong>Nguyễn Đức Ngữ / Đinh Văn Ưu (1998)</strong> – <em>Bão và phòng chống bão</em></td>
                <td>5</td><td>4</td><td>3</td><td>4</td><td>1</td>
                <td><strong>17</strong></td>
                <td><strong>Khá:</strong> Lý thuyết cấu trúc bão cổ điển; thiếu chuỗi số liệu hiện đại.</td>
              </tr>
              <tr>
                <td><strong>12</strong></td>
                <td><strong>Trần Công Minh (2004)</strong> – <em>Khí hậu và tài nguyên khí hậu Việt Nam</em></td>
                <td>5</td><td>4</td><td>3</td><td>4</td><td>1</td>
                <td><strong>17</strong></td>
                <td><strong>Khá:</strong> Cơ sở phân vùng khí hậu và chế độ mưa bão Việt Nam.</td>
              </tr>
              <tr>
                <td><strong>13</strong></td>
                <td><strong>Nguyen, Nguyen &amp; Nguyen (2023)</strong> – <em>VNU-EES (Hồ Tả Trạch 2020)</em></td>
                <td>3</td><td>4</td><td>3</td><td>2</td><td>4</td>
                <td><strong>16</strong></td>
                <td><strong>Khá:</strong> Mô phỏng WRF mưa lũ thực tế tháng 10/2020 ở Huế; phạm vi 1 lưu vực.</td>
              </tr>
              <tr>
                <td><strong>14</strong></td>
                <td><strong>Ho &amp; Yoon (2023)</strong> – <em>Kỷ yếu EGU General Assembly (Vienna)</em></td>
                <td>3</td><td>3</td><td>4</td><td>2</td><td>4</td>
                <td><strong>16</strong></td>
                <td><strong>Khá:</strong> Báo cáo tóm tắt hội nghị chưa bình duyệt đầy đủ, chỉ dùng đối chiếu phụ.</td>
              </tr>
            </tbody>
          </table>
        </div>
      `
    },

    // ========================================================================
    // BÀI 3: VIẾT PROMPT HIỆU QUẢ CHO TÁC VỤ HỌC TẬP
    // ========================================================================
    {
      id: "bai-3",
      num: "Bài 03",
      shortTitle: "Viết Prompt Hiệu quả cho Học tập (MJO)",
      title: "Thiết Kế Prompt Engineering Chuyên Sâu & Giải Mã Cơ Chế LLM",
      subtitle: "Thực nghiệm 9 phiên bản câu lệnh (Cơ bản – Cải tiến – Nâng cao) trên 3 tác vụ nghiên cứu Dao động Madden–Julian (MJO) ngành Khí tượng.",
      categoryLabel: "Kỹ thuật viết Prompt",
      themeClass: "theme-violet",
      coverImage: "assets/images/bai3_img11_2040x1110.png",
      pdfFile: "assets/docs/Bai3_VietPromptHieuQua_MJO_25002713.pdf",
      pdfName: "Bai3_VietPromptHieuQua_MJO_25002713.pdf (4.11 MB • 18 trang • 19 ảnh chụp)",
      tags: ["Role Framing", "Chain-of-Thought", "Few-shot Learning", "Cơ chế Transformer LLM", "Thang Bloom"],
      summary: "Xây dựng mô hình PROMPT = ROLE + PROCESS + STRUCTURE + OBJECTIVE + EXAMPLE; so sánh trực quan 2 cột Trước/Sau cho 3 tác vụ MJO kèm phân tích sâu cơ chế Self-Attention và Autoregressive của mô hình ngôn ngữ lớn.",

      part1ObjectiveHtml: `
        <h2>🎯 1. Mục Tiêu Bài Tập</h2>
        <p>Chuyển dịch thói quen tương tác với AI từ “hỏi đáp ngẫu nhiên” sang “điều phối quy trình tạo tri thức có kiểm soát” thông qua 3 tác vụ học tập cốt lõi hàng ngày của sinh viên ngành <strong>Khí tượng và Khí hậu học</strong>:</p>
        <ul>
          <li><strong>Tác vụ 1 (Đọc &amp; Tóm tắt bài báo quốc tế):</strong> Tóm tắt học thuật bài báo <em>“Modulation of Daily Rainfall in Southern Vietnam by the Madden–Julian Oscillation and Convectively Coupled Equatorial Waves”</em> (van der Linden, Phan Văn Tân và cs., <em>Journal of Climate</em>, 2016) sao cho giữ trọn bộ dữ liệu trạm, lưới APHRODITE, phương pháp lọc phổ sóng và vai trò địa hình Trường Sơn.</li>
          <li><strong>Tác vụ 2 (Giải thích khái niệm động lực trừu tượng):</strong> Giải thích toàn diện <em>Dao động Madden–Julian (MJO)</em> cho sinh viên năm nhất vừa đảm bảo độ chuẩn xác vật lý (<code>OLR</code>, <code>8 pha RMM</code>, gió 850/200 hPa) vừa trực quan, dễ nhớ bằng ẩn dụ sư phạm.</li>
          <li><strong>Tác vụ 3 (Tự thiết kế đề ôn tập chuẩn khảo thí):</strong> Tạo bộ <strong>40 câu hỏi trắc nghiệm A, B, C, D</strong> về MJO kèm đáp án và lời giải tuân thủ nghiêm ngặt ma trận nhận thức Bloom (40% Nhận biết – 30% Thông hiểu – 20% Vận dụng – 10% Vận dụng cao).</li>
        </ul>
      `,

      part2ProcessAnalysisHtml: `
        <h2>🧬 2. Tóm Tắt Quá Trình Thực Hiện & Phân Tích Chuyên Sâu</h2>
        <h3>2.1. Khung kỹ thuật Prompt Engineering 5 thành tố đúc kết từ thực nghiệm</h3>
        <p>Để đảm bảo tính khách quan khoa học, cả <strong>9 kịch bản Prompt</strong> (3 tác vụ × 3 phiên bản) đều được chạy trên các phiên hội thoại ChatGPT mới hoàn toàn để tránh hiện tượng nhiễm chéo ngữ cảnh (<em>context contamination</em>). Từ thực nghiệm, tôi tổng hợp khung công thức chuẩn:</p>
        <div class="mono-box"><span class="hl-op">PROMPT HIỆU QUẢ</span> = <span class="hl-folder">ROLE</span> (Định vị vai trò chuyên gia) + <span class="hl-folder">PROCESS</span> (Chia bước tư duy Step-by-step) + <span class="hl-folder">STRUCTURE</span> (Khuôn mẫu đầu ra Output Schema) + <span class="hl-folder">OBJECTIVE</span> (Đối tượng đọc &amp; mục tiêu học tập) + <span class="hl-folder">EXAMPLE</span> (Ví dụ mẫu Few-shot)</div>

        <h3>2.2. Bố cục so sánh trực quan 2 cột (Trước / Sau) trên 3 tác vụ Khí tượng</h3>
        <p>Chọn từng tab tác vụ để đối chiếu trực tiếp câu lệnh và chất lượng đầu ra của AI <em>(Khi xuất PDF, hệ thống tự động mở đầy đủ cả 3 tác vụ)</em>:</p>

        <div class="task-tabs">
          <button class="task-tab-btn active" onclick="switchTaskTab(event, 'mjo-task-1')">Tác vụ 1: Tóm tắt bài báo khoa học</button>
          <button class="task-tab-btn" onclick="switchTaskTab(event, 'mjo-task-2')">Tác vụ 2: Giải thích khái niệm MJO</button>
          <button class="task-tab-btn" onclick="switchTaskTab(event, 'mjo-task-3')">Tác vụ 3: Tạo 40 câu trắc nghiệm Bloom</button>
        </div>

        <div id="mjo-task-1" class="task-tab-panel active">
          <div class="compare-grid">
            <div class="compare-col before">
              <span class="compare-badge">❌ Trước: Prompt Ban Đầu (Cơ bản)</span>
              <div class="prompt-quote">“Hãy tóm tắt tài liệu sau: Modulation of Daily Rainfall in Southern Vietnam by the Madden–Julian Oscillation and Convectively Coupled Equatorial Waves”</div>
              <p style="font-size:13.8px;margin-bottom:0"><strong>Kết quả từ AI:</strong> Tóm tắt cực ngắn và chung chung dựa trên suy đoán từ nhan đề. <strong>Thiếu hoàn toàn</strong> thông số 62 trạm đo mưa (1979–2011), bộ lưới APHRODITE 0.25°, phương pháp lọc phổ sóng Wheeler–Kiladis, thám không vô tuyến Tân Sơn Nhất và sự phân hóa vùng mưa giữa Nam Trung Bộ với Nam Bộ.</p>
            </div>
            <div class="compare-col after">
              <span class="compare-badge">✅ Sau: Prompt Nâng Cao (5 Thành tố)</span>
              <div class="prompt-quote">• <strong>Role:</strong> Chuyên gia Nghiên cứu Khí tượng nhiệt đới &amp; động lực học sóng xích đạo Đông Nam Á.
• <strong>Few-shot:</strong> Mẫu tóm tắt chuẩn 4 mục của nghiên cứu Lim et al. (2017) về Cold Surges &amp; MJO.
• <strong>Step-by-step (5 bước) &amp; Schema:</strong> (1) Bối cảnh nam 16°B mùa mưa tháng 5–10 → (2) Bộ dữ liệu 62 trạm, APHRODITE, OLR, radiosonde Tân Sơn Nhất → (3) Phân hóa không gian qua dãy Trường Sơn → (4) Giao thoa đa sóng &amp; đứt gió thẳng đứng → (5) Ý nghĩa dự báo hạn nội mùa.</div>
              <p style="font-size:13.8px;margin-bottom:0"><strong>Kết quả vượt trội từ AI:</strong> Xuất bản báo cáo 5 mục chuẩn mực; bóc tách rõ địa hình <strong>dãy Trường Sơn</strong> khiến sóng Rossby xích đạo (ER) gây mưa cực đại ở Nam Trung Bộ (12°–16°B) còn sóng Kelvin giới hạn ở Nam Bộ (&lt;12°B); làm sáng tỏ dữ liệu thám không Tân Sơn Nhất về việc MJO làm dày đới gió mùa Tây Nam lên tới mực 500 hPa.</p>
            </div>
          </div>
        </div>

        <div id="mjo-task-2" class="task-tab-panel">
          <div class="compare-grid">
            <div class="compare-col before">
              <span class="compare-badge">❌ Trước: Prompt Ban Đầu &amp; Cải Tiến</span>
              <div class="prompt-quote">• Ban đầu: “Hãy giải thích về khái niệm: Madden–Julian Oscillation (MJO).”
• Cải tiến: “Với góc nhìn của chuyên gia Khí tượng Thủy văn bạn hãy giải thích chi tiết về MJO.”</div>
              <p style="font-size:13.8px;margin-bottom:0"><strong>Kết quả từ AI:</strong> Bản cơ bản quá sơ sài (bỏ sót bức xạ sóng dài đi ra <code>OLR</code> và chỉ số <code>RMM</code>). Bản cải tiến lại nghiêng hẳn về hàn lâm nặng nề (cấu trúc lưỡng cực <em>baroclinic</em> 850/200 hPa, nghiệm sóng Gill) khiến sinh viên năm nhất rất khó hình dung.</p>
            </div>
            <div class="compare-col after">
              <span class="compare-badge">✅ Sau: Prompt Nâng Cao (Audience + Few-shot Ẩn dụ)</span>
              <div class="prompt-quote">• <strong>Role &amp; Objective:</strong> Nhà giáo dục Khoa học giảng cho <em>sinh viên năm nhất ngành Khí tượng</em>.
• <strong>Few-shot:</strong> Mẫu giải thích Gió Phơn bằng ẩn dụ “miếng bọt biển đẫm nước bị vắt khô khi vượt tường núi cao”.
• <strong>Process 5 bước &amp; Schema:</strong> Nguồn gốc tên gọi (1971, chu kỳ 30–60 ngày di chuyển Tây→Đông khác ENSO) → Trạng thái bình thường → Bảng so sánh Pha ướt (OLR âm) &amp; Pha khô (OLR dương) → Ẩn dụ trực quan → Hệ quả thời tiết Việt Nam.</div>
              <p style="font-size:13.8px;margin-bottom:0"><strong>Kết quả vượt trội từ AI:</strong> Lập bảng đối chiếu rõ nét 2 pha theo OLR và dòng khí, kết hợp ẩn dụ xuất sắc <strong>“Đoàn tàu hai toa chạy chậm dọc xích đạo: Toa Máy phun mưa (Pha ướt) và Toa Máy hút ẩm (Pha khô)”</strong>, giải thích trọn vẹn mưa lũ miền Trung khi gặp Không khí lạnh và <em>hạn Bà Chằn</em> Nam Bộ.</p>
            </div>
          </div>
        </div>

        <div id="mjo-task-3" class="task-tab-panel">
          <div class="compare-grid">
            <div class="compare-col before">
              <span class="compare-badge">❌ Trước: Prompt Ban Đầu &amp; Cải Tiến</span>
              <div class="prompt-quote">• Ban đầu: “Hãy tạo bộ câu hỏi ôn tập về chủ đề: Madden–Julian Oscillation (MJO).”
• Cải tiến: “...tạo 40 câu hỏi ôn tập sao cho có 40% nhận biết, 30% thông hiểu, 20% vận dụng và 10% vận dụng cao.”</div>
              <p style="font-size:13.8px;margin-bottom:0"><strong>Kết quả từ AI:</strong> Bản ban đầu chỉ sinh 12 câu hỏi lý thuyết tự do không đáp án. Bản cải tiến chia đúng tỷ lệ <code>16 – 12 – 8 – 4</code> nhưng vì không khóa định dạng nên AI chỉ liệt kê 40 câu hỏi tự luận bỏ trống, <strong>thiếu hẳn 4 phương án A, B, C, D và không có lời giải</strong>.</p>
            </div>
            <div class="compare-col after">
              <span class="compare-badge">✅ Sau: Prompt Nâng Cao (Ma trận + Kiểm duyệt cuối)</span>
              <div class="prompt-quote">• <strong>Role:</strong> Chuyên gia Khảo thí Giáo dục &amp; Giáo sư Khí hậu học.
• <strong>Few-shot:</strong> Cung cấp 4 câu trắc nghiệm mẫu đại diện 4 bậc nhận thức Bloom.
• <strong>Quy trình 4 bước có kiểm tra:</strong> Bước 1 Lập ma trận 5 mảng kiến thức → Bước 2 Phân bổ 16-12-8-4 → Bước 3 Soạn chuẩn khung <code>Câu [STT] - [Mức]: ... / A, B, C, D / Đáp án + Giải thích</code> → Bước 4 Đếm kiểm duyệt đủ 40 câu và duy nhất 1 đáp án đúng.</div>
              <p style="font-size:13.8px;margin-bottom:0"><strong>Kết quả vượt trội từ AI:</strong> Xuất đầy đủ Bảng ma trận đề và trọn vẹn <strong>40 câu trắc nghiệm 4 lựa chọn A, B, C, D</strong> kèm lời giải vật lý; tích hợp bài toán thực tế đọc biểu đồ pha RMM (biên độ 2.2 ở Pha 4) và tính vận tốc truyền sóng (~5,1 m/s) trên giản đồ Hovmöller.</p>
            </div>
          </div>
        </div>

        <h3>2.3. Phân tích chuyên sâu cơ chế hoạt động của AI (LLM) — Giải thích bản chất sự vượt trội</h3>
        <p>Các Mô hình Ngôn ngữ Lớn (LLM) vận hành theo kiến trúc <strong>Transformer sinh tự hồi quy (Autoregressive Next-Token Prediction)</strong>: ở mỗi bước, mô hình tính phân phối xác suất của từ tiếp theo dựa trên cơ chế chú ý chéo toàn bộ ngữ cảnh đứng trước. Prompt nâng cao tạo ra bước nhảy vọt chất lượng nhờ tác động trực tiếp vào 3 cơ chế toán học của LLM:</p>
        <div class="callout">
          <div class="callout-title">1. Định vị không gian vector ngữ nghĩa qua Self-Attention (Role &amp; Audience Conditioning)</div>
          <p style="margin-bottom:0">Khi câu lệnh thiếu vai trò, trọng số <em>Self-Attention</em> phân tán trên toàn bộ kho ngữ liệu Internet đại chúng (entropy cao), dẫn tới câu trả lời trung bình, hời hợt. Khi gắn nhãn <strong>Role = “Chuyên gia Khí tượng nhiệt đới / Chuyên gia khảo thí Bloom”</strong> và <strong>Audience = “Sinh viên năm nhất”</strong>, các vector nhúng (<em>token embeddings</em>) kích hoạt chính xác cụm nơ-ron chuyên ngành khí quyển (<code>OLR</code>, <code>Wheeler–Kiladis filtering</code>, <code>wind shear</code>, <code>Hovmöller diagram</code>) đồng thời điều chỉnh độ phức tạp diễn đạt vừa khớp trình độ người đọc.</p>
        </div>
        <div class="callout emerald">
          <div class="callout-title">2. Mở rộng bộ nhớ suy luận trung gian nhờ Chain-of-Thought (Step-by-step Decomposition)</div>
          <p style="margin-bottom:0">Do mỗi token sinh ra chỉ tiêu tốn một lượng phép tính tiến (<em>forward pass</em>) cố định, LLM rất dễ bỏ sót ý hoặc đếm sai tỷ lệ khi phải giải bài toán lớn trong một bước nhảy tắt. Việc chia nhỏ quy trình thành <strong>4–5 bước tuần tự</strong> buộc mô hình sinh ra các “token lập kế hoạch” (như <em>Bảng ma trận phân bổ 16–12–8–4</em>) ngay trên cửa sổ ngữ cảnh; chính các token này trở thành mỏ neo điều khiển chính xác quá trình sinh 40 câu hỏi phía sau và bước tự kiểm duyệt cuối bài.</p>
        </div>
        <div class="callout amber">
          <div class="callout-title">3. Cơ chế Học trong ngữ cảnh (Few-shot In-Context Learning) &amp; Ràng buộc Output Schema</div>
          <p style="margin-bottom:0">Các đầu chú ý quy nạp (<em>Induction Heads</em>) trong mạng Transformer có khả năng nhận diện mẫu hình cấu trúc cực mạnh từ ví dụ cụ thể. Chỉ cần 1 ví dụ mẫu (tóm tắt bài Lim 2017, ẩn dụ Gió Phơn, hoặc 4 câu mẫu Bloom) kèm khuôn mẫu <strong>Output Schema</strong> tường minh, không gian định dạng đầu ra bị khóa chặt, triệt tiêu hoàn toàn lỗi sinh câu hỏi tự luận thiếu đáp án.</p>
        </div>
      `,

      part3ProductEvidenceHtml: `
        <h2>🏆 3. Sản Phẩm Cuối Cùng & Minh Chứng Đính Kèm</h2>
        <h3>3.1. Bảng tổng hợp đối chiếu kết quả thực nghiệm 9 phiên bản Prompt</h3>
        <div class="table-wrap">
          <table class="academic-table">
            <thead>
              <tr>
                <th>Tác vụ học tập</th>
                <th>Đầu ra Prompt Cơ bản</th>
                <th>Đầu ra Prompt Cải tiến</th>
                <th>Đầu ra Prompt Nâng cao</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1. Tóm tắt bài báo</strong><br/><em>(van der Linden, Phan Văn Tân et al., 2016)</em></td>
                <td>Ngắn, suy đoán chung từ tiêu đề; thiếu số liệu 62 trạm, APHRODITE và lọc phổ sóng.</td>
                <td>Nêu đúng bộ dữ liệu &amp; lọc phổ Wheeler–Kiladis; bố cục tự chia chưa cân đối.</td>
                <td>Chuẩn 5 mục báo cáo khoa học; chỉ rõ vai trò Trường Sơn phân hóa sóng ER (12°–16°B) &amp; Kelvin (&lt;12°B) cùng thám không Tân Sơn Nhất.</td>
              </tr>
              <tr>
                <td><strong>2. Giải thích khái niệm MJO</strong></td>
                <td>Đúng chu kỳ 30–60 ngày nhưng thiếu OLR, chỉ số RMM và cấu trúc hoàn lưu.</td>
                <td>Chuyên môn sâu (850/200 hPa, sóng Gill) nhưng khô khan, quá tải với SV năm nhất.</td>
                <td>Bảng so sánh Pha ướt – Pha khô chuẩn OLR kết hợp ẩn dụ “Đoàn tàu 2 toa phun mưa &amp; hút ẩm” gắn sát lũ miền Trung, hạn Bà Chằn.</td>
              </tr>
              <tr>
                <td><strong>3. Bộ 40 câu hỏi ôn tập MJO</strong></td>
                <td>Chỉ sinh 12 câu tự luận học thuộc lòng, không có đáp án.</td>
                <td>Đủ 40 câu theo tỷ lệ 16–12–8–4 nhưng ở dạng tự luận, thiếu A/B/C/D và lời giải.</td>
                <td>Đầy đủ Ma trận đề + 40 câu trắc nghiệm A, B, C, D kèm đáp án đúng, giải thích ngắn gọn và bài toán đọc RMM / Hovmöller.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>3.2. Bộ ảnh chụp màn hình minh chứng đối chứng trực tiếp trên ChatGPT</h3>
        <div class="gallery-grid two-col">
          <div class="evidence-item" onclick="openLightbox('assets/images/bai3_img01_2040x1040.png', 'Tác vụ 1 [Trước] – Kết quả Prompt cơ bản: chung chung, bỏ sót toàn bộ thông số trạm mưa & phương pháp lọc sóng')">
            <img src="assets/images/bai3_img01_2040x1040.png" alt="Tác vụ 1 Trước" />
            <div class="evidence-caption">Hình 3.1: [Tác vụ 1 - Trước] Prompt cơ bản tóm tắt sơ lược từ tiêu đề</div>
          </div>
          <div class="evidence-item" onclick="openLightbox('assets/images/bai3_img05_2040x1090.png', 'Tác vụ 1 [Sau] – Kết quả Prompt nâng cao: Trích xuất chính xác 62 trạm khí tượng, lưới APHRODITE 0.25° và lọc phổ Wheeler-Kiladis')">
            <img src="assets/images/bai3_img05_2040x1090.png" alt="Tác vụ 1 Sau phần 1" />
            <div class="evidence-caption">Hình 3.2: [Tác vụ 1 - Sau] Prompt nâng cao nêu chuẩn xác dữ liệu &amp; phương pháp</div>
          </div>
          <div class="evidence-item" onclick="openLightbox('assets/images/bai3_img06_2040x1120.png', 'Tác vụ 1 [Sau] – Phân tích sự phân hóa không gian qua dãy Trường Sơn và số liệu thám không Tân Sơn Nhất')">
            <img src="assets/images/bai3_img06_2040x1120.png" alt="Tác vụ 1 Sau phần 2" />
            <div class="evidence-caption">Hình 3.3: [Tác vụ 1 - Sau] Phân hóa mưa qua Trường Sơn &amp; độ sâu gió mùa Tây Nam</div>
          </div>
          <div class="evidence-item" onclick="openLightbox('assets/images/bai3_img11_2040x1110.png', 'Tác vụ 2 [Sau] – Bảng đối chiếu 2 pha OLR và ẩn dụ Đoàn tàu 2 toa Máy phun mưa & Máy hút ẩm')">
            <img src="assets/images/bai3_img11_2040x1110.png" alt="Tác vụ 2 Sau" />
            <div class="evidence-caption">Hình 3.4: [Tác vụ 2 - Sau] Bảng đối chiếu 2 pha &amp; ẩn dụ “Đoàn tàu 2 toa”</div>
          </div>
          <div class="evidence-item" onclick="openLightbox('assets/images/bai3_img13_2040x1070.png', 'Tác vụ 3 [Cải tiến] – Chia đúng tỷ lệ nhưng thiếu Output Schema nên AI chỉ viết câu hỏi tự luận không có A, B, C, D')">
            <img src="assets/images/bai3_img13_2040x1070.png" alt="Tác vụ 3 Cải tiến" />
            <div class="evidence-caption">Hình 3.5: [Tác vụ 3 - Cải tiến] Lỗi chỉ sinh câu hỏi tự luận thiếu phương án A/B/C/D</div>
          </div>
          <div class="evidence-item" onclick="openLightbox('assets/images/bai3_img15_2040x1000.png', 'Tác vụ 3 [Sau] – Prompt nâng cao tự động lập Ma trận kiến thức & Bảng phân bổ 16-12-8-4 trước khi soạn đề')">
            <img src="assets/images/bai3_img15_2040x1000.png" alt="Tác vụ 3 Sau Ma trận" />
            <div class="evidence-caption">Hình 3.6: [Tác vụ 3 - Sau] Bước 1 &amp; 2 tự động lập Ma trận đề 40 câu chuẩn Bloom</div>
          </div>
          <div class="evidence-item" onclick="openLightbox('assets/images/bai3_img16_2040x1110.png', 'Tác vụ 3 [Sau] – Các câu trắc nghiệm Mức 1 Nhận biết có đủ A, B, C, D, đáp án đúng và lời giải thích')">
            <img src="assets/images/bai3_img16_2040x1110.png" alt="Tác vụ 3 Sau Nhận biết" />
            <div class="evidence-caption">Hình 3.7: [Tác vụ 3 - Sau] Hệ thống câu trắc nghiệm hoàn chỉnh kèm giải thích</div>
          </div>
          <div class="evidence-item" onclick="openLightbox('assets/images/bai3_img19_2040x1230.png', 'Tác vụ 3 [Sau] – Các câu Vận dụng & Vận dụng cao giải quyết tình huống dự báo RMM Pha 4 và giản đồ Hovmöller')">
            <img src="assets/images/bai3_img19_2040x1230.png" alt="Tác vụ 3 Sau Vận dụng cao" />
            <div class="evidence-caption">Hình 3.8: [Tác vụ 3 - Sau] Câu hỏi Vận dụng đọc chỉ số RMM &amp; giản đồ Hovmöller</div>
          </div>
        </div>
      `
    },

    // ========================================================================
    // BÀI 4: SỬ DỤNG CÔNG CỤ HỢP TÁC TRỰC TUYẾN CHO DỰ ÁN NHÓM
    // ========================================================================
    {
      id: "bai-4",
      num: "Bài 04",
      shortTitle: "Hợp tác Trực tuyến cho Dự án Nhóm",
      title: "Điều Phối Dự Án Nhóm Bằng Hệ Sinh Thái Cộng Tác Trực Tuyến Đa Nền Tảng",
      subtitle: "Vai trò Nhóm trưởng dự án: “Chuyển đổi số trong quản lý đô thị thông minh: Giải pháp tích hợp dữ liệu thời tiết và cảnh báo sớm thiên tai tại Hà Nội”.",
      categoryLabel: "Hợp tác nhóm trực tuyến",
      themeClass: "theme-amber",
      coverImage: "assets/images/bai4_img01_649x434.jpg",
      pdfFile: "assets/docs/Bai4_HopTacTrucTuyenDuAnNhom_25002713.pdf",
      pdfName: "Bai4_HopTacTrucTuyenDuAnNhom_25002713.pdf (1.06 MB • 7 trang • 14 ảnh chụp)",
      tags: ["Trello Kanban", "Google Docs Co-authoring", "Google Drive RBAC", "Discord & Zalo", "Single Source of Truth"],
      summary: "Đảm nhiệm vai trò Nhóm trưởng thiết kế quy trình cộng tác số khép kín trên 5 nền tảng (Trello, Google Docs, Google Drive, Discord, Zalo); tích hợp Kanban, nhãn màu, Checklist WBS, phân quyền đám mây và giải quyết 3 điểm nghẽn làm việc nhóm.",

      part1ObjectiveHtml: `
        <h2>🎯 1. Mục Tiêu Bài Tập</h2>
        <p>Đảm nhận vai trò <strong>Nhóm trưởng</strong> điều phối dự án nghiên cứu liên ngành <strong>“Chuyển đổi số trong quản lý đô thị thông minh: Giải pháp tích hợp dữ liệu thời tiết và cảnh báo sớm thiên tai tại Hà Nội”</strong> (cùng các hoạt động cộng tác thuyết trình chuyên đề Vệ tinh khí tượng), nhiệm vụ đặt ra 3 mục tiêu cốt lõi:</p>
        <ul>
          <li><strong>Xây dựng không gian quản trị dự án trực quan:</strong> Thiết lập và vận hành bảng công việc <strong>Kanban trên Trello</strong> chuẩn hóa định danh thành viên (<code>25002713 - Văn Mai Khánh Hưng</code>), tích hợp hệ thống nhãn màu (<em>Labels</em>), danh sách kiểm tra (<em>Checklist</em>), hạn chót (<em>Deadline</em>) và kết nối trực tiếp kho lưu trữ đám mây.</li>
          <li><strong>Tối ưu hóa cộng tác học thuật thời gian thực:</strong> Phối hợp đồng bộ <strong>Google Docs</strong> (soạn thảo đồng thời, <em>Comment</em> phản biện chéo, <em>Version History</em>), <strong>Google Drive</strong> (cây thư mục đa cấp, phân quyền <em>Editor/Viewer</em>) cùng hệ thống giao tiếp phân luồng <strong>Discord &amp; Zalo</strong>.</li>
          <li><strong>Phân tích phản biện &amp; chuẩn hóa quy trình nhóm:</strong> Nhận diện sâu các xung đột thực tế trong cộng tác từ xa (trôi tin nhắn đa kênh, “hộp đen tiến độ”, xung đột phiên bản tệp) và thiết lập giải pháp quản trị bền vững.</li>
        </ul>
      `,

      part2ProcessAnalysisHtml: `
        <h2>🤝 2. Tóm Tắt Quá Trình Thực Hiện & Phân Tích Chuyên Sâu</h2>
        <h3>2.1. Kiến trúc tích hợp 5 công cụ hợp tác trực tuyến và các tính năng nâng cao</h3>
        <p>Thay vì sử dụng rời rạc từng phần mềm, tôi thiết kế một <strong>luồng làm việc số liên thông (Integrated Digital Workflow)</strong>, trong đó mỗi công cụ đảm nhận một tầng chức năng chuyên biệt và liên kết chặt với nhau:</p>
        <div class="table-wrap">
          <table class="academic-table">
            <thead>
              <tr>
                <th>Nền tảng công cụ</th>
                <th>Tính năng nâng cao đã tích hợp</th>
                <th>Tần suất &amp; Hiệu quả vận hành thực tế trong nhóm</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1. Trello<br/>(Quản trị Dự án)</strong></td>
                <td>Mô hình <strong>Kanban 5 cột</strong> (<code>Link ggdrive</code>, <code>Cần Làm</code>, <code>Ngày mai</code>, <code>Deadline</code>, <code>đã xong</code>); gắn <strong>Labels màu</strong>, <strong>Due Date</strong>, <strong>Checklist</strong> chia nhỏ đầu việc và nhúng thẻ liên kết trực tiếp tới thư mục Google Drive chung.</td>
                <td>100% nhiệm vụ có mô tả rõ ràng; cập nhật tiến độ đều đặn <strong>4 lần/tuần</strong>; giúp Nhóm trưởng nắm bắt toàn cục dự án trong chưa đầy 1 phút mỗi ngày.</td>
              </tr>
              <tr>
                <td><strong>2. Google Docs<br/>(Đồng soạn thảo)</strong></td>
                <td><strong>Real-time Co-authoring</strong> (soạn thảo đồng thời), chế độ <strong>Nhận xét (Comment)</strong>, <strong>Đề xuất (Suggesting Mode)</strong> và kiểm soát <strong>Lịch sử phiên bản (Version History)</strong>.</td>
                <td>Trực tiếp biên soạn mô hình tích hợp dữ liệu khí tượng; xóa bỏ hoàn toàn “thời gian chết” chờ ghép file Word thủ công; phản biện chéo và chuẩn hóa trích dẫn minh bạch.</td>
              </tr>
              <tr>
                <td><strong>3. Google Drive<br/>(Lưu trữ &amp; Phân quyền)</strong></td>
                <td>Cấu trúc thư mục đa cấp theo hạng mục; chuẩn hóa 100% định danh <code>[STT]_[Tên hạng mục]_[Họ và tên]</code>; phân quyền theo vai trò <strong>RBAC (Owner / Editor / Viewer)</strong>.</td>
                <td>Ví dụ thực tế: <code>4_Mo_hinh_du_lieu_thoi_tiet_va_Goi_mo_Van_Mai_Khanh_Hung</code> — cấp quyền <em>Editor</em> cho người phụ trách và <em>Viewer</em> cho thành viên khác để chống xóa/ghi đè nhầm.</td>
              </tr>
              <tr>
                <td><strong>4. Discord &amp; Zalo<br/>(Giao tiếp Đa kênh)</strong></td>
                <td>Server Discord tách riêng <strong>Text Channels</strong> theo chủ đề và <strong>Voice Channel + Screen Share</strong> độ trễ thấp; nhóm Zalo bình chọn (Poll), thông báo khẩn và <strong>Ghim tin nhắn (Pin)</strong>.</td>
                <td>Họp trực tuyến rà soát trực tiếp bảng biểu trên màn hình chia sẻ; duy trì <strong>&gt;10 lượt tương tác hỗ trợ học thuật/tuần</strong> qua Zalo.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>2.2. Phân tích chuyên sâu 3 thách thức quản trị nhóm trực tuyến &amp; 3 giải pháp tối ưu hóa quy trình</h3>
        <div class="callout">
          <div class="callout-title">1. Giải quyết “Phân mảnh dữ liệu &amp; Trôi thông tin đa kênh” bằng nguyên lý Single Source of Truth (SSOT)</div>
          <p style="margin-bottom:0"><strong>Vấn đề:</strong> Khi trao đổi cường độ cao trên Zalo và Discord, các chốt chặn quan trọng về thuật toán cảnh báo thiên tai hoặc link tài liệu dễ bị tin nhắn trò chuyện hàng ngày đẩy trôi mất. <br/><strong>Giải pháp tối ưu:</strong> Quy hoạch cứng chức năng kênh (<em>Zalo chỉ dùng đôn đốc khẩn; Discord tách kênh học thuật riêng; bắt buộc Pin Message cho mọi quyết định</em>) và thiết lập kỷ luật <strong>Đồng bộ ngược về Trello</strong>: ngay khi chốt phương án trên chat, người phụ trách phải cập nhật ngay đường dẫn và kết luận vào mục <em>Description</em> của thẻ Trello tương ứng, biến Trello thành <strong>“Nguồn sự thật duy nhất” (Single Source of Truth)</strong>.</p>
        </div>

        <div class="callout emerald">
          <div class="callout-title">2. Xóa bỏ hiện tượng “Hộp đen công việc” (Black-box Progress) bằng cấu trúc phân rã WBS trên Checklist</div>
          <p style="margin-bottom:0"><strong>Vấn đề:</strong> Một thẻ nhiệm vụ lớn (như <em>“Xây dựng mô hình cơ sở dữ liệu thời tiết tích hợp”</em>) nằm cố định ở cột <code>Đang làm</code> suốt cả tuần khiến cả nhóm không biết thực tế đã hoàn thành 15% hay 85% cho tới sát giờ nộp bài. <br/><strong>Giải pháp tối ưu:</strong> Áp dụng kỹ thuật <strong>Work Breakdown Structure (WBS)</strong> ngay trong thẻ Trello bằng tính năng <em>Checklist</em> (chia thành 4 mốc nhỏ: <em>Thu thập chuỗi dữ liệu thời tiết → Thiết kế sơ đồ thực thể → Tích hợp API cảnh báo → Viết đánh giá</em>) kèm hạn chót trung gian và tích chọn ít nhất 3–4 lần/tuần để hiển thị thanh <code>% hoàn thành</code> ngay ngoài mặt bảng Kanban.</p>
        </div>

        <div class="callout amber">
          <div class="callout-title">3. Ngăn chặn “Xung đột phiên bản &amp; Ghi đè dữ liệu đám mây” bằng Quy ước số &amp; Phân quyền tối thiểu</div>
          <p style="margin-bottom:0"><strong>Vấn đề:</strong> Nhiều thành viên tải tệp tên tự phát (<code>bai_lam_final</code>, <code>sua_lan_2</code>) hoặc sửa trực tiếp làm mất dữ liệu gốc của nhau. <br/><strong>Giải pháp tối ưu:</strong> Áp dụng <strong>“Quy ước làm việc số”</strong> ngay từ ngày đầu khởi động dự án: bắt buộc cấu trúc tên <code>[STT]_[Tên hạng mục]_[Họ và tên]</code> (có thư mục lưu bản gốc), áp dụng nguyên tắc phân quyền tối thiểu (chỉ cấp <em>Editor</em> cho đúng chủ sở hữu hạng mục, các thành viên phản biện dùng quyền <em>Viewer/Commenter</em> và chế độ <em>Suggesting Mode</em> kết hợp <em>Version History</em> trên Google Docs).</p>
        </div>
      `,

      part3ProductEvidenceHtml: `
        <h2>🏆 3. Sản Phẩm Cuối Cùng & Minh Chứng Đính Kèm</h2>
        <div class="callout emerald">
          <div class="callout-title">✅ Kết quả cộng tác hoàn thiện</div>
          <p style="margin-bottom:0">Vận hành trơn tru toàn bộ tiến độ dự án nhóm <em>“Đô thị thông minh &amp; Cảnh báo sớm thiên tai tại Hà Nội”</em> đúng hạn 100% trên bảng Kanban Trello, hoàn thành bản thảo báo cáo đồng soạn thảo chuẩn trích dẫn Harvard trên Google Docs và kho học liệu phân quyền chuẩn mực trên Google Drive.</p>
        </div>

        <h3>Trọn bộ 14 ảnh chụp màn hình minh chứng quá trình hợp tác trực tuyến (Hình 1 → Hình 14 từ báo cáo gốc)</h3>
        <p><em>Nhấp vào từng ảnh chụp để phóng to kiểm tra chi tiết thẻ Trello, lịch sử nhận xét Google Docs, cuộc họp Discord/Zalo và bảng phân quyền Google Drive:</em></p>
        <div class="gallery-grid">
          <div class="evidence-item" onclick="openLightbox('assets/images/bai4_img01_649x434.jpg', 'Hình 1 (Trello): Kiểm tra bảng Kanban Đô Thị Thông Minh, cột Link ggdrive và nhận nhiệm vụ ngày 08/11/2026')">
            <img src="assets/images/bai4_img01_649x434.jpg" alt="Hình 1 Trello nhận nhiệm vụ" />
            <div class="evidence-caption">Hình 4.1: Bảng Kanban Trello &amp; nhận nhiệm vụ (08/11/2026)</div>
          </div>
          <div class="evidence-item" onclick="openLightbox('assets/images/bai4_img02_693x408.png', 'Hình 2 (Trello): Cập nhật dịch chuyển thẻ tiến độ công việc ngày 09/11/2026')">
            <img src="assets/images/bai4_img02_693x408.png" alt="Hình 2 Trello cập nhật 09/11" />
            <div class="evidence-caption">Hình 4.2: Cập nhật tiến độ thẻ Kanban ngày 09/11/2026</div>
          </div>
          <div class="evidence-item" onclick="openLightbox('assets/images/bai4_img03_641x382.jpg', 'Hình 3 (Trello): Cập nhật trạng thái hoàn thành các hạng mục nghiên cứu ngày 10/11/2026')">
            <img src="assets/images/bai4_img03_641x382.jpg" alt="Hình 3 Trello cập nhật 10/11" />
            <div class="evidence-caption">Hình 4.3: Theo dõi dịch chuyển cột tiến độ ngày 10/11/2026</div>
          </div>
          <div class="evidence-item" onclick="openLightbox('assets/images/bai4_img04_663x396.png', 'Hình 4 (Trello): Hoàn thành toàn bộ 5 thẻ nhiệm vụ sang cột Đã xong')">
            <img src="assets/images/bai4_img04_663x396.png" alt="Hình 4 Trello hoàn thành" />
            <div class="evidence-caption">Hình 4.4: Hoàn thành 100% thẻ nhiệm vụ sang cột “Đã xong”</div>
          </div>
          <div class="evidence-item" onclick="openLightbox('assets/images/bai4_img05_1110x626.png', 'Hình 5 (Trello): Chi tiết bên trong thẻ nhiệm vụ với Nhãn màu, Hạn chót (Hoàn tất), Mô tả yêu cầu và Nhật ký hoạt động')">
            <img src="assets/images/bai4_img05_1110x626.png" alt="Hình 5 chi tiết thẻ Trello" />
            <div class="evidence-caption">Hình 4.5: Chi tiết thẻ nhiệm vụ (Labels, Deadline, Mô tả &amp; Log)</div>
          </div>
          <div class="evidence-item" onclick="openLightbox('assets/images/bai4_img06_641x361.jpg', 'Hình 6 (Google Docs): Bảng phân công nhiệm vụ & đề cương chi tiết kèm Lịch sử phiên bản (Version History)')">
            <img src="assets/images/bai4_img06_641x361.jpg" alt="Hình 6 Google Docs Version History" />
            <div class="evidence-caption">Hình 4.6: Đồng soạn thảo &amp; Lịch sử phiên bản trên Google Docs</div>
          </div>
          <div class="evidence-item" onclick="openLightbox('assets/images/bai4_img07_1110x629.jpg', 'Hình 7 (Google Docs): Trực tiếp biên soạn và hiệu chỉnh nội dung chuyên môn khí tượng trên tài liệu chung')">
            <img src="assets/images/bai4_img07_1110x629.jpg" alt="Hình 7 chỉnh sửa Google Docs" />
            <div class="evidence-caption">Hình 4.7: Biên soạn trực tiếp nội dung chuyên môn trên Docs</div>
          </div>
          <div class="evidence-item" onclick="openLightbox('assets/images/bai4_img08_642x456.png', 'Hình 8 (Google Docs): Sử dụng tính năng Nhận xét (Comment) để phản biện chéo và nhắc chuẩn hóa đơn vị/trích dẫn')">
            <img src="assets/images/bai4_img08_642x456.png" alt="Hình 8 Comment phản biện Google Docs" />
            <div class="evidence-caption">Hình 4.8: Góp ý phản biện chéo &amp; trích dẫn bằng Comment</div>
          </div>
          <div class="evidence-item" onclick="openLightbox('assets/images/bai4_img09_621x351.jpg', 'Hình 9 (Discord): Họp trực tuyến Voice Channel kết hợp Chia sẻ màn hình (Screen Share) rà soát báo cáo giải pháp tích hợp dữ liệu thời tiết')">
            <img src="assets/images/bai4_img09_621x351.jpg" alt="Hình 9 họp trực tuyến Discord" />
            <div class="evidence-caption">Hình 4.9: Họp Voice &amp; Screen Share duyệt báo cáo qua Discord</div>
          </div>
          <div class="evidence-item" onclick="openLightbox('assets/images/bai4_img10_640x361.png', 'Hình 10 (Discord): Tổ chức các kênh thảo luận chuyên biệt và lưu trữ tài liệu tham khảo trên Server nhóm')">
            <img src="assets/images/bai4_img10_640x361.png" alt="Hình 10 phân kênh Discord" />
            <div class="evidence-caption">Hình 4.10: Phân kênh thảo luận học thuật chuyên biệt trên Discord</div>
          </div>
          <div class="evidence-item" onclick="openLightbox('assets/images/bai4_img11_621x519.png', 'Hình 11 (Zalo): Nhóm trưởng thông báo chốt chủ đề từ kết quả bình chọn và đôn đốc mốc hạn nộp đề cương')">
            <img src="assets/images/bai4_img11_621x519.png" alt="Hình 11 điều phối nhóm Zalo" />
            <div class="evidence-caption">Hình 4.11: Điều phối kế hoạch &amp; đôn đốc deadline qua Zalo</div>
          </div>
          <div class="evidence-item" onclick="openLightbox('assets/images/bai4_img12_621x618.png', 'Hình 12 (Zalo): Hỗ trợ thành viên chia sẻ tài liệu Khí tượng vật lý, chuẩn hóa phần kết luận và link thiết kế Canva')">
            <img src="assets/images/bai4_img12_621x618.png" alt="Hình 12 hỗ trợ tài liệu Zalo" />
            <div class="evidence-caption">Hình 4.12: Hỗ trợ chuẩn hóa tài liệu &amp; đồng bộ link trên Zalo</div>
          </div>
          <div class="evidence-item" onclick="openLightbox('assets/images/bai4_img13_621x463.jpg', 'Hình 13 (Google Drive): Tổ chức cây thư mục dự án và đặt tên chuẩn [STT]_[Tên hạng mục]_[Họ và tên]')">
            <img src="assets/images/bai4_img13_621x463.jpg" alt="Hình 13 cây thư mục Google Drive" />
            <div class="evidence-caption">Hình 4.13: Chuẩn hóa thư mục <code>[STT]_[Hạng mục]_[Họ tên]</code></div>
          </div>
          <div class="evidence-item" onclick="openLightbox('assets/images/bai4_img14_621x463.jpg', 'Hình 14 (Google Drive): Thiết lập phân quyền truy cập chi tiết Chủ sở hữu, Người chỉnh sửa (Editor) và Người xem (Viewer)')">
            <img src="assets/images/bai4_img14_621x463.jpg" alt="Hình 14 phân quyền Google Drive" />
            <div class="evidence-caption">Hình 4.14: Phân quyền bảo mật <code>Editor</code> / <code>Viewer</code> trên Drive</div>
          </div>
        </div>
      `
    },

    // ========================================================================
    // BÀI 5: SÁNG TẠO NỘI DUNG SỐ VỚI AI
    // ========================================================================
    {
      id: "bai-5",
      num: "Bài 05",
      shortTitle: "Sáng tạo Nội dung Số với AI Tạo sinh",
      title: "Sản Xuất Infographic Cảnh Báo Thời Tiết Cực Đoan Với Đa Công Cụ AI",
      subtitle: "Dự án: Thiết kế Infographic “An toàn trong Thời tiết Cực đoan tại Đô thị” phối hợp Google Gemini × DALL-E 3 × Canva AI.",
      categoryLabel: "Sáng tạo nội dung số",
      themeClass: "theme-coral",
      coverImage: "assets/images/bai5_img03_1281x728.jpg",
      pdfFile: "assets/docs/Bai5_AISangTaoNoiDungSo_Infographic_25002713.pdf",
      pdfName: "Bai5_AISangTaoNoiDungSo_Infographic_25002713.pdf (774 KB • 7 trang • 9 ảnh chụp)",
      tags: ["Google Gemini", "DALL-E 3 Style-Locking", "Canva Magic Design", "Human-in-the-Loop (60%)", "Infographic Khí tượng"],
      summary: "Xây dựng chuỗi sản xuất đa mô hình AI rút ngắn thời gian từ 6–8 giờ xuống 2,5 giờ; kiểm soát 60% giá trị cốt lõi qua hiệu đính quy chuẩn nắng nóng KTTV Việt Nam (37–39°C / >39°C), quy tắc sét 30/30 và tái thiết kế lưới Typography tiếng Việt.",

      part1ObjectiveHtml: `
        <h2>🎯 1. Mục Tiêu Bài Tập</h2>
        <p>Trong bối cảnh biến đổi khí hậu làm gia tăng nắng nóng gay gắt, dông sét và ngập úng đô thị tại Việt Nam, các bản tin khí tượng thuần chữ thường khó ghi nhớ nhanh khi xảy ra tình huống khẩn cấp. Dự án thực hành đặt ra 3 mục tiêu cụ thể:</p>
        <ul>
          <li><strong>Về sản phẩm truyền thông số:</strong> Thiết kế hoàn chỉnh một <strong>Infographic truyền thông khoa học khổ dọc (<code>1080 × 2700 px</code>)</strong> với chủ đề <em>“Cẩm nang 3 phút: An toàn trong Thời tiết Cực đoan tại Đô thị (Ngập lụt – Sét &amp; Giông bão – Nắng nóng gay gắt)”</em> dành cho sinh viên và cư dân trẻ (18–35 tuổi).</li>
          <li><strong>Về kỹ thuật phối hợp đa công cụ AI:</strong> Khai thác thế mạnh bổ trợ của 3 nhóm mô hình AI tạo sinh khác nhau: <strong>Google Gemini</strong> (tư duy cấu trúc văn bản), <strong>DALL-E 3</strong> (minh họa đồ họa <em>Flat Vector</em>) và <strong>Canva AI</strong> (<em>Magic Design, Magic Eraser, Background Remover</em>).</li>
          <li><strong>Về kiểm soát con người (Human-in-the-Loop) &amp; đạo đức sáng tạo:</strong> Chứng minh vai trò biên tập chủ đạo của con người (&gt;50% giá trị sản phẩm) trong kiểm chứng thông số khí tượng bản địa, xử lý lỗi thị giác/ngôn ngữ của AI và minh bạch bản quyền.</li>
        </ul>
      `,

      part2ProcessAnalysisHtml: `
        <h2>🎨 2. Tóm Tắt Quá Trình Thực Hiện & Phân Tích Chuyên Sâu</h2>
        <h3>2.1. Quy trình sản xuất 4 giai đoạn phối hợp đa công cụ AI &amp; Biên tập viên con người</h3>
        <ol>
          <li><strong>Giai đoạn 1 – Kiến tạo khung thông điệp &amp; Hiệu đính quy chuẩn KTTV (Google Gemini):</strong> Áp dụng cấu trúc prompt <em>Role – Context – Task – Constraints</em> yêu cầu tiêu đề &lt;12 từ, mỗi hiện tượng gồm đúng 3 hành động nên làm và 1 lưu ý tránh (≤15 từ/ý). Khi kiểm định chuyên môn, tôi phát hiện <strong>Gemini áp ngưỡng nắng nóng quốc tế chung chung (35°C)</strong>, chưa phân biệt ngưỡng <em>nắng nóng gay gắt (37–39°C)</em> và <em>đặc biệt gay gắt (&gt;39°C)</em> của <strong>Trung tâm Dự báo KTTV Quốc gia Việt Nam</strong>, đồng thời câu văn còn dài (18–22 từ). Tôi trực tiếp chuẩn hóa lại toàn bộ ngưỡng cảnh báo, cắt gọn 40% chữ thừa (còn 8–12 từ/ý) và bổ sung <strong>quy tắc 30/30 khi có dông sét</strong> cùng số cứu hộ khẩn cấp <strong>112 / 114</strong>.</li>
          <li><strong>Giai đoạn 2 – Tạo bộ minh họa Vector đồng bộ bằng kỹ thuật Style-Locking (DALL-E 3):</strong> Ở lần sinh đầu tiên, mô hình tự chèn các ký tự giả chữ (<em>gibberish text</em>) lên biển báo đường phố và lỗi giải phẫu bàn tay. Tôi tinh chỉnh prompt khóa phong cách: <code>"Flat vector editorial illustration... cohesive color palette of navy blue, warm coral orange, and soft cream background, minimalist infographic icon style, strictly no text, no letters, no watermark"</code>, tạo lại để chọn ra bộ ảnh sạch và đồng nhất tông màu.</li>
          <li><strong>Giai đoạn 3 – Hậu kỳ xóa lỗi vi mô &amp; Gợi ý bố cục nháp v1 (Canva AI):</strong> Sử dụng <em>Magic Design</em> sinh nhanh 3 phương án bố cục dọc, kết hợp <em>Magic Eraser</em> quét xóa chi tiết cột đèn bị méo trên ảnh AI và <em>Background Remover</em> tách chủ thể đồng bộ nền.</li>
          <li><strong>Giai đoạn 4 – Tái cấu trúc thẩm mỹ từ bản trung gian (v1) lên thành phẩm (v2):</strong> Khắc phục triệt để lỗi font nước ngoài vỡ dấu tiếng Việt (<code>ư, ơ, ệ</code>) và khoảng trắng chật chội của bản v1 bằng cách thiết kế lại lưới 3 tầng, thay cặp font Việt hóa chuẩn (<code>Montserrat</code> + <code>Be Vietnam Pro</code>), mã hóa màu cảnh báo trực giác và bổ sung khối <em>Danh sách cần chuẩn bị khi khẩn cấp</em> ở chân trang.</li>
        </ol>

        <h3>2.2. Phân tích chuyên sâu sự bổ trợ đa công cụ &amp; Tỷ trọng Human-in-the-Loop (40% AI / 60% Cá nhân)</h3>
        <p>Thực nghiệm cho thấy không một công cụ AI đơn lẻ nào tự hoàn thiện được sản phẩm xuất bản chất lượng cao: Gemini mạnh về cấu trúc ngôn ngữ nhưng không xuất được tệp đồ họa đa lớp; DALL-E 3 giải quyết bài toán minh họa độc bản nhưng yếu về chữ tiếng Việt; còn Canva AI là “chất kết dính” hậu kỳ nhanh nhưng bố cục tự động còn rập khuôn. Sự kết hợp này nâng vị thế người học từ người làm thủ công (6–8 giờ) thành <strong>Giám đốc Sáng tạo (Creative Director)</strong> hoàn tất sản phẩm trong <strong>2,5 giờ</strong> (giảm thao tác cơ học từ 70% xuống 25%).</p>

        <div class="meter-row">
          <div class="meter-labels">
            <span style="color:var(--sky-600)">🤖 AI Khởi tạo phác thảo &amp; tài nguyên thô: 40%</span>
            <span style="color:var(--emerald-600)">👨‍🔬 Con người kiểm chứng KTTV, biên tập &amp; thiết kế hoàn chỉnh: 60%</span>
          </div>
          <div class="meter-track">
            <div class="meter-ai" style="width:40%"></div>
            <div class="meter-human" style="width:60%"></div>
          </div>
        </div>

        <div class="table-wrap">
          <table class="academic-table">
            <thead>
              <tr>
                <th>Công cụ / Mắt xích</th>
                <th>Điểm mạnh thực nghiệm</th>
                <th>Giới hạn kỹ thuật phát hiện</th>
                <th>Vai trò kiểm soát của con người (HITL)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Google Gemini</strong><br/><em>(AI 30–35% / Người 65–70%)</em></td>
                <td>Phản hồi trong 6 giây, hiểu tiếng Việt tự nhiên, lập dàn ý logic.</td>
                <td>Dễ dẫn quy chuẩn quốc tế chung (35°C) thay vì chuẩn Việt Nam; câu còn dài.</td>
                <td>Hiệu đính chuẩn KTTV Quốc gia, cô đọng 40% từ ngữ, thêm quy tắc sét 30/30 &amp; đầu số 112/114.</td>
              </tr>
              <tr>
                <td><strong>DALL-E 3</strong><br/><em>(AI 55% / Người 45%)</em></td>
                <td>Tạo phong cách Flat Vector hiện đại, bảng màu nhất quán không lo trùng ảnh mạng.</td>
                <td>Hay chèn chữ vô nghĩa (gibberish text), khó giữ đồng nhất nhân vật 100%.</td>
                <td>Thiết kế prompt khóa phong cách &amp; cấm chữ, sàng lọc lỗi giải phẫu qua nhiều phiên bản.</td>
              </tr>
              <tr>
                <td><strong>Canva AI</strong><br/><em>(AI 35% / Người 65%)</em></td>
                <td>Magic Eraser xóa chi tiết lỗi và tách nền cực mượt, thao tác trực quan.</td>
                <td>Magic Design chọn font lỗi dấu tiếng Việt, phân cấp thị giác chưa tối ưu.</td>
                <td>Dựng lại lưới 3 tầng, chuẩn hóa Typography tiếng Việt &amp; mã màu nhận diện rủi ro thiên tai.</td>
              </tr>
            </tbody>
          </table>
        </div>
      `,

      part3ProductEvidenceHtml: `
        <h2>🏆 3. Sản Phẩm Cuối Cùng & Minh Chứng Đính Kèm</h2>
        <h3>3.1. Đối chiếu trực quan Phiên bản tự động từ AI (v1) và Sản phẩm Infographic hoàn thiện (v2)</h3>
        <div class="compare-grid">
          <div class="compare-col before">
            <span class="compare-badge">🔧 Bản Trung Gian v1 (Gợi ý thô từ Canva Magic Design)</span>
            <div class="evidence-item" onclick="openLightbox('assets/images/bai5_img08_635x356.jpg', 'Bản trung gian v1 trên Canva AI trước khi mình chỉnh sửa lại bố cục lưới, nội dung tiếng Việt và bộ font chữ')">
              <img src="assets/images/bai5_img08_635x356.jpg" alt="Bản trung gian v1 Canva AI" style="height:360px;object-fit:contain;background:#0f172a" />
              <div class="evidence-caption">Hình 5.5: Phiên bản trung gian (v1) trước khi chỉnh sửa thủ công</div>
            </div>
          </div>
          <div class="compare-col after">
            <span class="compare-badge">🌟 Sản Phẩm Hoàn Thiện Cuối Cùng v2 (Xuất bản chính thức)</span>
            <div class="evidence-item tall" onclick="openLightbox('assets/images/bai5_img09_330x591.jpg', 'Sản phẩm Infographic hoàn thiện cuối cùng (v2): An toàn trong Thời tiết Cực đoan tại Đô thị – Văn Mai Khánh Hưng')">
              <img src="assets/images/bai5_img09_330x591.jpg" alt="Sản phẩm Infographic hoàn thiện v2" style="max-height:420px" />
              <div class="evidence-caption">Hình 5.6: Infographic hoàn thiện (v2) – Nhấp để phóng to toàn khổ dọc</div>
            </div>
          </div>
        </div>

        <h3>3.2. Minh chứng nhật ký sản xuất qua từng công cụ AI</h3>
        <div class="gallery-grid two-col">
          <div class="evidence-item" onclick="openLightbox('assets/images/bai5_img01_624x352.jpg', 'Hình 1: Giao diện nhập Prompt 1 và kết quả dàn ý văn bản ban đầu trên Google Gemini')">
            <img src="assets/images/bai5_img01_624x352.jpg" alt="Google Gemini dàn ý" />
            <div class="evidence-caption">Hình 5.1: Lập dàn ý nội dung 4 phần với Google Gemini</div>
          </div>
          <div class="evidence-item" onclick="openLightbox('assets/images/bai5_img03_1281x728.jpg', 'Hình 2: Tạo hình ảnh minh họa Flat Vector Nắng nóng đô thị với prompt khóa màu Navy & Coral Orange')">
            <img src="assets/images/bai5_img03_1281x728.jpg" alt="Tạo ảnh Nắng nóng đô thị" />
            <div class="evidence-caption">Hình 5.2: Minh họa Vector “Nắng nóng đô thị” (Style-locked Prompt)</div>
          </div>
          <div class="evidence-item" onclick="openLightbox('assets/images/bai5_img04_1281x727.jpg', 'Hình 3: Tinh chỉnh Prompt 3 tạo minh họa trú ẩn an toàn trong Dông sét & Ngập úng đô thị')">
            <img src="assets/images/bai5_img04_1281x727.jpg" alt="Tạo ảnh Dông sét Ngập úng" />
            <div class="evidence-caption">Hình 5.3: Minh họa Vector “Dông sét &amp; Ngập úng” sạch ký tự lỗi</div>
          </div>
          <div class="evidence-item" onclick="openLightbox('assets/images/bai5_img05_627x354.jpg', 'Hình 4: Sử dụng Canva AI (Magic Design & Magic Eraser) để xử lý ảnh và gợi ý bố cục')">
            <img src="assets/images/bai5_img05_627x354.jpg" alt="Canva Magic Design" />
            <div class="evidence-caption">Hình 5.4: Xử lý hậu kỳ ảnh &amp; khởi tạo khung trên Canva AI</div>
          </div>
        </div>
      `
    },

    // ========================================================================
    // BÀI 6: SỬ DỤNG AI CÓ TRÁCH NHIỆM TRONG HỌC TẬP & NGHIÊN CỨU
    // ========================================================================
    {
      id: "bai-6",
      num: "Bài 06",
      shortTitle: "Sử dụng AI Có Trách nhiệm & Đạo đức",
      title: "Liêm Chính Học Thuật, Phản Biện Đạo Đức & Bộ 6 Nguyên Tắc Sử Dụng AI",
      subtitle: "Phân tích chính sách ĐHQGHN – UEH – HUST, thực hành kiểm chứng đề cương vệ tinh Himawari-8/9 và xây dựng 6 nguyên tắc cá nhân khi dùng AI.",
      categoryLabel: "Đạo đức & Liêm chính AI",
      themeClass: "theme-emerald",
      coverImage: "assets/images/bai6_img01_1196x1615.png",
      pdfFile: "assets/docs/Bai6_SuDungAICoTrachNhiem_25002713.pdf",
      pdfName: "Bai6_SuDungAICoTrachNhiem_25002713.pdf (803 KB • 7 trang • Kèm Infographic)",
      tags: ["Chính sách ĐHQGHN", "6 Nguyên tắc Cá nhân", "Khai báo AI APA 7th", "Himawari-8/9 IR", "Tư duy Phản biện"],
      summary: "Đối sánh khung quản trị GenAI của 3 đại học lớn tại Việt Nam; phân tích vòng nhân quả 3 thách thức đạo đức AI kèm giải pháp cụ thể; thiết lập Bộ 6 nguyên tắc cá nhân và sản xuất Infographic tổng hợp chuẩn mực.",

      part1ObjectiveHtml: `
        <h2>🎯 1. Mục Tiêu Bài Tập</h2>
        <p>Đặt nền móng đạo đức và kỷ luật liêm chính khoa học khi ứng dụng Trí tuệ nhân tạo tạo sinh (GenAI) tại môi trường đại học nghiên cứu (Trường ĐH Khoa học Tự nhiên – ĐHQGHN), bài tập hướng tới 3 mục tiêu:</p>
        <ul>
          <li><strong>Nghiên cứu &amp; đối sánh chính sách học thuật:</strong> Nắm vững 4 trụ cột quản trị GenAI của ĐHQGHN và đối chiếu đa chiều với ĐH Kinh tế TP.HCM (UEH) cùng ĐH Bách khoa Hà Nội (HUST).</li>
          <li><strong>Thực hành tương tác phê phán &amp; khai báo minh bạch:</strong> Trực tiếp sử dụng AI hỗ trợ một nhiệm vụ chuyên môn <em>Khí tượng vật lý</em> (vệ tinh Himawari-8/9), kiểm chứng chéo với tài liệu gốc của Cơ quan Khí tượng Nhật Bản (JMA) và lập Tuyên bố sử dụng AI chuẩn quốc tế <strong>APA 7th</strong>.</li>
          <li><strong>Phân tích phản biện đạo đức &amp; thiết lập bộ quy tắc cá nhân:</strong> Giải mã mối liên kết hệ thống giữa gian lận học thuật, quyền sở hữu trí tuệ/ảo giác trích dẫn và nguy cơ suy giảm tư duy; từ đó xây dựng bộ <strong>6 nguyên tắc hành động cụ thể</strong> kèm giải pháp phòng ngừa.</li>
        </ul>
      `,

      part2ProcessAnalysisHtml: `
        <h2>⚖️ 2. Tóm Tắt Quá Trình Thực Hiện & Phân Tích Chuyên Sâu</h2>
        <h3>2.1. Đối chiếu chính sách AI tại 3 Đại học lớn &amp; Thực hành kiểm chứng vệ tinh Himawari-8/9</h3>
        <p>ĐHQGHN định hướng tiếp cận GenAI theo tinh thần <strong>“Khuyến khích đổi mới có kiểm soát”</strong> (AI là trợ lý không thay thế tư duy; bắt buộc minh bạch trích dẫn; người học chịu trách nhiệm cuối cùng không lấy lỗi ảo giác để miễn trừ; nộp nguyên văn sản phẩm AI bị xử lý tương đương đạo văn). Khi đối sánh với <strong>UEH</strong> (sớm ban hành thang phân cấp mức độ dùng AI từng môn) và <strong>HUST</strong> (kiểm soát chặt xác thực kỹ thuật qua bảo vệ đồ án &amp; phòng Lab), tôi kiến nghị bổ sung bảng mã mức độ cho phép dùng AI ngay trong đề cương chi tiết từng học phần chuyên ngành.</p>
        <p>Áp dụng vào thực hành lập đề cương thuyết trình 10 phút học phần <em>Khí tượng vật lý</em> (chủ đề <strong>“Nguyên lý kênh hồng ngoại IR trên vệ tinh khí tượng”</strong>), quá trình kiểm chứng phê phán qua 2 vòng prompt trên Google Gemini đã phát hiện và sửa chữa 2 thiếu sót chuyên môn quan trọng của AI:</p>
        <ul>
          <li><strong>Hiệu đính vật lý bức xạ (Vòng 1):</strong> AI nêu đúng định luật Planck &amp; Stefan–Boltzmann nhưng <strong>bỏ sót dải bước sóng cửa sổ khí quyển (<code>10,3–12,5 µm</code>)</strong> và đại lượng <strong>Nhiệt độ bức xạ sáng (Brightness Temperature)</strong> → Tôi đối chiếu giáo trình và tài liệu <em>Himawari-8/9 User Guide (JMA, 2023)</em> để bổ sung phổ hấp thụ IR và cơ chế tăng cường màu ảnh bão (<em>IR enhancement</em>).</li>
          <li><strong>Hiệu đính nghiệp vụ dự báo đêm (Vòng 2):</strong> Khi so sánh kênh IR với kênh khả kiến (VIS), AI bỏ sót nhược điểm chí mạng trong nghiệp vụ tại Việt Nam: <strong>ban đêm kênh IR rất dễ nhầm mây tầng thấp (Stratus - St) hoặc sương mù với mặt đất do nhiệt độ tương đương nhau</strong> → Tôi tự biên soạn bổ sung cơ chế này kèm ảnh vệ tinh Himawari thực tế trên Biển Đông.</li>
        </ul>

        <h3>2.2. Tư duy phản biện: Vòng nhân quả 3 thách thức đạo đức AI &amp; Đề xuất giải pháp cụ thể</h3>
        <p>Ba thách thức đạo đức AI trong học thuật tạo thành <strong>một vòng xoáy suy thoái khép kín</strong>: <em>Vượt ranh giới sang Gian lận học thuật (sao chép thụ động) → Vi phạm quyền SHTT &amp; tiếp tay Ảo giác trích dẫn (không kiểm tra nguồn gốc) → Bào mòn năng lực tự học (Cognitive Offloading), khiến người học càng mất khả năng phát hiện lỗi sai của AI và càng lệ thuộc sâu hơn</em>. Dưới đây là phân tích phản biện kèm giải pháp đặc thù:</p>

        <div class="table-wrap">
          <table class="academic-table">
            <thead>
              <tr>
                <th>Thách thức đạo đức cốt lõi</th>
                <th>Phân tích rủi ro trong học tập &amp; nghiên cứu Khí tượng</th>
                <th>Giải pháp hành động cụ thể &amp; Cơ chế phòng vệ</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1. Ranh giới mong manh giữa Hỗ trợ hợp lý &amp; Gian lận học thuật</strong></td>
                <td>Nhờ AI viết trọn bài phân tích bản đồ synop hoặc dùng AI <em>paraphrase</em> văn bản của tác giả khác nhằm qua mặt phần mềm quét đạo văn.</td>
                <td>Chốt chặn <strong>“Dàn ý độc lập trước – AI gợi mở sau”</strong>; chỉ dùng AI giải thích phương trình khó hoặc rà soát diễn đạt, tuyệt đối không giao quyền viết thay sản phẩm đánh giá.</td>
              </tr>
              <tr>
                <td><strong>2. Xâm phạm SHTT, Đạo văn gián tiếp &amp; Ảo giác trích dẫn (Citation Hallucination)</strong></td>
                <td>LLM tổng hợp văn bản không gắn nguồn gốc từng ý và thường xuyên tự bịa tên bài báo, tác giả cùng mã DOI giả rất giống thật; AI không có tư cách pháp lý làm đồng tác giả (theo COPE/IEEE).</td>
                <td>Áp dụng quy trình <strong>Zero-Trust Citation</strong>: tra cứu xác thực 100% mã DOI trên Google Scholar/nhà xuất bản gốc; lưu Nhật ký Prompt và đính kèm Tuyên bố sử dụng AI chuẩn APA 7th/IEEE.</td>
              </tr>
              <tr>
                <td><strong>3. Suy giảm tư duy bậc cao (Cognitive Offloading) &amp; Lộ lọt dữ liệu nghiên cứu</strong></td>
                <td>Ủy thác việc đọc sâu và xử lý số liệu làm mất phản xạ nghề nghiệp; tải dữ liệu quan trắc trạm nội bộ chưa công bố lên AI công cộng gây vi phạm bảo mật dữ liệu nhà nước.</td>
                <td>Thực thi <strong>Kiểm soát dữ liệu &amp; Vấn đáp tự thân</strong>: cấm tuyệt đối tải dữ liệu quan trắc mật/nội bộ lên AI công cộng; chỉ giữ lại trong bài những nội dung bản thân giải trình trôi chảy trước hội đồng.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3>2.3. Bộ 6 Nguyên tắc Cá nhân Sử dụng AI Có Trách nhiệm</h3>
        <div class="principles-grid">
          <div class="principle-card">
            <div class="principle-num">NGUYÊN TẮC 01 • HUMAN-FIRST</div>
            <h4>Tư duy trước, AI sau</h4>
            <p>Luôn tự đọc giáo trình, xác định câu hỏi và lập dàn ý độc lập trước khi mở công cụ AI để bảo vệ quyền chủ thể học thuật.</p>
          </div>
          <div class="principle-card">
            <div class="principle-num">NGUYÊN TẮC 02 • FACT-CHECKING</div>
            <h4>Kiểm chứng kép 100%</h4>
            <p>Đối chiếu toàn bộ công thức vật lý, số liệu khí tượng và mã DOI tài liệu tham khảo do AI gợi ý với sách chuyên ngành hoặc Google Scholar.</p>
          </div>
          <div class="principle-card">
            <div class="principle-num">NGUYÊN TẮC 03 • TRANSPARENCY</div>
            <h4>Minh bạch tuyệt đối</h4>
            <p>Lưu nhật ký Prompt cho mọi bài tập lớn và luôn bổ sung mục Tuyên bố sử dụng AI theo đúng chuẩn quốc tế APA 7th / IEEE.</p>
          </div>
          <div class="principle-card">
            <div class="principle-num">NGUYÊN TẮC 04 • ACCOUNTABILITY</div>
            <h4>Chịu trách nhiệm cuối cùng</h4>
            <p>Chỉ đưa vào báo cáo những kiến thức, biểu đồ và nhận định mà bản thân hiểu chắc chắn 100% và giải trình được trước giảng viên.</p>
          </div>
          <div class="principle-card">
            <div class="principle-num">NGUYÊN TẮC 05 • DATA PRIVACY</div>
            <h4>Bảo mật dữ liệu quan trắc</h4>
            <p>Không tải dữ liệu quan trắc khí tượng nội bộ, tài liệu bản quyền hạn chế của trường/viện hoặc thông tin cá nhân lên AI công cộng.</p>
          </div>
          <div class="principle-card">
            <div class="principle-num">NGUYÊN TẮC 06 • CRITICAL PROMPTING</div>
            <h4>Tương tác phản biện</h4>
            <p>Đặt câu lệnh nhờ AI đóng vai người phản biện chất vấn lỗ hổng lập luận của chính mình thay vì yêu cầu AI viết hộ bài hoàn chỉnh.</p>
          </div>
        </div>
      `,

      part3ProductEvidenceHtml: `
        <h2>🏆 3. Sản Phẩm Cuối Cùng & Minh Chứng Đính Kèm</h2>
        <h3>3.1. Mẫu Tuyên bố sử dụng AI minh bạch (Chuẩn APA 7th đính kèm bài thuyết trình)</h3>
        <div class="mono-box"><span class="hl-op">MẪU TUYÊN BỐ SỬ DỤNG AI (ĐÍNH KÈM SLIDE CUỐI — CHUẨN APA 7TH)</span>
• <span class="hl-folder">Công cụ:</span> Google Gemini (Google LLC, truy cập ngày 03/12/2026, https://gemini.google.com).
• <span class="hl-folder">Phạm vi hỗ trợ:</span> Phác thảo khung dàn ý ban đầu và gợi ý tiêu chí so sánh giữa kênh hồng ngoại (IR) với kênh khả kiến (VIS).
• <span class="hl-folder">Kiểm chứng &amp; Biên tập:</span> Toàn bộ cơ sở vật lý bức xạ, thông số cửa sổ khí quyển Himawari-8/9 (10,3–12,5 µm), phân tích nhầm lẫn mây tầng thấp ban đêm, hình ảnh vệ tinh trên Biển Đông và nội dung thuyết trình đã được tác giả đối chiếu với giáo trình Khí tượng vật lý, tài liệu JMA (2023) và tự biên soạn hoàn toàn.
• <span class="hl-folder">Trích dẫn APA 7th:</span> Google. (2026). <em>Gemini</em> [Large language model]. https://gemini.google.com</div>

        <h3>3.2. Sản phẩm Infographic Tổng hợp: Sử dụng AI Có Trách nhiệm trong Học tập &amp; Nghiên cứu</h3>
        <div class="evidence-item tall" style="max-width:760px;margin:16px auto" onclick="openLightbox('assets/images/bai6_img01_1196x1615.png', 'Infographic Tổng hợp: Quy trình 4 bước, Ranh giới vàng Hỗ trợ hợp lý vs Gian lận học thuật và Bộ 6 Nguyên tắc sử dụng AI có trách nhiệm – Văn Mai Khánh Hưng')">
          <img src="assets/images/bai6_img01_1196x1615.png" alt="Infographic Sử dụng AI có trách nhiệm" />
          <div class="evidence-caption" style="text-align:center">Hình 6.1: Sản phẩm Infographic tổng hợp Quy trình 4 bước, Ranh giới đạo đức &amp; 6 Nguyên tắc cá nhân (Nhấp để phóng to 1196×1615 px)</div>
        </div>
      `
    }
  ],

  reflectionHtml: `
    <div class="content-card">
      <h2>🎬 Video Giới Thiệu Bản Thân</h2>
      <p>Đoạn video ngắn mình tự quay để giới thiệu về bản thân, ngành học Khí tượng và Khí hậu học cùng đôi nét chia sẻ sau khi hoàn thành học phần.</p>
      <div class="video-showcase-frame" id="intro-video-frame">
        <video id="intro-video-player" controls playsinline preload="metadata"></video>
        <div class="video-placeholder-ui">
          <div class="video-play-circle">▶</div>
          <h3>Khung Video Giới Thiệu Bản Thân – Văn Mai Khánh Hưng</h3>
          <p>Đang chờ cập nhật tệp video chính thức (định dạng MP4 / MOV / WebM). Bạn có thể bấm nút bên dưới để chọn tệp từ máy và xem hiển thị trước ngay trên trang.</p>
          <button type="button" class="btn-primary" onclick="document.getElementById('intro-video-input').click()" style="padding:10px 20px;font-size:13.5px">
            📁 Chọn video từ máy tính
          </button>
        </div>
      </div>
      <div class="video-change-bar" id="intro-video-change-bar">
        <button type="button" class="btn-ghost" onclick="document.getElementById('intro-video-input').click()" style="font-size:12.5px;padding:7px 14px">
          🔄 Đổi tệp video khác
        </button>
      </div>
      <input type="file" id="intro-video-input" accept="video/*" style="display:none" onchange="handleIntroVideoSelect(event)" />
    </div>

    <div class="content-card allow-break">
      <h2>🌱 1. Nhìn Lại Hành Trình Học Tập Qua 6 Bài Thực Hành</h2>
      <p>Khi nhìn lại quá trình thực hiện 6 bài tập của học phần <strong>“Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo”</strong> tại Trường Đại học Khoa học Tự nhiên – ĐHQGHN, điều mình thấy thay đổi rõ nhất không chỉ là biết dùng thêm nhiều công cụ mới, mà là <strong>thói quen làm việc có hệ thống và chủ động kiểm chứng thông tin hơn rất nhiều so với hồi mới vào trường</strong>.</p>
      <p>Trước đây mình thường lưu file khá tùy tiện ngoài màn hình hoặc trong thư mục tải về, tìm tài liệu trên mạng cũng chỉ gõ vài từ khóa đơn giản, và khi dùng ChatGPT hay Gemini thì hay hỏi một câu ngắn rồi lấy luôn kết quả đầu tiên. Qua từng bài tập gắn trực tiếp với ngành <strong>Khí tượng và Khí hậu học</strong> — từ việc tự tổ chức thư mục thực hành trên ổ <code>D:</code> và nắm rõ cơ chế xóa/khôi phục file (Bài 1), dùng các toán tử nâng cao để lọc và chấm điểm 14 tài liệu bão miền Trung (Bài 2), thử nghiệm 9 phiên bản prompt về dao động MJO (Bài 3), làm nhóm trưởng điều phối dự án Đô thị thông minh qua Trello, Google Docs, Drive, Discord, Zalo (Bài 4), tự tay biên tập Infographic cảnh báo thời tiết cực đoan từ bản nháp của AI (Bài 5) cho tới việc xây dựng 6 nguyên tắc sử dụng AI có trách nhiệm (Bài 6) — mình đã hình thành được một quy trình học tập gọn gàng, rõ ràng và đáng tin cậy hơn.</p>

      <div class="reflection-photos-block">
        <div class="reflection-photos-label">
          <span>📸 Hình ảnh kỷ niệm quá trình học tập</span>
          <span class="hint">Nhấp vào từng khung để chọn ảnh xem trước (hoặc gửi ảnh để gắn cố định)</span>
        </div>
        <div class="photo-slots-grid">
          <div class="photo-slot-card" id="ref-slot-1-1" onclick="triggerPhotoSlot('1-1')">
            <div class="photo-slot-box">
              <img id="ref-img-1-1" alt="Hình ảnh học tập 1" />
              <div class="photo-slot-empty">
                <div class="photo-slot-icon">🖼️</div>
                <strong>Khung ảnh 1.1</strong>
                <span>Bấm để tải ảnh lên</span>
              </div>
            </div>
            <div class="photo-slot-caption">Giảng đường &amp; không gian học tập tại trường</div>
            <input type="file" id="ref-input-1-1" accept="image/*" style="display:none" onchange="handlePhotoSlotSelect(event, '1-1')" />
          </div>

          <div class="photo-slot-card" id="ref-slot-1-2" onclick="triggerPhotoSlot('1-2')">
            <div class="photo-slot-box">
              <img id="ref-img-1-2" alt="Hình ảnh học tập 2" />
              <div class="photo-slot-empty">
                <div class="photo-slot-icon">🖼️</div>
                <strong>Khung ảnh 1.2</strong>
                <span>Bấm để tải ảnh lên</span>
              </div>
            </div>
            <div class="photo-slot-caption">Góc học tập &amp; quá trình làm bài thực hành</div>
            <input type="file" id="ref-input-1-2" accept="image/*" style="display:none" onchange="handlePhotoSlotSelect(event, '1-2')" />
          </div>

          <div class="photo-slot-card" id="ref-slot-1-3" onclick="triggerPhotoSlot('1-3')">
            <div class="photo-slot-box">
              <img id="ref-img-1-3" alt="Hình ảnh học tập 3" />
              <div class="photo-slot-empty">
                <div class="photo-slot-icon">🖼️</div>
                <strong>Khung ảnh 1.3</strong>
                <span>Bấm để tải ảnh lên</span>
              </div>
            </div>
            <div class="photo-slot-caption">Khoảnh khắc đáng nhớ trong học kỳ đầu tiên</div>
            <input type="file" id="ref-input-1-3" accept="image/*" style="display:none" onchange="handlePhotoSlotSelect(event, '1-3')" />
          </div>
        </div>
      </div>
    </div>

    <div class="content-card allow-break">
      <h2>💎 2. Những Điều Mình Tâm Đắc Nhất & Khó Khăn Đã Vượt Qua</h2>
      <div class="about-grid" style="margin-bottom:16px">
        <div class="info-card">
          <div class="info-card-icon">🤝</div>
          <h3>Quản lý dữ liệu &amp; Phối hợp nhóm rõ ràng</h3>
          <p>Kết hợp cách đặt tên tệp không dấu nhất quán (Bài 1) với bảng Kanban trên Trello gắn link Google Drive chung và chia nhỏ đầu việc bằng Checklist (Bài 4) giúp mình điều phối nhóm nhẹ nhàng hơn hẳn, tránh được cảnh thất lạc file hay trôi tin nhắn.</p>
        </div>
        <div class="info-card">
          <div class="info-card-icon">🧠</div>
          <h3>Hiểu cách định hướng cho AI làm việc</h3>
          <p>Qua bài thử nghiệm MJO (Bài 3) và bài làm Infographic (Bài 5), mình hiểu rằng muốn AI trả lời sâu và đúng ý thì người học phải chủ động giao vai trò, chia từng bước suy nghĩ, đưa ví dụ mẫu và quy định rõ định dạng đầu ra.</p>
        </div>
        <div class="info-card">
          <div class="info-card-icon">🛡️</div>
          <h3>Luôn kiểm chứng bằng kiến thức chuyên ngành</h3>
          <p>Lần phát hiện Gemini dùng ngưỡng nắng nóng 35°C thay vì chuẩn KTTV Việt Nam (37–39°C) ở Bài 5 và bỏ sót lỗi nhầm mây tầng thấp ban đêm trên kênh hồng ngoại vệ tinh Himawari-8/9 ở Bài 6 giúp mình nhớ rất kỹ: <strong>AI chỉ là trợ lý, người học mới là người chịu trách nhiệm cuối cùng</strong>.</p>
        </div>
      </div>

      <h3>Những vướng mắc thực tế mình đã gặp và cách xử lý:</h3>
      <ul>
        <li><strong>Trôi thông tin khi nhóm trao đổi trên nhiều kênh cùng lúc:</strong> Khi làm nhóm trưởng ở Bài 4, lúc đầu tin nhắn bàn bài trên Zalo và Discord rất dễ bị trôi, còn file trên Drive dễ bị sửa chồng lên nhau. Mình đã thống nhất lại với cả nhóm quy tắc đặt tên <code>[STT]_[Hạng mục]_[Họ tên]</code>, phân quyền rõ <em>Editor/Viewer</em> và quy định mọi quyết định chốt xong đều phải gắn lại vào thẻ Trello.</li>
        <li><strong>Xử lý kết quả trái chiều giữa các tài liệu và lỗi tiếng Việt trên công cụ AI đồ họa:</strong> Ở Bài 2, mình gặp hai tài liệu nhận định khác nhau về xu hướng mưa bão miền Trung (báo cáo hội nghị EGU 2023 và bài báo Springer 2024) nên phải đọc kỹ lại phạm vi vùng và chấm điểm độ tin cậy để so sánh. Sang Bài 5, khi DALL-E 3 chèn chữ bị méo trên biển báo còn Canva AI bị lỗi font dấu tiếng Việt, mình đã sửa prompt thêm ràng buộc <code>strictly no text</code> rồi tự dùng <em>Magic Eraser</em> xóa chi tiết thừa và thay lại toàn bộ bằng font Việt hóa chuẩn.</li>
        <li><strong>AI làm thiếu định dạng khi câu lệnh chưa chặt:</strong> Ở Bài 3, bản prompt cải tiến tuy yêu cầu đủ 40 câu theo tỷ lệ Bloom nhưng vì mình quên dặn rõ khuôn mẫu trắc nghiệm, AI chỉ liệt kê 40 câu hỏi tự luận không có đáp án A, B, C, D. Nhờ rút kinh nghiệm bổ sung mẫu đầu ra và bước tự đếm kiểm tra ở bản nâng cao, kết quả thu được mới thực sự dùng để ôn thi được ngay.</li>
      </ul>

      <div class="reflection-photos-block">
        <div class="reflection-photos-label">
          <span>📸 Hình ảnh hoạt động nhóm &amp; thực hành bài tập</span>
          <span class="hint">Nhấp vào từng khung để chọn ảnh xem trước (hoặc gửi ảnh để gắn cố định)</span>
        </div>
        <div class="photo-slots-grid">
          <div class="photo-slot-card" id="ref-slot-2-1" onclick="triggerPhotoSlot('2-1')">
            <div class="photo-slot-box">
              <img id="ref-img-2-1" alt="Hoạt động nhóm 1" />
              <div class="photo-slot-empty">
                <div class="photo-slot-icon">📷</div>
                <strong>Khung ảnh 2.1</strong>
                <span>Bấm để tải ảnh lên</span>
              </div>
            </div>
            <div class="photo-slot-caption">Thảo luận &amp; làm việc nhóm cùng các bạn</div>
            <input type="file" id="ref-input-2-1" accept="image/*" style="display:none" onchange="handlePhotoSlotSelect(event, '2-1')" />
          </div>

          <div class="photo-slot-card" id="ref-slot-2-2" onclick="triggerPhotoSlot('2-2')">
            <div class="photo-slot-box">
              <img id="ref-img-2-2" alt="Hoạt động nhóm 2" />
              <div class="photo-slot-empty">
                <div class="photo-slot-icon">📷</div>
                <strong>Khung ảnh 2.2</strong>
                <span>Bấm để tải ảnh lên</span>
              </div>
            </div>
            <div class="photo-slot-caption">Chuẩn bị nội dung thuyết trình &amp; báo cáo</div>
            <input type="file" id="ref-input-2-2" accept="image/*" style="display:none" onchange="handlePhotoSlotSelect(event, '2-2')" />
          </div>

          <div class="photo-slot-card" id="ref-slot-2-3" onclick="triggerPhotoSlot('2-3')">
            <div class="photo-slot-box">
              <img id="ref-img-2-3" alt="Hoạt động nhóm 3" />
              <div class="photo-slot-empty">
                <div class="photo-slot-icon">📷</div>
                <strong>Khung ảnh 2.3</strong>
                <span>Bấm để tải ảnh lên</span>
              </div>
            </div>
            <div class="photo-slot-caption">Giờ học thực hành &amp; trao đổi trên lớp</div>
            <input type="file" id="ref-input-2-3" accept="image/*" style="display:none" onchange="handlePhotoSlotSelect(event, '2-3')" />
          </div>
        </div>
      </div>
    </div>

    <div class="content-card allow-break">
      <h2>🚀 3. Kế Hoạch Áp Dụng Vào Việc Học Ngành Khí Tượng & Định Hướng Tương Lai</h2>
      <div class="table-wrap">
        <table class="academic-table">
          <thead>
            <tr>
              <th>Giai đoạn</th>
              <th>Mục tiêu học tập &amp; chuyên môn tại VNU-HUS</th>
              <th>Cách mình áp dụng các kỹ năng từ môn học này</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Ngắn hạn<br/>(Năm 1 – Năm 2)</strong></td>
              <td>Học tốt các môn cơ sở ngành như Khí tượng vật lý, Cơ học chất lỏng, Nhiệt động lực khí quyển và Tin học/Lập trình.</td>
              <td>Duy trì sắp xếp gọn toàn bộ tài liệu học kỳ trên ổ <code>DATA (D:)</code> theo tên chuẩn không dấu; áp dụng công thức viết Prompt 5 phần để nhờ AI giải thích thêm các khái niệm vật lý khó hiểu và tự tạo bộ câu hỏi trắc nghiệm ôn tập trước mỗi kỳ thi.</td>
            </tr>
            <tr>
              <td><strong>Trung hạn<br/>(Năm 3 – Nghiên cứu KHSV &amp; Bài tập lớn)</strong></td>
              <td>Làm quen với dữ liệu vệ tinh (Himawari-8/9, TRMM/GPM), thống kê khí hậu và tham gia nghiên cứu khoa học sinh viên.</td>
              <td>Sử dụng các toán tử tìm kiếm nâng cao cùng bảng đánh giá độ tin cậy nguồn tin khi đọc tài liệu tổng quan; dùng bộ công cụ <em>Trello + Google Drive + Docs + Discord</em> để quản lý bài tập nhóm và dùng AI hỗ trợ kiểm tra lỗi code Python xử lý số liệu.</td>
            </tr>
            <tr>
              <td><strong>Dài hạn<br/>(Khóa luận tốt nghiệp &amp; Công việc sau này)</strong></td>
              <td>Tìm hiểu sâu về mô hình dự báo số trị (WRF, ECMWF), ứng dụng AI trong dự báo thời tiết và truyền thông cảnh báo thiên tai.</td>
              <td>Thực hiện nghiêm túc <strong>6 nguyên tắc sử dụng AI có trách nhiệm</strong> (nhất là không đưa số liệu quan trắc nội bộ lên AI công cộng, kiểm tra kỹ mọi mã DOI và trích dẫn minh bạch chuẩn APA); kết hợp kỹ năng thiết kế trực quan để làm các bản tin, infographic cảnh báo thời tiết dễ tiếp cận với cộng đồng.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout emerald">
        <div class="callout-title">✍️ Lời kết</div>
        <p style="margin-bottom:0">Môn học đã giúp mình nhận ra rằng công nghệ số và AI giúp tiết kiệm rất nhiều thời gian ở các bước tra cứu, phác thảo ban đầu; nhưng để tạo ra một bài làm thực sự chính xác và có giá trị của riêng mình thì kiến thức nền tảng, sự cẩn thận khi kiểm chứng số liệu và thái độ trung thực trong học tập vẫn luôn là yếu tố quan trọng nhất.</p>
      </div>

      <div class="reflection-photos-block">
        <div class="reflection-photos-label">
          <span>📸 Hình ảnh chuyên ngành Khí tượng &amp; định hướng phát triển</span>
          <span class="hint">Nhấp vào từng khung để chọn ảnh xem trước (hoặc gửi ảnh để gắn cố định)</span>
        </div>
        <div class="photo-slots-grid">
          <div class="photo-slot-card" id="ref-slot-3-1" onclick="triggerPhotoSlot('3-1')">
            <div class="photo-slot-box">
              <img id="ref-img-3-1" alt="Định hướng ngành 1" />
              <div class="photo-slot-empty">
                <div class="photo-slot-icon">🌤️</div>
                <strong>Khung ảnh 3.1</strong>
                <span>Bấm để tải ảnh lên</span>
              </div>
            </div>
            <div class="photo-slot-caption">Hoạt động tại Khoa Khí tượng Thủy văn &amp; Hải dương học</div>
            <input type="file" id="ref-input-3-1" accept="image/*" style="display:none" onchange="handlePhotoSlotSelect(event, '3-1')" />
          </div>

          <div class="photo-slot-card" id="ref-slot-3-2" onclick="triggerPhotoSlot('3-2')">
            <div class="photo-slot-box">
              <img id="ref-img-3-2" alt="Định hướng ngành 2" />
              <div class="photo-slot-empty">
                <div class="photo-slot-icon">🛰️</div>
                <strong>Khung ảnh 3.2</strong>
                <span>Bấm để tải ảnh lên</span>
              </div>
            </div>
            <div class="photo-slot-caption">Tìm hiểu bản đồ thời tiết &amp; dữ liệu quan trắc</div>
            <input type="file" id="ref-input-3-2" accept="image/*" style="display:none" onchange="handlePhotoSlotSelect(event, '3-2')" />
          </div>

          <div class="photo-slot-card" id="ref-slot-3-3" onclick="triggerPhotoSlot('3-3')">
            <div class="photo-slot-box">
              <img id="ref-img-3-3" alt="Định hướng ngành 3" />
              <div class="photo-slot-empty">
                <div class="photo-slot-icon">🚀</div>
                <strong>Khung ảnh 3.3</strong>
                <span>Bấm để tải ảnh lên</span>
              </div>
            </div>
            <div class="photo-slot-caption">Hành trang &amp; mục tiêu cho chặng đường tiếp theo</div>
            <input type="file" id="ref-input-3-3" accept="image/*" style="display:none" onchange="handlePhotoSlotSelect(event, '3-3')" />
          </div>
        </div>
      </div>
    </div>
  `
};
