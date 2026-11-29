/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p03-d04-015",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p03-d04-015)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(zuo4)(wei2)(yi2)(ge4)(ren2)]</td><td id=\"m_audio_1\"></td><td id=\"m_audio_2\">[(neng2)(gou4)(shun4)(ying4)]</td><td id=\"m_audio_3\">[(yu3)(zhou4)(zhen1)(shan4)(ren3)]</td><td id=\"m_audio_4\">[(zhe4)(ge)(te4)(xing4)]</td><td id=\"m_audio_5\"></td><td id=\"m_audio_6\">[(na4)(cai2)(shi4)]</td><td id=\"m_audio_7\">[(ge4)(hao3)(ren2)]</td><td id=\"m_audio_8\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(zua` guấy)(ý)(cưa`)(rấn)</td><td id=\"m_yueyin_1\"></td><td id=\"m_yueyin_2\">(nấng câu`)(shuân` ying`)</td><td id=\"m_yueyin_3\">(ủy trâu`)(trân-)(shan`)(rẩn)</td><td id=\"m_yueyin_4\">(trưa` cưa)(thưa` xing`)</td><td id=\"m_yueyin_5\"></td><td id=\"m_yueyin_6\">(na`)(s'ái)(shi*`)</td><td id=\"m_yueyin_7\">(cưa`)(hảo rấn)</td><td id=\"m_yueyin_8\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">作為一個人</td><td id=\"m_hanzi_1\">,</td><td id=\"m_hanzi_2\">能夠順應</td><td id=\"m_hanzi_3\">宇宙真、善、忍</td><td id=\"m_hanzi_4\">這個特性</td><td id=\"m_hanzi_5\">,</td><td id=\"m_hanzi_6\">那才是</td><td id=\"m_hanzi_7\">個好人</td><td id=\"m_hanzi_8\">;</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">zuòwéi yí gè rén</td><td id=\"m_pinyin_1\"></td><td id=\"m_pinyin_2\">nénggòu shùnyìng</td><td id=\"m_pinyin_3\">yǔzhòu zhēn shàn rěn</td><td id=\"m_pinyin_4\">zhège tèxìng</td><td id=\"m_pinyin_5\"></td><td id=\"m_pinyin_6\">nà cái shì</td><td id=\"m_pinyin_7\">gè hǎorén</td><td id=\"m_pinyin_8\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">với tư cách một con người</td><td id=\"m_nghia_1\"></td><td id=\"m_nghia_2\">có thể thuận theo</td><td id=\"m_nghia_3\">vũ trụ Chân, Thiện, Nhẫn</td><td id=\"m_nghia_4\">đặc tính này</td><td id=\"m_nghia_5\"></td><td id=\"m_nghia_6\">vậy mới là</td><td id=\"m_nghia_7\">một người tốt</td><td id=\"m_nghia_8\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>với tư cách một con người, có thể thuận theo vũ trụ Chân, Thiện, Nhẫn đặc tính này, vậy mới là một người tốt;</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Là một cá nhân, nếu thuận với đặc tính Chân-Thiện-Nhẫn này của vũ trụ, thì mới là một người tốt;</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"作為一個人","audio":"[(zuo4)(wei2)(yi2)(ge4)(ren2)]","pinyin":"zuòwéi yí gè rén","yueyin":"(zua` guấy)(ý)(cưa`)(rấn)","nghia":"với tư cách một con người"},{"hanzi":"能夠順應","audio":"[(neng2)(gou4)(shun4)(ying4)]","pinyin":"nénggòu shùnyìng","yueyin":"(nấng câu`)(shuân` ying`)","nghia":"có thể thuận theo"},{"hanzi":"宇宙真、善、忍","audio":"[(yu3)(zhou4)(zhen1)(shan4)(ren3)]","pinyin":"yǔzhòu zhēn shàn rěn","yueyin":"(ủy trâu`)(trân-)(shan`)(rẩn)","nghia":"vũ trụ Chân, Thiện, Nhẫn"},{"hanzi":"這個特性","audio":"[(zhe4)(ge)(te4)(xing4)]","pinyin":"zhège tèxìng","yueyin":"(trưa` cưa)(thưa` xing`)","nghia":"đặc tính này"},{"hanzi":"那才是","audio":"[(na4)(cai2)(shi4)]","pinyin":"nà cái shì","yueyin":"(na`)(s'ái)(shi*`)","nghia":"vậy mới là"},{"hanzi":"個好人","audio":"[(ge4)(hao3)(ren2)]","pinyin":"gè hǎorén","yueyin":"(cưa`)(hảo rấn)","nghia":"một người tốt"}]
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