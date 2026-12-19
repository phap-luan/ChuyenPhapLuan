/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d04-008",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d04-008)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(ren2)(lei4)(she4)(hui4)]</td><td id=\"m_audio_1\">[(ye3)(bu4)(neng2)]</td><td id=\"m_audio_2\">[(xiang4)(qian2)(tui1)(dong4)]</td><td id=\"m_audio_3\">[(le)]</td><td id=\"m_audio_4\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(rấn lây`)(shưa` huây`)</td><td id=\"m_yueyin_1\">(yể)(pu`)(nấng)</td><td id=\"m_yueyin_2\">(xi:ang`)(ch'i:én)(thuây- tung`)</td><td id=\"m_yueyin_3\">(lơ)</td><td id=\"m_yueyin_4\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">人類社會</td><td id=\"m_hanzi_1\">也不能</td><td id=\"m_hanzi_2\"><font color=\"#ec4899\">向前</font>推動</td><td id=\"m_hanzi_3\">了</td><td id=\"m_hanzi_4\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">rénlèi shèhuì</td><td id=\"m_pinyin_1\">yě bù néng</td><td id=\"m_pinyin_2\">xiàng qián tuīdòng</td><td id=\"m_pinyin_3\">le</td><td id=\"m_pinyin_4\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">nhân loại xã hội</td><td id=\"m_nghia_1\">cũng không thể</td><td id=\"m_nghia_2\"><font color=\"#ec4899\">hướng (phía) trước </font>thôi động</td><td id=\"m_nghia_3\">nữa</td><td id=\"m_nghia_4\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">nhân loại xã hội cũng không thể </font><font color=\"#ec4899\">hướng</font><font color=\"#000000\"> </font><font color=\"#64748b\">(phía) </font><font color=\"#ec4899\">trước</font><font color=\"#000000\"> thôi động nữa.</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Xã hội nhân loại cũng chẳng thể thúc đẩy lên được.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"人類社會","audio":"[(ren2)(lei4)(she4)(hui4)]","pinyin":"rénlèi shèhuì","yueyin":"(rấn lây`)(shưa` huây`)","nghia":"nhân loại xã hội"},{"hanzi":"也不能","audio":"[(ye3)(bu4)(neng2)]","pinyin":"yě bù néng","yueyin":"(yể)(pu`)(nấng)","nghia":"cũng không thể"},{"hanzi":"向前推動","audio":"[(xiang4)(qian2)(tui1)(dong4)]","pinyin":"xiàng qián tuīdòng","yueyin":"(xi:ang`)(ch'i:én)(thuây- tung`)","nghia":"hướng (phía) trước thôi động (thúc đẩy, đẩy lên)"},{"hanzi":"了","audio":"[(le)]","pinyin":"le","yueyin":"(lơ)","nghia":"nữa"}]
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