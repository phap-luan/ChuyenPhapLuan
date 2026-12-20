/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d05-018",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d05-018)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(duan4)(zhang1)(qu3)(yi4)(de)]</td><td id=\"m_audio_1\">[(na2)(chu1)(liang3)(ge4)(zi4)]</td><td id=\"m_audio_2\"></td><td id=\"m_audio_3\">[(jiao4)(zuo4)(qi4)(gong1)]</td><td id=\"m_audio_4\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(toan`)(trang-)(ch'ủy)(y`)(tơ)</td><td id=\"m_yueyin_1\">(ná)(tr'u-)(li:ảng)(cưa`)(zư`*)</td><td id=\"m_yueyin_2\"></td><td id=\"m_yueyin_3\">(chi:ao` zua`)(ch'i` cung-)</td><td id=\"m_yueyin_4\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">斷章取義<font color=\"#3b82f6\">的</font></td><td id=\"m_hanzi_1\">拿出兩個字</td><td id=\"m_hanzi_2\">,</td><td id=\"m_hanzi_3\">叫作氣功</td><td id=\"m_hanzi_4\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">duàn zhāng qǔ yì de</td><td id=\"m_pinyin_1\">ná chū liǎng gè zì</td><td id=\"m_pinyin_2\"></td><td id=\"m_pinyin_3\">jiàozuò qìgōng</td><td id=\"m_pinyin_4\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">đoạn chương thủ nghĩa <font color=\"#3b82f6\">mà</font></td><td id=\"m_nghia_1\">lấy ra hai cái chữ</td><td id=\"m_nghia_2\"></td><td id=\"m_nghia_3\">gọi là khí công</td><td id=\"m_nghia_4\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">đoạn chương thủ nghĩa </font><font color=\"#3b82f6\">mà</font><font color=\"#000000\"> lấy ra hai cái chữ, gọi là khí công.</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">lấy ra hai chữ tách khỏi nội dung [của cuốn sách], gọi là ‘khí công’.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"斷章取義的","audio":"[(duan4)(zhang1)(qu3)(yi4)(de)]","pinyin":"duàn zhāng qǔ yì de","yueyin":"(toan`)(trang-)(ch'ủy)(y`)(tơ)","nghia":"đoạn chương thủ nghĩa mà (的 = 地)"},{"hanzi":"拿出兩個字","audio":"[(na2)(chu1)(liang3)(ge4)(zi4)]","pinyin":"ná chū liǎng gè zì","yueyin":"(ná)(tr'u-)(li:ảng)(cưa`)(zư`*)","nghia":"lấy ra hai cái chữ"},{"hanzi":"叫作氣功","audio":"[(jiao4)(zuo4)(qi4)(gong1)]","pinyin":"jiàozuò qìgōng","yueyin":"(chi:ao` zua`)(ch'i` cung-)","nghia":"gọi là khí công"}]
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