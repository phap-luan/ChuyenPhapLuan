/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d05-011",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d05-011)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(suo3)(yi3)(wang2)(wang3)]</td><td id=\"m_audio_1\">[(dai4)(you3)]</td><td id=\"m_audio_2\">[(feng1)(jian4)(se4)(cai3)(hen3)(nong2)]</td><td id=\"m_audio_3\">[(de)(ming2)(zi)]</td><td id=\"m_audio_4\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(sủa ỷ)(goáng goảng)</td><td id=\"m_yueyin_1\">(tai` yẩu)</td><td id=\"m_yueyin_2\">(fâng- chi:en`)(sưa` s'ải)(hẩn)(núng)</td><td id=\"m_yueyin_3\">(tơ)(míng zư)</td><td id=\"m_yueyin_4\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">所以<font color=\"#ec4899\">往往</font></td><td id=\"m_hanzi_1\">帶有</td><td id=\"m_hanzi_2\">封建色彩很濃</td><td id=\"m_hanzi_3\">的名字</td><td id=\"m_hanzi_4\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">suǒyǐ wǎngwǎng</td><td id=\"m_pinyin_1\">dàiyǒu</td><td id=\"m_pinyin_2\">fēngjiàn sècǎi hěn nóng</td><td id=\"m_pinyin_3\">de míngzi</td><td id=\"m_pinyin_4\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">cho nên <font color=\"#ec4899\">thường thường</font></td><td id=\"m_nghia_1\">có mang</td><td id=\"m_nghia_2\">phong kiến sắc thái rất đậm</td><td id=\"m_nghia_3\">về danh tự</td><td id=\"m_nghia_4\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>cho nên thường thường có mang phong kiến sắc thái rất đậm về danh tự.</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">nên thường mang những cái tên mang đậm sắc thái phong kiến.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"所以往往","audio":"[(suo3)(yi3)(wang2)(wang3)]","pinyin":"suǒyǐ wǎngwǎng","yueyin":"(sủa ỷ)(goáng goảng)","nghia":"cho nên thường thường"},{"hanzi":"帶有","audio":"[(dai4)(you3)]","pinyin":"dàiyǒu","yueyin":"(tai` yẩu)","nghia":"có mang"},{"hanzi":"封建色彩很濃","audio":"[(feng1)(jian4)(se4)(cai3)(hen3)(nong2)]","pinyin":"fēngjiàn sècǎi hěn nóng","yueyin":"(fâng- chi:en`)(sưa` s'ải)(hẩn)(núng)","nghia":"phong kiến sắc thái rất đậm"},{"hanzi":"的名字","audio":"[(de)(ming2)(zi)]","pinyin":"de míngzi","yueyin":"(tơ)(míng zư)","nghia":"về danh tự (tên)"}]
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