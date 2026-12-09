/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d05-010",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d05-010)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(xian4)(zai4)]</td><td id=\"m_audio_1\">[(ke1)(ji4)(jie4)]</td><td id=\"m_audio_2\">[(fa1)(xian4)(de)(dong1)(xi1)]</td><td id=\"m_audio_3\">[(zu2)(yi3)]</td><td id=\"m_audio_4\">[(gai3)(bian4)]</td><td id=\"m_audio_5\">[(wo3)(men)(jin1)(tian1)(de)]</td><td id=\"m_audio_6\">[(jiao4)(ke1)(shu1)(le)]</td><td id=\"m_audio_7\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(xi:en` zai`)</td><td id=\"m_yueyin_1\">(khưa- chi` chi:ê`)</td><td id=\"m_yueyin_2\">(fa- xi:en`)(tơ)(tung- xi)</td><td id=\"m_yueyin_3\">(zú ỷ)</td><td id=\"m_yueyin_4\">(cải pi:en`)</td><td id=\"m_yueyin_5\">(gủa mân)(chin- thi:en-)(tơ)</td><td id=\"m_yueyin_6\">(chi:ao` khưa- shu-)(lơ)</td><td id=\"m_yueyin_7\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">現在</td><td id=\"m_hanzi_1\">科技界</td><td id=\"m_hanzi_2\">發現的東西</td><td id=\"m_hanzi_3\">足以</td><td id=\"m_hanzi_4\">改變</td><td id=\"m_hanzi_5\">我們今天的</td><td id=\"m_hanzi_6\">教科書了</td><td id=\"m_hanzi_7\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">xiànzài</td><td id=\"m_pinyin_1\">kējìjiè</td><td id=\"m_pinyin_2\">fāxiàn de dōngxi</td><td id=\"m_pinyin_3\">zúyǐ</td><td id=\"m_pinyin_4\">gǎibiàn</td><td id=\"m_pinyin_5\">wǒmen jīntiān de</td><td id=\"m_pinyin_6\">jiàokēshū le</td><td id=\"m_pinyin_7\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">hiện tại</td><td id=\"m_nghia_1\">khoa kỹ giới</td><td id=\"m_nghia_2\">phát hiện về các thứ</td><td id=\"m_nghia_3\">đủ để</td><td id=\"m_nghia_4\">cải biến</td><td id=\"m_nghia_5\">chúng ta ngày nay về</td><td id=\"m_nghia_6\">giáo khoa sách rồi</td><td id=\"m_nghia_7\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>hiện tại khoa kỹ giới phát hiện về các thứ đủ để cải biến chúng ta ngày nay về giáo khoa sách rồi.</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Những gì mà giới khoa học kỹ thuật phát hiện hôm nay đã đủ để thay đổi sách giáo khoa hiện nay của chúng ta.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"現在","audio":"[(xian4)(zai4)]","pinyin":"xiànzài","yueyin":"(xi:en` zai`)","nghia":"hiện tại"},{"hanzi":"科技界","audio":"[(ke1)(ji4)(jie4)]","pinyin":"kējìjiè","yueyin":"(khưa- chi` chi:ê`)","nghia":"khoa kỹ giới"},{"hanzi":"發現的東西","audio":"[(fa1)(xian4)(de)(dong1)(xi1)]","pinyin":"fāxiàn de dōngxi","yueyin":"(fa- xi:en`)(tơ)(tung- xi)","nghia":"phát hiện về các thứ"},{"hanzi":"足以","audio":"[(zu2)(yi3)]","pinyin":"zúyǐ","yueyin":"(zú ỷ)","nghia":"đủ để"},{"hanzi":"改變","audio":"[(gai3)(bian4)]","pinyin":"gǎibiàn","yueyin":"(cải pi:en`)","nghia":"cải biến (thay đổi)"},{"hanzi":"我們今天的","audio":"[(wo3)(men)(jin1)(tian1)(de)]","pinyin":"wǒmen jīntiān de","yueyin":"(gủa mân)(chin- thi:en-)(tơ)","nghia":"chúng ta ngày nay về"},{"hanzi":"教科書了","audio":"[(jiao4)(ke1)(shu1)(le)]","pinyin":"jiàokēshū le","yueyin":"(chi:ao` khưa- shu-)(lơ)","nghia":"giáo khoa sách rồi"}]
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