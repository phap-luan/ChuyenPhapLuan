/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d04-010",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d04-010)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(ke4)(shang4)(qu4)(de)(ren2)]</td><td id=\"m_audio_1\"></td><td id=\"m_audio_2\">[(fei1)(chang2)(jing1)(mei3)]</td><td id=\"m_audio_3\"></td><td id=\"m_audio_4\">[(hai2)(tu2)(le)]</td><td id=\"m_audio_5\">[(yi4)(zhong3)]</td><td id=\"m_audio_6\">[(kuang4)(wu4)(zhi4)(yan2)(liao4)]</td><td id=\"m_audio_7\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(khưa`)(shang` ch'uy`)(tơ)(rấn)</td><td id=\"m_yueyin_1\"></td><td id=\"m_yueyin_2\">(fây- tr'áng)(ching- mẩy)</td><td id=\"m_yueyin_3\"></td><td id=\"m_yueyin_4\">(hái)(thú)(lơ)</td><td id=\"m_yueyin_5\">(y`)(trủng)</td><td id=\"m_yueyin_6\">(khoang` u` tri*`)(yén li:ao`)</td><td id=\"m_yueyin_7\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">刻<font color=\"#a855f7\">上去</font>的人</td><td id=\"m_hanzi_1\">,</td><td id=\"m_hanzi_2\">非常精美</td><td id=\"m_hanzi_3\">,</td><td id=\"m_hanzi_4\">還<font color=\"#ec4899\">塗</font><font color=\"#3b82f6\">了</font></td><td id=\"m_hanzi_5\">一種</td><td id=\"m_hanzi_6\"><font color=\"#ec4899\">礦物質</font>顏料</td><td id=\"m_hanzi_7\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">kè shàngqù de rén</td><td id=\"m_pinyin_1\"></td><td id=\"m_pinyin_2\">fēicháng jīngměi</td><td id=\"m_pinyin_3\"></td><td id=\"m_pinyin_4\">hái tú le</td><td id=\"m_pinyin_5\">yì zhǒng</td><td id=\"m_pinyin_6\">kuàngwùzhì yánliào</td><td id=\"m_pinyin_7\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">khắc<font color=\"#a855f7\"> lên đó</font> về con người</td><td id=\"m_nghia_1\"></td><td id=\"m_nghia_2\">phi thường tinh mỹ</td><td id=\"m_nghia_3\"></td><td id=\"m_nghia_4\">còn <font color=\"#3b82f6\">được</font> <font color=\"#ec4899\">tô</font></td><td id=\"m_nghia_5\">một chủng</td><td id=\"m_nghia_6\"><font color=\"#ec4899\">khoáng vật chất</font> nhan liệu</td><td id=\"m_nghia_7\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>khắc lên đó về con người, phi thường tinh mỹ, còn được tô một chủng khoáng vật chất nhan liệu.</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Những hình người được khắc trông vô cùng tinh tế và đẹp, và được tô với chất liệu màu là một thứ khoáng chất.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"刻上去的人","audio":"[(ke4)(shang4)(qu4)(de)(ren2)]","pinyin":"kè shàngqù de rén","yueyin":"(khưa`)(shang` ch'uy`)(tơ)(rấn)","nghia":"khắc lên đó về con người"},{"hanzi":"非常精美","audio":"[(fei1)(chang2)(jing1)(mei3)]","pinyin":"fēicháng jīngměi","yueyin":"(fây- tr'áng)(ching- mẩy)","nghia":"phi thường tinh mỹ"},{"hanzi":"還塗了","audio":"[(hai2)(tu2)(le)]","pinyin":"hái tú le","yueyin":"(hái)(thú)(lơ)","nghia":"còn được tô"},{"hanzi":"一種","audio":"[(yi4)(zhong3)]","pinyin":"yì zhǒng","yueyin":"(y`)(trủng)","nghia":"một chủng"},{"hanzi":"礦物質顏料","audio":"[(kuang4)(wu4)(zhi4)(yan2)(liao4)]","pinyin":"kuàngwùzhì yánliào","yueyin":"(khoang` u` tri*`)(yén li:ao`)","nghia":"khoáng vật chất nhan liệu (màu vẽ)"}]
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