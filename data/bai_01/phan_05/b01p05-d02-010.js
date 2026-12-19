/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d02-010",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d02-010)]<br>\n          <span id=\"matrixTableWrapper\"></span></p><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(fan1)(yi4)(cheng2)]</td><td id=\"m_audio_1\">[(gu3)(yin4)(du4)(hua4)]</td><td id=\"m_audio_2\">[(jiu4)(shi4)(fo2)]</td><td id=\"m_audio_3\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(fan- y`)(tr'ấng)</td><td id=\"m_yueyin_1\">(củ)(yin` tu`)(hoa`)</td><td id=\"m_yueyin_2\">(chi:âu`)(shi*`)(fúa)</td><td id=\"m_yueyin_3\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\"><font color=\"#ec4899\">翻譯</font>成</td><td id=\"m_hanzi_1\">古印度話</td><td id=\"m_hanzi_2\">就是佛</td><td id=\"m_hanzi_3\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">fānyì chéng</td><td id=\"m_pinyin_1\">gǔ yìndù huà</td><td id=\"m_pinyin_2\">jiù shì fó</td><td id=\"m_pinyin_3\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\"><font color=\"#ec4899\">phiên dịch</font> thành</td><td id=\"m_nghia_1\">cổ Ấn Độ thoại</td><td id=\"m_nghia_2\">chính là \"Phật\"</td><td id=\"m_nghia_3\"></td></tr></tbody></table><br><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span><p></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#ec4899\">phiên dịch</font><font color=\"#000000\"> thành cổ Ấn Độ thoại chính là \"Phật\".</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Dịch thành tiếng Ấn Độ cổ thì chính là ‘Phật’.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"翻譯成","audio":"[(fan1)(yi4)(cheng2)]","pinyin":"fānyì chéng","yueyin":"(fan- y`)(tr'ấng)","nghia":"phiên dịch thành"},{"hanzi":"古印度話","audio":"[(gu3)(yin4)(du4)(hua4)]","pinyin":"gǔ yìndù huà","yueyin":"(củ)(yin` tu`)(hoa`)","nghia":"cổ Ấn Độ thoại (tiếng)"},{"hanzi":"就是佛","audio":"[(jiu4)(shi4)(fo2)]","pinyin":"jiù shì fó","yueyin":"(chi:âu`)(shi*`)(fúa)","nghia":"chính là \"Phật\""}]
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