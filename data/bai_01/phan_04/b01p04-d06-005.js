/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d06-005",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d06-005)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(you4)(zhu2)(jian4)(de)]</td><td id=\"m_audio_1\">[(fan2)(yan3)(chu1)]</td><td id=\"m_audio_2\">[(xin1)(de)(ren2)(lei4)]</td><td id=\"m_audio_3\"></td><td id=\"m_audio_4\">[(jin4)(ru4)(xin1)(de)(wen2)(ming2)]</td><td id=\"m_audio_5\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(yâu`)(trú chi:en`)(tơ)</td><td id=\"m_yueyin_1\">(fán yẻn)(tr'u-)</td><td id=\"m_yueyin_2\">(xin-)(tơ)(rấn lây`)</td><td id=\"m_yueyin_3\"></td><td id=\"m_yueyin_4\">(chin` ru`)(xin-)(tơ)(guấn míng)</td><td id=\"m_yueyin_5\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">又逐漸<font color=\"#3b82f6\">的</font></td><td id=\"m_hanzi_1\"><font color=\"#ec4899\">繁衍</font>出</td><td id=\"m_hanzi_2\">新的人類</td><td id=\"m_hanzi_3\">,</td><td id=\"m_hanzi_4\">進入新的文明</td><td id=\"m_hanzi_5\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">yòu zhújiàn de</td><td id=\"m_pinyin_1\">fányǎn chū</td><td id=\"m_pinyin_2\">xīn de rénlèi</td><td id=\"m_pinyin_3\"></td><td id=\"m_pinyin_4\">jìnrù xīn de wénmíng</td><td id=\"m_pinyin_5\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">lại từng bước <font color=\"#3b82f6\">mà</font></td><td id=\"m_nghia_1\"><font color=\"#ec4899\">sinh sôi</font> ra</td><td id=\"m_nghia_2\">mới về nhân loại</td><td id=\"m_nghia_3\"></td><td id=\"m_nghia_4\">tiến nhập mới về văn minh</td><td id=\"m_nghia_5\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">lại từng bước mà </font><font color=\"#ec4899\">sinh sôi</font><font color=\"#000000\"> ra [mới về nhân loại], tiến nhập [mới về văn minh].</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">dần dần sinh sôi thành [xã hội] nhân loại mới, tiến vào nền văn minh mới.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"又逐漸的","audio":"[(you4)(zhu2)(jian4)(de)]","pinyin":"yòu zhújiàn de","yueyin":"(yâu`)(trú chi:en`)(tơ)","nghia":"lại từng bước mà (的 = 地)"},{"hanzi":"繁衍出","audio":"[(fan2)(yan3)(chu1)]","pinyin":"fányǎn chū","yueyin":"(fán yẻn)(tr'u-)","nghia":"sinh sôi ra"},{"hanzi":"新的人類","audio":"[(xin1)(de)(ren2)(lei4)]","pinyin":"xīn de rénlèi","yueyin":"(xin-)(tơ)(rấn lây`)","nghia":"mới về nhân loại"},{"hanzi":"進入新的文明","audio":"[(jin4)(ru4)(xin1)(de)(wen2)(ming2)]","pinyin":"jìnrù xīn de wénmíng","yueyin":"(chin` ru`)(xin-)(tơ)(guấn míng)","nghia":"tiến nhập mới về văn minh"}]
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