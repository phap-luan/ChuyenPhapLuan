/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d03-003",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d03-003)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(da4)(lu4)(ban3)(kuai4)]</td><td id=\"m_audio_1\">[(xing2)(cheng2)]</td><td id=\"m_audio_2\">[(dao4)(jin1)(tian1)(wei2)(zhi3)]</td><td id=\"m_audio_3\"></td><td id=\"m_audio_4\">[(yi3)(jing1)(you3)]</td><td id=\"m_audio_5\">[(ji3)(qian1)(wan4)(nian2)(de)(li4)(shi3)]</td><td id=\"m_audio_6\">[(le)]</td><td id=\"m_audio_7\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(ta` lu`)(pản khoai`)</td><td id=\"m_yueyin_1\">(xíng tr'ấng)</td><td id=\"m_yueyin_2\">(tao`)(chin- thi:en-)(guấy trỉ*)</td><td id=\"m_yueyin_3\"></td><td id=\"m_yueyin_4\">(ỷ ching-)(yẩu)</td><td id=\"m_yueyin_5\">(chỉ)(ch'i:en-)(goan`)(ni:én)(tơ)(li` shỉ*)</td><td id=\"m_yueyin_6\">(lơ)</td><td id=\"m_yueyin_7\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">大陸板塊</td><td id=\"m_hanzi_1\">形成</td><td id=\"m_hanzi_2\">到今天為止</td><td id=\"m_hanzi_3\">,</td><td id=\"m_hanzi_4\">已經有</td><td id=\"m_hanzi_5\">幾千萬年的歷史</td><td id=\"m_hanzi_6\">了</td><td id=\"m_hanzi_7\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">dàlù bǎnkuài</td><td id=\"m_pinyin_1\">xíngchéng</td><td id=\"m_pinyin_2\">dào jīntiān wéizhǐ</td><td id=\"m_pinyin_3\"></td><td id=\"m_pinyin_4\">yǐjīng yǒu</td><td id=\"m_pinyin_5\">jǐ qiān wàn nián de lìshǐ</td><td id=\"m_pinyin_6\">le</td><td id=\"m_pinyin_7\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">đại lục bản khối</td><td id=\"m_nghia_1\">hình thành</td><td id=\"m_nghia_2\">đến ngày nay làm mốc</td><td id=\"m_nghia_3\"></td><td id=\"m_nghia_4\">đã có</td><td id=\"m_nghia_5\">vài nghìn vạn năm về lịch sử</td><td id=\"m_nghia_6\">rồi</td><td id=\"m_nghia_7\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>đại lục bản khối hình thành đến ngày nay làm mốc, đã có vài nghìn vạn năm về lịch sử rồi.</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Các bản khối đại lục hình thành cho đến hôm nay, đã trải qua hàng chục triệu năm lịch sử.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"大陸板塊","audio":"[(da4)(lu4)(ban3)(kuai4)]","pinyin":"dàlù bǎnkuài","yueyin":"(ta` lu`)(pản khoai`)","nghia":"đại lục bản khối"},{"hanzi":"形成","audio":"[(xing2)(cheng2)]","pinyin":"xíngchéng","yueyin":"(xíng tr'ấng)","nghia":"hình thành"},{"hanzi":"到今天為止","audio":"[(dao4)(jin1)(tian1)(wei2)(zhi3)]","pinyin":"dào jīntiān wéizhǐ","yueyin":"(tao`)(chin- thi:en-)(guấy trỉ*)","nghia":"đến ngày nay làm mốc (為止: làm (điểm) dừng lại)"},{"hanzi":"已經有","audio":"[(yi3)(jing1)(you3)]","pinyin":"yǐjīng yǒu","yueyin":"(ỷ ching-)(yẩu)","nghia":"đã có"},{"hanzi":"幾千萬年的歷史","audio":"[(ji3)(qian1)(wan4)(nian2)(de)(li4)(shi3)]","pinyin":"jǐ qiān wàn nián de lìshǐ","yueyin":"(chỉ)(ch'i:en-)(goan`)(ni:én)(tơ)(li` shỉ*)","nghia":"vài nghìn vạn năm về lịch sử"},{"hanzi":"了","audio":"[(le)]","pinyin":"le","yueyin":"(lơ)","nghia":"trợ từ ngữ khí"}]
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