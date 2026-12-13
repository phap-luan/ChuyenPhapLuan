/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p04-d08-002",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p04-d08-002)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(ye3)(shi4)(jing1)(guo4)]</td><td id=\"m_audio_1\">[(xiang1)(dang1)(jiu3)(yuan3)(nian2)(dai4)]</td><td id=\"m_audio_2\">[(yi2)(liu2)(xia4)(lai2)(de)]</td><td id=\"m_audio_3\"></td><td id=\"m_audio_4\">[(ye3)(shi4)(yi4)(zhong3)]</td><td id=\"m_audio_5\">[(shi3)(qian2)(wen2)(hua4)]</td><td id=\"m_audio_6\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(yể)(shi*`)(ching- cua`)</td><td id=\"m_yueyin_1\">(xi:ang- tang-)(chi:ẩu doản)(ni:én tai`)</td><td id=\"m_yueyin_2\">(ý li:ấu)(xi:a` lái)(tơ)</td><td id=\"m_yueyin_3\"></td><td id=\"m_yueyin_4\">(yể)(shi*`)(y`)(trủng)</td><td id=\"m_yueyin_5\">(shỉ* ch'i:én)(guấn hoa`)</td><td id=\"m_yueyin_6\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">也是經過</td><td id=\"m_hanzi_1\">相當久遠年代</td><td id=\"m_hanzi_2\">遺留下來的</td><td id=\"m_hanzi_3\">,</td><td id=\"m_hanzi_4\">也是一種</td><td id=\"m_hanzi_5\">史前文化</td><td id=\"m_hanzi_6\">。</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">yě shì jīngguò</td><td id=\"m_pinyin_1\">xiāngdāng jiǔyuǎn niándài</td><td id=\"m_pinyin_2\">yíliú xiàlái de</td><td id=\"m_pinyin_3\"></td><td id=\"m_pinyin_4\">yě shì yì zhǒng</td><td id=\"m_pinyin_5\">shǐqián wénhuà</td><td id=\"m_pinyin_6\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">cũng là trải qua</td><td id=\"m_nghia_1\">tương đối lâu xa niên đại</td><td id=\"m_nghia_2\">di lưu lại (de)</td><td id=\"m_nghia_3\"></td><td id=\"m_nghia_4\">cũng là một chủng</td><td id=\"m_nghia_5\">sử tiền văn hóa</td><td id=\"m_nghia_6\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><font color=\"#000000\"><b>cũng là trải qua tương đối lâu xa niên đại di lưu lại (de), cũng là một chủng sử tiền văn hóa.</b></font></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">[nó] cũng đã được lưu lại từ niên đại rất xa xưa, [nó] cũng là một thứ văn hoá tiền sử.</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"也是經過","audio":"[(ye3)(shi4)(jing1)(guo4)]","pinyin":"yě shì jīngguò","yueyin":"(yể)(shi*`)(ching- cua`)","nghia":"cũng là trải qua"},{"hanzi":"相當久遠年代","audio":"[(xiang1)(dang1)(jiu3)(yuan3)(nian2)(dai4)]","pinyin":"xiāngdāng jiǔyuǎn niándài","yueyin":"(xi:ang- tang-)(chi:ẩu doản)(ni:én tai`)","nghia":"tương đối lâu xa niên đại"},{"hanzi":"遺留下來的","audio":"[(yi2)(liu2)(xia4)(lai2)(de)]","pinyin":"yíliú xiàlái de","yueyin":"(ý li:ấu)(xi:a` lái)(tơ)","nghia":"di lưu lại (de)"},{"hanzi":"也是一種","audio":"[(ye3)(shi4)(yi4)(zhong3)]","pinyin":"yě shì yì zhǒng","yueyin":"(yể)(shi*`)(y`)(trủng)","nghia":"cũng là một chủng"},{"hanzi":"史前文化","audio":"[(shi3)(qian2)(wen2)(hua4)]","pinyin":"shǐqián wénhuà","yueyin":"(shỉ* ch'i:én)(guấn hoa`)","nghia":"sử tiền văn hóa"}]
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