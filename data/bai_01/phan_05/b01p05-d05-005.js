/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d05-005",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d05-005)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(na4)(wei4)(shen2)(me)]</td><td id=\"m_audio_1\">[(jiao4)(qi4)(gong1)]</td><td id=\"m_audio_2\">[(ne)]</td><td id=\"m_audio_3\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(na`)(guây` shấn mơ)</td><td id=\"m_yueyin_1\">(chi:ao`)(ch'i` cung-)</td><td id=\"m_yueyin_2\">(nưa)</td><td id=\"m_yueyin_3\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">那<font color=\"#ec4899\">為甚麼</font></td><td id=\"m_hanzi_1\">叫氣功</td><td id=\"m_hanzi_2\">呢</td><td id=\"m_hanzi_3\">?</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">nà wèishénme</td><td id=\"m_pinyin_1\">jiào qìgōng</td><td id=\"m_pinyin_2\">ne</td><td id=\"m_pinyin_3\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">vậy<font color=\"#ec4899\"> tại sao</font></td><td id=\"m_nghia_1\">gọi là khí công</td><td id=\"m_nghia_2\">vậy?</td><td id=\"m_nghia_3\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>vậy tại sao gọi là khí công vậy?</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Vậy gọi ‘khí công’ là sao?</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"那為甚麼","audio":"[(na4)(wei4)(shen2)(me)]","pinyin":"nà wèishénme","yueyin":"(na`)(guây` shấn mơ)","nghia":"vậy tại sao"},{"hanzi":"叫氣功","audio":"[(jiao4)(qi4)(gong1)]","pinyin":"jiào qìgōng","yueyin":"(chi:ao`)(ch'i` cung-)","nghia":"gọi là khí công"},{"hanzi":"呢","audio":"[(ne)]","pinyin":"ne","yueyin":"(nưa)","nghia":"vậy?"}]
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