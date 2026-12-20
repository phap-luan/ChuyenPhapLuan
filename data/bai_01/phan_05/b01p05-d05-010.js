/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d05-010",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d05-010)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(zai4)(wo3)(men)(ben3)(ci4)(ren2)(lei4)(wen2)(ming2)]</td><td id=\"m_audio_1\">[(fa1)(zhan3)(jin4)(cheng2)]</td><td id=\"m_audio_2\">[(zhong1)]</td><td id=\"m_audio_3\"></td><td id=\"m_audio_4\">[(ta1)(jing1)(guo4)(le)]</td><td id=\"m_audio_5\">[(yi2)(ge4)(feng1)(jian4)(she4)(hui4)]</td><td id=\"m_audio_6\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(zai`)(gủa mân)(pẩn s'ư`)(rấn lây`)(guấn míng)</td><td id=\"m_yueyin_1\">(fa- trản)(chin` tr'ấng)</td><td id=\"m_yueyin_2\">(trung-)</td><td id=\"m_yueyin_3\"></td><td id=\"m_yueyin_4\">(tha-)(ching- cua`)(lơ)</td><td id=\"m_yueyin_5\">(ý)(cưa`)(fâng- chi:en`)(shưa` huây`)</td><td id=\"m_yueyin_6\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\"><font color=\"#ec4899\">在</font>我們本次人類文明</td><td id=\"m_hanzi_1\">發展進程</td><td id=\"m_hanzi_2\"><font color=\"#ec4899\">中</font></td><td id=\"m_hanzi_3\">,</td><td id=\"m_hanzi_4\">它經過<font color=\"#f97316\">了</font></td><td id=\"m_hanzi_5\">一個封建社會</td><td id=\"m_hanzi_6\">,</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">zài wǒmen běncì rénlèi wénmíng</td><td id=\"m_pinyin_1\">fāzhǎn jìnchéng</td><td id=\"m_pinyin_2\">zhōng</td><td id=\"m_pinyin_3\"></td><td id=\"m_pinyin_4\">tā jīngguò le</td><td id=\"m_pinyin_5\">yí gè fēngjiàn shèhuì</td><td id=\"m_pinyin_6\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\"><font color=\"#ec4899\">ở </font>chúng ta-lần này-nhân loại-văn minh</td><td id=\"m_nghia_1\">phát triển-tiến trình</td><td id=\"m_nghia_2\"><font color=\"#ec4899\">bên trong</font></td><td id=\"m_nghia_3\"></td><td id=\"m_nghia_4\">nó<font color=\"#f97316\"> đã </font>trải qua</td><td id=\"m_nghia_5\">một cái phong kiến xã hội</td><td id=\"m_nghia_6\"></td></tr></tbody></table><br></span><span style=\"font-size: 10px; font-weight: bold; color: rgb(100, 116, 139);\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#ec4899\">ở </font><font color=\"#000000\">chúng ta-lần này-nhân loại-văn minh-phát triển-tiến trình </font><font color=\"#ec4899\">bên trong</font><font color=\"#000000\">, nó đã trải qua một cái phong kiến xã hội,</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">trong tiến trình phát triển của văn minh nhân loại chúng ta lần này, [khí công] đã qua một thời xã hội phong kiến,</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"在我們本次人類文明","audio":"[(zai4)(wo3)(men)(ben3)(ci4)(ren2)(lei4)(wen2)(ming2)]","pinyin":"zài wǒmen běncì rénlèi wénmíng","yueyin":"(zai`)(gủa mân)(pẩn s'ư`)(rấn lây`)(guấn míng)","nghia":"ở chúng ta-lần này-nhân loại-văn minh"},{"hanzi":"發展進程","audio":"[(fa1)(zhan3)(jin4)(cheng2)]","pinyin":"fāzhǎn jìnchéng","yueyin":"(fa- trản)(chin` tr'ấng)","nghia":"phát triển-tiến trình"},{"hanzi":"中","audio":"[(zhong1)]","pinyin":"zhōng","yueyin":"(trung-)","nghia":"bên trong"},{"hanzi":"它經過了","audio":"[(ta1)(jing1)(guo4)(le)]","pinyin":"tā jīngguò le","yueyin":"(tha-)(ching- cua`)(lơ)","nghia":"nó đã trải qua"},{"hanzi":"一個封建社會","audio":"[(yi2)(ge4)(feng1)(jian4)(she4)(hui4)]","pinyin":"yí gè fēngjiàn shèhuì","yueyin":"(ý)(cưa`)(fâng- chi:en`)(shưa` huây`)","nghia":"một cái phong kiến xã hội"}]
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