/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p03-d04-008",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p03-d04-008)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(wei4)(le)(ge4)(ren2)]</td><td id=\"m_audio_1\">[(na4)(dian3)(li4)(yi4)]</td><td id=\"m_audio_2\">[(qu4)(shang1)(hai4)(bie2)(ren2)]</td><td id=\"m_audio_3\"></td><td id=\"m_audio_4\">[(ni3)(zheng1)(wo3)(duo2)]</td><td id=\"m_audio_5\"></td><td id=\"m_audio_6\">[(bu4)(ze2)(shou3)(duan4)]</td><td id=\"m_audio_7\">[(zhe4)(yang4)(gan4)]</td><td id=\"m_audio_8\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(guây` lơ)(cưa` rấn)</td><td id=\"m_yueyin_1\">(na`)(ti:ẻn)(li` y`)</td><td id=\"m_yueyin_2\">(ch'uy`)(shang- hai`)(pi:ế rấn)</td><td id=\"m_yueyin_3\"></td><td id=\"m_yueyin_4\">(nỉ)(trâng-)(gủa)(túa)</td><td id=\"m_yueyin_5\"></td><td id=\"m_yueyin_6\">(pu`)(zứa)(shẩu toan`)</td><td id=\"m_yueyin_7\">(trưa` yang`)(can`)</td><td id=\"m_yueyin_8\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">為了個人</td><td id=\"m_hanzi_1\"><font color=\"#ec4899\">那</font>點利益</td><td id=\"m_hanzi_2\">去傷害別人</td><td id=\"m_hanzi_3\">,</td><td id=\"m_hanzi_4\">你爭我奪</td><td id=\"m_hanzi_5\">,</td><td id=\"m_hanzi_6\">不擇手段</td><td id=\"m_hanzi_7\">這樣幹</td><td id=\"m_hanzi_8\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">wèile gèrén</td><td id=\"m_pinyin_1\">nà diǎn lìyì</td><td id=\"m_pinyin_2\">qù shānghài biérén</td><td id=\"m_pinyin_3\"></td><td id=\"m_pinyin_4\">nǐ zhēng wǒ duó</td><td id=\"m_pinyin_5\"></td><td id=\"m_pinyin_6\">bù zé shǒuduàn</td><td id=\"m_pinyin_7\">zhèyàng gàn</td><td id=\"m_pinyin_8\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">vì để cá nhân</td><td id=\"m_nghia_1\">chút lợi ích <font color=\"#ec4899\">đó</font></td><td id=\"m_nghia_2\">đi làm hại người khác</td><td id=\"m_nghia_3\"></td><td id=\"m_nghia_4\">bạn tranh tôi đoạt</td><td id=\"m_nghia_5\"></td><td id=\"m_nghia_6\">bất trạch thủ đoạn</td><td id=\"m_nghia_7\">như này (mà) làm</td><td id=\"m_nghia_8\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>vì để cá nhân chút lợi ích đó đi làm hại người khác, bạn tranh tôi đoạt, bất trạch thủ đoạn như này (mà) làm.</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">chỉ vì chút đỉnh lợi ích cá nhân mà làm tổn hại người khác; người tranh kẻ đoạt, chẳng từ một thủ đoạn nào.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"為了個人","audio":"[(wei4)(le)(ge4)(ren2)]","pinyin":"wèile gèrén","yueyin":"(guây` lơ)(cưa` rấn)","nghia":"vì để cá nhân"},{"hanzi":"那點利益","audio":"[(na4)(dian3)(li4)(yi4)]","pinyin":"nà diǎn lìyì","yueyin":"(na`)(ti:ẻn)(li` y`)","nghia":"chút lợi ích đó"},{"hanzi":"去傷害別人","audio":"[(qu4)(shang1)(hai4)(bie2)(ren2)]","pinyin":"qù shānghài biérén","yueyin":"(ch'uy`)(shang- hai`)(pi:ế rấn)","nghia":"đi làm hại người khác"},{"hanzi":"你爭我奪","audio":"[(ni3)(zheng1)(wo3)(duo2)]","pinyin":"nǐ zhēng wǒ duó","yueyin":"(nỉ)(trâng-)(gủa)(túa)","nghia":"bạn tranh tôi đoạt"},{"hanzi":"不擇手段","audio":"[(bu4)(ze2)(shou3)(duan4)]","pinyin":"bù zé shǒuduàn","yueyin":"(pu`)(zứa)(shẩu toan`)","nghia":"bất trạch thủ đoạn (不擇: không kén chọn = bất chấp, bất từ)"},{"hanzi":"這樣幹","audio":"[(zhe4)(yang4)(gan4)]","pinyin":"zhèyàng gàn","yueyin":"(trưa` yang`)(can`)","nghia":"như này (mà) làm"}]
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