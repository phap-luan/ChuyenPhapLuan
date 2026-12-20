/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d05-002",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d05-002)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(ta1)(qi2)(shi2)]</td><td id=\"m_audio_1\">[(bu2)(jiao4)(zuo4)]</td><td id=\"m_audio_2\">[(qi4)(gong1)]</td><td id=\"m_audio_3\"></td><td id=\"m_audio_4\">[(jiao4)(zuo4)(shen2)(me)]</td><td id=\"m_audio_5\">[(ne)]</td><td id=\"m_audio_6\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(tha-)(ch'í shí*)</td><td id=\"m_yueyin_1\">(pú)(chi:ao` zua`)</td><td id=\"m_yueyin_2\">(ch'i` cung-)</td><td id=\"m_yueyin_3\"></td><td id=\"m_yueyin_4\">(chi:ao` zua`)(shấn mơ)</td><td id=\"m_yueyin_5\">(nưa)</td><td id=\"m_yueyin_6\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">它其實</td><td id=\"m_hanzi_1\">不叫作</td><td id=\"m_hanzi_2\">氣功</td><td id=\"m_hanzi_3\">,</td><td id=\"m_hanzi_4\">叫作甚麼</td><td id=\"m_hanzi_5\">呢</td><td id=\"m_hanzi_6\">?</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">tā qíshí</td><td id=\"m_pinyin_1\">bú jiàozuò</td><td id=\"m_pinyin_2\">qìgōng</td><td id=\"m_pinyin_3\"></td><td id=\"m_pinyin_4\">jiàozuò shénme</td><td id=\"m_pinyin_5\">ne</td><td id=\"m_pinyin_6\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">nó kỳ thực</td><td id=\"m_nghia_1\">không gọi là</td><td id=\"m_nghia_2\">khí công</td><td id=\"m_nghia_3\"></td><td id=\"m_nghia_4\">gọi là cái gì</td><td id=\"m_nghia_5\">vậy</td><td id=\"m_nghia_6\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>nó kỳ thực không gọi là khí công, gọi là cái gì vậy?</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Kỳ thực nó không được gọi là ‘khí công’; nó được gọi là gì?</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"它其實","audio":"[(ta1)(qi2)(shi2)]","pinyin":"tā qíshí","yueyin":"(tha-)(ch'í shí*)","nghia":"nó kỳ thực"},{"hanzi":"不叫作","audio":"[(bu2)(jiao4)(zuo4)]","pinyin":"bú jiàozuò","yueyin":"(pú)(chi:ao` zua`)","nghia":"không gọi là"},{"hanzi":"氣功","audio":"[(qi4)(gong1)]","pinyin":"qìgōng","yueyin":"(ch'i` cung-)","nghia":"khí công"},{"hanzi":"叫作甚麼","audio":"[(jiao4)(zuo4)(shen2)(me)]","pinyin":"jiàozuò shénme","yueyin":"(chi:ao` zua`)(shấn mơ)","nghia":"gọi là cái gì"},{"hanzi":"呢","audio":"[(ne)]","pinyin":"ne","yueyin":"(nưa)","nghia":"vậy"}]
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