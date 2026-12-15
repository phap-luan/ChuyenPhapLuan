/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d02-001",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d02-001)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(da4)(jia1)]</td><td id=\"m_audio_1\">[(xiang3)(yi)(xiang3)]</td><td id=\"m_audio_2\"></td><td id=\"m_audio_3\">[(xiu1)(lian4)(shi4)(ke2)(yi3)]</td><td id=\"m_audio_4\">[(chu1)(te4)(yi4)(gong1)(neng2)(de)]</td><td id=\"m_audio_5\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(ta` chi:a-)</td><td id=\"m_yueyin_1\">(xi:ảng)(y)(xi:ảng)</td><td id=\"m_yueyin_2\"></td><td id=\"m_yueyin_3\">(xi:âu- li:en`)(shi*`)(khứa ỷ)</td><td id=\"m_yueyin_4\">(tr'u-)(thưa` y`)(cung- nấng)(tơ)</td><td id=\"m_yueyin_5\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">大家</td><td id=\"m_hanzi_1\">想一想</td><td id=\"m_hanzi_2\">,</td><td id=\"m_hanzi_3\">修煉是可以</td><td id=\"m_hanzi_4\">出<font color=\"#a855f7\">特異</font>功能<font color=\"#3b82f6\">的</font></td><td id=\"m_hanzi_5\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">dàjiā</td><td id=\"m_pinyin_1\">xiǎng yi xiǎng</td><td id=\"m_pinyin_2\"></td><td id=\"m_pinyin_3\">xiūliàn shì kěyǐ</td><td id=\"m_pinyin_4\">chū tèyì gōngnéng de</td><td id=\"m_pinyin_5\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">mọi người</td><td id=\"m_nghia_1\">nghĩ thử xem</td><td id=\"m_nghia_2\"></td><td id=\"m_nghia_3\">tu luyện là có thể</td><td id=\"m_nghia_4\">xuất <font color=\"#a855f7\">đặc dị </font>công năng (de)</td><td id=\"m_nghia_5\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">mọi người nghĩ thử xem, tu luyện là có thể xuất </font><font color=\"#a855f7\">đặc dị</font><font color=\"#000000\"> công năng </font><font color=\"#3b82f6\"><i>(de)</i></font><font color=\"#000000\">.</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Mọi người thử nghĩ xem, tu luyện có thể xuất hiện công năng đặc dị.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"大家","audio":"[(da4)(jia1)]","pinyin":"dàjiā","yueyin":"(ta` chi:a-)","nghia":"mọi người"},{"hanzi":"想一想","audio":"[(xiang3)(yi)(xiang3)]","pinyin":"xiǎng yi xiǎng","yueyin":"(xi:ảng)(y)(xi:ảng)","nghia":"nghĩ thử xem"},{"hanzi":"修煉是可以","audio":"[(xiu1)(lian4)(shi4)(ke2)(yi3)]","pinyin":"xiūliàn shì kěyǐ","yueyin":"(xi:âu- li:en`)(shi*`)(khứa ỷ)","nghia":"tu luyện là có thể"},{"hanzi":"出特異功能的","audio":"[(chu1)(te4)(yi4)(gong1)(neng2)(de)]","pinyin":"chū tèyì gōngnéng de","yueyin":"(tr'u-)(thưa` y`)(cung- nấng)(tơ)","nghia":"xuất đặc dị công năng (de)"}]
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