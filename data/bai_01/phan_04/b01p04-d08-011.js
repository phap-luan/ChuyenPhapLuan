/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d08-011",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d08-011)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(shi4)(bu2)(shi4)]</td><td id=\"m_audio_1\">[(jiu4)(you3)]</td><td id=\"m_audio_2\">[(zhe4)(yang4)(de)(xiu1)(lian4)(fang1)(fa3)]</td><td id=\"m_audio_3\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(shi*`)(pú)(shi*`)</td><td id=\"m_yueyin_1\">(chi:âu`)(yẩu)</td><td id=\"m_yueyin_2\">(trưa` yang`)(tơ)(xi:âu- li:en`)(fang- fả)</td><td id=\"m_yueyin_3\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">是不是</td><td id=\"m_hanzi_1\">就有</td><td id=\"m_hanzi_2\"><font color=\"#ec4899\">這樣</font>的修煉方法</td><td id=\"m_hanzi_3\">?</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">shì bú shì</td><td id=\"m_pinyin_1\">jiù yǒu</td><td id=\"m_pinyin_2\">zhèyàng de xiūliàn fāngfǎ</td><td id=\"m_pinyin_3\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">phải hay không phải</td><td id=\"m_nghia_1\">là có</td><td id=\"m_nghia_2\"><font color=\"#ec4899\">như vậy</font> về tu luyện phương pháp</td><td id=\"m_nghia_3\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>phải hay không phải là có như vậy về tu luyện phương pháp?</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">hỏi có phương pháp tu luyện như thế hay không?</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"是不是","audio":"[(shi4)(bu2)(shi4)]","pinyin":"shì bú shì","yueyin":"(shi*`)(pú)(shi*`)","nghia":"phải hay không phải? (dạng câu hỏi)"},{"hanzi":"就有","audio":"[(jiu4)(you3)]","pinyin":"jiù yǒu","yueyin":"(chi:âu`)(yẩu)","nghia":"là có"},{"hanzi":"這樣的修煉方法","audio":"[(zhe4)(yang4)(de)(xiu1)(lian4)(fang1)(fa3)]","pinyin":"zhèyàng de xiūliàn fāngfǎ","yueyin":"(trưa` yang`)(tơ)(xi:âu- li:en`)(fang- fả)","nghia":"như vậy về tu luyện phương pháp"}]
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