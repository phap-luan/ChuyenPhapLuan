/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d05-008",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d05-008)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(da4)(jia1)(xiang3)(yi)(xiang3)]</td><td id=\"m_audio_1\"></td><td id=\"m_audio_2\">[(na4)(shi2hou)]</td><td id=\"m_audio_3\">[(ji2)(zuo3)(si1)(chao2)]</td><td id=\"m_audio_4\">[(shi4)(xiang1)(dang1)(yan2)(zhong4)(de)]</td><td id=\"m_audio_5\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(ta` chi:a-)(xi:ảng)(y)(xi:ảng)</td><td id=\"m_yueyin_1\"></td><td id=\"m_yueyin_2\">(na`)(shí* hâu)</td><td id=\"m_yueyin_3\">(chí zủa)(sư- tr'áo)</td><td id=\"m_yueyin_4\">(shi*`)(xi:ang- tang-)(yén trung`)(tơ)</td><td id=\"m_yueyin_5\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">大家想一想</td><td id=\"m_hanzi_1\">,</td><td id=\"m_hanzi_2\">那<font color=\"#ec4899\">時候</font></td><td id=\"m_hanzi_3\">極左思潮</td><td id=\"m_hanzi_4\">是<font color=\"#ec4899\">相當</font>嚴重<font color=\"#3b82f6\">的</font></td><td id=\"m_hanzi_5\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">dàjiā xiǎng yi xiǎng</td><td id=\"m_pinyin_1\"></td><td id=\"m_pinyin_2\">nà shíhou</td><td id=\"m_pinyin_3\">jízuǒ sīcháo</td><td id=\"m_pinyin_4\">shì xiāngdāng yánzhòng de</td><td id=\"m_pinyin_5\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">mọi người nghĩ thử xem</td><td id=\"m_nghia_1\"></td><td id=\"m_nghia_2\"><font color=\"#ec4899\">khi </font>đó</td><td id=\"m_nghia_3\">cực tả tư trào</td><td id=\"m_nghia_4\">là<font color=\"#ec4899\"> tương đối </font>nghiêm trọng<font color=\"#3b82f6\"> (de)</font></td><td id=\"m_nghia_5\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">mọi người nghĩ thử xem, khi đó cực tả tư trào là tương đối nghiêm trọng </font><font color=\"#3b82f6\">(de)</font><font color=\"#000000\">.</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Mọi người thử nghĩ xem, thời ấy trào lưu tư tưởng cực tả khá là nghiêm trọng.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"大家想一想","audio":"[(da4)(jia1)(xiang3)(yi)(xiang3)]","pinyin":"dàjiā xiǎng yi xiǎng","yueyin":"(ta` chi:a-)(xi:ảng)(y)(xi:ảng)","nghia":"mọi người nghĩ thử xem"},{"hanzi":"那時候","audio":"[(na4)(shi2hou)]","pinyin":"nà shíhou","yueyin":"(na`)(shí* hâu)","nghia":"khi đó"},{"hanzi":"極左思潮","audio":"[(ji2)(zuo3)(si1)(chao2)]","pinyin":"jízuǒ sīcháo","yueyin":"(chí zủa)(sư- tr'áo)","nghia":"cực tả tư trào (hệ tư tưởng cực tả)"},{"hanzi":"是相當嚴重的","audio":"[(shi4)(xiang1)(dang1)(yan2)(zhong4)(de)]","pinyin":"shì xiāngdāng yánzhòng de","yueyin":"(shi*`)(xi:ang- tang-)(yén trung`)(tơ)","nghia":"là tương đối nghiêm trọng (de)"}]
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