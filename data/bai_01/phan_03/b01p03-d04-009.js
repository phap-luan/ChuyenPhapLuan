/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p03-d04-009",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p03-d04-009)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(da4)(jia1)]</td><td id=\"m_audio_1\">[(xiang3)(yi)(xiang3)]</td><td id=\"m_audio_2\"></td><td id=\"m_audio_3\">[(neng2)(yun2)(xu3)]</td><td id=\"m_audio_4\">[(zhe4)(yang4)(xia4)(qu4)]</td><td id=\"m_audio_5\">[(ma)]</td><td id=\"m_audio_6\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(ta` chi:a-)</td><td id=\"m_yueyin_1\">(xi:ảng)(y)(xi:ảng)</td><td id=\"m_yueyin_2\"></td><td id=\"m_yueyin_3\">(nấng)(duýn xủy)</td><td id=\"m_yueyin_4\">(trưa` yang`)(xi:a` ch'uy`)</td><td id=\"m_yueyin_5\">(ma)</td><td id=\"m_yueyin_6\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">大家</td><td id=\"m_hanzi_1\">想一想</td><td id=\"m_hanzi_2\">,</td><td id=\"m_hanzi_3\">能允許</td><td id=\"m_hanzi_4\">這樣下去</td><td id=\"m_hanzi_5\">嗎</td><td id=\"m_hanzi_6\">?</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">dàjiā</td><td id=\"m_pinyin_1\">xiǎng yi xiǎng</td><td id=\"m_pinyin_2\"></td><td id=\"m_pinyin_3\">néng yǔnxǔ</td><td id=\"m_pinyin_4\">zhèyàng xiàqù</td><td id=\"m_pinyin_5\">ma</td><td id=\"m_pinyin_6\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">mọi người</td><td id=\"m_nghia_1\">nghĩ thử xem</td><td id=\"m_nghia_2\"></td><td id=\"m_nghia_3\">có thể cho phép</td><td id=\"m_nghia_4\">như này tiếp tục</td><td id=\"m_nghia_5\">không</td><td id=\"m_nghia_6\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>mọi người nghĩ thử xem, có thể cho phép như này tiếp tục không?</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Mọi người thử nghĩ xem, có được phép tiếp tục như thế này không?</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"大家","audio":"[(da4)(jia1)]","pinyin":"dàjiā","yueyin":"(ta` chi:a-)","nghia":"mọi người"},{"hanzi":"想一想","audio":"[(xiang3)(yi)(xiang3)]","pinyin":"xiǎng yi xiǎng","yueyin":"(xi:ảng)(y)(xi:ảng)","nghia":"nghĩ thử xem"},{"hanzi":"能允許","audio":"[(neng2)(yun2)(xu3)]","pinyin":"néng yǔnxǔ","yueyin":"(nấng)(duýn xủy)","nghia":"có thể cho phép"},{"hanzi":"這樣下去","audio":"[(zhe4)(yang4)(xia4)(qu4)]","pinyin":"zhèyàng xiàqù","yueyin":"(trưa` yang`)(xi:a` ch'uy`)","nghia":"như này tiếp tục"},{"hanzi":"嗎","audio":"[(ma)]","pinyin":"ma","yueyin":"(ma)","nghia":"trợ từ nghi vấn"}]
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