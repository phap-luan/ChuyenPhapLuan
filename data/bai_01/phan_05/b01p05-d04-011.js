/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d04-011",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d04-011)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(xian4)(zai4)]</td><td id=\"m_audio_1\">[(yong4)(yi2)(qi4)]</td><td id=\"m_audio_2\">[(zai4)(qi4)(gong1)(shi1)(shen1)(shang4)]</td><td id=\"m_audio_3\">[(ce4)(dao4)(le)]</td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(xi:en` zai`)</td><td id=\"m_yueyin_1\">(yung`)(ý ch'i`)</td><td id=\"m_yueyin_2\">(zai`)(ch'i` cung- shi*-)(shân- shang`)</td><td id=\"m_yueyin_3\">(s'ưa`)(tao`)(lơ)</td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">現在</td><td id=\"m_hanzi_1\">用<font color=\"#a855f7\">儀器</font></td><td id=\"m_hanzi_2\"><font color=\"#ec4899\">在</font>氣功師<font color=\"#a855f7\">身</font><font color=\"#ec4899\">上</font></td><td id=\"m_hanzi_3\">測到<font color=\"#3b82f6\">了</font></td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">xiànzài</td><td id=\"m_pinyin_1\">yòng yíqì</td><td id=\"m_pinyin_2\">zài qìgōngshī shēnshàng</td><td id=\"m_pinyin_3\">cè dào le</td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">hiện tại</td><td id=\"m_nghia_1\">dùng<font color=\"#ec4899\"> </font><font color=\"#a855f7\">nghi khí</font></td><td id=\"m_nghia_2\"><font color=\"#ec4899\">ở trên</font> khí công sư<font color=\"#a855f7\">-thân</font></td><td id=\"m_nghia_3\"><font color=\"#3b82f6\">đã </font>đo được</td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">hiện tại dùng nghi khí </font><font color=\"#ec4899\">ở trên</font><font color=\"#000000\"> khí công sư-thân đã đo được</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Ngày nay dùng những máy đo thân thể các khí công sư [người ta thấy] có thành phần của...</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"現在","audio":"[(xian4)(zai4)]","pinyin":"xiànzài","yueyin":"(xi:en` zai`)","nghia":"hiện tại"},{"hanzi":"用儀器","audio":"[(yong4)(yi2)(qi4)]","pinyin":"yòng yíqì","yueyin":"(yung`)(ý ch'i`)","nghia":"dùng nghi khí (máy móc)"},{"hanzi":"在氣功師身上","audio":"[(zai4)(qi4)(gong1)(shi1)(shen1)(shang4)]","pinyin":"zài qìgōngshī shēnshàng","yueyin":"(zai`)(ch'i` cung- shi*-)(shân- shang`)","nghia":"ở trên khí công sư-thân"},{"hanzi":"測到了","audio":"[(ce4)(dao4)(le)]","pinyin":"cè dào le","yueyin":"(s'ưa`)(tao`)(lơ)","nghia":"đã đo được"}]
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