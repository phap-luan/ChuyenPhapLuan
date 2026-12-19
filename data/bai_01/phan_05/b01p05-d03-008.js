/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d03-008",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d03-008)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(dang1)(ran2)]</td><td id=\"m_audio_1\">[(zhen1)(zheng4)]</td><td id=\"m_audio_2\">[(zai4)(gao1)(ceng2)(ci4)(shang4)(chuan2)(gong1)]</td><td id=\"m_audio_3\"></td><td id=\"m_audio_4\">[(she4)(ji2)(dao4)]</td><td id=\"m_audio_5\">[(hen3)(gao1)(de)(wen4)(ti2)]</td><td id=\"m_audio_6\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(tang- rán)</td><td id=\"m_yueyin_1\">(trân- trâng`)</td><td id=\"m_yueyin_2\">(zai`)(cao-)(s'ấng s'ư`)(shang`)(tr'oán)(cung-)</td><td id=\"m_yueyin_3\"></td><td id=\"m_yueyin_4\">(shưa` chí)(tao`)</td><td id=\"m_yueyin_5\">(hẩn)(cao-)(tơ)(guân` thí)</td><td id=\"m_yueyin_6\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">當然</td><td id=\"m_hanzi_1\">真正</td><td id=\"m_hanzi_2\"><font color=\"#ec4899\">在</font>高層次<font color=\"#ec4899\">上</font><font color=\"#3b82f6\">傳功</font></td><td id=\"m_hanzi_3\">,</td><td id=\"m_hanzi_4\">涉及到</td><td id=\"m_hanzi_5\">很高的問題</td><td id=\"m_hanzi_6\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">dāngrán</td><td id=\"m_pinyin_1\">zhēnzhèng</td><td id=\"m_pinyin_2\">zài gāo céngcì shàng chuángōng</td><td id=\"m_pinyin_3\"></td><td id=\"m_pinyin_4\">shèjí dào</td><td id=\"m_pinyin_5\">hěn gāo de wèntí</td><td id=\"m_pinyin_6\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">đương nhiên</td><td id=\"m_nghia_1\">chân chính</td><td id=\"m_nghia_2\"><font color=\"#ec4899\">ở trên</font> cao tầng thứ <font color=\"#3b82f6\">truyền công</font></td><td id=\"m_nghia_3\"></td><td id=\"m_nghia_4\">đề cập đến</td><td id=\"m_nghia_5\">(những) rất cao-vấn đề</td><td id=\"m_nghia_6\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">đương nhiên chân chính</font><font color=\"#ec4899\"> ở trên</font><font color=\"#000000\"> cao tầng thứ truyền công, đề cập đến </font><font color=\"#64748b\"><i>(những)</i></font><font color=\"#000000\"> rất cao-vấn đề</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Tất nhiên, việc truyền công tại cao tầng một cách chân chính có liên quan đến [những] vấn đề rất cao.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"當然","audio":"[(dang1)(ran2)]","pinyin":"dāngrán","yueyin":"(tang- rán)","nghia":"đương nhiên"},{"hanzi":"真正","audio":"[(zhen1)(zheng4)]","pinyin":"zhēnzhèng","yueyin":"(trân- trâng`)","nghia":"chân chính"},{"hanzi":"在高層次上傳功","audio":"[(zai4)(gao1)(ceng2)(ci4)(shang4)(chuan2)(gong1)]","pinyin":"zài gāo céngcì shàng chuángōng","yueyin":"(zai`)(cao-)(s'ấng s'ư`)(shang`)(tr'oán)(cung-)","nghia":"ở trên cao tầng thứ truyền công"},{"hanzi":"涉及到","audio":"[(she4)(ji2)(dao4)]","pinyin":"shèjí dào","yueyin":"(shưa` chí)(tao`)","nghia":"đề cập đến"},{"hanzi":"很高的問題","audio":"[(hen3)(gao1)(de)(wen4)(ti2)]","pinyin":"hěn gāo de wèntí","yueyin":"(hẩn)(cao-)(tơ)(guân` thí)","nghia":"(những) rất cao-vấn đề"}]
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