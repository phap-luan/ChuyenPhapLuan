/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d01-008",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d01-008)]<br>\n          <span id=\"matrixTableWrapper\"></span></p><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(fan1)(yi4)(cheng2)(zhong1)(guo2)(hua4)]</td><td id=\"m_audio_1\"></td><td id=\"m_audio_2\">[(shi4)(shen2)(me)(yi4)(si4)]</td><td id=\"m_audio_3\">[(ne)]</td><td id=\"m_audio_4\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(fan- y`)(tr'ấng)(trung- cúa)(hoa`)</td><td id=\"m_yueyin_1\"></td><td id=\"m_yueyin_2\">(shi*`)(shấn mơ)(y` sư`)</td><td id=\"m_yueyin_3\">(nưa)</td><td id=\"m_yueyin_4\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\"><font color=\"#ec4899\">翻譯</font>成中國話</td><td id=\"m_hanzi_1\">,</td><td id=\"m_hanzi_2\">是甚麼意思</td><td id=\"m_hanzi_3\">呢</td><td id=\"m_hanzi_4\">?</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">fānyì chéng zhōngguó huà</td><td id=\"m_pinyin_1\"></td><td id=\"m_pinyin_2\">shì shénme yìsì</td><td id=\"m_pinyin_3\">ne</td><td id=\"m_pinyin_4\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\"><font color=\"#ec4899\">phiên dịch</font> thành Trung quốc thoại</td><td id=\"m_nghia_1\"></td><td id=\"m_nghia_2\">là cái gì ý nghĩa</td><td id=\"m_nghia_3\">vậy</td><td id=\"m_nghia_4\"></td></tr></tbody></table><br><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span><p></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>phiên dịch thành Trung quốc thoại, là cái gì ý nghĩa vậy?</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">[Nếu] dịch ra tiếng Trung Quốc, thì ý tưởng là gì?</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"翻譯成中國話","audio":"[(fan1)(yi4)(cheng2)(zhong1)(guo2)(hua4)]","pinyin":"fānyì chéng zhōngguó huà","yueyin":"(fan- y`)(tr'ấng)(trung- cúa)(hoa`)","nghia":"phiên dịch thành Trung quốc thoại (tiếng)"},{"hanzi":"是甚麼意思","audio":"[(shi4)(shen2)(me)(yi4)(si4)]","pinyin":"shì shénme yìsì","yueyin":"(shi*`)(shấn mơ)(y` sư`)","nghia":"là cái gì ý nghĩa"},{"hanzi":"呢","audio":"[(ne)]","pinyin":"ne","yueyin":"(nưa)","nghia":"vậy"}]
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