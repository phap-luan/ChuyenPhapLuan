/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d03-010",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d03-010)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(zai4)(shi4)(jie4)(shang4)]</td><td id=\"m_audio_1\"></td><td id=\"m_audio_2\">[(kao2)(gu3)(xue2)(jia1)]</td><td id=\"m_audio_3\">[(fa1)(xian4)(le)]</td><td id=\"m_audio_4\">[(yi4)(zhong3)(sheng1)(wu4)]</td><td id=\"m_audio_5\"></td><td id=\"m_audio_6\">[(jiao4)]</td><td id=\"m_audio_7\"></td><td id=\"m_audio_8\">[(san1)(ye4)(chong2)]</td><td id=\"m_audio_9\"></td><td id=\"m_audio_10\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(zai`)(shi*` chi:ê`)(shang`)</td><td id=\"m_yueyin_1\"></td><td id=\"m_yueyin_2\">(kháo củ)(xuế chi:a-)</td><td id=\"m_yueyin_3\">(fa- xi:en`)(lơ)</td><td id=\"m_yueyin_4\">(y`)(trủng)(shâng- u`)</td><td id=\"m_yueyin_5\"></td><td id=\"m_yueyin_6\">(chi:ao`)</td><td id=\"m_yueyin_7\"></td><td id=\"m_yueyin_8\">(san- yê` tr'úng)</td><td id=\"m_yueyin_9\"></td><td id=\"m_yueyin_10\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\"><font color=\"#ec4899\">在</font>世界<font color=\"#ec4899\">上</font></td><td id=\"m_hanzi_1\">,</td><td id=\"m_hanzi_2\">考古學家</td><td id=\"m_hanzi_3\">發現了</td><td id=\"m_hanzi_4\">一種生物</td><td id=\"m_hanzi_5\">,</td><td id=\"m_hanzi_6\">叫</td><td id=\"m_hanzi_7\">「</td><td id=\"m_hanzi_8\">三葉蟲</td><td id=\"m_hanzi_9\">」</td><td id=\"m_hanzi_10\">,</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">zài shìjiè shàng</td><td id=\"m_pinyin_1\"></td><td id=\"m_pinyin_2\">kǎogǔ xuéjiā</td><td id=\"m_pinyin_3\">fāxiàn le</td><td id=\"m_pinyin_4\">yì zhǒng shēngwù</td><td id=\"m_pinyin_5\"></td><td id=\"m_pinyin_6\">jiào</td><td id=\"m_pinyin_7\"></td><td id=\"m_pinyin_8\">sānyèchóng</td><td id=\"m_pinyin_9\"></td><td id=\"m_pinyin_10\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\"><font color=\"#ec4899\">ở trên </font>thế giới</td><td id=\"m_nghia_1\"></td><td id=\"m_nghia_2\">khảo cổ học gia</td><td id=\"m_nghia_3\">phát hiện ra</td><td id=\"m_nghia_4\">một chủng sinh vật</td><td id=\"m_nghia_5\"></td><td id=\"m_nghia_6\">gọi (là)</td><td id=\"m_nghia_7\"></td><td id=\"m_nghia_8\">tam diệp trùng</td><td id=\"m_nghia_9\"></td><td id=\"m_nghia_10\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">ở trên thế giới, khảo cổ học gia phát hiện ra một chủng sinh vật, gọi </font><font color=\"#64748b\">(là)</font><font color=\"#000000\">&nbsp;\"tam diệp trùng\",</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Trên thế giới, các nhà khảo cổ học đã phát hiện một loài sinh vật, mang tên “bọ ba thuỳ”;</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"在世界上","audio":"[(zai4)(shi4)(jie4)(shang4)]","pinyin":"zài shìjiè shàng","yueyin":"(zai`)(shi*` chi:ê`)(shang`)","nghia":"ở trên thế giới"},{"hanzi":"考古學家","audio":"[(kao2)(gu3)(xue2)(jia1)]","pinyin":"kǎogǔ xuéjiā","yueyin":"(kháo củ)(xuế chi:a-)","nghia":"khảo cổ học gia"},{"hanzi":"發現了","audio":"[(fa1)(xian4)(le)]","pinyin":"fāxiàn le","yueyin":"(fa- xi:en`)(lơ)","nghia":"phát hiện ra"},{"hanzi":"一種生物","audio":"[(yi4)(zhong3)(sheng1)(wu4)]","pinyin":"yì zhǒng shēngwù","yueyin":"(y`)(trủng)(shâng- u`)","nghia":"một chủng sinh vật"},{"hanzi":"叫","audio":"[(jiao4)]","pinyin":"jiào","yueyin":"(chi:ao`)","nghia":"gọi (là)"},{"hanzi":"三葉蟲","audio":"[(san1)(ye4)(chong2)]","pinyin":"sānyèchóng","yueyin":"(san- yê` tr'úng)","nghia":"tam diệp trùng (bọ ba thùy)"}]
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