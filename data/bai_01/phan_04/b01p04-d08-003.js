/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d08-003",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d08-003)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(zai4)(jing1)(shu1)(zhong1)]</td><td id=\"m_audio_1\">[(wo3)(men)(ye3)(ke2)(yi3)]</td><td id=\"m_audio_2\">[(zhao3)(dao4)]</td><td id=\"m_audio_3\">[(yi4)(xie1)(lun4)(shu4)]</td><td id=\"m_audio_4\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(zai`)(ching- shu-)(trung-)</td><td id=\"m_yueyin_1\">(gủa mân)(yể)(khứa ỷ)</td><td id=\"m_yueyin_2\">(trảo tao`)</td><td id=\"m_yueyin_3\">(y` xi:ê-)(luân` shu`)</td><td id=\"m_yueyin_4\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\"><font color=\"#ec4899\">在</font>經書<font color=\"#ec4899\">中</font></td><td id=\"m_hanzi_1\">我們也可以</td><td id=\"m_hanzi_2\">找到</td><td id=\"m_hanzi_3\">一些論述</td><td id=\"m_hanzi_4\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">zài jīngshū zhōng</td><td id=\"m_pinyin_1\">wǒmen yě kěyǐ</td><td id=\"m_pinyin_2\">zhǎodào</td><td id=\"m_pinyin_3\">yìxiē lùnshù</td><td id=\"m_pinyin_4\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\"><font color=\"#ec4899\">ở trong</font> kinh thư</td><td id=\"m_nghia_1\">chúng ta cũng có thể</td><td id=\"m_nghia_2\">tìm thấy</td><td id=\"m_nghia_3\">một số luận thuật</td><td id=\"m_nghia_4\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>ở trong kinh thư chúng ta cũng có thể tìm thấy một số luận thuật.</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Trong kinh thư [Phật giáo] chúng ta cũng có thể tìm thấy luận thuật tương tự.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"在經書中","audio":"[(zai4)(jing1)(shu1)(zhong1)]","pinyin":"zài jīngshū zhōng","yueyin":"(zai`)(ching- shu-)(trung-)","nghia":"ở trong kinh thư"},{"hanzi":"我們也可以","audio":"[(wo3)(men)(ye3)(ke2)(yi3)]","pinyin":"wǒmen yě kěyǐ","yueyin":"(gủa mân)(yể)(khứa ỷ)","nghia":"chúng ta cũng có thể"},{"hanzi":"找到","audio":"[(zhao3)(dao4)]","pinyin":"zhǎodào","yueyin":"(trảo tao`)","nghia":"tìm thấy"},{"hanzi":"一些論述","audio":"[(yi4)(xie1)(lun4)(shu4)]","pinyin":"yìxiē lùnshù","yueyin":"(y` xi:ê-)(luân` shu`)","nghia":"một số luận thuật"}]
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