/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d05-012",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d05-012)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(yu3)(zong1)(jiao4)(you3)(guan1)(xi4)(de)]</td><td id=\"m_audio_1\"></td><td id=\"m_audio_2\">[(wang2)(wang3)(dai4)(you3)]</td><td id=\"m_audio_3\">[(zong1)(jiao4)(se4)(cai3)(hen3)(nong2)]</td><td id=\"m_audio_4\">[(de)(yi2)(ge4)(ming2)(zi)]</td><td id=\"m_audio_5\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(ủy)(zung- chi:ao`)(yẩu)(coan- xi`)(tơ)</td><td id=\"m_yueyin_1\"></td><td id=\"m_yueyin_2\">(goáng goảng)(tai` yẩu)</td><td id=\"m_yueyin_3\">(zung- chi:ao`)(sưa` s'ải)(hẩn)(núng)</td><td id=\"m_yueyin_4\">(tơ)(ý)(cưa`)(míng zư)</td><td id=\"m_yueyin_5\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">與宗教有關係<font color=\"#3b82f6\">的</font></td><td id=\"m_hanzi_1\">,</td><td id=\"m_hanzi_2\"><font color=\"#ec4899\">往往</font>帶有</td><td id=\"m_hanzi_3\">宗教色彩很濃</td><td id=\"m_hanzi_4\">的一個名字</td><td id=\"m_hanzi_5\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">yǔ zōngjiào yǒu guānxì de</td><td id=\"m_pinyin_1\"></td><td id=\"m_pinyin_2\">wǎngwǎng dàiyǒu</td><td id=\"m_pinyin_3\">zōngjiào sècǎi hěn nóng</td><td id=\"m_pinyin_4\">de yí gè míngzi</td><td id=\"m_pinyin_5\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">cùng tôn giáo có quan hệ <font color=\"#3b82f6\">(de)</font></td><td id=\"m_nghia_1\"></td><td id=\"m_nghia_2\"><font color=\"#ec4899\">thường thường</font> có mang</td><td id=\"m_nghia_3\">tôn giáo sắc thái rất đậm</td><td id=\"m_nghia_4\">về một cái danh tự</td><td id=\"m_nghia_5\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">cùng tôn giáo có quan hệ </font><font color=\"#3b82f6\">(de)</font><font color=\"#000000\">, thường thường có mang tôn giáo sắc thái rất đậm về một cái danh tự.</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Và [những môn] có quan hệ đến tôn giáo thường có những cái tên mang đậm sắc thái tôn giáo.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"與宗教有關係的","audio":"[(yu3)(zong1)(jiao4)(you3)(guan1)(xi4)(de)]","pinyin":"yǔ zōngjiào yǒu guānxì de","yueyin":"(ủy)(zung- chi:ao`)(yẩu)(coan- xi`)(tơ)","nghia":"cùng tôn giáo có quan hệ (de)"},{"hanzi":"往往帶有","audio":"[(wang2)(wang3)(dai4)(you3)]","pinyin":"wǎngwǎng dàiyǒu","yueyin":"(goáng goảng)(tai` yẩu)","nghia":"thường thường có mang"},{"hanzi":"宗教色彩很濃","audio":"[(zong1)(jiao4)(se4)(cai3)(hen3)(nong2)]","pinyin":"zōngjiào sècǎi hěn nóng","yueyin":"(zung- chi:ao`)(sưa` s'ải)(hẩn)(núng)","nghia":"tôn giáo sắc thái rất đậm"},{"hanzi":"的一個名字","audio":"[(de)(yi2)(ge4)(ming2)(zi)]","pinyin":"de yí gè míngzi","yueyin":"(tơ)(ý)(cưa`)(míng zư)","nghia":"về một cái danh tự (tên)"}]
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