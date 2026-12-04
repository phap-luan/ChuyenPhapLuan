/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d03-014",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d03-014)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(an4)(zhe)]</td><td id=\"m_audio_1\">[(da2)(er3)(wen2)(de)(jin4)(hua4)(lun4)]</td><td id=\"m_audio_2\"></td><td id=\"m_audio_3\">[(er4)(yi4)(liu4)(qian1)(wan4)(nian2)(qian2)]</td><td id=\"m_audio_4\">[(zen3)(me)(hui4)(you3)(ren2)]</td><td id=\"m_audio_5\">[(ne)]</td><td id=\"m_audio_6\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(an` trơ)</td><td id=\"m_yueyin_1\">(tá)(ở guấn)(tơ)(chin` hoa` luân`)</td><td id=\"m_yueyin_2\"></td><td id=\"m_yueyin_3\">(ơ`)(y`)(li:âu`)(ch'i:en-)(goan`)(ni:én)(ch'i:én)</td><td id=\"m_yueyin_4\">(zẩn mơ)(huây`)(yẩu)(rấn)</td><td id=\"m_yueyin_5\">(nưa)</td><td id=\"m_yueyin_6\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">按著</td><td id=\"m_hanzi_1\"><font color=\"#a855f7\">達爾文</font>的<font color=\"#f97316\">進化論</font></td><td id=\"m_hanzi_2\">,</td><td id=\"m_hanzi_3\">二億六千萬年前</td><td id=\"m_hanzi_4\">怎麼<font color=\"#ec4899\">會</font>有人</td><td id=\"m_hanzi_5\">呢</td><td id=\"m_hanzi_6\">?</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">ànzhe</td><td id=\"m_pinyin_1\">dá ěrwén de jìnhuàlùn</td><td id=\"m_pinyin_2\"></td><td id=\"m_pinyin_3\">èr yì liù qiān wàn nián qián</td><td id=\"m_pinyin_4\">zěnme huì yǒu rén</td><td id=\"m_pinyin_5\">ne</td><td id=\"m_pinyin_6\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">dựa theo</td><td id=\"m_nghia_1\"><font color=\"#a855f7\">Darwin </font>về <font color=\"#f97316\">tiến hóa luận</font></td><td id=\"m_nghia_2\"></td><td id=\"m_nghia_3\">hai ức sáu nghìn vạn năm trước</td><td id=\"m_nghia_4\">làm sao <font color=\"#ec4899\">có thể</font> có con người</td><td id=\"m_nghia_5\">được</td><td id=\"m_nghia_6\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">dựa theo </font><font color=\"#a855f7\">Darwin</font><font color=\"#000000\"> về </font><font color=\"#f97316\">tiến hóa luận</font><font color=\"#000000\">, hai ức sáu nghìn vạn năm trước làm sao </font><font color=\"#ec4899\">có thể</font><font color=\"#000000\"> có con người được?</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Cứ chiểu theo thuyết tiến hoá của Darwin, vào 260 triệu năm trước lẽ nào đã có con người được?</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"按著","audio":"[(an4)(zhe)]","pinyin":"ànzhe","yueyin":"(an` trơ)","nghia":"dựa theo (= 按照)"},{"hanzi":"達爾文的進化論","audio":"[(da2)(er3)(wen2)(de)(jin4)(hua4)(lun4)]","pinyin":"dá ěrwén de jìnhuàlùn","yueyin":"(tá)(ở guấn)(tơ)(chin` hoa` luân`)","nghia":"Darwin về tiến hóa luận"},{"hanzi":"二億六千萬年前","audio":"[(er4)(yi4)(liu4)(qian1)(wan4)(nian2)(qian2)]","pinyin":"èr yì liù qiān wàn nián qián","yueyin":"(ơ`)(y`)(li:âu`)(ch'i:en-)(goan`)(ni:én)(ch'i:én)","nghia":"hai ức sáu nghìn vạn năm trước"},{"hanzi":"怎麼會有人","audio":"[(zen3)(me)(hui4)(you3)(ren2)]","pinyin":"zěnme huì yǒu rén","yueyin":"(zẩn mơ)(huây`)(yẩu)(rấn)","nghia":"làm sao có thể có con người"},{"hanzi":"呢","audio":"[(ne)]","pinyin":"ne","yueyin":"(nưa)","nghia":"trợ từ nghi vấn"}]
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