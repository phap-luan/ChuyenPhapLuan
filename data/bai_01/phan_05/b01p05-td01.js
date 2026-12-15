/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d02-011",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-td01)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(qi4)(gong1)]</td><td id=\"m_audio_1\">[(jiu4)(shi4)]</td><td id=\"m_audio_2\">[(xiu1)(lian4)]</td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(ch'i` cung-)</td><td id=\"m_yueyin_1\">(chi:âu` shi*`)</td><td id=\"m_yueyin_2\">(xi:âu- li:en`)</td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">氣功</td><td id=\"m_hanzi_1\">就是</td><td id=\"m_hanzi_2\">修煉</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">qìgōng</td><td id=\"m_pinyin_1\">jiùshì</td><td id=\"m_pinyin_2\">xiūliàn</td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">Khí công</td><td id=\"m_nghia_1\">chính là</td><td id=\"m_nghia_2\">tu luyện</td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>Khí công chính là tu luyện</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br><span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Khí công chính là tu luyện</span></p>\n      </div>",
    tableData: [{"hanzi":"氣功","audio":"[(qi4)(gong1)]","pinyin":"qìgōng","yueyin":"(ch'i` cung-)","nghia":"Khí công"},{"hanzi":"就是","audio":"[(jiu4)(shi4)]","pinyin":"jiùshì","yueyin":"(chi:âu` shi*`)","nghia":"chính là"},{"hanzi":"修煉","audio":"[(xiu1)(lian4)]","pinyin":"xiūliàn","yueyin":"(xi:âu- li:en`)","nghia":"tu luyện"}]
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