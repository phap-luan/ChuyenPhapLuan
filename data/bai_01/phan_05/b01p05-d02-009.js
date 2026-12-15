/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d02-009",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d02-009)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(jiao4)(jue2)(zhe3)]</td><td id=\"m_audio_1\">[(bu2)(dui4)]</td><td id=\"m_audio_2\">[(ma)]</td><td id=\"m_audio_3\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(chi:ao`)(chuế trửa)</td><td id=\"m_yueyin_1\">(pú)(tuây`)</td><td id=\"m_yueyin_2\">(ma)</td><td id=\"m_yueyin_3\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">叫覺者</td><td id=\"m_hanzi_1\">不對</td><td id=\"m_hanzi_2\">嗎</td><td id=\"m_hanzi_3\">?</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">jiào juézhě</td><td id=\"m_pinyin_1\">bú duì</td><td id=\"m_pinyin_2\">ma</td><td id=\"m_pinyin_3\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">gọi là giác giả</td><td id=\"m_nghia_1\">không đúng</td><td id=\"m_nghia_2\">sao?</td><td id=\"m_nghia_3\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>gọi là giác giả không đúng sao?</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Gọi là ‘Giác Giả’ chẳng đúng sao?</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"叫覺者","audio":"[(jiao4)(jue2)(zhe3)]","pinyin":"jiào juézhě","yueyin":"(chi:ao`)(chuế trửa)","nghia":"gọi là giác giả"},{"hanzi":"不對","audio":"[(bu2)(dui4)]","pinyin":"bú duì","yueyin":"(pú)(tuây`)","nghia":"không đúng"},{"hanzi":"嗎","audio":"[(ma)]","pinyin":"ma","yueyin":"(ma)","nghia":"sao?"}]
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