/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d01-005",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d01-005)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(zhe4)(ge)(fo2)]</td><td id=\"m_audio_1\">[(shi4)(fan4)(yu3)]</td><td id=\"m_audio_2\"></td><td id=\"m_audio_3\">[(gu3)(yin4)(du4)(yu3)]</td><td id=\"m_audio_4\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(trưa` cưa)(fúa)</td><td id=\"m_yueyin_1\">(shi*`)(fan` ủy)</td><td id=\"m_yueyin_2\"></td><td id=\"m_yueyin_3\">(củ)(yin` tu`)(ủy)</td><td id=\"m_yueyin_4\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">這個「佛」</td><td id=\"m_hanzi_1\">是梵語</td><td id=\"m_hanzi_2\">,</td><td id=\"m_hanzi_3\">古印度語</td><td id=\"m_hanzi_4\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">zhège \"fó\"</td><td id=\"m_pinyin_1\">shì fànyǔ</td><td id=\"m_pinyin_2\"></td><td id=\"m_pinyin_3\">gǔ yìndù yǔ</td><td id=\"m_pinyin_4\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">chữ \"Phật\" này</td><td id=\"m_nghia_1\">là Phạn ngữ</td><td id=\"m_nghia_2\"></td><td id=\"m_nghia_3\">cổ Ấn Độ ngữ</td><td id=\"m_nghia_4\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>chữ \"Phật\" này là Phạn ngữ, cổ Ấn Độ ngữ.</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Chữ “Phật”4 là tiếng Phạn, tiếng Ấn Độ cổ.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"這個「佛」","audio":"[(zhe4)(ge)(fo2)]","pinyin":"zhège \"fó\"","yueyin":"(trưa` cưa)(fúa)","nghia":"chữ \"Phật\" này"},{"hanzi":"是梵語","audio":"[(shi4)(fan4)(yu3)]","pinyin":"shì fànyǔ","yueyin":"(shi*`)(fan` ủy)","nghia":"là Phạn ngữ"},{"hanzi":"古印度語","audio":"[(gu3)(yin4)(du4)(yu3)]","pinyin":"gǔ yìndù yǔ","yueyin":"(củ)(yin` tu`)(ủy)","nghia":"cổ Ấn Độ ngữ"}]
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