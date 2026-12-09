/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d05-004",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d05-004)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(jing1)(guo4)(hua4)(yan4)]</td><td id=\"m_audio_1\">[(fa1)(xian4)]</td><td id=\"m_audio_2\">[(zhe4)(zhong3)(you2)(kuang4)(shi2)]</td><td id=\"m_audio_3\">[(dou1)(shi4)(bei4)]</td><td id=\"m_audio_4\">[(ti2)(lian4)(guo4)]</td><td id=\"m_audio_5\"></td><td id=\"m_audio_6\">[(li4)(yong4)(guo4)(de)]</td><td id=\"m_audio_7\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(ching- cua`)(hoa` yen`)</td><td id=\"m_yueyin_1\">(fa- xi:en`)</td><td id=\"m_yueyin_2\">(trưa`)(trủng)(yấu)(khoang` shí*)</td><td id=\"m_yueyin_3\">(tâu-)(shi*`)(pây`)</td><td id=\"m_yueyin_4\">(thí li:en`)(cua)</td><td id=\"m_yueyin_5\"></td><td id=\"m_yueyin_6\">(li` yung`)(cua)(tơ)</td><td id=\"m_yueyin_7\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">經過化驗</td><td id=\"m_hanzi_1\">發現</td><td id=\"m_hanzi_2\">這種鈾礦石</td><td id=\"m_hanzi_3\">都是被</td><td id=\"m_hanzi_4\">提煉過</td><td id=\"m_hanzi_5\">、</td><td id=\"m_hanzi_6\">利用過的</td><td id=\"m_hanzi_7\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">jīngguò huàyàn</td><td id=\"m_pinyin_1\">fāxiàn</td><td id=\"m_pinyin_2\">zhè zhǒng yóu kuàngshí</td><td id=\"m_pinyin_3\">dōu shì bèi</td><td id=\"m_pinyin_4\">tíliàn guo</td><td id=\"m_pinyin_5\"></td><td id=\"m_pinyin_6\">lìyòng guo de</td><td id=\"m_pinyin_7\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">trải qua hóa nghiệm</td><td id=\"m_nghia_1\">phát hiện</td><td id=\"m_nghia_2\">chủng Do khoáng thạch này</td><td id=\"m_nghia_3\">đều là bị</td><td id=\"m_nghia_4\">đề luyện qua</td><td id=\"m_nghia_5\"></td><td id=\"m_nghia_6\">sử dụng qua rồi</td><td id=\"m_nghia_7\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>trải qua hóa nghiệm phát hiện chủng Do khoáng thạch này đều là bị đề luyện qua, sử dụng qua rồi.</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">Qua hoá nghiệm đã phát hiện rằng quặng uranium này đã được chiết luyện và đã bị sử dụng.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"經過化驗","audio":"[(jing1)(guo4)(hua4)(yan4)]","pinyin":"jīngguò huàyàn","yueyin":"(ching- cua`)(hoa` yen`)","nghia":"trải qua hóa nghiệm"},{"hanzi":"發現","audio":"[(fa1)(xian4)]","pinyin":"fāxiàn","yueyin":"(fa- xi:en`)","nghia":"phát hiện"},{"hanzi":"這種鈾礦石","audio":"[(zhe4)(zhong3)(you2)(kuang4)(shi2)]","pinyin":"zhè zhǒng yóu kuàngshí","yueyin":"(trưa`)(trủng)(yấu)(khoang` shí*)","nghia":"chủng Do khoáng thạch này"},{"hanzi":"都是被","audio":"[(dou1)(shi4)(bei4)]","pinyin":"dōu shì bèi","yueyin":"(tâu-)(shi*`)(pây`)","nghia":"đều là bị"},{"hanzi":"提煉過","audio":"[(ti2)(lian4)(guo4)]","pinyin":"tíliàn guo","yueyin":"(thí li:en`)(cua)","nghia":"đề luyện qua"},{"hanzi":"利用過的","audio":"[(li4)(yong4)(guo4)(de)]","pinyin":"lìyòng guo de","yueyin":"(li` yung`)(cua)(tơ)","nghia":"sử dụng qua rồi"}]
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