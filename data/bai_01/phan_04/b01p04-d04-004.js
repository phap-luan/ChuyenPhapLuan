/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d04-004",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d04-004)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(san1)(wan4)(nian2)(qian2)(de)(ren2)]</td><td id=\"m_audio_1\"></td><td id=\"m_audio_2\">[(zen3)(me)(hui4)]</td><td id=\"m_audio_3\">[(zhi1)(bu4)(chuan1)(yi1)]</td><td id=\"m_audio_4\">[(ne)]</td><td id=\"m_audio_5\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(san- goan`)(ni:én)(ch'i:én)(tơ)(rấn)</td><td id=\"m_yueyin_1\"></td><td id=\"m_yueyin_2\">(zẩn mơ)(huây`)</td><td id=\"m_yueyin_3\">(tri*- pu`)(tr'oan-)(y-)</td><td id=\"m_yueyin_4\">(nưa)</td><td id=\"m_yueyin_5\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">三萬年前的人</td><td id=\"m_hanzi_1\">,</td><td id=\"m_hanzi_2\">怎麼會</td><td id=\"m_hanzi_3\"><font color=\"#a855f7\">織布</font>穿衣</td><td id=\"m_hanzi_4\">呢</td><td id=\"m_hanzi_5\">?</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">sānwàn nián qián de rén</td><td id=\"m_pinyin_1\"></td><td id=\"m_pinyin_2\">zěnme huì</td><td id=\"m_pinyin_3\">zhībù chuān yī</td><td id=\"m_pinyin_4\">ne</td><td id=\"m_pinyin_5\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">ba vạn năm trước về con người</td><td id=\"m_nghia_1\"></td><td id=\"m_nghia_2\">làm sao biết</td><td id=\"m_nghia_3\"><font color=\"#a855f7\">dệt vải</font> mặc áo</td><td id=\"m_nghia_4\">vậy</td><td id=\"m_nghia_5\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>ba vạn năm trước về con người, làm sao biết dệt vải mặc áo vậy?</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Con người 3 vạn năm trước hỏi biết dệt vải may áo là sao?</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"三萬年前的人","audio":"[(san1)(wan4)(nian2)(qian2)(de)(ren2)]","pinyin":"sānwàn nián qián de rén","yueyin":"(san- goan`)(ni:én)(ch'i:én)(tơ)(rấn)","nghia":"ba vạn năm trước về con người"},{"hanzi":"怎麼會","audio":"[(zen3)(me)(hui4)]","pinyin":"zěnme huì","yueyin":"(zẩn mơ)(huây`)","nghia":"làm sao biết"},{"hanzi":"織布穿衣","audio":"[(zhi1)(bu4)(chuan1)(yi1)]","pinyin":"zhībù chuān yī","yueyin":"(tri*- pu`)(tr'oan-)(y-)","nghia":"dệt vải mặc áo"},{"hanzi":"呢","audio":"[(ne)]","pinyin":"ne","yueyin":"(nưa)","nghia":"trợ từ nghi vấn"}]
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