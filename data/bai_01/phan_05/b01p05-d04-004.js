/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d04-004",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d04-004)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(ta1)(jiu4)(shi4)]</td><td id=\"m_audio_1\">[(zhe4)(zhong3)(guan1)(nian4)]</td><td id=\"m_audio_2\"></td><td id=\"m_audio_3\">[(zhe4)(zhong3)(guan1)(nian4)]</td><td id=\"m_audio_4\">[(dui4)]</td><td id=\"m_audio_5\">[(ma)]</td><td id=\"m_audio_6\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(tha-)(chi:âu`)(shi*`)</td><td id=\"m_yueyin_1\">(trưa`)(trủng)(coan- ni:en`)</td><td id=\"m_yueyin_2\"></td><td id=\"m_yueyin_3\">(trưa`)(trủng)(coan- ni:en`)</td><td id=\"m_yueyin_4\">(tuây`)</td><td id=\"m_yueyin_5\">(ma)</td><td id=\"m_yueyin_6\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">他就是</td><td id=\"m_hanzi_1\"><font color=\"#ec4899\">這</font>種觀念</td><td id=\"m_hanzi_2\">。</td><td id=\"m_hanzi_3\"><font color=\"#ec4899\">這</font>種觀念</td><td id=\"m_hanzi_4\">對</td><td id=\"m_hanzi_5\">嗎</td><td id=\"m_hanzi_6\">?</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">tā jiù shì</td><td id=\"m_pinyin_1\">zhè zhǒng guānniàn</td><td id=\"m_pinyin_2\"></td><td id=\"m_pinyin_3\">zhè zhǒng guānniàn</td><td id=\"m_pinyin_4\">duì</td><td id=\"m_pinyin_5\">ma</td><td id=\"m_pinyin_6\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">anh ta chính là</td><td id=\"m_nghia_1\">chủng quan niệm<font color=\"#ec4899\"> này</font></td><td id=\"m_nghia_2\"></td><td id=\"m_nghia_3\">chủng quan niệm <font color=\"#ec4899\">này</font></td><td id=\"m_nghia_4\">đúng</td><td id=\"m_nghia_5\">không?</td><td id=\"m_nghia_6\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>anh ta chính là chủng quan niệm này. chủng quan niệm này đúng không?</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">họ có quan niệm kiểu như thế. Quan niệm như thế có đúng không?</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"他就是","audio":"[(ta1)(jiu4)(shi4)]","pinyin":"tā jiù shì","yueyin":"(tha-)(chi:âu`)(shi*`)","nghia":"anh ta chính là"},{"hanzi":"這種觀念","audio":"[(zhe4)(zhong3)(guan1)(nian4)]","pinyin":"zhè zhǒng guānniàn","yueyin":"(trưa`)(trủng)(coan- ni:en`)","nghia":"chủng quan niệm này"},{"hanzi":"這種觀念","audio":"[(zhe4)(zhong3)(guan1)(nian4)]","pinyin":"zhè zhǒng guānniàn","yueyin":"(trưa`)(trủng)(coan- ni:en`)","nghia":"chủng quan niệm này"},{"hanzi":"對","audio":"[(dui4)]","pinyin":"duì","yueyin":"(tuây`)","nghia":"đúng"},{"hanzi":"嗎","audio":"[(ma)]","pinyin":"ma","yueyin":"(ma)","nghia":"không?"}]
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