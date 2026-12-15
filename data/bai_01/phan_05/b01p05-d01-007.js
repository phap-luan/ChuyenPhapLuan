/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d01-007",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d01-007)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(chuan2)(lai2)(chuan2)(qu4)]</td><td id=\"m_audio_1\"></td><td id=\"m_audio_2\">[(wo3)(men)(zhong1)(guo2)(ren2)]</td><td id=\"m_audio_3\">[(jiu4)(sheng3)(lve4)(le)]</td><td id=\"m_audio_4\">[(yi2)(ge4)(zi4)]</td><td id=\"m_audio_5\"></td><td id=\"m_audio_6\">[(ba3)(ta1)(jiao4)(cheng2)]</td><td id=\"m_audio_7\">[(fo2)(le)]</td><td id=\"m_audio_8\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(tr'oán)(lái)(tr'oán)(ch'uy`)</td><td id=\"m_yueyin_1\"></td><td id=\"m_yueyin_2\">(gủa mân)(trung- cúa rấn)</td><td id=\"m_yueyin_3\">(chi:âu`)(shẩng luê`)(lơ)</td><td id=\"m_yueyin_4\">(ý)(cưa`)(zư`*)</td><td id=\"m_yueyin_5\"></td><td id=\"m_yueyin_6\">(pả)(tha-)(chi:ao` tr'ấng)</td><td id=\"m_yueyin_7\">(fúa)(lơ)</td><td id=\"m_yueyin_8\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">傳來傳去</td><td id=\"m_hanzi_1\">,</td><td id=\"m_hanzi_2\">我們中國人</td><td id=\"m_hanzi_3\">就省略<font color=\"#ec4899\">了</font></td><td id=\"m_hanzi_4\">一個字</td><td id=\"m_hanzi_5\">,</td><td id=\"m_hanzi_6\">把它叫成</td><td id=\"m_hanzi_7\">「佛」了</td><td id=\"m_hanzi_8\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">chuán lái chuán qù</td><td id=\"m_pinyin_1\"></td><td id=\"m_pinyin_2\">wǒmen zhōngguórén</td><td id=\"m_pinyin_3\">jiù shěnglüè le</td><td id=\"m_pinyin_4\">yí gè zì</td><td id=\"m_pinyin_5\"></td><td id=\"m_pinyin_6\">bǎ tā jiàochéng</td><td id=\"m_pinyin_7\">\"fó\" le</td><td id=\"m_pinyin_8\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">truyền đến truyền đi</td><td id=\"m_nghia_1\"></td><td id=\"m_nghia_2\">chúng ta Trung Quốc nhân</td><td id=\"m_nghia_3\">liền tỉnh lược<font color=\"#ec4899\"> bớt</font></td><td id=\"m_nghia_4\">một cái chữ</td><td id=\"m_nghia_5\"></td><td id=\"m_nghia_6\">đem nó gọi thành</td><td id=\"m_nghia_7\">\"Phật\" rồi</td><td id=\"m_nghia_8\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>truyền đến truyền đi, chúng ta Trung Quốc nhân liền tỉnh lược bớt một cái chữ, đem nó gọi thành \"Phật\" rồi.</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Truyền tới truyền lui, người Trung Quốc chúng ta lược bớt đi một chữ, đọc thành “Phật”.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"傳來傳去","audio":"[(chuan2)(lai2)(chuan2)(qu4)]","pinyin":"chuán lái chuán qù","yueyin":"(tr'oán)(lái)(tr'oán)(ch'uy`)","nghia":"truyền đến truyền đi"},{"hanzi":"我們中國人","audio":"[(wo3)(men)(zhong1)(guo2)(ren2)]","pinyin":"wǒmen zhōngguórén","yueyin":"(gủa mân)(trung- cúa rấn)","nghia":"chúng ta Trung Quốc nhân"},{"hanzi":"就省略了","audio":"[(jiu4)(sheng3)(lve4)(le)]","pinyin":"jiù shěnglüè le","yueyin":"(chi:âu`)(shẩng luê`)(lơ)","nghia":"liền tỉnh lược bớt (bỏ bớt)"},{"hanzi":"一個字","audio":"[(yi2)(ge4)(zi4)]","pinyin":"yí gè zì","yueyin":"(ý)(cưa`)(zư`*)","nghia":"một cái chữ"},{"hanzi":"把它叫成","audio":"[(ba3)(ta1)(jiao4)(cheng2)]","pinyin":"bǎ tā jiàochéng","yueyin":"(pả)(tha-)(chi:ao` tr'ấng)","nghia":"đem nó gọi thành"},{"hanzi":"「佛」了","audio":"[(fo2)(le)]","pinyin":"\"fó\" le","yueyin":"(fúa)(lơ)","nghia":"\"Phật\" rồi"}]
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