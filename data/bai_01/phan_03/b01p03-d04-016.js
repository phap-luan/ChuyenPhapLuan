/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p03-d04-016",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p03-d04-016)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(bei4)(li2)]</td><td id=\"m_audio_1\">[(zhe4)(ge)(te4)(xing4)]</td><td id=\"m_audio_2\">[(er2)(xing2)(de)(ren2)]</td><td id=\"m_audio_3\"></td><td id=\"m_audio_4\">[(na4)(shi4)]</td><td id=\"m_audio_5\">[(zhen1)(zheng4)(de)(huai4)(ren2)]</td><td id=\"m_audio_6\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(pây` lí)</td><td id=\"m_yueyin_1\">(trưa` cưa)(thưa` xing`)</td><td id=\"m_yueyin_2\">(ớ)(xíng)(tơ)(rấn)</td><td id=\"m_yueyin_3\"></td><td id=\"m_yueyin_4\">(na`)(shi*`)</td><td id=\"m_yueyin_5\">(trân- trâng`)(tơ)(hoai` rấn)</td><td id=\"m_yueyin_6\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\"><font color=\"#a855f7\">背離</font></td><td id=\"m_hanzi_1\"><font color=\"#a855f7\">這個特性</font></td><td id=\"m_hanzi_2\"><font color=\"#a855f7\">而</font><font color=\"#ec4899\">行</font>的<font color=\"#f97316\">人</font></td><td id=\"m_hanzi_3\">,</td><td id=\"m_hanzi_4\">那是</td><td id=\"m_hanzi_5\">真正的壞人</td><td id=\"m_hanzi_6\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">bèilí</td><td id=\"m_pinyin_1\">zhège tèxìng</td><td id=\"m_pinyin_2\">ér xíng de rén</td><td id=\"m_pinyin_3\"></td><td id=\"m_pinyin_4\">nà shì</td><td id=\"m_pinyin_5\">zhēnzhèng de huàirén</td><td id=\"m_pinyin_6\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\"><font color=\"#a855f7\">đi ngược</font></td><td id=\"m_nghia_1\"><font color=\"#a855f7\">đặc tính này</font></td><td id=\"m_nghia_2\"><font color=\"#a855f7\">mà</font><font color=\"#ec4899\"> hành (động)</font> về <font color=\"#f97316\">những người</font></td><td id=\"m_nghia_3\"></td><td id=\"m_nghia_4\">đó là</td><td id=\"m_nghia_5\">chân chính về người xấu</td><td id=\"m_nghia_6\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">[</font><font color=\"#a855f7\">đi ngược đặc tính này mà hành </font><font color=\"#64748b\"><i>(động)</i></font><font color=\"#000000\">] về </font><font color=\"#f97316\">những người</font><font color=\"#000000\">, đó là chân chính về người xấu.</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">còn người hành xử trái biệt với đặc tính này, thì đúng là một người xấu.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"背離","audio":"[(bei4)(li2)]","pinyin":"bèilí","yueyin":"(pây` lí)","nghia":"đi ngược"},{"hanzi":"這個特性","audio":"[(zhe4)(ge)(te4)(xing4)]","pinyin":"zhège tèxìng","yueyin":"(trưa` cưa)(thưa` xing`)","nghia":"đặc tính này"},{"hanzi":"而行的人","audio":"[(er2)(xing2)(de)(ren2)]","pinyin":"ér xíng de rén","yueyin":"(ớ)(xíng)(tơ)(rấn)","nghia":"mà hành (động) về những người"},{"hanzi":"那是","audio":"[(na4)(shi4)]","pinyin":"nà shì","yueyin":"(na`)(shi*`)","nghia":"đó là"},{"hanzi":"真正的壞人","audio":"[(zhen1)(zheng4)(de)(huai4)(ren2)]","pinyin":"zhēnzhèng de huàirén","yueyin":"(trân- trâng`)(tơ)(hoai` rấn)","nghia":"chân chính về người xấu"}]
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