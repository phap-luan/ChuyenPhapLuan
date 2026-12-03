/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d02-006",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d02-006)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(da4)(jia1)]</td><td id=\"m_audio_1\">[(xiang3)(yi1)(xiang3)]</td><td id=\"m_audio_2\"></td><td id=\"m_audio_3\">[(zhe4)(bu2)(shi4)]</td><td id=\"m_audio_4\">[(zai4)(he2)(jin1)(tian1)(de)(li4)(shi3)]</td><td id=\"m_audio_5\">[(kai1)(wan2)(xiao4)]</td><td id=\"m_audio_6\">[(ma)]</td><td id=\"m_audio_7\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(ta` chi:a-)</td><td id=\"m_yueyin_1\">(xi:ảng)(y)(xi:ảng)</td><td id=\"m_yueyin_2\"></td><td id=\"m_yueyin_3\">(trưa`)(pú)(shi*`)</td><td id=\"m_yueyin_4\">(zai`)(hứa)(chin- thi:en-)(tơ)(li` shỉ*)</td><td id=\"m_yueyin_5\">(khai-)(goán xi:ao`)</td><td id=\"m_yueyin_6\">(ma)</td><td id=\"m_yueyin_7\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">大家</td><td id=\"m_hanzi_1\">想一想</td><td id=\"m_hanzi_2\">,</td><td id=\"m_hanzi_3\">這不是</td><td id=\"m_hanzi_4\">在和今天的歷史</td><td id=\"m_hanzi_5\"><font color=\"#ec4899\">開玩笑</font></td><td id=\"m_hanzi_6\">嗎</td><td id=\"m_hanzi_7\">?</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">dàjiā</td><td id=\"m_pinyin_1\">xiǎng yi xiǎng</td><td id=\"m_pinyin_2\"></td><td id=\"m_pinyin_3\">zhè bú shì</td><td id=\"m_pinyin_4\">zài hé jīntiān de lìshǐ</td><td id=\"m_pinyin_5\">kāi wánxiào</td><td id=\"m_pinyin_6\">ma</td><td id=\"m_pinyin_7\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">mọi người</td><td id=\"m_nghia_1\">nghĩ thử xem</td><td id=\"m_nghia_2\"></td><td id=\"m_nghia_3\">đây không phải là</td><td id=\"m_nghia_4\">đang cùng ngày nay về lịch sử</td><td id=\"m_nghia_5\">trêu cười</td><td id=\"m_nghia_6\">sao</td><td id=\"m_nghia_7\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">mọi người nghĩ thử xem, đây không phải là đang cùng ngày nay về lịch sử </font><font color=\"#ec4899\">trêu cười </font><font color=\"#000000\">sao?</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Mọi người thử nghĩ xem, điều ấy chẳng phải đang cười giễu lịch sử ngày nay hay sao?</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"大家","audio":"[(da4)(jia1)]","pinyin":"dàjiā","yueyin":"(ta` chi:a-)","nghia":"mọi người"},{"hanzi":"想一想","audio":"[(xiang3)(yi1)(xiang3)]","pinyin":"xiǎng yi xiǎng","yueyin":"(xi:ảng)(y)(xi:ảng)","nghia":"nghĩ thử xem"},{"hanzi":"這不是","audio":"[(zhe4)(bu2)(shi4)]","pinyin":"zhè bú shì","yueyin":"(trưa`)(pú)(shi*`)","nghia":"đây không phải là"},{"hanzi":"在和今天的歷史","audio":"[(zai4)(he2)(jin1)(tian1)(de)(li4)(shi3)]","pinyin":"zài hé jīntiān de lìshǐ","yueyin":"(zai`)(hứa)(chin- thi:en-)(tơ)(li` shỉ*)","nghia":"đang cùng ngày nay về lịch sử"},{"hanzi":"開玩笑","audio":"[(kai1)(wan2)(xiao4)]","pinyin":"kāi wánxiào","yueyin":"(khai-)(goán xi:ao`)","nghia":"trêu cười"},{"hanzi":"嗎","audio":"[(ma)]","pinyin":"ma","yueyin":"(ma)","nghia":"trợ từ nghi vấn (câu hỏi tu từ)"}]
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