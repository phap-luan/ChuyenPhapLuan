/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d05-003",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d05-003)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(jiao4)(zuo4)]</td><td id=\"m_audio_1\">[(xiu1)(lian4)]</td><td id=\"m_audio_2\"></td><td id=\"m_audio_3\">[(jiu4)(shi4)]</td><td id=\"m_audio_4\">[(xiu1)(lian4)]</td><td id=\"m_audio_5\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(chi:ao` zua`)</td><td id=\"m_yueyin_1\">(xi:âu- li:en`)</td><td id=\"m_yueyin_2\"></td><td id=\"m_yueyin_3\">(chi:âu`)(shi*`)</td><td id=\"m_yueyin_4\">(xi:âu- li:en`)</td><td id=\"m_yueyin_5\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">叫作</td><td id=\"m_hanzi_1\">「修煉」</td><td id=\"m_hanzi_2\">,</td><td id=\"m_hanzi_3\">就是</td><td id=\"m_hanzi_4\">修煉</td><td id=\"m_hanzi_5\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">jiàozuò</td><td id=\"m_pinyin_1\">xiūliàn</td><td id=\"m_pinyin_2\"></td><td id=\"m_pinyin_3\">jiù shì</td><td id=\"m_pinyin_4\">xiūliàn</td><td id=\"m_pinyin_5\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">gọi là</td><td id=\"m_nghia_1\">\"tu luyện\"</td><td id=\"m_nghia_2\"></td><td id=\"m_nghia_3\">chính là</td><td id=\"m_nghia_4\">tu luyện</td><td id=\"m_nghia_5\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>gọi là \"tu luyện\", chính là tu luyện.</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Gọi là “tu luyện”; chính là tu luyện.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"叫作","audio":"[(jiao4)(zuo4)]","pinyin":"jiàozuò","yueyin":"(chi:ao` zua`)","nghia":"gọi là"},{"hanzi":"「修煉」","audio":"[(xiu1)(lian4)]","pinyin":"xiūliàn","yueyin":"(xi:âu- li:en`)","nghia":"\"tu luyện\""},{"hanzi":"就是","audio":"[(jiu4)(shi4)]","pinyin":"jiù shì","yueyin":"(chi:âu`)(shi*`)","nghia":"chính là"},{"hanzi":"修煉","audio":"[(xiu1)(lian4)]","pinyin":"xiūliàn","yueyin":"(xi:âu- li:en`)","nghia":"tu luyện"}]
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