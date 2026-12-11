/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d07-007",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d07-007)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(jing1)(guo4)]</td><td id=\"m_audio_1\">[(ba1)(shi2)(yi1)(ci4)]</td><td id=\"m_audio_2\">[(zhe4)(yang4)(zhou1)(qi1)(de)(bian4)(hua4)]</td><td id=\"m_audio_3\"></td><td id=\"m_audio_4\">[(wo3)(zhe4)]</td><td id=\"m_audio_5\">[(hai2)(shi4)]</td><td id=\"m_audio_6\">[(mei2)(cha2)(dao4)(tou2)]</td><td id=\"m_audio_7\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(ching- cua`)</td><td id=\"m_yueyin_1\">(pa- shí* y-)(s'ư`)</td><td id=\"m_yueyin_2\">(trưa` yang`)(trâu- ch'i-)(tơ)(pi:en` hoa`)</td><td id=\"m_yueyin_3\"></td><td id=\"m_yueyin_4\">(gủa)(trưa`)</td><td id=\"m_yueyin_5\">(hái)(shi*`)</td><td id=\"m_yueyin_6\">(mấy)(tr'á)(tao`)(thấu)</td><td id=\"m_yueyin_7\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">經過</td><td id=\"m_hanzi_1\">八十一次</td><td id=\"m_hanzi_2\">這樣周期的變化</td><td id=\"m_hanzi_3\">,</td><td id=\"m_hanzi_4\">我這</td><td id=\"m_hanzi_5\">還是</td><td id=\"m_hanzi_6\">沒查到頭</td><td id=\"m_hanzi_7\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">jīngguò</td><td id=\"m_pinyin_1\">bāshíyī cì</td><td id=\"m_pinyin_2\">zhèyàng zhōuqī de biànhuà</td><td id=\"m_pinyin_3\"></td><td id=\"m_pinyin_4\">wǒ zhè</td><td id=\"m_pinyin_5\">hái shì</td><td id=\"m_pinyin_6\">méi chá dào tóu</td><td id=\"m_pinyin_7\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">trải qua</td><td id=\"m_nghia_1\">tám mươi mốt lần</td><td id=\"m_nghia_2\">như thế chu kỳ về biến hóa</td><td id=\"m_nghia_3\"></td><td id=\"m_nghia_4\">tôi đây</td><td id=\"m_nghia_5\">vẫn là</td><td id=\"m_nghia_6\">chưa tra đến (điểm) đầu</td><td id=\"m_nghia_7\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">trải qua 81 lần như thế chu kỳ về biến hóa, tôi đây vẫn là chưa tra đến </font><font color=\"#64748b\"><i>(điểm)</i></font><font color=\"#000000\"> đầu.</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Trải qua 81 lần chu kỳ biến đổi như thế; tôi cũng chưa khảo sát được cho đến [tận thời điểm] ban đầu.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"經過","audio":"[(jing1)(guo4)]","pinyin":"jīngguò","yueyin":"(ching- cua`)","nghia":"trải qua"},{"hanzi":"八十一次","audio":"[(ba1)(shi2)(yi1)(ci4)]","pinyin":"bāshíyī cì","yueyin":"(pa- shí* y-)(s'ư`)","nghia":"tám mươi mốt lần"},{"hanzi":"這樣周期的變化","audio":"[(zhe4)(yang4)(zhou1)(qi1)(de)(bian4)(hua4)]","pinyin":"zhèyàng zhōuqī de biànhuà","yueyin":"(trưa` yang`)(trâu- ch'i-)(tơ)(pi:en` hoa`)","nghia":"như thế chu kỳ về biến hóa"},{"hanzi":"我這","audio":"[(wo3)(zhe4)]","pinyin":"wǒ zhè","yueyin":"(gủa)(trưa`)","nghia":"tôi đây"},{"hanzi":"還是","audio":"[(hai2)(shi4)]","pinyin":"hái shì","yueyin":"(hái)(shi*`)","nghia":"vẫn là"},{"hanzi":"沒查到頭","audio":"[(mei2)(cha2)(dao4)(tou2)]","pinyin":"méi chá dào tóu","yueyin":"(mấy)(tr'á)(tao`)(thấu)","nghia":"chưa tra đến (điểm) đầu"}]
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