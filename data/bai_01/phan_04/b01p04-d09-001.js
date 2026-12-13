/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d09-001",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d09-001)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(qi2)(shi2)]</td><td id=\"m_audio_1\">[(bu4)(zhi3)(shi4)(qi4)(gong1)]</td><td id=\"m_audio_2\">[(shi4)(jiu2)(yuan3)(nian2)(dai4)]</td><td id=\"m_audio_3\">[(liu2)(xia4)(lai2)(de)]</td><td id=\"m_audio_4\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(ch'í shí*)</td><td id=\"m_yueyin_1\">(pu` trỉ*)(shi*`)(ch'i` cung-)</td><td id=\"m_yueyin_2\">(shi*`)(chi:ấu doản)(ni:én tai`)</td><td id=\"m_yueyin_3\">(li:ấu)(xi:a` lái)(tơ)</td><td id=\"m_yueyin_4\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">其實</td><td id=\"m_hanzi_1\">不只是氣功</td><td id=\"m_hanzi_2\">是久遠年代</td><td id=\"m_hanzi_3\">留<font color=\"#ec4899\">下來</font>的</td><td id=\"m_hanzi_4\">,</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">qíshí</td><td id=\"m_pinyin_1\">bùzhǐ shì qìgōng</td><td id=\"m_pinyin_2\">shì jiǔyuǎn niándài</td><td id=\"m_pinyin_3\">liú xiàlái de</td><td id=\"m_pinyin_4\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">kỳ thực</td><td id=\"m_nghia_1\">không chỉ là khí công</td><td id=\"m_nghia_2\">là lâu xa niên đại</td><td id=\"m_nghia_3\">lưu <font color=\"#ec4899\">lại</font> (de)</td><td id=\"m_nghia_4\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>kỳ thực không chỉ là khí công là lâu xa niên đại lưu lại (de),</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Thực ra không chỉ khí công là được lưu lại từ niên đại xa xưa;</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"其實","audio":"[(qi2)(shi2)]","pinyin":"qíshí","yueyin":"(ch'í shí*)","nghia":"kỳ thực"},{"hanzi":"不只是氣功","audio":"[(bu4)(zhi3)(shi4)(qi4)(gong1)]","pinyin":"bùzhǐ shì qìgōng","yueyin":"(pu` trỉ*)(shi*`)(ch'i` cung-)","nghia":"không chỉ là khí công"},{"hanzi":"是久遠年代","audio":"[(shi4)(jiu2)(yuan3)(nian2)(dai4)]","pinyin":"shì jiǔyuǎn niándài","yueyin":"(shi*`)(chi:ấu doản)(ni:én tai`)","nghia":"là lâu xa niên đại"},{"hanzi":"留下來的","audio":"[(liu2)(xia4)(lai2)(de)]","pinyin":"liú xiàlái de","yueyin":"(li:ấu)(xi:a` lái)(tơ)","nghia":"lưu lại (de)"}]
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