/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d05-004",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d05-004)]<br>\n          <span id=\"matrixTableWrapper\"></span></p><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(dang1)(ran2)]</td><td id=\"m_audio_1\"></td><td id=\"m_audio_2\">[(ta1)(hai2)(you3)]</td><td id=\"m_audio_3\">[(ling4)(wai4)(ju4)(ti3)(de)]</td><td id=\"m_audio_4\">[(ming2)(zi)]</td><td id=\"m_audio_5\"></td><td id=\"m_audio_6\">[(zheng2)(ti3)]</td><td id=\"m_audio_7\">[(jiao4)(zuo4)(xiu1)(lian4)]</td><td id=\"m_audio_8\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(tang- rán)</td><td id=\"m_yueyin_1\"></td><td id=\"m_yueyin_2\">(tha-)(hái)(yẩu)</td><td id=\"m_yueyin_3\">(ling` goai`)(chuy` thỉ)(tơ)</td><td id=\"m_yueyin_4\">(míng zư)</td><td id=\"m_yueyin_5\"></td><td id=\"m_yueyin_6\">(trấng thỉ)</td><td id=\"m_yueyin_7\">(chi:ao` zua`)(xi:âu- li:en`)</td><td id=\"m_yueyin_8\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">當然</td><td id=\"m_hanzi_1\">,</td><td id=\"m_hanzi_2\">它還有</td><td id=\"m_hanzi_3\">另外具體的</td><td id=\"m_hanzi_4\"><font color=\"#ec4899\">名字</font></td><td id=\"m_hanzi_5\">,</td><td id=\"m_hanzi_6\">整體</td><td id=\"m_hanzi_7\">叫作修煉</td><td id=\"m_hanzi_8\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">dāngrán</td><td id=\"m_pinyin_1\"></td><td id=\"m_pinyin_2\">tā hái yǒu</td><td id=\"m_pinyin_3\">lìngwài jùtǐ de</td><td id=\"m_pinyin_4\">míngzi</td><td id=\"m_pinyin_5\"></td><td id=\"m_pinyin_6\">zhěngtǐ</td><td id=\"m_pinyin_7\">jiàozuò xiūliàn</td><td id=\"m_pinyin_8\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">đương nhiên</td><td id=\"m_nghia_1\"></td><td id=\"m_nghia_2\">nó còn có</td><td id=\"m_nghia_3\">lánh ngoại cụ thể về</td><td id=\"m_nghia_4\"><font color=\"#ec4899\">(những) danh tự</font></td><td id=\"m_nghia_5\"></td><td id=\"m_nghia_6\">tổng thể</td><td id=\"m_nghia_7\">gọi là tu luyện</td><td id=\"m_nghia_8\"></td></tr></tbody></table><br><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span><p></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">đương nhiên, nó còn có (lánh ngoại cụ thể) về</font><font color=\"#64748b\"><i> (những)</i></font><font color=\"#ec4899\"> danh tự</font><font color=\"#000000\">, tổng thể gọi là tu luyện.</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Tất nhiên, nó còn có những tên cụ thể khác, nhưng được gọi chung là ‘tu luyện’.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"當然","audio":"[(dang1)(ran2)]","pinyin":"dāngrán","yueyin":"(tang- rán)","nghia":"đương nhiên"},{"hanzi":"它還有","audio":"[(ta1)(hai2)(you3)]","pinyin":"tā hái yǒu","yueyin":"(tha-)(hái)(yẩu)","nghia":"nó còn có"},{"hanzi":"另外具體的","audio":"[(ling4)(wai4)(ju4)(ti3)(de)]","pinyin":"lìngwài jùtǐ de","yueyin":"(ling` goai`)(chuy` thỉ)(tơ)","nghia":"lánh ngoại cụ thể về"},{"hanzi":"名字","audio":"[(ming2)(zi)]","pinyin":"míngzi","yueyin":"(míng zư)","nghia":"(những) danh tự (tên)"},{"hanzi":"整體","audio":"[(zheng2)(ti3)]","pinyin":"zhěngtǐ","yueyin":"(trấng thỉ)","nghia":"nói chung, tổng thể"},{"hanzi":"叫作修煉","audio":"[(jiao4)(zuo4)(xiu1)(lian4)]","pinyin":"jiàozuò xiūliàn","yueyin":"(chi:ao` zua`)(xi:âu- li:en`)","nghia":"gọi là tu luyện"}]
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