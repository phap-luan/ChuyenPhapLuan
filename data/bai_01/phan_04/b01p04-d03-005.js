/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d03-005",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d03-005)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(wen3)(ding4)(xia4)(lai2)]</td><td id=\"m_audio_1\">[(dao4)(jin1)(tian1)]</td><td id=\"m_audio_2\">[(zhe4)(ge)(zhuang4)(tai4)]</td><td id=\"m_audio_3\">[(yi2)(you3)]</td><td id=\"m_audio_4\">[(ji3)(qian1)(wan4)(nian2)(de)(li4)(shi3)]</td><td id=\"m_audio_5\">[(le)]</td><td id=\"m_audio_6\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(guẩn ting`)(xi:a` lái)</td><td id=\"m_yueyin_1\">(tao`)(chin- thi:en-)</td><td id=\"m_yueyin_2\">(trưa` cưa)(troang` thai`)</td><td id=\"m_yueyin_3\">(ý)(yẩu)</td><td id=\"m_yueyin_4\">(chỉ)(ch'i:en-)(goan`)(ni:én)(tơ)(li` shỉ*)</td><td id=\"m_yueyin_5\">(lơ)</td><td id=\"m_yueyin_6\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">穩定<font color=\"#ec4899\">下來</font></td><td id=\"m_hanzi_1\">到今天</td><td id=\"m_hanzi_2\"><font color=\"#ec4899\">這</font>個狀態</td><td id=\"m_hanzi_3\">已有</td><td id=\"m_hanzi_4\">幾千萬年的歷史</td><td id=\"m_hanzi_5\">了</td><td id=\"m_hanzi_6\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">wěndìng xiàlái</td><td id=\"m_pinyin_1\">dào jīntiān</td><td id=\"m_pinyin_2\">zhège zhuàngtài</td><td id=\"m_pinyin_3\">yǐ yǒu</td><td id=\"m_pinyin_4\">jǐ qiān wàn nián de lìshǐ</td><td id=\"m_pinyin_5\">le</td><td id=\"m_pinyin_6\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">ổn định <font color=\"#ec4899\">xuống</font></td><td id=\"m_nghia_1\">đến ngày nay</td><td id=\"m_nghia_2\">cái trạng thái <font color=\"#ec4899\">này</font></td><td id=\"m_nghia_3\">đã có</td><td id=\"m_nghia_4\">vài nghìn vạn năm về lịch sử</td><td id=\"m_nghia_5\">rồi</td><td id=\"m_nghia_6\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">ổn định </font><font color=\"#ec4899\">xuống</font><font color=\"#000000\"> đến ngày nay cái trạng thái</font><font color=\"#ec4899\"> này</font><font color=\"#000000\"> đã có vài nghìn vạn năm về lịch sử rồi.</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">ổn định ở trạng thái hiện nay đã qua lịch sử hàng chục triệu năm rồi.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"穩定下來","audio":"[(wen3)(ding4)(xia4)(lai2)]","pinyin":"wěndìng xiàlái","yueyin":"(guẩn ting`)(xi:a` lái)","nghia":"ổn định xuống"},{"hanzi":"到今天","audio":"[(dao4)(jin1)(tian1)]","pinyin":"dào jīntiān","yueyin":"(tao`)(chin- thi:en-)","nghia":"đến ngày nay"},{"hanzi":"這個狀態","audio":"[(zhe4)(ge)(zhuang4)(tai4)]","pinyin":"zhège zhuàngtài","yueyin":"(trưa` cưa)(troang` thai`)","nghia":"cái trạng thái này"},{"hanzi":"已有","audio":"[(yi2)(you3)]","pinyin":"yǐ yǒu","yueyin":"(ý)(yẩu)","nghia":"đã có (已 đã=已經)"},{"hanzi":"幾千萬年的歷史","audio":"[(ji3)(qian1)(wan4)(nian2)(de)(li4)(shi3)]","pinyin":"jǐ qiān wàn nián de lìshǐ","yueyin":"(chỉ)(ch'i:en-)(goan`)(ni:én)(tơ)(li` shỉ*)","nghia":"vài nghìn vạn năm về lịch sử"},{"hanzi":"了","audio":"[(le)]","pinyin":"le","yueyin":"(lơ)","nghia":"trợ từ ngữ khí"}]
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