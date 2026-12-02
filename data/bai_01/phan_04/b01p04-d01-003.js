/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d01-003",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d01-003)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(you3)(de)(qi4)(gong1)(shi1)(jiang3)]</td><td id=\"m_audio_1\"></td><td id=\"m_audio_2\">[(qi4)(gong1)(zai4)(wo3)(guo2)]</td><td id=\"m_audio_3\">[(you3)(er4)(qian1)(nian2)(de)(li4)(shi3)]</td><td id=\"m_audio_4\"></td><td id=\"m_audio_5\">[(ye2)(you3)(de)(ren2)(jiang3)]</td><td id=\"m_audio_6\">[(you3)(san1)(qian1)(nian2)(de)(li4)(shi3)]</td><td id=\"m_audio_7\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(yẩu)(tơ)(ch'i` cung- shi*-)(chi:ảng)</td><td id=\"m_yueyin_1\"></td><td id=\"m_yueyin_2\">(ch'i` cung-)(zai`)(gủa cúa)</td><td id=\"m_yueyin_3\">(yẩu)(ơ` ch'i:en-)(ni:én)(tơ)(li` shỉ*)</td><td id=\"m_yueyin_4\"></td><td id=\"m_yueyin_5\">(yế)(yẩu)(tơ)(rấn)(chi:ảng)</td><td id=\"m_yueyin_6\">(yẩu)(san- ch'i:en-)(ni:én)(tơ)(li` shỉ*)</td><td id=\"m_yueyin_7\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">有的氣功師講</td><td id=\"m_hanzi_1\">:</td><td id=\"m_hanzi_2\">氣功在我國</td><td id=\"m_hanzi_3\">有二千年的歷史</td><td id=\"m_hanzi_4\">;</td><td id=\"m_hanzi_5\">也有的人講</td><td id=\"m_hanzi_6\">有三千年的歷史</td><td id=\"m_hanzi_7\">;</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">yǒu de qìgōngshī jiǎng</td><td id=\"m_pinyin_1\"></td><td id=\"m_pinyin_2\">qìgōng zài wǒguó</td><td id=\"m_pinyin_3\">yǒu èrqiān nián de lìshǐ</td><td id=\"m_pinyin_4\"></td><td id=\"m_pinyin_5\">yě yǒu de rén jiǎng</td><td id=\"m_pinyin_6\">yǒu sānqiān nián de lìshǐ</td><td id=\"m_pinyin_7\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">có khí công sư giảng</td><td id=\"m_nghia_1\"></td><td id=\"m_nghia_2\">khí công ở nước ta</td><td id=\"m_nghia_3\">có 2000 năm về lịch sử</td><td id=\"m_nghia_4\"></td><td id=\"m_nghia_5\">cũng có người giảng</td><td id=\"m_nghia_6\">có 3000 năm về lịch sử</td><td id=\"m_nghia_7\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>có khí công sư giảng: khí công ở nước ta có 2000 năm về lịch sử; cũng có người giảng có 3000 năm về lịch sử;</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Có khí công sư giảng: Khí công nước ta có lịch sử 2 nghìn năm; cũng có vị giảng [khí công] có lịch sử 3 nghìn năm;</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"有的氣功師講","audio":"[(you3)(de)(qi4)(gong1)(shi1)(jiang3)]","pinyin":"yǒu de qìgōngshī jiǎng","yueyin":"(yẩu)(tơ)(ch'i` cung- shi*-)(chi:ảng)","nghia":"có khí công sư giảng"},{"hanzi":"氣功在我國","audio":"[(qi4)(gong1)(zai4)(wo3)(guo2)]","pinyin":"qìgōng zài wǒguó","yueyin":"(ch'i` cung-)(zai`)(gủa cúa)","nghia":"khí công ở nước ta"},{"hanzi":"有二千年的歷史","audio":"[(you3)(er4)(qian1)(nian2)(de)(li4)(shi3)]","pinyin":"yǒu èrqiān nián de lìshǐ","yueyin":"(yẩu)(ơ` ch'i:en-)(ni:én)(tơ)(li` shỉ*)","nghia":"có 2000 năm về lịch sử"},{"hanzi":"也有的人講","audio":"[(ye2)(you3)(de)(ren2)(jiang3)]","pinyin":"yě yǒu de rén jiǎng","yueyin":"(yế)(yẩu)(tơ)(rấn)(chi:ảng)","nghia":"cũng có người giảng"},{"hanzi":"有三千年的歷史","audio":"[(you3)(san1)(qian1)(nian2)(de)(li4)(shi3)]","pinyin":"yǒu sānqiān nián de lìshǐ","yueyin":"(yẩu)(san- ch'i:en-)(ni:én)(tơ)(li` shỉ*)","nghia":"có 3000 năm về lịch sử"}]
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