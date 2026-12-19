/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d03-006",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d03-006)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(you2)(hen3)(duo1)(ren2)]</td><td id=\"m_audio_1\">[(xiang2)(wang3)(gao1)(ceng2)(ci4)(shang4)(xiu1)(lian4)]</td><td id=\"m_audio_2\"></td><td id=\"m_audio_3\">[(you3)(zhe4)(yang4)(de)(xiang2)(fa3)]</td><td id=\"m_audio_4\"></td><td id=\"m_audio_5\">[(you3)(zhe4)(yang4)(de)(yuan4)(wang4)]</td><td id=\"m_audio_6\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(yấu)(hẩn)(tua-)(rấn)</td><td id=\"m_yueyin_1\">(xi:áng)(goảng)(cao-)(s'ấng s'ư`)(shang`)(xi:âu- li:en`)</td><td id=\"m_yueyin_2\"></td><td id=\"m_yueyin_3\">(yẩu)(trưa` yang`)(tơ)(xi:áng fả)</td><td id=\"m_yueyin_4\"></td><td id=\"m_yueyin_5\">(yẩu)(trưa` yang`)(tơ)(doan` goang`)</td><td id=\"m_yueyin_6\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">有很多人</td><td id=\"m_hanzi_1\">想<font color=\"#ec4899\">往</font>高層次<font color=\"#ec4899\">上</font><font color=\"#3b82f6\">修煉</font></td><td id=\"m_hanzi_2\">,</td><td id=\"m_hanzi_3\">有這樣的想法</td><td id=\"m_hanzi_4\">,</td><td id=\"m_hanzi_5\">有這樣的願望</td><td id=\"m_hanzi_6\">,</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">yǒu hěn duō rén</td><td id=\"m_pinyin_1\">xiǎng wǎng gāo céngcì shàng xiūliàn</td><td id=\"m_pinyin_2\"></td><td id=\"m_pinyin_3\">yǒu zhèyàng de xiǎngfǎ</td><td id=\"m_pinyin_4\"></td><td id=\"m_pinyin_5\">yǒu zhèyàng de yuànwàng</td><td id=\"m_pinyin_6\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">có rất nhiều người</td><td id=\"m_nghia_1\">muốn<font color=\"#ec4899\"> hướng lên</font> cao tầng thứ <font color=\"#3b82f6\">tu luyện</font></td><td id=\"m_nghia_2\"></td><td id=\"m_nghia_3\">có như vậy về tưởng pháp</td><td id=\"m_nghia_4\"></td><td id=\"m_nghia_5\">có như vậy về nguyện vọng</td><td id=\"m_nghia_6\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">có rất nhiều người muốn </font><font color=\"#ec4899\">hướng lên</font><font color=\"#000000\"> cao tầng thứ tu luyện, có như vậy về tưởng pháp, có như vậy về nguyện vọng,</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Có rất nhiều người mong muốn tu luyện lên cao tầng, [họ] có suy nghĩ như thế, có nguyện vọng như thế;</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"有很多人","audio":"[(you2)(hen3)(duo1)(ren2)]","pinyin":"yǒu hěn duō rén","yueyin":"(yấu)(hẩn)(tua-)(rấn)","nghia":"có rất nhiều người"},{"hanzi":"想往高層次上修煉","audio":"[(xiang2)(wang3)(gao1)(ceng2)(ci4)(shang4)(xiu1)(lian4)]","pinyin":"xiǎng wǎng gāo céngcì shàng xiūliàn","yueyin":"(xi:áng)(goảng)(cao-)(s'ấng s'ư`)(shang`)(xi:âu- li:en`)","nghia":"muốn hướng lên cao tầng thứ tu luyện"},{"hanzi":"有這樣的想法","audio":"[(you3)(zhe4)(yang4)(de)(xiang2)(fa3)]","pinyin":"yǒu zhèyàng de xiǎngfǎ","yueyin":"(yẩu)(trưa` yang`)(tơ)(xi:áng fả)","nghia":"có như vậy về tưởng pháp (ý nghĩ, cách nghĩ)"},{"hanzi":"有這樣的願望","audio":"[(you3)(zhe4)(yang4)(de)(yuan4)(wang4)]","pinyin":"yǒu zhèyàng de yuànwàng","yueyin":"(yẩu)(trưa` yang`)(tơ)(doan` goang`)","nghia":"có như vậy về nguyện vọng"}]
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