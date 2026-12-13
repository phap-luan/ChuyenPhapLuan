/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d08-008",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d08-008)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(er2)(qie3)]</td><td id=\"m_audio_1\">[(shi4)(jia1)(mou2)(ni2)]</td><td id=\"m_audio_2\">[(hai2)(jiang3)(guo4)]</td><td id=\"m_audio_3\"></td><td id=\"m_audio_4\">[(zai4)(ta1)(qian2)(mian4)]</td><td id=\"m_audio_5\">[(hai2)(you3)]</td><td id=\"m_audio_6\">[(yuan2)(shi3)(liu4)(fo2)]</td><td id=\"m_audio_7\">[(cun2)(zai4)]</td><td id=\"m_audio_8\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(ớ ch'i:ể)</td><td id=\"m_yueyin_1\">(shi*` chi:a-)(mấu ní)</td><td id=\"m_yueyin_2\">(hái)(chi:ảng cua`)</td><td id=\"m_yueyin_3\"></td><td id=\"m_yueyin_4\">(zai`)(tha-)(ch'i:én mi:en`)</td><td id=\"m_yueyin_5\">(hái)(yẩu)</td><td id=\"m_yueyin_6\">(doán shỉ*)(li:âu`)(fúa)</td><td id=\"m_yueyin_7\">(s'uấn zai`)</td><td id=\"m_yueyin_8\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">而且</td><td id=\"m_hanzi_1\">釋迦牟尼</td><td id=\"m_hanzi_2\">還講過</td><td id=\"m_hanzi_3\">,</td><td id=\"m_hanzi_4\"><font color=\"#ec4899\">在</font>他<font color=\"#ec4899\">前面</font></td><td id=\"m_hanzi_5\">還有</td><td id=\"m_hanzi_6\">原始六佛</td><td id=\"m_hanzi_7\">存在</td><td id=\"m_hanzi_8\">,</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">érqiě</td><td id=\"m_pinyin_1\">shìjiā móuní</td><td id=\"m_pinyin_2\">hái jiǎngguò</td><td id=\"m_pinyin_3\"></td><td id=\"m_pinyin_4\">zài tā qiánmiàn</td><td id=\"m_pinyin_5\">hái yǒu</td><td id=\"m_pinyin_6\">yuánshǐ liù fó</td><td id=\"m_pinyin_7\">cúnzài</td><td id=\"m_pinyin_8\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">hơn nữa</td><td id=\"m_nghia_1\">thích ca mâu ni</td><td id=\"m_nghia_2\">còn giảng qua</td><td id=\"m_nghia_3\"></td><td id=\"m_nghia_4\"><font color=\"#ec4899\">ở phía trước</font> ông</td><td id=\"m_nghia_5\">còn có</td><td id=\"m_nghia_6\">nguyên thủy 6 Phật</td><td id=\"m_nghia_7\">tồn tại</td><td id=\"m_nghia_8\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>hơn nữa thích ca mâu ni còn giảng qua, ở phía trước ông còn có [nguyên thủy 6 Phật] tồn tại,</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Ngoài ra Thích Ca Mâu Ni còn giảng rằng, trước Ông có sáu vị Phật nguyên thuỷ tồn tại,</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"而且","audio":"[(er2)(qie3)]","pinyin":"érqiě","yueyin":"(ớ ch'i:ể)","nghia":"hơn nữa"},{"hanzi":"釋迦牟尼","audio":"[(shi4)(jia1)(mou2)(ni2)]","pinyin":"shìjiā móuní","yueyin":"(shi*` chi:a-)(mấu ní)","nghia":"thích ca mâu ni"},{"hanzi":"還講過","audio":"[(hai2)(jiang3)(guo4)]","pinyin":"hái jiǎngguò","yueyin":"(hái)(chi:ảng cua`)","nghia":"còn giảng qua"},{"hanzi":"在他前面","audio":"[(zai4)(ta1)(qian2)(mian4)]","pinyin":"zài tā qiánmiàn","yueyin":"(zai`)(tha-)(ch'i:én mi:en`)","nghia":"ở phía trước ông"},{"hanzi":"還有","audio":"[(hai2)(you3)]","pinyin":"hái yǒu","yueyin":"(hái)(yẩu)","nghia":"còn có"},{"hanzi":"原始六佛","audio":"[(yuan2)(shi3)(liu4)(fo2)]","pinyin":"yuánshǐ liù fó","yueyin":"(doán shỉ*)(li:âu`)(fúa)","nghia":"nguyên thủy 6 Phật"},{"hanzi":"存在","audio":"[(cun2)(zai4)]","pinyin":"cúnzài","yueyin":"(s'uấn zai`)","nghia":"tồn tại"}]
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