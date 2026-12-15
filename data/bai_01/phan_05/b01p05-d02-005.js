/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d02-005",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d02-005)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(zhe4)(hai2)(bu2)(shi4)]</td><td id=\"m_audio_1\">[(ge4)(xiu1)(lian4)(de2)(dao4)(zhe3)]</td><td id=\"m_audio_2\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(trưa`)(hái)(pú)(shi*`)</td><td id=\"m_yueyin_1\">(cưa`)(xi:âu- li:en`)(tứa tao` trửa)</td><td id=\"m_yueyin_2\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">這還不是</td><td id=\"m_hanzi_1\">個修煉<font color=\"#a855f7\">得道</font>者</td><td id=\"m_hanzi_2\">?</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">zhè hái bú shì</td><td id=\"m_pinyin_1\">gè xiūliàn dédàozhě</td><td id=\"m_pinyin_2\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">đây còn không phải</td><td id=\"m_nghia_1\">một tu luyện <font color=\"#a855f7\">đắc đạo</font> giả (sao)?</td><td id=\"m_nghia_2\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">đây còn không phải một tu luyện đắc đạo giả </font><font color=\"#64748b\"><i>(sao)</i></font><font color=\"#000000\">?</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Chẳng phải đó đã là người tu luyện đắc Đạo?</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"這還不是","audio":"[(zhe4)(hai2)(bu2)(shi4)]","pinyin":"zhè hái bú shì","yueyin":"(trưa`)(hái)(pú)(shi*`)","nghia":"đây còn không phải"},{"hanzi":"個修煉得道者","audio":"[(ge4)(xiu1)(lian4)(de2)(dao4)(zhe3)]","pinyin":"gè xiūliàn dédàozhě","yueyin":"(cưa`)(xi:âu- li:en`)(tứa tao` trửa)","nghia":"một tu luyện đắc đạo giả (sao)?"}]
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