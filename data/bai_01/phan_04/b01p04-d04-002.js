/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d04-002",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d04-002)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(ju4)(kao3)(cha2)]</td><td id=\"m_audio_1\">[(zhe4)(ge)(ren2)(xiang4)]</td><td id=\"m_audio_2\">[(shi4)(san1)(wan4)(nian2)(qian2)]</td><td id=\"m_audio_3\">[(ke4)(shang4)(qu4)(de)]</td><td id=\"m_audio_4\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(chuy`)(khảo tr'á)</td><td id=\"m_yueyin_1\">(trưa` cưa)(rấn xi:ang`)</td><td id=\"m_yueyin_2\">(shi*`)(san- goan`)(ni:én)(ch'i:én)</td><td id=\"m_yueyin_3\">(khưa`)(shang` ch'uy`)(tơ)</td><td id=\"m_yueyin_4\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">據考察</td><td id=\"m_hanzi_1\">這個人像</td><td id=\"m_hanzi_2\">是三萬年前</td><td id=\"m_hanzi_3\">刻<font color=\"#ec4899\">上去</font><font color=\"#3b82f6\">的</font></td><td id=\"m_hanzi_4\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">jù kǎochá</td><td id=\"m_pinyin_1\">zhège rénxiàng</td><td id=\"m_pinyin_2\">shì sānwàn nián qián</td><td id=\"m_pinyin_3\">kè shàngqù de</td><td id=\"m_pinyin_4\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">theo khảo sát</td><td id=\"m_nghia_1\">hình nhân tượng này</td><td id=\"m_nghia_2\">là ba vạn năm trước</td><td id=\"m_nghia_3\">khắc <font color=\"#ec4899\">lên</font> (de)</td><td id=\"m_nghia_4\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\" style=\"font-weight: bold;\">theo khảo sát hình nhân tượng này là ba vạn năm trước khắc lên </font><font color=\"#3b82f6\" style=\"\"><i style=\"\">(de)</i></font><font color=\"#000000\" style=\"font-weight: bold;\">.</font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">theo khảo sát thì hình người này được khắc lên đó 3 vạn năm về trước.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"據考察","audio":"[(ju4)(kao3)(cha2)]","pinyin":"jù kǎochá","yueyin":"(chuy`)(khảo tr'á)","nghia":"theo khảo sát"},{"hanzi":"這個人像","audio":"[(zhe4)(ge)(ren2)(xiang4)]","pinyin":"zhège rénxiàng","yueyin":"(trưa` cưa)(rấn xi:ang`)","nghia":"hình nhân tượng này"},{"hanzi":"是三萬年前","audio":"[(shi4)(san1)(wan4)(nian2)(qian2)]","pinyin":"shì sānwàn nián qián","yueyin":"(shi*`)(san- goan`)(ni:én)(ch'i:én)","nghia":"là ba vạn năm trước"},{"hanzi":"刻上去的","audio":"[(ke4)(shang4)(qu4)(de)]","pinyin":"kè shàngqù de","yueyin":"(khưa`)(shang` ch'uy`)(tơ)","nghia":"khắc lên (de)"}]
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