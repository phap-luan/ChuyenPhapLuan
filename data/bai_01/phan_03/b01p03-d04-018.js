/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p03-d04-018",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p03-d04-018)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(you3)(de)(ren2)]</td><td id=\"m_audio_1\">[(shuo1)(ni3)(hao3)]</td><td id=\"m_audio_2\"></td><td id=\"m_audio_3\">[(ni3)(bing4)(bu4)(yi2)(ding4)]</td><td id=\"m_audio_4\">[(zhen1)(hao3)]</td><td id=\"m_audio_5\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(yẩu)(tơ)(rấn)</td><td id=\"m_yueyin_1\">(shua-)(nỉ)(hảo)</td><td id=\"m_yueyin_2\"></td><td id=\"m_yueyin_3\">(nỉ)(ping`)(pu`)(ý ting`)</td><td id=\"m_yueyin_4\">(trân-)(hảo)</td><td id=\"m_yueyin_5\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">有的人</td><td id=\"m_hanzi_1\">說你好</td><td id=\"m_hanzi_2\">,</td><td id=\"m_hanzi_3\">你<font color=\"#a855f7\">並</font>不一定</td><td id=\"m_hanzi_4\">真好</td><td id=\"m_hanzi_5\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">yǒu de rén</td><td id=\"m_pinyin_1\">shuō nǐ hǎo</td><td id=\"m_pinyin_2\"></td><td id=\"m_pinyin_3\">nǐ bìng bù yídìng</td><td id=\"m_pinyin_4\">zhēn hǎo</td><td id=\"m_pinyin_5\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">có người</td><td id=\"m_nghia_1\">nói bạn tốt</td><td id=\"m_nghia_2\"></td><td id=\"m_nghia_3\">bạn <font color=\"#a855f7\">cũng </font>không nhất định</td><td id=\"m_nghia_4\">thật tốt</td><td id=\"m_nghia_5\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">có người nói bạn tốt, bạn </font><font color=\"#a855f7\">cũng</font><font color=\"#000000\"> không nhất định thật tốt.</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">có người nói chư vị tốt, chư vị lại cũng không nhất định đúng là tốt.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"有的人","audio":"[(you3)(de)(ren2)]","pinyin":"yǒu de rén","yueyin":"(yẩu)(tơ)(rấn)","nghia":"có người"},{"hanzi":"說你好","audio":"[(shuo1)(ni3)(hao3)]","pinyin":"shuō nǐ hǎo","yueyin":"(shua-)(nỉ)(hảo)","nghia":"nói bạn tốt"},{"hanzi":"你並不一定","audio":"[(ni3)(bing4)(bu4)(yi2)(ding4)]","pinyin":"nǐ bìng bù yídìng","yueyin":"(nỉ)(ping`)(pu`)(ý ting`)","nghia":"bạn cũng không nhất định"},{"hanzi":"真好","audio":"[(zhen1)(hao3)]","pinyin":"zhēn hǎo","yueyin":"(trân-)(hảo)","nghia":"thật tốt"}]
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