/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d01-002",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d01-002)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(wo3)(gao4)(su)(da4)(jia1)]</td><td id=\"m_audio_1\"></td><td id=\"m_audio_2\">[(wo3)(men)(zhe4)(shi4)]</td><td id=\"m_audio_3\">[(fo2)(jia1)(xiu1)(lian4)(da4)(fa3)]</td><td id=\"m_audio_4\"></td><td id=\"m_audio_5\">[(dang1)(ran2)(jiu4)(shi4)]</td><td id=\"m_audio_6\">[(xiu1)(fo2)(de)]</td><td id=\"m_audio_7\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(gủa)(cao` su)(ta` chi:a-)</td><td id=\"m_yueyin_1\"></td><td id=\"m_yueyin_2\">(gủa mân)(trưa`)(shi*`)</td><td id=\"m_yueyin_3\">(fúa chi:a-)(xi:âu- li:en`)(ta` fả)</td><td id=\"m_yueyin_4\"></td><td id=\"m_yueyin_5\">(tang- rán)(chi:âu`)(shi*`)</td><td id=\"m_yueyin_6\">(xi:âu-)(fúa)(tơ)</td><td id=\"m_yueyin_7\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">我<font color=\"#a855f7\">告訴</font>大家</td><td id=\"m_hanzi_1\">,</td><td id=\"m_hanzi_2\">我們這是</td><td id=\"m_hanzi_3\">佛家修煉大法</td><td id=\"m_hanzi_4\">,</td><td id=\"m_hanzi_5\">當然就是</td><td id=\"m_hanzi_6\">修佛<font color=\"#3b82f6\">的</font></td><td id=\"m_hanzi_7\">;</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">wǒ gàosu dàjiā</td><td id=\"m_pinyin_1\"></td><td id=\"m_pinyin_2\">wǒmen zhè shì</td><td id=\"m_pinyin_3\">fójiā xiūliàn dàfǎ</td><td id=\"m_pinyin_4\"></td><td id=\"m_pinyin_5\">dāngrán jiù shì</td><td id=\"m_pinyin_6\">xiū fó de</td><td id=\"m_pinyin_7\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">tôi <font color=\"#a855f7\">nói cho</font> mọi người</td><td id=\"m_nghia_1\"></td><td id=\"m_nghia_2\">chúng tôi đây là</td><td id=\"m_nghia_3\">Phật gia tu luyện Đại pháp</td><td id=\"m_nghia_4\"></td><td id=\"m_nghia_5\">đương nhiên chính là</td><td id=\"m_nghia_6\">tu Phật (de)</td><td id=\"m_nghia_7\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">tôi nói cho mọi người, chúng tôi đây là Phật gia tu luyện Đại pháp, đương nhiên chính là tu Phật </font><font color=\"#3b82f6\"><i>(de)</i></font><font color=\"#000000\">;</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Tôi nói cho mọi người rằng, [pháp môn] chúng ta là tu luyện Đại Pháp của Phật gia, vậy đương nhiên là tu Phật;</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"我告訴大家","audio":"[(wo3)(gao4)(su)(da4)(jia1)]","pinyin":"wǒ gàosu dàjiā","yueyin":"(gủa)(cao` su)(ta` chi:a-)","nghia":"tôi nói cho mọi người"},{"hanzi":"我們這是","audio":"[(wo3)(men)(zhe4)(shi4)]","pinyin":"wǒmen zhè shì","yueyin":"(gủa mân)(trưa`)(shi*`)","nghia":"chúng tôi đây là"},{"hanzi":"佛家修煉大法","audio":"[(fo2)(jia1)(xiu1)(lian4)(da4)(fa3)]","pinyin":"fójiā xiūliàn dàfǎ","yueyin":"(fúa chi:a-)(xi:âu- li:en`)(ta` fả)","nghia":"Phật gia tu luyện Đại pháp"},{"hanzi":"當然就是","audio":"[(dang1)(ran2)(jiu4)(shi4)]","pinyin":"dāngrán jiù shì","yueyin":"(tang- rán)(chi:âu`)(shi*`)","nghia":"đương nhiên chính là"},{"hanzi":"修佛的","audio":"[(xiu1)(fo2)(de)]","pinyin":"xiū fó de","yueyin":"(xi:âu-)(fúa)(tơ)","nghia":"tu Phật (de)"}]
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