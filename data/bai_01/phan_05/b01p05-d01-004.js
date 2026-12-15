/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d01-004",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d01-004)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(wo3)(gao4)(su)(da4)(jia1)]</td><td id=\"m_audio_1\"></td><td id=\"m_audio_2\">[(zhe4)(ge)(fo2)]</td><td id=\"m_audio_3\">[(bu2)(shi4)]</td><td id=\"m_audio_4\">[(mi2)(xin4)]</td><td id=\"m_audio_5\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(gủa)(cao` su)(ta` chi:a-)</td><td id=\"m_yueyin_1\"></td><td id=\"m_yueyin_2\">(trưa` cưa)(fúa)</td><td id=\"m_yueyin_3\">(pú)(shi*`)</td><td id=\"m_yueyin_4\">(mí xin`)</td><td id=\"m_yueyin_5\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">我告訴大家</td><td id=\"m_hanzi_1\">,</td><td id=\"m_hanzi_2\"><font color=\"#ec4899\">這</font>個「佛」</td><td id=\"m_hanzi_3\">不是</td><td id=\"m_hanzi_4\">迷信</td><td id=\"m_hanzi_5\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">wǒ gàosu dàjiā</td><td id=\"m_pinyin_1\"></td><td id=\"m_pinyin_2\">zhège \"fó\"</td><td id=\"m_pinyin_3\">bú shì</td><td id=\"m_pinyin_4\">míxìn</td><td id=\"m_pinyin_5\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">tôi nói cho mọi người</td><td id=\"m_nghia_1\"></td><td id=\"m_nghia_2\">chữ \"Phật\" <font color=\"#ec4899\">này</font></td><td id=\"m_nghia_3\">không phải</td><td id=\"m_nghia_4\">mê tín</td><td id=\"m_nghia_5\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>tôi nói cho mọi người, chữ \"Phật\" này không phải mê tín.</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Tôi nói cho mọi người hay, [chữ] “Phật” ấy không hề mê tín.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"我告訴大家","audio":"[(wo3)(gao4)(su)(da4)(jia1)]","pinyin":"wǒ gàosu dàjiā","yueyin":"(gủa)(cao` su)(ta` chi:a-)","nghia":"tôi nói cho mọi người"},{"hanzi":"這個「佛」","audio":"[(zhe4)(ge)(fo2)]","pinyin":"zhège \"fó\"","yueyin":"(trưa` cưa)(fúa)","nghia":"chữ \"Phật\" này"},{"hanzi":"不是","audio":"[(bu2)(shi4)]","pinyin":"bú shì","yueyin":"(pú)(shi*`)","nghia":"không phải"},{"hanzi":"迷信","audio":"[(mi2)(xin4)]","pinyin":"míxìn","yueyin":"(mí xin`)","nghia":"mê tín"}]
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