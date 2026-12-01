/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p03-d05-001",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p03-d05-001)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(dao4)(jia1)]</td><td id=\"m_audio_1\">[(xiu1)(lian4)]</td><td id=\"m_audio_2\">[(zhen1)(shan4)(ren3)]</td><td id=\"m_audio_3\"></td><td id=\"m_audio_4\">[(zhong4)(dian3)]</td><td id=\"m_audio_5\">[(xiu1)(le)(zhen1)]</td><td id=\"m_audio_6\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(tao` chi:a-)</td><td id=\"m_yueyin_1\">(xi:âu- li:en`)</td><td id=\"m_yueyin_2\">(trân-)(shan`)(rẩn)</td><td id=\"m_yueyin_3\"></td><td id=\"m_yueyin_4\">(trung` ti:ẻn)</td><td id=\"m_yueyin_5\">(xi:âu-)(lơ)(trân-)</td><td id=\"m_yueyin_6\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">道家</td><td id=\"m_hanzi_1\">修煉</td><td id=\"m_hanzi_2\">真、善、忍</td><td id=\"m_hanzi_3\">,</td><td id=\"m_hanzi_4\">重點</td><td id=\"m_hanzi_5\">修了真</td><td id=\"m_hanzi_6\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">dàojiā</td><td id=\"m_pinyin_1\">xiūliàn</td><td id=\"m_pinyin_2\">zhēn shàn rěn</td><td id=\"m_pinyin_3\"></td><td id=\"m_pinyin_4\">zhòngdiǎn</td><td id=\"m_pinyin_5\">xiū le zhēn</td><td id=\"m_pinyin_6\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">Đạo gia</td><td id=\"m_nghia_1\">tu luyện</td><td id=\"m_nghia_2\">Chân, Thiện, Nhẫn</td><td id=\"m_nghia_3\"></td><td id=\"m_nghia_4\">trọng điểm</td><td id=\"m_nghia_5\">tu ở Chân</td><td id=\"m_nghia_6\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>Đạo gia tu luyện Chân, Thiện, Nhẫn trọng điểm tu ở Chân.</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Đạo gia tu luyện Chân-Thiện-Nhẫn, trọng điểm tu Chân;</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"道家","audio":"[(dao4)(jia1)]","pinyin":"dàojiā","yueyin":"(tao` chi:a-)","nghia":"Đạo gia"},{"hanzi":"修煉","audio":"[(xiu1)(lian4)]","pinyin":"xiūliàn","yueyin":"(xi:âu- li:en`)","nghia":"tu luyện"},{"hanzi":"真、善、忍","audio":"[(zhen1)(shan4)(ren3)]","pinyin":"zhēn shàn rěn","yueyin":"(trân-)(shan`)(rẩn)","nghia":"Chân, Thiện, Nhẫn"},{"hanzi":"重點","audio":"[(zhong4)(dian3)]","pinyin":"zhòngdiǎn","yueyin":"(trung` ti:ẻn)","nghia":"trọng điểm"},{"hanzi":"修了真","audio":"[(xiu1)(le)(zhen1)]","pinyin":"xiū le zhēn","yueyin":"(xi:âu-)(lơ)(trân-)","nghia":"tu ở Chân"}]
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