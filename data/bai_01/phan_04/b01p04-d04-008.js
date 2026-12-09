/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d04-008",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d04-008)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(hai2)(you3)]</td><td id=\"m_audio_1\">[(xu2)(xu3)(duo1)(duo1)]</td><td id=\"m_audio_2\">[(bu4)(jie3)(zhi1)(mi2)]</td><td id=\"m_audio_3\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(hái)(yẩu)</td><td id=\"m_yueyin_1\">(xúy xủy tua- tua-)</td><td id=\"m_yueyin_2\">(pu` chi:ể)(tri*-)(mí)</td><td id=\"m_yueyin_3\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">還有</td><td id=\"m_hanzi_1\">許許多多</td><td id=\"m_hanzi_2\"><font color=\"#a855f7\">不解</font>之<font color=\"#ec4899\">迷</font></td><td id=\"m_hanzi_3\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">hái yǒu</td><td id=\"m_pinyin_1\">xǔxǔduōduō</td><td id=\"m_pinyin_2\">bùjiě zhī mí</td><td id=\"m_pinyin_3\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">còn có</td><td id=\"m_nghia_1\">rất rất nhiều nhiều</td><td id=\"m_nghia_2\">&nbsp;<font color=\"#ec4899\">(những) mê</font> <font color=\"#a855f7\">không (thể) giải</font></td><td id=\"m_nghia_3\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\" style=\"font-weight: bold;\">còn có rất rất nhiều nhiều </font><font color=\"#ec4899\" style=\"\"><i style=\"\">(những)</i><b> mê&nbsp;</b></font><font color=\"#a855f7\" style=\"\"><b>không </b><i style=\"\">(thể)</i><b> giải</b></font><b><font color=\"#000000\">.</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Còn rất nhiều chỗ mê khó giải thích nữa.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"還有","audio":"[(hai2)(you3)]","pinyin":"hái yǒu","yueyin":"(hái)(yẩu)","nghia":"còn có"},{"hanzi":"許許多多","audio":"[(xu2)(xu3)(duo1)(duo1)]","pinyin":"xǔxǔduōduō","yueyin":"(xúy xủy tua- tua-)","nghia":"rất rất nhiều nhiều"},{"hanzi":"不解之迷","audio":"[(bu4)(jie3)(zhi1)(mi2)]","pinyin":"bùjiě zhī mí","yueyin":"(pu` chi:ể)(tri*-)(mí)","nghia":"về (những) mê không (thể) giải (= 不解之謎)"}]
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