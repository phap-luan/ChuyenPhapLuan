/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d01-003",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d01-003)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(na4)]</td><td id=\"m_audio_1\">[(dao4)(jia1)]</td><td id=\"m_audio_2\">[(dang1)(ran2)(shi4)]</td><td id=\"m_audio_3\">[(xiu1)(dao4)(de2)(dao4)(le)]</td><td id=\"m_audio_4\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(na`)</td><td id=\"m_yueyin_1\">(tao` chi:a-)</td><td id=\"m_yueyin_2\">(tang- rán)(shi*`)</td><td id=\"m_yueyin_3\">(xi:âu-)(tao`)(tứa)(tao`)(lơ)</td><td id=\"m_yueyin_4\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">那</td><td id=\"m_hanzi_1\">道家</td><td id=\"m_hanzi_2\">當然是</td><td id=\"m_hanzi_3\">修道得道了</td><td id=\"m_hanzi_4\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">nà</td><td id=\"m_pinyin_1\">dàojiā</td><td id=\"m_pinyin_2\">dāngrán shì</td><td id=\"m_pinyin_3\">xiū dào dé dào le</td><td id=\"m_pinyin_4\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">vậy</td><td id=\"m_nghia_1\">Đạo gia</td><td id=\"m_nghia_2\">đương nhiên là</td><td id=\"m_nghia_3\">tu Đạo đắc Đạo rồi</td><td id=\"m_nghia_4\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>vậy Đạo gia đương nhiên là tu Đạo đắc Đạo rồi.</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">còn Đạo gia thì đương nhiên tu Đạo đắc Đạo.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"那","audio":"[(na4)]","pinyin":"nà","yueyin":"(na`)","nghia":"vậy"},{"hanzi":"道家","audio":"[(dao4)(jia1)]","pinyin":"dàojiā","yueyin":"(tao` chi:a-)","nghia":"Đạo gia"},{"hanzi":"當然是","audio":"[(dang1)(ran2)(shi4)]","pinyin":"dāngrán shì","yueyin":"(tang- rán)(shi*`)","nghia":"đương nhiên là"},{"hanzi":"修道得道了","audio":"[(xiu1)(dao4)(de2)(dao4)(le)]","pinyin":"xiū dào dé dào le","yueyin":"(xi:âu-)(tao`)(tứa)(tao`)(lơ)","nghia":"tu Đạo đắc Đạo rồi"}]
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