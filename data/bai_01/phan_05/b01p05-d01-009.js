/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d01-009",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d01-009)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(jiu4)(shi4)]</td><td id=\"m_audio_1\">[(jue2)(zhe3)]</td><td id=\"m_audio_2\"></td><td id=\"m_audio_3\">[(tong1)(guo4)(xiu1)(lian4)(jue2)(wu4)(le)]</td><td id=\"m_audio_4\">[(de)(ren2)]</td><td id=\"m_audio_5\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(chi:âu`)(shi*`)</td><td id=\"m_yueyin_1\">(chuế trửa)</td><td id=\"m_yueyin_2\"></td><td id=\"m_yueyin_3\">(thung- cua`)(xi:âu- li:en`)(chuế u`)(lơ)</td><td id=\"m_yueyin_4\">(tơ)(rấn)</td><td id=\"m_yueyin_5\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">就是</td><td id=\"m_hanzi_1\">覺者</td><td id=\"m_hanzi_2\">,</td><td id=\"m_hanzi_3\">通過<font color=\"#a855f7\">修煉</font>覺悟<font color=\"#ec4899\">了</font></td><td id=\"m_hanzi_4\">的人</td><td id=\"m_hanzi_5\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">jiù shì</td><td id=\"m_pinyin_1\">juézhě</td><td id=\"m_pinyin_2\"></td><td id=\"m_pinyin_3\">tōngguò xiūliàn juéwù le</td><td id=\"m_pinyin_4\">de rén</td><td id=\"m_pinyin_5\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">chính là</td><td id=\"m_nghia_1\">giác giả</td><td id=\"m_nghia_2\"></td><td id=\"m_nghia_3\"><font color=\"#ec4899\">đã </font>thông qua <font color=\"#a855f7\">tu luyện</font> giác ngộ</td><td id=\"m_nghia_4\">-người</td><td id=\"m_nghia_5\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">chính là giác giả, </font><font color=\"#ec4899\">đã </font><font color=\"#000000\">thông qua tu luyện giác ngộ</font><font color=\"#f97316\">-người</font></b><b><font color=\"#000000\">.</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Chính là ‘Giác Giả’, [là] người thông qua tu luyện mà giác ngộ.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"就是","audio":"[(jiu4)(shi4)]","pinyin":"jiù shì","yueyin":"(chi:âu`)(shi*`)","nghia":"chính là"},{"hanzi":"覺者","audio":"[(jue2)(zhe3)]","pinyin":"juézhě","yueyin":"(chuế trửa)","nghia":"giác giả"},{"hanzi":"通過修煉覺悟了","audio":"[(tong1)(guo4)(xiu1)(lian4)(jue2)(wu4)(le)]","pinyin":"tōngguò xiūliàn juéwù le","yueyin":"(thung- cua`)(xi:âu- li:en`)(chuế u`)(lơ)","nghia":"đã thông qua tu luyện giác ngộ"},{"hanzi":"的人","audio":"[(de)(ren2)]","pinyin":"de rén","yueyin":"(tơ)(rấn)","nghia":"-người"}]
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