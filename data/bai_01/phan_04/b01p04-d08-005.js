/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d08-005",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d08-005)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(yi4)(jie2)]</td><td id=\"m_audio_1\">[(shi4)(duo1)(shao)(nian2)]</td><td id=\"m_audio_2\">[(a)]</td><td id=\"m_audio_3\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(y`)(chi:ế)</td><td id=\"m_yueyin_1\">(shi*`)(tua- shao)(ni:én)</td><td id=\"m_yueyin_2\">(a)</td><td id=\"m_yueyin_3\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">一劫</td><td id=\"m_hanzi_1\">是<font color=\"#a855f7\">多少</font>年</td><td id=\"m_hanzi_2\">啊</td><td id=\"m_hanzi_3\">?</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">yì jié</td><td id=\"m_pinyin_1\">shì duōshao nián</td><td id=\"m_pinyin_2\">a</td><td id=\"m_pinyin_3\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">một kiếp</td><td id=\"m_nghia_1\">là <font color=\"#a855f7\">bao nhiêu</font> năm</td><td id=\"m_nghia_2\">vậy</td><td id=\"m_nghia_3\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>một kiếp là bao nhiêu năm vậy?</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Một kiếp là bao nhiêu năm?</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"一劫","audio":"[(yi4)(jie2)]","pinyin":"yì jié","yueyin":"(y`)(chi:ế)","nghia":"một kiếp"},{"hanzi":"是多少年","audio":"[(shi4)(duo1)(shao)(nian2)]","pinyin":"shì duōshao nián","yueyin":"(shi*`)(tua- shao)(ni:én)","nghia":"là bao nhiêu năm"},{"hanzi":"啊","audio":"[(a)]","pinyin":"a","yueyin":"(a)","nghia":"vậy"}]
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