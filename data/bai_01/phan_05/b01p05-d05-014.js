/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d05-014",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d05-014)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(ruo4)]</td><td id=\"m_audio_1\">[(zai4)(wen2)(hua4)(da4)(ge2)(ming4)]</td><td id=\"m_audio_2\">[(de)(shi2hou)]</td><td id=\"m_audio_3\">[(jiao4)(chu1)(lai2)]</td><td id=\"m_audio_4\"></td><td id=\"m_audio_5\">[(ni3)(bu4)(de2)]</td><td id=\"m_audio_6\">[(ai2)(pi1)(dou4)]</td><td id=\"m_audio_7\">[(ma)]</td><td id=\"m_audio_8\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(rua`)</td><td id=\"m_yueyin_1\">(zai`)(guấn hoa`)(ta` cứa ming`)</td><td id=\"m_yueyin_2\">(tơ)(shí* hâu)</td><td id=\"m_yueyin_3\">(chi:ao`)(tr'u- lái)</td><td id=\"m_yueyin_4\"></td><td id=\"m_yueyin_5\">(nỉ)(pu`)(tứa)</td><td id=\"m_yueyin_6\">(ái)(p'i- tâu`)</td><td id=\"m_yueyin_7\">(ma)</td><td id=\"m_yueyin_8\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">若</td><td id=\"m_hanzi_1\">在「文化大革命」</td><td id=\"m_hanzi_2\"><font color=\"#ec4899\">的時候</font></td><td id=\"m_hanzi_3\">叫<font color=\"#a855f7\">出來</font></td><td id=\"m_hanzi_4\">,</td><td id=\"m_hanzi_5\">你<font color=\"#ec4899\">不</font>得</td><td id=\"m_hanzi_6\">挨<font color=\"#a855f7\">批鬥</font></td><td id=\"m_hanzi_7\">嗎</td><td id=\"m_hanzi_8\">?</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">ruò</td><td id=\"m_pinyin_1\">zài \"wénhuà dàgémìng\"</td><td id=\"m_pinyin_2\">de shíhou</td><td id=\"m_pinyin_3\">jiào chūlái</td><td id=\"m_pinyin_4\"></td><td id=\"m_pinyin_5\">nǐ bù dé</td><td id=\"m_pinyin_6\">ái pīdòu</td><td id=\"m_pinyin_7\">ma</td><td id=\"m_pinyin_8\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">nếu</td><td id=\"m_nghia_1\">ở \"Cách mạng Văn hóa\"</td><td id=\"m_nghia_2\"><font color=\"#ec4899\">về khi đó</font></td><td id=\"m_nghia_3\">gọi <font color=\"#a855f7\">ra</font></td><td id=\"m_nghia_4\"></td><td id=\"m_nghia_5\">bạn <font color=\"#ec4899\">không phải </font>được</td><td id=\"m_nghia_6\">bị <font color=\"#a855f7\">phê đấu</font></td><td id=\"m_nghia_7\">sao?</td><td id=\"m_nghia_8\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">nếu </font><font color=\"#ec4899\">ở</font><font color=\"#000000\"> \"Cách mạng Văn hóa\" </font><font color=\"#ec4899\">về khi đó</font><font color=\"#000000\"> gọi ra, bạn </font><font color=\"#ec4899\">không phải</font><font color=\"#000000\"> được bị </font><font color=\"#a855f7\">phê đấu </font><font color=\"#000000\">sao?</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Nếu gọi [bằng] những tên như thế trong thời Đại Cách mạng Văn hoá, thử hỏi chư vị có tránh khỏi bị phê phán?</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"若","audio":"[(ruo4)]","pinyin":"ruò","yueyin":"(rua`)","nghia":"nếu"},{"hanzi":"在「文化大革命」","audio":"[(zai4)(wen2)(hua4)(da4)(ge2)(ming4)]","pinyin":"zài \"wénhuà dàgémìng\"","yueyin":"(zai`)(guấn hoa`)(ta` cứa ming`)","nghia":"ở \"Cách mạng Văn hóa\""},{"hanzi":"的時候","audio":"[(de)(shi2hou)]","pinyin":"de shíhou","yueyin":"(tơ)(shí* hâu)","nghia":"về khi đó"},{"hanzi":"叫出來","audio":"[(jiao4)(chu1)(lai2)]","pinyin":"jiào chūlái","yueyin":"(chi:ao`)(tr'u- lái)","nghia":"gọi ra"},{"hanzi":"你不得","audio":"[(ni3)(bu4)(de2)]","pinyin":"nǐ bù dé","yueyin":"(nỉ)(pu`)(tứa)","nghia":"bạn không phải được"},{"hanzi":"挨批鬥","audio":"[(ai2)(pi1)(dou4)]","pinyin":"ái pīdòu","yueyin":"(ái)(p'i- tâu`)","nghia":"bị phê đấu (đấu tố)"},{"hanzi":"嗎","audio":"[(ma)]","pinyin":"ma","yueyin":"(ma)","nghia":"sao?"}]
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