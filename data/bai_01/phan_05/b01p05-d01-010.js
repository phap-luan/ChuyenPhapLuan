/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d01-010",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d01-010)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(zhe4)(li3)]</td><td id=\"m_audio_1\">[(na2)(you3)]</td><td id=\"m_audio_2\">[(mi2)(xin4)(se4)(cai3)]</td><td id=\"m_audio_3\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(trưa` lỉ)</td><td id=\"m_yueyin_1\">(ná)(yẩu)</td><td id=\"m_yueyin_2\">(mí xin`)(sưa` s'ải)</td><td id=\"m_yueyin_3\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">這裏</td><td id=\"m_hanzi_1\">哪有</td><td id=\"m_hanzi_2\">迷信色彩</td><td id=\"m_hanzi_3\">?</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">zhèlǐ</td><td id=\"m_pinyin_1\">nǎ yǒu</td><td id=\"m_pinyin_2\">míxìn sècǎi</td><td id=\"m_pinyin_3\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">ở đây</td><td id=\"m_nghia_1\">đâu có</td><td id=\"m_nghia_2\">mê tín sắc thái</td><td id=\"m_nghia_3\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>ở đây đâu có mê tín sắc thái?</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Ở đây nào có mang màu sắc mê tín gì?</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"這裏","audio":"[(zhe4)(li3)]","pinyin":"zhèlǐ","yueyin":"(trưa` lỉ)","nghia":"ở đây"},{"hanzi":"哪有","audio":"[(na2)(you3)]","pinyin":"nǎ yǒu","yueyin":"(ná)(yẩu)","nghia":"đâu có"},{"hanzi":"迷信色彩","audio":"[(mi2)(xin4)(se4)(cai3)]","pinyin":"míxìn sècǎi","yueyin":"(mí xin`)(sưa` s'ải)","nghia":"mê tín sắc thái"}]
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