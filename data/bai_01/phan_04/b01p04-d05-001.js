/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d05-001",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d05-001)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(zai4)(shuo1)]</td><td id=\"m_audio_1\">[(yuan3)(yi4)(dian3)(de)]</td><td id=\"m_audio_2\"></td><td id=\"m_audio_3\">[(fei1)(zhou1)]</td><td id=\"m_audio_4\">[(you3)(ge4)(jia1)(peng2)(gong4)(he2)(guo2)]</td><td id=\"m_audio_5\">[(you3)(you2)(kuang4)(shi2)]</td><td id=\"m_audio_6\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(zai`)(shua-)</td><td id=\"m_yueyin_1\">(doản)(y` ti:ẻn)(tơ)</td><td id=\"m_yueyin_2\"></td><td id=\"m_yueyin_3\">(fây- trâu-)</td><td id=\"m_yueyin_4\">(yẩu)(cưa`)(chi:a- p'ấng)(cung` hứa cúa)</td><td id=\"m_yueyin_5\">(yẩu)(yấu)(khoang` shí*)</td><td id=\"m_yueyin_6\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">再說</td><td id=\"m_hanzi_1\">遠一點<font color=\"#3b82f6\">的</font></td><td id=\"m_hanzi_2\">,</td><td id=\"m_hanzi_3\">非洲</td><td id=\"m_hanzi_4\">有個加蓬共和國</td><td id=\"m_hanzi_5\">有<font color=\"#a855f7\">鈾</font>礦石</td><td id=\"m_hanzi_6\">,</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">zài shuō</td><td id=\"m_pinyin_1\">yuǎn yìdiǎn de</td><td id=\"m_pinyin_2\"></td><td id=\"m_pinyin_3\">fēizhōu</td><td id=\"m_pinyin_4\">yǒu gè jiāpéng gònghéguó</td><td id=\"m_pinyin_5\">yǒu yóu kuàngshí</td><td id=\"m_pinyin_6\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">lại nói</td><td id=\"m_nghia_1\">xa một chút (de)</td><td id=\"m_nghia_2\"></td><td id=\"m_nghia_3\">Phi châu</td><td id=\"m_nghia_4\">có một Gia Bồng Cộng hòa quốc</td><td id=\"m_nghia_5\">có <font color=\"#a855f7\">Do</font> khoáng thạch</td><td id=\"m_nghia_6\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\" style=\"font-weight: bold;\">lại nói xa một chút </font><font color=\"#3b82f6\" style=\"\"><i style=\"\">(de)</i></font><font color=\"#000000\" style=\"font-weight: bold;\">, Phi châu có một Gia Bồng Cộng hòa quốc có Do khoáng thạch,</font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Nói xa hơn nữa, ở châu Phi có nước Cộng Hoà Gabon có một mỏ quặng uranium;</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"再說","audio":"[(zai4)(shuo1)]","pinyin":"zài shuō","yueyin":"(zai`)(shua-)","nghia":"lại nói"},{"hanzi":"遠一點的","audio":"[(yuan3)(yi4)(dian3)(de)]","pinyin":"yuǎn yìdiǎn de","yueyin":"(doản)(y` ti:ẻn)(tơ)","nghia":"xa một chút (de)"},{"hanzi":"非洲","audio":"[(fei1)(zhou1)]","pinyin":"fēizhōu","yueyin":"(fây- trâu-)","nghia":"Phi châu"},{"hanzi":"有個加蓬共和國","audio":"[(you3)(ge4)(jia1)(peng2)(gong4)(he2)(guo2)]","pinyin":"yǒu gè jiāpéng gònghéguó","yueyin":"(yẩu)(cưa`)(chi:a- p'ấng)(cung` hứa cúa)","nghia":"có một Gia Bồng Cộng hòa quốc (CH gabon)"},{"hanzi":"有鈾礦石","audio":"[(you3)(you2)(kuang4)(shi2)]","pinyin":"yǒu yóu kuàngshí","yueyin":"(yẩu)(yấu)(khoang` shí*)","nghia":"có Do khoáng thạch (uranium khoáng thạch)"}]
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