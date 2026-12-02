/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d01-001",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-td01)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(qi4)(gong1)]</td><td id=\"m_audio_1\">[(shi4)]</td><td id=\"m_audio_2\">[(shi3)(qian2)(wen2)(hua4)]</td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(ch'i` cung-)</td><td id=\"m_yueyin_1\">(shi*`)</td><td id=\"m_yueyin_2\">(shỉ* ch'i:én)(guấn hoa`)</td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">氣功</td><td id=\"m_hanzi_1\">是</td><td id=\"m_hanzi_2\">史前文化</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">qìgōng</td><td id=\"m_pinyin_1\">shì</td><td id=\"m_pinyin_2\">shǐqián wénhuà</td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">khí công</td><td id=\"m_nghia_1\">là</td><td id=\"m_nghia_2\">tiền sử văn hóa</td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>khí công là tiền sử văn hóa</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br><font color=\"#000000\"><b>Khí công là văn hoá tiền sử</b></font></p>\n      </div>",
    tableData: [{"hanzi":"氣功","audio":"[(qi4)(gong1)]","pinyin":"qìgōng","yueyin":"(ch'i` cung-)","nghia":"khí công"},{"hanzi":"是","audio":"[(shi4)]","pinyin":"shì","yueyin":"(shi*`)","nghia":"là"},{"hanzi":"史前文化","audio":"[(shi3)(qian2)(wen2)(hua4)]","pinyin":"shǐqián wénhuà","yueyin":"(shỉ* ch'i:én)(guấn hoa`)","nghia":"tiền sử văn hóa"}]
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