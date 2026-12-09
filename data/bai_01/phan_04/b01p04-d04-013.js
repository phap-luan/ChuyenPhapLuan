/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d04-013",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d04-013)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(ji3)(shi2)(wan4)(nian2)(qian2)]</td><td id=\"m_audio_1\">[(de)(hou2)(zi)]</td><td id=\"m_audio_2\"></td><td id=\"m_audio_3\">[(zen3)(me)(neng2)(you3)]</td><td id=\"m_audio_4\">[(zhe4)(me)(gao1)(de)]</td><td id=\"m_audio_5\">[(yi4)(shu4)(shui3)(ping2)]</td><td id=\"m_audio_6\">[(ne)]</td><td id=\"m_audio_7\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(chỉ)(shí*)(goan`)(ni:én)(ch'i:én)</td><td id=\"m_yueyin_1\">(tơ)(hấu zư)</td><td id=\"m_yueyin_2\"></td><td id=\"m_yueyin_3\">(zẩn mơ)(nấng)(yẩu)</td><td id=\"m_yueyin_4\">(trưa` mơ)(cao-)(tơ)</td><td id=\"m_yueyin_5\">(y` shu`)(shuẩy p'íng)</td><td id=\"m_yueyin_6\">(nưa)</td><td id=\"m_yueyin_7\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">幾十萬年前</td><td id=\"m_hanzi_1\">的猴子</td><td id=\"m_hanzi_2\">,</td><td id=\"m_hanzi_3\">怎麼<font color=\"#ec4899\">能有</font></td><td id=\"m_hanzi_4\">這麼高的</td><td id=\"m_hanzi_5\">藝術水平</td><td id=\"m_hanzi_6\">呢</td><td id=\"m_hanzi_7\">?</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">jǐ shí wàn nián qián</td><td id=\"m_pinyin_1\">de hóuzi</td><td id=\"m_pinyin_2\"></td><td id=\"m_pinyin_3\">zěnme néng yǒu</td><td id=\"m_pinyin_4\">zhème gāo de</td><td id=\"m_pinyin_5\">yìshù shuǐpíng</td><td id=\"m_pinyin_6\">ne</td><td id=\"m_pinyin_7\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">mấy chục vạn năm trước</td><td id=\"m_nghia_1\">về (những) hầu tử</td><td id=\"m_nghia_2\"></td><td id=\"m_nghia_3\">làm sao <font color=\"#ec4899\">có thể có</font></td><td id=\"m_nghia_4\">như vậy cao về</td><td id=\"m_nghia_5\">nghệ thuật trình độ</td><td id=\"m_nghia_6\">được</td><td id=\"m_nghia_7\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>mấy chục vạn năm trước về </b><i style=\"\">(những)</i><b> hầu tử, làm sao có thể có như vậy cao về nghệ thuật trình độ được?</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Những con khỉ mấy chục vạn năm trước, làm sao có được mức độ nghệ thuật cao như thế?</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"幾十萬年前","audio":"[(ji3)(shi2)(wan4)(nian2)(qian2)]","pinyin":"jǐ shí wàn nián qián","yueyin":"(chỉ)(shí*)(goan`)(ni:én)(ch'i:én)","nghia":"mấy chục vạn năm trước"},{"hanzi":"的猴子","audio":"[(de)(hou2)(zi)]","pinyin":"de hóuzi","yueyin":"(tơ)(hấu zư)","nghia":"về (những) hầu tử (con khỉ)"},{"hanzi":"怎麼能有","audio":"[(zen3)(me)(neng2)(you3)]","pinyin":"zěnme néng yǒu","yueyin":"(zẩn mơ)(nấng)(yẩu)","nghia":"làm sao có thể có"},{"hanzi":"這麼高的","audio":"[(zhe4)(me)(gao1)(de)]","pinyin":"zhème gāo de","yueyin":"(trưa` mơ)(cao-)(tơ)","nghia":"như vậy cao về"},{"hanzi":"藝術水平","audio":"[(yi4)(shu4)(shui3)(ping2)]","pinyin":"yìshù shuǐpíng","yueyin":"(y` shu`)(shuẩy p'íng)","nghia":"nghệ thuật trình độ"},{"hanzi":"呢","audio":"[(ne)]","pinyin":"ne","yueyin":"(nưa)","nghia":"trợ từ nghi vấn"}]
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