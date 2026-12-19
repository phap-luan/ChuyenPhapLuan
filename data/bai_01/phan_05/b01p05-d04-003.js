/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d04-003",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d04-003)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(ta1)(ren4)(wei2)]</td><td id=\"m_audio_1\">[(bu4)(ke3)(neng2)(cun2)(zai4)(de)]</td><td id=\"m_audio_2\"></td><td id=\"m_audio_3\">[(ta1)(jiu4)(ren4)(wei2)]</td><td id=\"m_audio_4\">[(dou1)(shi4)(mi2)(xin4)]</td><td id=\"m_audio_5\"></td><td id=\"m_audio_6\">[(dou1)(shi4)(wei2)(xin1)(de)]</td><td id=\"m_audio_7\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(tha-)(rân` guấy)</td><td id=\"m_yueyin_1\">(pu`)(khửa)(nấng)(s'uấn zai`)(tơ)</td><td id=\"m_yueyin_2\"></td><td id=\"m_yueyin_3\">(tha-)(chi:âu`)(rân` guấy)</td><td id=\"m_yueyin_4\">(tâu-)(shi*`)(mí xin`)</td><td id=\"m_yueyin_5\"></td><td id=\"m_yueyin_6\">(tâu-)(shi*`)(guấy xin-)(tơ)</td><td id=\"m_yueyin_7\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">他認為</td><td id=\"m_hanzi_1\"><font color=\"#ec4899\">不可能</font>存在<font color=\"#3b82f6\">的</font></td><td id=\"m_hanzi_2\">,</td><td id=\"m_hanzi_3\">他就認為</td><td id=\"m_hanzi_4\">都是迷信</td><td id=\"m_hanzi_5\">,</td><td id=\"m_hanzi_6\">都是唯心<font color=\"#3b82f6\">的</font></td><td id=\"m_hanzi_7\">,</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">tā rènwéi</td><td id=\"m_pinyin_1\">bù kěnéng cúnzài de</td><td id=\"m_pinyin_2\"></td><td id=\"m_pinyin_3\">tā jiù rènwéi</td><td id=\"m_pinyin_4\">dōu shì míxìn</td><td id=\"m_pinyin_5\"></td><td id=\"m_pinyin_6\">dōu shì wéixīn de</td><td id=\"m_pinyin_7\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">anh ta cho rằng</td><td id=\"m_nghia_1\">không thể tồn tại (de)</td><td id=\"m_nghia_2\"></td><td id=\"m_nghia_3\">anh ta liền cho rằng</td><td id=\"m_nghia_4\">đều là mê tín</td><td id=\"m_nghia_5\"></td><td id=\"m_nghia_6\">đều là duy tâm (de)</td><td id=\"m_nghia_7\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">anh ta cho rằng không thể tồn tại </font><font color=\"#3b82f6\"><i>(de)</i></font><font color=\"#000000\">, anh ta liền cho rằng đều là mê tín, đều là duy tâm </font><font color=\"#3b82f6\"><i>(de)</i></font><font color=\"#000000\">,</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">họ cho rằng [chúng] không hề tồn tại, họ cho rằng [chúng] đều là mê tín, đều là duy tâm;</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"他認為","audio":"[(ta1)(ren4)(wei2)]","pinyin":"tā rènwéi","yueyin":"(tha-)(rân` guấy)","nghia":"anh ta cho rằng"},{"hanzi":"不可能存在的","audio":"[(bu4)(ke3)(neng2)(cun2)(zai4)(de)]","pinyin":"bù kěnéng cúnzài de","yueyin":"(pu`)(khửa)(nấng)(s'uấn zai`)(tơ)","nghia":"không thể tồn tại (de)"},{"hanzi":"他就認為","audio":"[(ta1)(jiu4)(ren4)(wei2)]","pinyin":"tā jiù rènwéi","yueyin":"(tha-)(chi:âu`)(rân` guấy)","nghia":"anh ta liền cho rằng"},{"hanzi":"都是迷信","audio":"[(dou1)(shi4)(mi2)(xin4)]","pinyin":"dōu shì míxìn","yueyin":"(tâu-)(shi*`)(mí xin`)","nghia":"đều là mê tín"},{"hanzi":"都是唯心的","audio":"[(dou1)(shi4)(wei2)(xin1)(de)]","pinyin":"dōu shì wéixīn de","yueyin":"(tâu-)(shi*`)(guấy xin-)(tơ)","nghia":"đều là duy tâm (de)"}]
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