/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d08-006",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d08-006)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(yi4)(jie2)(jiu4)(shi4)]</td><td id=\"m_audio_1\">[(duo1)(shao)(yi4)(nian2)]</td><td id=\"m_audio_2\"></td><td id=\"m_audio_3\">[(zhe4)(me)(pang2)(da4)(de)(shu4)(zi4)]</td><td id=\"m_audio_4\"></td><td id=\"m_audio_5\">[(jian3)(zhi2)]</td><td id=\"m_audio_6\">[(bu4)(ke3)(si1)(yi4)]</td><td id=\"m_audio_7\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(y`)(chi:ế)(chi:âu`)(shi*`)</td><td id=\"m_yueyin_1\">(tua- shao)(y`)(ni:én)</td><td id=\"m_yueyin_2\"></td><td id=\"m_yueyin_3\">(trưa` mơ)(p'áng ta`)(tơ)(shu` zư`*)</td><td id=\"m_yueyin_4\"></td><td id=\"m_yueyin_5\">(chi:ẻn trí*)</td><td id=\"m_yueyin_6\">(pu` khửa)(sư- y`)</td><td id=\"m_yueyin_7\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">一劫就是</td><td id=\"m_hanzi_1\">多少億年</td><td id=\"m_hanzi_2\">,</td><td id=\"m_hanzi_3\">這麼龐大的<font color=\"#ec4899\">數字</font></td><td id=\"m_hanzi_4\">,</td><td id=\"m_hanzi_5\">簡直</td><td id=\"m_hanzi_6\">不可思議</td><td id=\"m_hanzi_7\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">yì jié jiù shì</td><td id=\"m_pinyin_1\">duōshao yì nián</td><td id=\"m_pinyin_2\"></td><td id=\"m_pinyin_3\">zhème pángdà de shùzì</td><td id=\"m_pinyin_4\"></td><td id=\"m_pinyin_5\">jiǎnzhí</td><td id=\"m_pinyin_6\">bùkě sīyì</td><td id=\"m_pinyin_7\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">một kiếp chính là</td><td id=\"m_nghia_1\">bao nhiêu ức năm</td><td id=\"m_nghia_2\"></td><td id=\"m_nghia_3\">như vậy to lớn về con số</td><td id=\"m_nghia_4\"></td><td id=\"m_nghia_5\">quả thực</td><td id=\"m_nghia_6\">không thể tưởng tượng</td><td id=\"m_nghia_7\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>một kiếp chính là bao nhiêu ức năm, như vậy [to lớn về con số], quả thực không thể tưởng tượng.</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Một kiếp là bao nhiêu ức năm, đó là con số rất lớn, quả là không thể nghĩ bàn.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"一劫就是","audio":"[(yi4)(jie2)(jiu4)(shi4)]","pinyin":"yì jié jiù shì","yueyin":"(y`)(chi:ế)(chi:âu`)(shi*`)","nghia":"một kiếp chính là"},{"hanzi":"多少億年","audio":"[(duo1)(shao)(yi4)(nian2)]","pinyin":"duōshao yì nián","yueyin":"(tua- shao)(y`)(ni:én)","nghia":"bao nhiêu ức năm"},{"hanzi":"這麼龐大的數字","audio":"[(zhe4)(me)(pang2)(da4)(de)(shu4)(zi4)]","pinyin":"zhème pángdà de shùzì","yueyin":"(trưa` mơ)(p'áng ta`)(tơ)(shu` zư`*)","nghia":"như vậy to lớn (bàng đại) về con số"},{"hanzi":"簡直","audio":"[(jian3)(zhi2)]","pinyin":"jiǎnzhí","yueyin":"(chi:ẻn trí*)","nghia":"quả thực"},{"hanzi":"不可思議","audio":"[(bu4)(ke3)(si1)(yi4)]","pinyin":"bùkě sīyì","yueyin":"(pu` khửa)(sư- y`)","nghia":"không thể tưởng tượng"}]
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