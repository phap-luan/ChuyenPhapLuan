/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d02-008",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d02-008)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(hai2)(bu2)(shi4)]</td><td id=\"m_audio_1\">[(ge4)(xiu1)(lian4)(jue2)(wu4)(le)(de)(ren2)]</td><td id=\"m_audio_2\">[(ma)]</td><td id=\"m_audio_3\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(hái)(pú)(shi*`)</td><td id=\"m_yueyin_1\">(cưa`)(xi:âu- li:en`)(chuế u`)(lơ)(tơ)(rấn)</td><td id=\"m_yueyin_2\">(ma)</td><td id=\"m_yueyin_3\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">還不是</td><td id=\"m_hanzi_1\">個修煉覺悟<font color=\"#ec4899\">了</font><font color=\"#f97316\">的人</font></td><td id=\"m_hanzi_2\">嗎</td><td id=\"m_hanzi_3\">?</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">hái bú shì</td><td id=\"m_pinyin_1\">gè xiūliàn juéwù le de rén</td><td id=\"m_pinyin_2\">ma</td><td id=\"m_pinyin_3\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">còn không phải</td><td id=\"m_nghia_1\">một<font color=\"#ec4899\"> đã</font> tu luyện giác ngộ<font color=\"#f97316\">-người</font></td><td id=\"m_nghia_2\">sao?</td><td id=\"m_nghia_3\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">còn không phải một [đã tu luyện giác ngộ]-</font><font color=\"#f97316\">người</font><font color=\"#000000\"> sao?</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">còn không phải người tu luyện giác ngộ là gì?</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"還不是","audio":"[(hai2)(bu2)(shi4)]","pinyin":"hái bú shì","yueyin":"(hái)(pú)(shi*`)","nghia":"còn không phải"},{"hanzi":"個修煉覺悟了的人","audio":"[(ge4)(xiu1)(lian4)(jue2)(wu4)(le)(de)(ren2)]","pinyin":"gè xiūliàn juéwù le de rén","yueyin":"(cưa`)(xi:âu- li:en`)(chuế u`)(lơ)(tơ)(rấn)","nghia":"một đã tu luyện giác ngộ-người"},{"hanzi":"嗎","audio":"[(ma)]","pinyin":"ma","yueyin":"(ma)","nghia":"sao?"}]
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