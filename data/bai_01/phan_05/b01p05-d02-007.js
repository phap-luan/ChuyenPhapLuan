/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d02-007",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d02-007)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(neng2)(shuo1)]</td><td id=\"m_audio_1\">[(he2)(chang2)(ren2)(yi2)(yang4)]</td><td id=\"m_audio_2\">[(ma)]</td><td id=\"m_audio_3\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(nấng)(shua-)</td><td id=\"m_yueyin_1\">(hứa)(tr'áng rấn)(ý yang`)</td><td id=\"m_yueyin_2\">(ma)</td><td id=\"m_yueyin_3\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">能說</td><td id=\"m_hanzi_1\"><font color=\"#ec4899\">和</font>常人<font color=\"#3b82f6\">一樣</font></td><td id=\"m_hanzi_2\">嗎</td><td id=\"m_hanzi_3\">?</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">néng shuō</td><td id=\"m_pinyin_1\">hé chángrén yíyàng</td><td id=\"m_pinyin_2\">ma</td><td id=\"m_pinyin_3\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">có thể nói</td><td id=\"m_nghia_1\"><font color=\"#ec4899\">cùng </font>người thường <font color=\"#3b82f6\">giống nhau</font></td><td id=\"m_nghia_2\">sao?</td><td id=\"m_nghia_3\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">có thể nói </font><font color=\"#ec4899\">cùng</font><font color=\"#000000\"> người thường giống nhau sao?</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Liệu có thể nói người ấy cũng như người thường?</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"能說","audio":"[(neng2)(shuo1)]","pinyin":"néng shuō","yueyin":"(nấng)(shua-)","nghia":"có thể nói"},{"hanzi":"和常人一樣","audio":"[(he2)(chang2)(ren2)(yi2)(yang4)]","pinyin":"hé chángrén yíyàng","yueyin":"(hứa)(tr'áng rấn)(ý yang`)","nghia":"cùng người thường giống nhau"},{"hanzi":"嗎","audio":"[(ma)]","pinyin":"ma","yueyin":"(ma)","nghia":"sao?"}]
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