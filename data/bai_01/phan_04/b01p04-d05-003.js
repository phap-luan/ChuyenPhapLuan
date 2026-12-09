/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d05-003",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d05-003)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(yi1)(jiu3)(qi1)(er4)(nian2)]</td><td id=\"m_audio_1\"></td><td id=\"m_audio_2\">[(fa3)(guo2)]</td><td id=\"m_audio_3\">[(yi4)(jia1)(gong1)(chang3)]</td><td id=\"m_audio_4\">[(jin4)(kou3)(le)]</td><td id=\"m_audio_5\">[(zhe4)(zhong3)(you2)(kuang4)(shi2)]</td><td id=\"m_audio_6\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(y-)(chi:ẩu)(ch'i-)(ơ`)(ni:én)</td><td id=\"m_yueyin_1\"></td><td id=\"m_yueyin_2\">(fả cúa)</td><td id=\"m_yueyin_3\">(y`)(chi:a-)(cung- tr'ảng)</td><td id=\"m_yueyin_4\">(chin` khẩu)(lơ)</td><td id=\"m_yueyin_5\">(trưa`)(trủng)(yấu)(khoang` shí*)</td><td id=\"m_yueyin_6\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">一九七二年</td><td id=\"m_hanzi_1\">,</td><td id=\"m_hanzi_2\">法國</td><td id=\"m_hanzi_3\">一家工廠</td><td id=\"m_hanzi_4\">進口<font color=\"#ec4899\">了</font></td><td id=\"m_hanzi_5\"><font color=\"#ec4899\">這</font>種鈾礦石</td><td id=\"m_hanzi_6\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">yī jiǔ qī èr nián</td><td id=\"m_pinyin_1\"></td><td id=\"m_pinyin_2\">fǎguó</td><td id=\"m_pinyin_3\">yì jiā gōngchǎng</td><td id=\"m_pinyin_4\">jìnkǒu le</td><td id=\"m_pinyin_5\">zhè zhǒng yóu kuàngshí</td><td id=\"m_pinyin_6\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">năm 1972</td><td id=\"m_nghia_1\"></td><td id=\"m_nghia_2\">Pháp quốc</td><td id=\"m_nghia_3\">một nhà công xưởng</td><td id=\"m_nghia_4\"><font color=\"#ec4899\">đã</font> nhập khẩu</td><td id=\"m_nghia_5\">chủng Do khoáng thạch <font color=\"#ec4899\">này</font></td><td id=\"m_nghia_6\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>năm 1972, Pháp quốc một nhà công xưởng đã nhập khẩu chủng Do khoáng thạch này.</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Năm 1972, một nhà máy ở Pháp nhập khẩu quặng uranium ấy.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"一九七二年","audio":"[(yi1)(jiu3)(qi1)(er4)(nian2)]","pinyin":"yī jiǔ qī èr nián","yueyin":"(y-)(chi:ẩu)(ch'i-)(ơ`)(ni:én)","nghia":"năm 1972"},{"hanzi":"法國","audio":"[(fa3)(guo2)]","pinyin":"fǎguó","yueyin":"(fả cúa)","nghia":"Pháp quốc"},{"hanzi":"一家工廠","audio":"[(yi4)(jia1)(gong1)(chang3)]","pinyin":"yì jiā gōngchǎng","yueyin":"(y`)(chi:a-)(cung- tr'ảng)","nghia":"một nhà công xưởng (nhà máy)"},{"hanzi":"進口了","audio":"[(jin4)(kou3)(le)]","pinyin":"jìnkǒu le","yueyin":"(chin` khẩu)(lơ)","nghia":"đã nhập khẩu"},{"hanzi":"這種鈾礦石","audio":"[(zhe4)(zhong3)(you2)(kuang4)(shi2)]","pinyin":"zhè zhǒng yóu kuàngshí","yueyin":"(trưa`)(trủng)(yấu)(khoang` shí*)","nghia":"chủng Do khoáng thạch này"}]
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