/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d04-001",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d04-001)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(zai4)(bi4)(lu3)(guo2)(li4)(da4)(xue2)]</td><td id=\"m_audio_1\">[(bo2)(wu4)(guan3)(li3)]</td><td id=\"m_audio_2\">[(you3)(kuai4)(shi2)(tou2)]</td><td id=\"m_audio_3\"></td><td id=\"m_audio_4\">[(shi2)(tou2)(shang4)]</td><td id=\"m_audio_5\">[(ke4)(zhe)]</td><td id=\"m_audio_6\">[(yi2)(ge4)(ren2)(xiang4)]</td><td id=\"m_audio_7\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(zai`)(pi` lủ)(cúa li`)(ta` xuế)</td><td id=\"m_yueyin_1\">(púa u` coản)(lỉ)</td><td id=\"m_yueyin_2\">(yẩu)(khoai`)(shí* thấu)</td><td id=\"m_yueyin_3\"></td><td id=\"m_yueyin_4\">(shí* thâu)(shang`)</td><td id=\"m_yueyin_5\">(khưa` trơ)</td><td id=\"m_yueyin_6\">(ý)(cưa`)(rấn xi:ang`)</td><td id=\"m_yueyin_7\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">在秘魯國立大學</td><td id=\"m_hanzi_1\">博物館裏</td><td id=\"m_hanzi_2\">有塊石頭</td><td id=\"m_hanzi_3\">,</td><td id=\"m_hanzi_4\">石頭上</td><td id=\"m_hanzi_5\">刻著</td><td id=\"m_hanzi_6\">一個人像</td><td id=\"m_hanzi_7\">,</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">zài bìlǔ guólì dàxué</td><td id=\"m_pinyin_1\">bówùguǎn lǐ</td><td id=\"m_pinyin_2\">yǒu kuài shítóu</td><td id=\"m_pinyin_3\"></td><td id=\"m_pinyin_4\">shítou shàng</td><td id=\"m_pinyin_5\">kèzhe</td><td id=\"m_pinyin_6\">yí gè rénxiàng</td><td id=\"m_pinyin_7\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">ở Peru quốc lập đại học</td><td id=\"m_nghia_1\">bác vật quán bên trong</td><td id=\"m_nghia_2\">có khối tảng đá</td><td id=\"m_nghia_3\"></td><td id=\"m_nghia_4\">trên tảng đá</td><td id=\"m_nghia_5\">khắc ghi</td><td id=\"m_nghia_6\">một hình nhân tượng</td><td id=\"m_nghia_7\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>ở Peru quốc lập đại học bác vật quán bên trong có khối tảng đá, trên tảng đá khắc ghi một hình nhân tượng,</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Tại bảo tàng của Đại Học Quốc Gia Peru có một khối đá; trên khối đá ấy có khắc một hình người;</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"在秘魯國立大學","audio":"[(zai4)(bi4)(lu3)(guo2)(li4)(da4)(xue2)]","pinyin":"zài bìlǔ guólì dàxué","yueyin":"(zai`)(pi` lủ)(cúa li`)(ta` xuế)","nghia":"ở Peru quốc lập đại học"},{"hanzi":"博物館裏","audio":"[(bo2)(wu4)(guan3)(li3)]","pinyin":"bówùguǎn lǐ","yueyin":"(púa u` coản)(lỉ)","nghia":"bác vật quán bên trong (博物館 bác vật quán = bảo tàng viện)"},{"hanzi":"有塊石頭","audio":"[(you3)(kuai4)(shi2)(tou2)]","pinyin":"yǒu kuài shítóu","yueyin":"(yẩu)(khoai`)(shí* thấu)","nghia":"có khối tảng đá (石頭 thạch đầu)"},{"hanzi":"石頭上","audio":"[(shi2)(tou2)(shang4)]","pinyin":"shítou shàng","yueyin":"(shí* thâu)(shang`)","nghia":"trên thạch đầu"},{"hanzi":"刻著","audio":"[(ke4)(zhe)]","pinyin":"kèzhe","yueyin":"(khưa` trơ)","nghia":"khắc ghi"},{"hanzi":"一個人像","audio":"[(yi2)(ge4)(ren2)(xiang4)]","pinyin":"yí gè rénxiàng","yueyin":"(ý)(cưa`)(rấn xi:ang`)","nghia":"một hình nhân tượng"}]
  };

  window.renderContent = function(targetEditorId, targetTableId) {
    if (targetEditorId) {
      var editorEl = document.getElementById(targetEditorId);
      if (editorEl) editorEl.innerHTML = window.RENDER_PAYLOAD.editorHtml;
    }
    
    if (targetTableId) {
      var tableEl = document.getElementById(targetTableId);
      if (tableEl) {
        var html = '<table border="1" style="border-collapse: collapse; width: 100%;">';
        html += '<thead><tr><th>Hanzi</th><th>Audio</th><th>Pinyin</th><th>Yueyin</th><th>Nghĩa</th></tr></thead><tbody>';
        window.RENDER_PAYLOAD.tableData.forEach(function(item) {
          html += '<tr><td>' + item.hanzi + '</td><td>' + item.audio + '</td><td>' + item.pinyin + '</td><td>' + item.yueyin + '</td><td>' + item.nghia + '</td></tr>';
        });
        html += '</tbody></table>';
        tableEl.innerHTML = html;
      }
    }
  };

  document.addEventListener("DOMContentLoaded", function() {
    window.renderContent("rendered-editor", "rendered-table");
  });
})();