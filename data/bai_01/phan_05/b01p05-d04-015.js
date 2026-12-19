/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d04-015",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d04-015)]<br>\n          <span id=\"matrixTableWrapper\"></span></p><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(ling4)(wai4)(de)(shi2)(kong1)]</td><td id=\"m_audio_1\">[(bu4)(ye3)(shi4)]</td><td id=\"m_audio_2\">[(you2)(wu4)(zhi4)(gou4)(cheng2)(de)]</td><td id=\"m_audio_3\">[(ma)]</td><td id=\"m_audio_4\"></td><td id=\"m_audio_5\">[(zen3)(me)(neng2)(shuo1)]</td><td id=\"m_audio_6\">[(shi4)(mi2)(xin4)]</td><td id=\"m_audio_7\">[(ne)]</td><td id=\"m_audio_8\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(ling` goai`)(tơ)(shí* khung-)</td><td id=\"m_yueyin_1\">(pu`)(yể)(shi*`)</td><td id=\"m_yueyin_2\">(yấu)(u` tri*`)(câu` tr'ấng)(tơ)</td><td id=\"m_yueyin_3\">(ma)</td><td id=\"m_yueyin_4\"></td><td id=\"m_yueyin_5\">(zẩn mơ)(nấng)(shua-)</td><td id=\"m_yueyin_6\">(shi*`)(mí xin`)</td><td id=\"m_yueyin_7\">(nưa)</td><td id=\"m_yueyin_8\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">另外的時空</td><td id=\"m_hanzi_1\"><font color=\"#ec4899\">不</font>也是</td><td id=\"m_hanzi_2\"><font color=\"#a855f7\">由</font>物質構成<font color=\"#3b82f6\">的</font></td><td id=\"m_hanzi_3\">嗎</td><td id=\"m_hanzi_4\">?</td><td id=\"m_hanzi_5\">怎麼<font color=\"#ec4899\">能</font>說</td><td id=\"m_hanzi_6\">是迷信</td><td id=\"m_hanzi_7\">呢</td><td id=\"m_hanzi_8\">?</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">lìngwài de shíkōng</td><td id=\"m_pinyin_1\">bù yě shì</td><td id=\"m_pinyin_2\">yóu wùzhì gòuchéng de</td><td id=\"m_pinyin_3\">ma</td><td id=\"m_pinyin_4\"></td><td id=\"m_pinyin_5\">zěnme néng shuō</td><td id=\"m_pinyin_6\">shì míxìn</td><td id=\"m_pinyin_7\">ne</td><td id=\"m_pinyin_8\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">lánh ngoại-thời không</td><td id=\"m_nghia_1\"><font color=\"#ec4899\">không phải </font>cũng là</td><td id=\"m_nghia_2\"><font color=\"#a855f7\">do</font> vật chất cấu thành <font color=\"#3b82f6\">(de)</font></td><td id=\"m_nghia_3\">sao?</td><td id=\"m_nghia_4\"></td><td id=\"m_nghia_5\">làm sao <font color=\"#ec4899\">có thể </font>nói</td><td id=\"m_nghia_6\">là mê tín</td><td id=\"m_nghia_7\">được?</td><td id=\"m_nghia_8\"></td></tr></tbody></table><br><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span><p></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">lánh ngoại-thời không không phải cũng là do vật chất cấu thành </font><font color=\"#3b82f6\"><i>(de)</i></font><font color=\"#000000\"> sao? làm sao có thể nói là mê tín được?</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Chẳng phải thời-không khác cũng do vật chất cấu thành là gì? Làm sao có thể nói là mê tín?</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"另外的時空","audio":"[(ling4)(wai4)(de)(shi2)(kong1)]","pinyin":"lìngwài de shíkōng","yueyin":"(ling` goai`)(tơ)(shí* khung-)","nghia":"lánh ngoại-thời không"},{"hanzi":"不也是","audio":"[(bu4)(ye3)(shi4)]","pinyin":"bù yě shì","yueyin":"(pu`)(yể)(shi*`)","nghia":"không phải cũng là"},{"hanzi":"由物質構成的","audio":"[(you2)(wu4)(zhi4)(gou4)(cheng2)(de)]","pinyin":"yóu wùzhì gòuchéng de","yueyin":"(yấu)(u` tri*`)(câu` tr'ấng)(tơ)","nghia":"do vật chất cấu thành (de)"},{"hanzi":"嗎","audio":"[(ma)]","pinyin":"ma","yueyin":"(ma)","nghia":"sao?"},{"hanzi":"怎麼能說","audio":"[(zen3)(me)(neng2)(shuo1)]","pinyin":"zěnme néng shuō","yueyin":"(zẩn mơ)(nấng)(shua-)","nghia":"làm sao có thể nói"},{"hanzi":"是迷信","audio":"[(shi4)(mi2)(xin4)]","pinyin":"shì míxìn","yueyin":"(shi*`)(mí xin`)","nghia":"là mê tín"},{"hanzi":"呢","audio":"[(ne)]","pinyin":"ne","yueyin":"(nưa)","nghia":"được?"}]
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