/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d04-007",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d04-007)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(ke3)]</td><td id=\"m_audio_1\">[(san1)(wan4)(nian2)(qian2)]</td><td id=\"m_audio_2\">[(shi4)(shei2)(fa1)(ming2)(le)]</td><td id=\"m_audio_3\">[(zhe4)(ge)(wang4)(yuan3)(jing4)]</td><td id=\"m_audio_4\">[(ne)]</td><td id=\"m_audio_5\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(khửa)</td><td id=\"m_yueyin_1\">(san- goan`)(ni:én)(ch'i:én)</td><td id=\"m_yueyin_2\">(shi*`)(shấy)(fa- míng)(lơ)</td><td id=\"m_yueyin_3\">(trưa` cưa)(goang` doản ching`)</td><td id=\"m_yueyin_4\">(nưa)</td><td id=\"m_yueyin_5\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">可</td><td id=\"m_hanzi_1\">三萬年前</td><td id=\"m_hanzi_2\">是<font color=\"#ec4899\">誰</font>發明了</td><td id=\"m_hanzi_3\">這個望遠鏡</td><td id=\"m_hanzi_4\">呢</td><td id=\"m_hanzi_5\">?</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">kě</td><td id=\"m_pinyin_1\">sānwàn nián qián</td><td id=\"m_pinyin_2\">shì shéi fāmíng le</td><td id=\"m_pinyin_3\">zhège wàngyuǎnjìng</td><td id=\"m_pinyin_4\">ne</td><td id=\"m_pinyin_5\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">nhưng</td><td id=\"m_nghia_1\">ba vạn năm trước</td><td id=\"m_nghia_2\">là <font color=\"#ec4899\">ai </font>phát minh ra</td><td id=\"m_nghia_3\">cái vọng viễn kính này</td><td id=\"m_nghia_4\">vậy</td><td id=\"m_nghia_5\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>nhưng ba vạn năm trước là ai phát minh ra cái vọng viễn kính này vậy?</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">vậy ai là người đã phát minh ra kính viễn vọng 3 vạn năm trước?</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"可","audio":"[(ke3)]","pinyin":"kě","yueyin":"(khửa)","nghia":"nhưng"},{"hanzi":"三萬年前","audio":"[(san1)(wan4)(nian2)(qian2)]","pinyin":"sānwàn nián qián","yueyin":"(san- goan`)(ni:én)(ch'i:én)","nghia":"ba vạn năm trước"},{"hanzi":"是誰發明了","audio":"[(shi4)(shei2)(fa1)(ming2)(le)]","pinyin":"shì shéi fāmíng le","yueyin":"(shi*`)(shấy)(fa- míng)(lơ)","nghia":"là ai phát minh ra"},{"hanzi":"這個望遠鏡","audio":"[(zhe4)(ge)(wang4)(yuan3)(jing4)]","pinyin":"zhège wàngyuǎnjìng","yueyin":"(trưa` cưa)(goang` doản ching`)","nghia":"cái vọng viễn kính này"},{"hanzi":"呢","audio":"[(ne)]","pinyin":"ne","yueyin":"(nưa)","nghia":"trợ từ nghi vấn"}]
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