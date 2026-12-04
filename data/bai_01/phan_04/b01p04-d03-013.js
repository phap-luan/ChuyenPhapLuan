/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d03-013",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d03-013)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(zhe4)(bu2)(shi4)]</td><td id=\"m_audio_1\">[(zai4)(he2)]</td><td id=\"m_audio_2\">[(li4)(shi3)(xue2)(jia1)]</td><td id=\"m_audio_3\">[(kai1)(wan2)(xiao4)]</td><td id=\"m_audio_4\">[(ma)]</td><td id=\"m_audio_5\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(trưa`)(pú)(shi*`)</td><td id=\"m_yueyin_1\">(zai`)(hứa)</td><td id=\"m_yueyin_2\">(li` shỉ*)(xuế chi:a-)</td><td id=\"m_yueyin_3\">(khai-)(goán xi:ao`)</td><td id=\"m_yueyin_4\">(ma)</td><td id=\"m_yueyin_5\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">這不是</td><td id=\"m_hanzi_1\"><font color=\"#a855f7\">在</font>和</td><td id=\"m_hanzi_2\">歷史學家</td><td id=\"m_hanzi_3\"><font color=\"#ec4899\">開玩笑</font></td><td id=\"m_hanzi_4\">嗎</td><td id=\"m_hanzi_5\">?</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">zhè bú shì</td><td id=\"m_pinyin_1\">zài hé</td><td id=\"m_pinyin_2\">lìshǐ xuéjiā</td><td id=\"m_pinyin_3\">kāi wánxiào</td><td id=\"m_pinyin_4\">ma</td><td id=\"m_pinyin_5\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">đây không phải</td><td id=\"m_nghia_1\">đang cùng</td><td id=\"m_nghia_2\">lịch sử học gia</td><td id=\"m_nghia_3\">trêu cười</td><td id=\"m_nghia_4\">sao</td><td id=\"m_nghia_5\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">đây không phải </font><font color=\"#a855f7\">đang</font><font color=\"#000000\"> cùng lịch sử học gia</font><font color=\"#ec4899\"> trêu cười</font><font color=\"#000000\"> sao?</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Điều ấy chẳng phải là chế nhạo những nhà lịch sử học là gì?</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"這不是","audio":"[(zhe4)(bu2)(shi4)]","pinyin":"zhè bú shì","yueyin":"(trưa`)(pú)(shi*`)","nghia":"đây không phải"},{"hanzi":"在和","audio":"[(zai4)(he2)]","pinyin":"zài hé","yueyin":"(zai`)(hứa)","nghia":"đang cùng"},{"hanzi":"歷史學家","audio":"[(li4)(shi3)(xue2)(jia1)]","pinyin":"lìshǐ xuéjiā","yueyin":"(li` shỉ*)(xuế chi:a-)","nghia":"lịch sử học gia"},{"hanzi":"開玩笑","audio":"[(kai1)(wan2)(xiao4)]","pinyin":"kāi wánxiào","yueyin":"(khai-)(goán xi:ao`)","nghia":"trêu cười"},{"hanzi":"嗎","audio":"[(ma)]","pinyin":"ma","yueyin":"(ma)","nghia":"trợ từ nghi vấn (câu hỏi tu từ)"}]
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