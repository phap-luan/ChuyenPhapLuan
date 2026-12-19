/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d04-001",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d04-001)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(you3)(xie1)(dong1)(xi)]</td><td id=\"m_audio_1\">[(wo3)(men)(yi4)(jiang3)]</td><td id=\"m_audio_2\"></td><td id=\"m_audio_3\">[(you3)(de)(ren2)]</td><td id=\"m_audio_4\">[(jiu4)(shuo1)]</td><td id=\"m_audio_5\">[(shi4)(mi2)(xin4)]</td><td id=\"m_audio_6\"></td><td id=\"m_audio_7\">[(wei4)(shen2)(me)]</td><td id=\"m_audio_8\">[(ne)]</td><td id=\"m_audio_9\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(yẩu xi:ê-)(tung- xi)</td><td id=\"m_yueyin_1\">(gủa mân)(y`)(chi:ảng)</td><td id=\"m_yueyin_2\"></td><td id=\"m_yueyin_3\">(yẩu)(tơ)(rấn)</td><td id=\"m_yueyin_4\">(chi:âu`)(shua-)</td><td id=\"m_yueyin_5\">(shi*`)(mí xin`)</td><td id=\"m_yueyin_6\"></td><td id=\"m_yueyin_7\">(guây` shấn mơ)</td><td id=\"m_yueyin_8\">(nưa)</td><td id=\"m_yueyin_9\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">有些東西</td><td id=\"m_hanzi_1\">我們<font color=\"#a855f7\">一</font>講</td><td id=\"m_hanzi_2\">,</td><td id=\"m_hanzi_3\">有的人</td><td id=\"m_hanzi_4\">就說</td><td id=\"m_hanzi_5\">是迷信</td><td id=\"m_hanzi_6\">。</td><td id=\"m_hanzi_7\">為甚麼</td><td id=\"m_hanzi_8\">呢</td><td id=\"m_hanzi_9\">?</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">yǒuxiē dōngxi</td><td id=\"m_pinyin_1\">wǒmen yì jiǎng</td><td id=\"m_pinyin_2\"></td><td id=\"m_pinyin_3\">yǒu de rén</td><td id=\"m_pinyin_4\">jiù shuō</td><td id=\"m_pinyin_5\">shì míxìn</td><td id=\"m_pinyin_6\"></td><td id=\"m_pinyin_7\">wèishénme</td><td id=\"m_pinyin_8\">ne</td><td id=\"m_pinyin_9\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">có những điều</td><td id=\"m_nghia_1\">chúng tôi <font color=\"#a855f7\">vừa</font> giảng</td><td id=\"m_nghia_2\"></td><td id=\"m_nghia_3\">có người</td><td id=\"m_nghia_4\">liền nói</td><td id=\"m_nghia_5\">là mê tín</td><td id=\"m_nghia_6\"></td><td id=\"m_nghia_7\">vì sao</td><td id=\"m_nghia_8\">vậy</td><td id=\"m_nghia_9\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>có những điều chúng tôi vừa giảng, có người liền nói là mê tín. vì sao vậy?</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Có những điều hễ chúng tôi đề cập đến, liền có người nói là mê tín. Tại sao?</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"有些東西","audio":"[(you3)(xie1)(dong1)(xi)]","pinyin":"yǒuxiē dōngxi","yueyin":"(yẩu xi:ê-)(tung- xi)","nghia":"có những điều"},{"hanzi":"我們一講","audio":"[(wo3)(men)(yi4)(jiang3)]","pinyin":"wǒmen yì jiǎng","yueyin":"(gủa mân)(y`)(chi:ảng)","nghia":"chúng tôi vừa giảng"},{"hanzi":"有的人","audio":"[(you3)(de)(ren2)]","pinyin":"yǒu de rén","yueyin":"(yẩu)(tơ)(rấn)","nghia":"có người"},{"hanzi":"就說","audio":"[(jiu4)(shuo1)]","pinyin":"jiù shuō","yueyin":"(chi:âu`)(shua-)","nghia":"liền nói"},{"hanzi":"是迷信","audio":"[(shi4)(mi2)(xin4)]","pinyin":"shì míxìn","yueyin":"(shi*`)(mí xin`)","nghia":"là mê tín"},{"hanzi":"為甚麼","audio":"[(wei4)(shen2)(me)]","pinyin":"wèishénme","yueyin":"(guây` shấn mơ)","nghia":"vì sao"},{"hanzi":"呢","audio":"[(ne)]","pinyin":"ne","yueyin":"(nưa)","nghia":"vậy"}]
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