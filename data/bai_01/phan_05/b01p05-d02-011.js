/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d02-011",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d02-011)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(qi2)(shi2)]</td><td id=\"m_audio_1\">[(jiu4)(shi4)(zhe4)(yang4)]</td><td id=\"m_audio_2\"></td><td id=\"m_audio_3\">[(qi4)(gong1)]</td><td id=\"m_audio_4\">[(jiu4)(shi4)]</td><td id=\"m_audio_5\">[(gan4)(zhe4)(ge)(yong4)(de)]</td><td id=\"m_audio_6\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(ch'í shí*)</td><td id=\"m_yueyin_1\">(chi:âu`)(shi*`)(trưa` yang`)</td><td id=\"m_yueyin_2\"></td><td id=\"m_yueyin_3\">(ch'i` cung-)</td><td id=\"m_yueyin_4\">(chi:âu`)(shi*`)</td><td id=\"m_yueyin_5\">(can`)(trưa` cưa)(yung`)(tơ)</td><td id=\"m_yueyin_6\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">其實</td><td id=\"m_hanzi_1\">就是這樣</td><td id=\"m_hanzi_2\">,</td><td id=\"m_hanzi_3\">氣功</td><td id=\"m_hanzi_4\">就是</td><td id=\"m_hanzi_5\">幹這個<font color=\"#ec4899\">用</font><font color=\"#3b82f6\">的</font></td><td id=\"m_hanzi_6\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">qíshí</td><td id=\"m_pinyin_1\">jiù shì zhèyàng</td><td id=\"m_pinyin_2\"></td><td id=\"m_pinyin_3\">qìgōng</td><td id=\"m_pinyin_4\">jiù shì</td><td id=\"m_pinyin_5\">gàn zhège yòng de</td><td id=\"m_pinyin_6\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">kỳ thực</td><td id=\"m_nghia_1\">chính là như vậy</td><td id=\"m_nghia_2\"></td><td id=\"m_nghia_3\">khí công</td><td id=\"m_nghia_4\">chính là</td><td id=\"m_nghia_5\">làm cái này <font color=\"#ec4899\">dùng</font> (de)</td><td id=\"m_nghia_6\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">kỳ thực chính là như vậy, khí công chính là [làm cái này </font><font color=\"#ec4899\">dùng</font><font color=\"#000000\">]&nbsp;</font><font color=\"#3b82f6\"><i>(de)</i></font><font color=\"#000000\">.</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Thực ra là như thế, khí công chính có tác dụng ấy.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"其實","audio":"[(qi2)(shi2)]","pinyin":"qíshí","yueyin":"(ch'í shí*)","nghia":"kỳ thực"},{"hanzi":"就是這樣","audio":"[(jiu4)(shi4)(zhe4)(yang4)]","pinyin":"jiù shì zhèyàng","yueyin":"(chi:âu`)(shi*`)(trưa` yang`)","nghia":"chính là như vậy"},{"hanzi":"氣功","audio":"[(qi4)(gong1)]","pinyin":"qìgōng","yueyin":"(ch'i` cung-)","nghia":"khí công"},{"hanzi":"就是","audio":"[(jiu4)(shi4)]","pinyin":"jiù shì","yueyin":"(chi:âu`)(shi*`)","nghia":"chính là"},{"hanzi":"幹這個用的","audio":"[(gan4)(zhe4)(ge)(yong4)(de)]","pinyin":"gàn zhège yòng de","yueyin":"(can`)(trưa` cưa)(yung`)(tơ)","nghia":"làm cái này dùng (de)"}]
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