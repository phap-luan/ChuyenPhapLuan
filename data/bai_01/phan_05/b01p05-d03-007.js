/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d03-007",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d03-007)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(dan4)(shi4)]</td><td id=\"m_audio_1\">[(xiu1)(lian4)(bu4)(de2)(fa3)]</td><td id=\"m_audio_2\"></td><td id=\"m_audio_3\">[(jie2)(guo3)]</td><td id=\"m_audio_4\">[(zao4)(cheng2)(le)]</td><td id=\"m_audio_5\">[(hen3)(da4)(de)(kun4)(nan2)]</td><td id=\"m_audio_6\"></td><td id=\"m_audio_7\">[(hai2)(chu1)(xian4)(le)]</td><td id=\"m_audio_8\">[(xu3)(duo1)(wen4)(ti2)]</td><td id=\"m_audio_9\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(tan` shi*`)</td><td id=\"m_yueyin_1\">(xi:âu- li:en`)(pu`)(tứa fả)</td><td id=\"m_yueyin_2\"></td><td id=\"m_yueyin_3\">(chi:ế của)</td><td id=\"m_yueyin_4\">(zao` tr'ấng)(lơ)</td><td id=\"m_yueyin_5\">(hẩn)(ta`)(tơ)(khuân` nán)</td><td id=\"m_yueyin_6\"></td><td id=\"m_yueyin_7\">(hái)(tr'u- xi:en`)(lơ)</td><td id=\"m_yueyin_8\">(xủy tua-)(guân` thí)</td><td id=\"m_yueyin_9\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">但是</td><td id=\"m_hanzi_1\">修煉不得法</td><td id=\"m_hanzi_2\">,</td><td id=\"m_hanzi_3\">結果</td><td id=\"m_hanzi_4\">造成了</td><td id=\"m_hanzi_5\">很大的困難</td><td id=\"m_hanzi_6\">,</td><td id=\"m_hanzi_7\">還出現了</td><td id=\"m_hanzi_8\">許多問題</td><td id=\"m_hanzi_9\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">dànshì</td><td id=\"m_pinyin_1\">xiūliàn bù défǎ</td><td id=\"m_pinyin_2\"></td><td id=\"m_pinyin_3\">jiéguǒ</td><td id=\"m_pinyin_4\">zàochéng le</td><td id=\"m_pinyin_5\">hěn dà de kùnnán</td><td id=\"m_pinyin_6\"></td><td id=\"m_pinyin_7\">hái chūxiàn le</td><td id=\"m_pinyin_8\">xǔduō wèntí</td><td id=\"m_pinyin_9\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">nhưng</td><td id=\"m_nghia_1\">tu luyện không đắc pháp</td><td id=\"m_nghia_2\"></td><td id=\"m_nghia_3\">kết quả</td><td id=\"m_nghia_4\">tạo thành ra</td><td id=\"m_nghia_5\">rất lớn về khốn nan</td><td id=\"m_nghia_6\"></td><td id=\"m_nghia_7\">còn xuất hiện ra</td><td id=\"m_nghia_8\">rất nhiều vấn đề</td><td id=\"m_nghia_9\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>nhưng tu luyện không đắc pháp, kết quả tạo thành ra rất lớn về khốn nan, còn xuất hiện ra rất nhiều vấn đề.</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">nhưng tu luyện không đắc Pháp, kết quả tạo thành rất nhiều khó khăn, lại còn xuất hiện rất nhiều vấn đề.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"但是","audio":"[(dan4)(shi4)]","pinyin":"dànshì","yueyin":"(tan` shi*`)","nghia":"nhưng"},{"hanzi":"修煉不得法","audio":"[(xiu1)(lian4)(bu4)(de2)(fa3)]","pinyin":"xiūliàn bù défǎ","yueyin":"(xi:âu- li:en`)(pu`)(tứa fả)","nghia":"tu luyện không đắc pháp (đúng cách, đúng phương pháp)"},{"hanzi":"結果","audio":"[(jie2)(guo3)]","pinyin":"jiéguǒ","yueyin":"(chi:ế của)","nghia":"kết quả"},{"hanzi":"造成了","audio":"[(zao4)(cheng2)(le)]","pinyin":"zàochéng le","yueyin":"(zao` tr'ấng)(lơ)","nghia":"tạo thành ra"},{"hanzi":"很大的困難","audio":"[(hen3)(da4)(de)(kun4)(nan2)]","pinyin":"hěn dà de kùnnán","yueyin":"(hẩn)(ta`)(tơ)(khuân` nán)","nghia":"rất lớn về khốn nan (khó khăn)"},{"hanzi":"還出現了","audio":"[(hai2)(chu1)(xian4)(le)]","pinyin":"hái chūxiàn le","yueyin":"(hái)(tr'u- xi:en`)(lơ)","nghia":"còn xuất hiện ra"},{"hanzi":"許多問題","audio":"[(xu3)(duo1)(wen4)(ti2)]","pinyin":"xǔduō wèntí","yueyin":"(xủy tua-)(guân` thí)","nghia":"rất nhiều vấn đề"}]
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