/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d05-007",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d05-007)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(na4)(me)]</td><td id=\"m_audio_1\"></td><td id=\"m_audio_2\">[(shen2)(me)(shi2hou)]</td><td id=\"m_audio_3\">[(jian4)(cheng2)(de)]</td><td id=\"m_audio_4\">[(ne)]</td><td id=\"m_audio_5\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(na` mơ)</td><td id=\"m_yueyin_1\"></td><td id=\"m_yueyin_2\">(shấn mơ)(shí* hâu)</td><td id=\"m_yueyin_3\">(chi:en` tr'ấng)(tơ)</td><td id=\"m_yueyin_4\">(nưa)</td><td id=\"m_yueyin_5\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">那麼</td><td id=\"m_hanzi_1\">,</td><td id=\"m_hanzi_2\">甚麼時候</td><td id=\"m_hanzi_3\">建成的</td><td id=\"m_hanzi_4\">呢</td><td id=\"m_hanzi_5\">?</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">nàme</td><td id=\"m_pinyin_1\"></td><td id=\"m_pinyin_2\">shénme shíhou</td><td id=\"m_pinyin_3\">jiànchéng de</td><td id=\"m_pinyin_4\">ne</td><td id=\"m_pinyin_5\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">vậy thì</td><td id=\"m_nghia_1\"></td><td id=\"m_nghia_2\">lúc nào</td><td id=\"m_nghia_3\">kiến thành được</td><td id=\"m_nghia_4\">vậy</td><td id=\"m_nghia_5\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>vậy thì, lúc nào kiến thành được vậy?</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Vậy thử hỏi nó được xây dựng vào thời gian nào?</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"那麼","audio":"[(na4)(me)]","pinyin":"nàme","yueyin":"(na` mơ)","nghia":"vậy thì"},{"hanzi":"甚麼時候","audio":"[(shen2)(me)(shi2hou)]","pinyin":"shénme shíhou","yueyin":"(shấn mơ)(shí* hâu)","nghia":"lúc nào"},{"hanzi":"建成的","audio":"[(jian4)(cheng2)(de)]","pinyin":"jiànchéng de","yueyin":"(chi:en` tr'ấng)(tơ)","nghia":"kiến thành được (建成: kiến thành - xây dựng)"},{"hanzi":"呢","audio":"[(ne)]","pinyin":"ne","yueyin":"(nưa)","nghia":"trợ từ nghi vấn"}]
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