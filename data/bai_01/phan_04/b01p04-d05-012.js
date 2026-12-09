/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d05-012",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d05-012)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(zhen1)(li3)(chu1)(xian4)(le)]</td><td id=\"m_audio_1\">[(ye3)(bu4)(gan3)]</td><td id=\"m_audio_2\">[(qu4)(jie1)(shou4)(ta1)]</td><td id=\"m_audio_3\"></td><td id=\"m_audio_4\">[(ben3)(neng2)(de)]</td><td id=\"m_audio_5\">[(chan3)(sheng1)]</td><td id=\"m_audio_6\">[(yi4)(zhong3)(pai2)(chi4)]</td><td id=\"m_audio_7\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(trân- lỉ)(tr'u- xi:en`)(lơ)</td><td id=\"m_yueyin_1\">(yể)(pu`)(cản)</td><td id=\"m_yueyin_2\">(ch'uy`)(chi:ê- shâu`)(tha-)</td><td id=\"m_yueyin_3\"></td><td id=\"m_yueyin_4\">(pẩn nấng)(tơ)</td><td id=\"m_yueyin_5\">(tr'ản shâng-)</td><td id=\"m_yueyin_6\">(y`)(trủng)(p'ái tr'i*`)</td><td id=\"m_yueyin_7\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">真理出現了</td><td id=\"m_hanzi_1\">也不敢</td><td id=\"m_hanzi_2\">去接受它</td><td id=\"m_hanzi_3\">,</td><td id=\"m_hanzi_4\">本能的</td><td id=\"m_hanzi_5\">產生</td><td id=\"m_hanzi_6\">一種<font color=\"#ec4899\">排斥</font></td><td id=\"m_hanzi_7\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">zhēnlǐ chūxiàn le</td><td id=\"m_pinyin_1\">yě bù gǎn</td><td id=\"m_pinyin_2\">qù jiēshòu tā</td><td id=\"m_pinyin_3\"></td><td id=\"m_pinyin_4\">běnnéng de</td><td id=\"m_pinyin_5\">chǎnshēng</td><td id=\"m_pinyin_6\">yì zhǒng páichì</td><td id=\"m_pinyin_7\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">chân lý xuất hiện rồi</td><td id=\"m_nghia_1\">cũng không dám</td><td id=\"m_nghia_2\">đi tiếp thụ nó</td><td id=\"m_nghia_3\"></td><td id=\"m_nghia_4\">bản năng mà</td><td id=\"m_nghia_5\">sản sinh</td><td id=\"m_nghia_6\">một chủng <font color=\"#ec4899\">bài xích</font></td><td id=\"m_nghia_7\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>chân lý xuất hiện rồi cũng không dám đi tiếp thụ nó, bản năng mà sản sinh một chủng bài xích.</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Khi chân lý xuất hiện [người ta] không dám tiếp thụ, mà lại bài xích nó theo bản năng.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"真理出現了","audio":"[(zhen1)(li3)(chu1)(xian4)(le)]","pinyin":"zhēnlǐ chūxiàn le","yueyin":"(trân- lỉ)(tr'u- xi:en`)(lơ)","nghia":"chân lý xuất hiện rồi"},{"hanzi":"也不敢","audio":"[(ye3)(bu4)(gan3)]","pinyin":"yě bù gǎn","yueyin":"(yể)(pu`)(cản)","nghia":"cũng không dám"},{"hanzi":"去接受它","audio":"[(qu4)(jie1)(shou4)(ta1)]","pinyin":"qù jiēshòu tā","yueyin":"(ch'uy`)(chi:ê- shâu`)(tha-)","nghia":"đi tiếp thụ nó"},{"hanzi":"本能的","audio":"[(ben3)(neng2)(de)]","pinyin":"běnnéng de","yueyin":"(pẩn nấng)(tơ)","nghia":"bản năng mà (的 = 地)"},{"hanzi":"產生","audio":"[(chan3)(sheng1)]","pinyin":"chǎnshēng","yueyin":"(tr'ản shâng-)","nghia":"sản sinh"},{"hanzi":"一種排斥","audio":"[(yi4)(zhong3)(pai2)(chi4)]","pinyin":"yì zhǒng páichì","yueyin":"(y`)(trủng)(p'ái tr'i*`)","nghia":"một chủng bài xích"}]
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