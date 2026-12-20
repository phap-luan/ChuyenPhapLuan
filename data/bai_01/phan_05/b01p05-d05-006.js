/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d05-006",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d05-006)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(da4)(jia1)(zhi1)(dao4)]</td><td id=\"m_audio_1\"></td><td id=\"m_audio_2\">[(qi4)(gong1)(zai4)(she4)(hui4)(shang4)]</td><td id=\"m_audio_3\">[(pu3)(ji2)]</td><td id=\"m_audio_4\">[(yi2)(you3)(er4)(shi2)(duo1)(nian2)]</td><td id=\"m_audio_5\">[(de)(li4)(shi3)(le)]</td><td id=\"m_audio_6\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(ta` chi:a-)(tri*- tao`)</td><td id=\"m_yueyin_1\"></td><td id=\"m_yueyin_2\">(ch'i` cung-)(zai`)(shưa` huây`)(shang`)</td><td id=\"m_yueyin_3\">(p'ủ chí)</td><td id=\"m_yueyin_4\">(ỷ)(yẩu)(ơ` shí*)(tua-)(ni:én)</td><td id=\"m_yueyin_5\">(tơ)(li` shỉ*)(lơ)</td><td id=\"m_yueyin_6\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">大家<font color=\"#ec4899\">知道</font></td><td id=\"m_hanzi_1\">,</td><td id=\"m_hanzi_2\">氣功<font color=\"#ec4899\">在</font>社會<font color=\"#ec4899\">上</font></td><td id=\"m_hanzi_3\">普及</td><td id=\"m_hanzi_4\"><font color=\"#a855f7\">已有</font>二十<font color=\"#3b82f6\">多</font>年</td><td id=\"m_hanzi_5\">的歷史了</td><td id=\"m_hanzi_6\">,</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">dàjiā zhīdào</td><td id=\"m_pinyin_1\"></td><td id=\"m_pinyin_2\">qìgōng zài shèhuì shàng</td><td id=\"m_pinyin_3\">pǔjí</td><td id=\"m_pinyin_4\">yǐ yǒu èrshí duō nián</td><td id=\"m_pinyin_5\">de lìshǐ le</td><td id=\"m_pinyin_6\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">mọi người <font color=\"#ec4899\">biết</font></td><td id=\"m_nghia_1\"></td><td id=\"m_nghia_2\">khí công <font color=\"#ec4899\">ở trên</font> xã hội</td><td id=\"m_nghia_3\">phổ cập</td><td id=\"m_nghia_4\"><font color=\"#a855f7\">đã</font> <font color=\"#3b82f6\">hơn</font> 20 năm</td><td id=\"m_nghia_5\">về lịch sử rồi</td><td id=\"m_nghia_6\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>mọi người biết, khí công ở trên xã hội phổ cập đã hơn 20 năm về lịch sử rồi,</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Mọi người đều biết, khí công đã được phổ cập ngoài xã hội có lịch sử hơn 20 năm,</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"大家知道","audio":"[(da4)(jia1)(zhi1)(dao4)]","pinyin":"dàjiā zhīdào","yueyin":"(ta` chi:a-)(tri*- tao`)","nghia":"mọi người biết"},{"hanzi":"氣功在社會上","audio":"[(qi4)(gong1)(zai4)(she4)(hui4)(shang4)]","pinyin":"qìgōng zài shèhuì shàng","yueyin":"(ch'i` cung-)(zai`)(shưa` huây`)(shang`)","nghia":"khí công ở trên xã hội"},{"hanzi":"普及","audio":"[(pu3)(ji2)]","pinyin":"pǔjí","yueyin":"(p'ủ chí)","nghia":"phổ cập"},{"hanzi":"已有二十多年","audio":"[(yi2)(you3)(er4)(shi2)(duo1)(nian2)]","pinyin":"yǐ yǒu èrshí duō nián","yueyin":"(ỷ)(yẩu)(ơ` shí*)(tua-)(ni:én)","nghia":"đã hơn 20 năm"},{"hanzi":"的歷史了","audio":"[(de)(li4)(shi3)(le)]","pinyin":"de lìshǐ le","yueyin":"(tơ)(li` shỉ*)(lơ)","nghia":"về lịch sử rồi"}]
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