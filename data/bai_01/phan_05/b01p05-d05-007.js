/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d05-007",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d05-007)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(zai4)(wen2)(hua4)(da4)(ge2)(ming4)]</td><td id=\"m_audio_1\">[(zhong1)(qi1)]</td><td id=\"m_audio_2\">[(jiu4)(kai1)(shi3)(le)]</td><td id=\"m_audio_3\"></td><td id=\"m_audio_4\">[(dao4)(hou4)(qi1)]</td><td id=\"m_audio_5\">[(jiu4)(jin4)(ru4)]</td><td id=\"m_audio_6\">[(gao1)(chao2)(le)]</td><td id=\"m_audio_7\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(zai`)(guấn hoa`)(ta` cứa ming`)</td><td id=\"m_yueyin_1\">(trung- ch'i-)</td><td id=\"m_yueyin_2\">(chi:âu`)(khai- shỉ*)(lơ)</td><td id=\"m_yueyin_3\"></td><td id=\"m_yueyin_4\">(tao`)(hâu` ch'i-)</td><td id=\"m_yueyin_5\">(chi:âu`)(chin` ru`)</td><td id=\"m_yueyin_6\">(cao- tr'áo)(lơ)</td><td id=\"m_yueyin_7\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">在「文化大革命」</td><td id=\"m_hanzi_1\">中期</td><td id=\"m_hanzi_2\"><font color=\"#a855f7\">就</font>開始<font color=\"#ec4899\">了</font></td><td id=\"m_hanzi_3\">,</td><td id=\"m_hanzi_4\">到後期</td><td id=\"m_hanzi_5\"><font color=\"#a855f7\">就</font>進入</td><td id=\"m_hanzi_6\">高潮<font color=\"#ec4899\">了</font></td><td id=\"m_hanzi_7\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">zài \"wénhuà dàgémìng\"</td><td id=\"m_pinyin_1\">zhōngqī</td><td id=\"m_pinyin_2\">jiù kāishǐ le</td><td id=\"m_pinyin_3\"></td><td id=\"m_pinyin_4\">dào hòuqī</td><td id=\"m_pinyin_5\">jiù jìnrù</td><td id=\"m_pinyin_6\">gāocháo le</td><td id=\"m_pinyin_7\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">ở \"Văn hóa&nbsp;Cách mệnh\"</td><td id=\"m_nghia_1\">trung kỳ</td><td id=\"m_nghia_2\"><font color=\"#a855f7\">liền </font>khai thủy <font color=\"#ec4899\">rồi</font></td><td id=\"m_nghia_3\"></td><td id=\"m_nghia_4\">đến hậu kỳ</td><td id=\"m_nghia_5\"><font color=\"#a855f7\">thì </font>tiến nhập</td><td id=\"m_nghia_6\">cao trào<font color=\"#ec4899\"> rồi</font></td><td id=\"m_nghia_7\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">ở \"Văn hóa c</font></b><b><font color=\"#000000\">ách mệnh</font></b><b><font color=\"#000000\">\" trung kỳ </font><font color=\"#a855f7\">liền </font><font color=\"#000000\">khai thủy rồi, đến hậu kỳ </font><font color=\"#a855f7\">thì</font><font color=\"#000000\"> tiến nhập cao trào rồi.</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">khai thuỷ vào giữa thời kỳ Đại Cách mạng Văn hoá, và lên thành cao trào vào thời kỳ cuối.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"在「文化大革命」","audio":"[(zai4)(wen2)(hua4)(da4)(ge2)(ming4)]","pinyin":"zài \"wénhuà dàgémìng\"","yueyin":"(zai`)(guấn hoa`)(ta` cứa ming`)","nghia":"ở \"Văn hóa Cách mệnh\""},{"hanzi":"中期","audio":"[(zhong1)(qi1)]","pinyin":"zhōngqī","yueyin":"(trung- ch'i-)","nghia":"trung kỳ (giữa thời kỳ)"},{"hanzi":"就開始了","audio":"[(jiu4)(kai1)(shi3)(le)]","pinyin":"jiù kāishǐ le","yueyin":"(chi:âu`)(khai- shỉ*)(lơ)","nghia":"liền khai thủy rồi"},{"hanzi":"到後期","audio":"[(dao4)(hou4)(qi1)]","pinyin":"dào hòuqī","yueyin":"(tao`)(hâu` ch'i-)","nghia":"đến hậu kỳ"},{"hanzi":"就進入","audio":"[(jiu4)(jin4)(ru4)]","pinyin":"jiù jìnrù","yueyin":"(chi:âu`)(chin` ru`)","nghia":"thì tiến nhập"},{"hanzi":"高潮了","audio":"[(gao1)(chao2)(le)]","pinyin":"gāocháo le","yueyin":"(cao- tr'áo)(lơ)","nghia":"cao trào rồi"}]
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