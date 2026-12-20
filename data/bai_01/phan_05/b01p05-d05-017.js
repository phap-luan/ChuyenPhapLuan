/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d05-017",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d05-017)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(suo2)(yi3)]</td><td id=\"m_audio_1\">[(xu3)(duo1)(qi4)(gong1)(shi1)]</td><td id=\"m_audio_2\">[(wei4)(le)(pu3)(ji2)(qi4)(gong1)]</td><td id=\"m_audio_3\"></td><td id=\"m_audio_4\">[(jiu4)(cong2)]</td><td id=\"m_audio_5\">[(dan1)(jing1)]</td><td id=\"m_audio_6\"></td><td id=\"m_audio_7\">[(dao4)(zang4)]</td><td id=\"m_audio_8\">[(zhong1)]</td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(súa ỷ)</td><td id=\"m_yueyin_1\">(xủy tua-)(ch'i` cung- shi*-)</td><td id=\"m_yueyin_2\">(guây` lơ)(p'ủ chí)(ch'i` cung-)</td><td id=\"m_yueyin_3\"></td><td id=\"m_yueyin_4\">(chi:âu`)(s'úng)</td><td id=\"m_yueyin_5\">(tan- ching-)</td><td id=\"m_yueyin_6\"></td><td id=\"m_yueyin_7\">(tao` zang`)</td><td id=\"m_yueyin_8\">(trung-)</td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">所以</td><td id=\"m_hanzi_1\">許多氣功師</td><td id=\"m_hanzi_2\">為了普及氣功</td><td id=\"m_hanzi_3\">,</td><td id=\"m_hanzi_4\">就<font color=\"#ec4899\">從</font></td><td id=\"m_hanzi_5\">《丹經》</td><td id=\"m_hanzi_6\">、</td><td id=\"m_hanzi_7\">《道藏》</td><td id=\"m_hanzi_8\"><font color=\"#ec4899\">中</font></td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">suǒyǐ</td><td id=\"m_pinyin_1\">xǔduō qìgōngshī</td><td id=\"m_pinyin_2\">wèile pǔjí qìgōng</td><td id=\"m_pinyin_3\"></td><td id=\"m_pinyin_4\">jiù cóng</td><td id=\"m_pinyin_5\">dānjīng</td><td id=\"m_pinyin_6\"></td><td id=\"m_pinyin_7\">dàozàng</td><td id=\"m_pinyin_8\">zhōng</td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">cho nên</td><td id=\"m_nghia_1\">rất nhiều khí công sư</td><td id=\"m_nghia_2\">vì để phổ cập khí công</td><td id=\"m_nghia_3\"></td><td id=\"m_nghia_4\">liền <font color=\"#ec4899\">từ</font></td><td id=\"m_nghia_5\">\"Đan Kinh\"</td><td id=\"m_nghia_6\"></td><td id=\"m_nghia_7\">\"Đạo Tạng\"</td><td id=\"m_nghia_8\"><font color=\"#ec4899\">bên trong</font></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">cho nên rất nhiều khí công sư vì để phổ cập khí công, liền </font><font color=\"#ec4899\">từ </font><font color=\"#000000\">\"Đan Kinh\", \"Đạo Tạng\" </font><font color=\"#ec4899\">bên trong</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Vậy nên rất nhiều khí công sư vì để phổ cập khí công, đã từ hai cuốn «Đan Kinh» và «Đạo Tạng»,</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"所以","audio":"[(suo2)(yi3)]","pinyin":"suǒyǐ","yueyin":"(súa ỷ)","nghia":"cho nên"},{"hanzi":"許多氣功師","audio":"[(xu3)(duo1)(qi4)(gong1)(shi1)]","pinyin":"xǔduō qìgōngshī","yueyin":"(xủy tua-)(ch'i` cung- shi*-)","nghia":"rất nhiều khí công sư"},{"hanzi":"為了普及氣功","audio":"[(wei4)(le)(pu3)(ji2)(qi4)(gong1)]","pinyin":"wèile pǔjí qìgōng","yueyin":"(guây` lơ)(p'ủ chí)(ch'i` cung-)","nghia":"vì để phổ cập khí công"},{"hanzi":"就從","audio":"[(jiu4)(cong2)]","pinyin":"jiù cóng","yueyin":"(chi:âu`)(s'úng)","nghia":"liền từ"},{"hanzi":"《丹經》","audio":"[(dan1)(jing1)]","pinyin":"dānjīng","yueyin":"(tan- ching-)","nghia":"\"Đan Kinh\""},{"hanzi":"《道藏》","audio":"[(dao4)(zang4)]","pinyin":"dàozàng","yueyin":"(tao` zang`)","nghia":"\"Đạo Tạng\""},{"hanzi":"中","audio":"[(zhong1)]","pinyin":"zhōng","yueyin":"(trung-)","nghia":"bên trong"}]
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