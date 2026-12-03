/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d02-008",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d02-008)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(she4)(hui4)(jiu4)(shi4)]</td><td id=\"m_audio_1\">[(zhe4)(yang4)(fa1)(zhan3)(de)]</td><td id=\"m_audio_2\"></td><td id=\"m_audio_3\">[(kai1)(shi3)(de)(ren4shi)]</td><td id=\"m_audio_4\">[(bu4)(yi2)(ding4)(shi4)]</td><td id=\"m_audio_5\">[(jue2)(dui4)(zheng4)(que4)(de)]</td><td id=\"m_audio_6\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(shưa` huây`)(chi:âu`)(shi*`)</td><td id=\"m_yueyin_1\">(trưa` yang`)(fa- trản)(tơ)</td><td id=\"m_yueyin_2\"></td><td id=\"m_yueyin_3\">(khai- shỉ*)(tơ)(rân` shi*)</td><td id=\"m_yueyin_4\">(pu`)(ý ting`)(shi*`)</td><td id=\"m_yueyin_5\">(chuế tuây`)(trâng` ch'uê`)(tơ)</td><td id=\"m_yueyin_6\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">社會就是</td><td id=\"m_hanzi_1\">這樣<font color=\"#ec4899\">發展</font><font color=\"#3b82f6\">的</font></td><td id=\"m_hanzi_2\">,</td><td id=\"m_hanzi_3\">開始的認識</td><td id=\"m_hanzi_4\">不一定是</td><td id=\"m_hanzi_5\">絕對正確<font color=\"#3b82f6\">的</font></td><td id=\"m_hanzi_6\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">shèhuì jiù shì</td><td id=\"m_pinyin_1\">zhèyàng fāzhǎn de</td><td id=\"m_pinyin_2\"></td><td id=\"m_pinyin_3\">kāishǐ de rènshi</td><td id=\"m_pinyin_4\">bù yídìng shì</td><td id=\"m_pinyin_5\">juéduì zhèngquè de</td><td id=\"m_pinyin_6\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">xã hội chính là</td><td id=\"m_nghia_1\">như này phát triển (de)</td><td id=\"m_nghia_2\"></td><td id=\"m_nghia_3\">ban đầu về nhận thức</td><td id=\"m_nghia_4\">không nhất định là</td><td id=\"m_nghia_5\">tuyệt đối chính xác (de)</td><td id=\"m_nghia_6\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\" style=\"font-weight: bold;\">xã hội chính là như này phát triển&nbsp;</font><font color=\"#3b82f6\"><i>(de)</i></font><font color=\"#000000\" style=\"font-weight: bold;\">, ban đầu về nhận thức không nhất định là tuyệt đối chính xác </font><font color=\"#3b82f6\"><i>(de)</i></font><font color=\"#000000\" style=\"font-weight: bold;\">.</font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">xã hội chính là đang phát triển như thế, [và] nhận thức ban đầu không nhất định là tuyệt đối chính xác.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"社會就是","audio":"[(she4)(hui4)(jiu4)(shi4)]","pinyin":"shèhuì jiù shì","yueyin":"(shưa` huây`)(chi:âu`)(shi*`)","nghia":"xã hội chính là"},{"hanzi":"這樣發展的","audio":"[(zhe4)(yang4)(fa1)(zhan3)(de)]","pinyin":"zhèyàng fāzhǎn de","yueyin":"(trưa` yang`)(fa- trản)(tơ)","nghia":"như này phát triển (de)"},{"hanzi":"開始的認識","audio":"[(kai1)(shi3)(de)(ren4shi)]","pinyin":"kāishǐ de rènshi","yueyin":"(khai- shỉ*)(tơ)(rân` shi*)","nghia":"ban đầu về nhận thức"},{"hanzi":"不一定是","audio":"[(bu4)(yi2)(ding4)(shi4)]","pinyin":"bù yídìng shì","yueyin":"(pu`)(ý ting`)(shi*`)","nghia":"không nhất định là"},{"hanzi":"絕對正確的","audio":"[(jue2)(dui4)(zheng4)(que4)(de)]","pinyin":"juéduì zhèngquè de","yueyin":"(chuế tuây`)(trâng` ch'uê`)(tơ)","nghia":"tuyệt đối chính xác (de)"}]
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