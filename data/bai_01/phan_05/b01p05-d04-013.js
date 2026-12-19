/* Exported Rich Text & Table Data */
(function() {
  window.RENDER_PAYLOAD = {
    cau_id: "b01p05-d04-013",
    editorHtml: "<div style=\"margin-bottom: 12px; line-height: 1.5\">\n        <p>\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Nguyên Văn:</span> [(b01p05-d04-013)]<br>\n          <span id=\"matrixTableWrapper\"><table class=\"matrix-table\"><tbody><tr class=\"row-audio\"><td id=\"m_audio_0\">[(he2)(wei1)(liang4)(jin1)(shu3)(yuan2)(su4)]</td><td id=\"m_audio_1\">[(deng3)(cheng2)(fen4)]</td><td id=\"m_audio_2\"></td><td id=\"m_audio_3\">[(zhe4)(xie1)]</td><td id=\"m_audio_4\">[(bu4)(dou1)(shi4)]</td><td id=\"m_audio_5\">[(wu4)(zhi4)(cun2)(zai4)(de)(dong1)(xi)]</td><td id=\"m_audio_6\">[(ma)]</td><td id=\"m_audio_7\"></td></tr><tr class=\"row-yueyin\"><td id=\"m_yueyin_0\">(hứa)(guây- li:ang`)(chin- shủ)(doán su`)</td><td id=\"m_yueyin_1\">(tẩng)(tr'ấng fân`)</td><td id=\"m_yueyin_2\"></td><td id=\"m_yueyin_3\">(trưa` xi:ê-)</td><td id=\"m_yueyin_4\">(pu`)(tâu-)(shi*`)</td><td id=\"m_yueyin_5\">(u` tri*`)(s'uấn zai`)(tơ)(tung- xi)</td><td id=\"m_yueyin_6\">(ma)</td><td id=\"m_yueyin_7\"></td></tr><tr class=\"row-hanzi\"><td id=\"m_hanzi_0\">和微量<font color=\"#ec4899\">金屬</font>元素</td><td id=\"m_hanzi_1\"><font color=\"#3b82f6\">等</font>成份</td><td id=\"m_hanzi_2\">,</td><td id=\"m_hanzi_3\">這些</td><td id=\"m_hanzi_4\"><font color=\"#ec4899\">不</font>都<font color=\"#f97316\">是</font></td><td id=\"m_hanzi_5\">物質存在的<font color=\"#f97316\">東西</font></td><td id=\"m_hanzi_6\">嗎</td><td id=\"m_hanzi_7\">?</td></tr><tr class=\"row-pinyin\"><td id=\"m_pinyin_0\">hé wēiliàng jīnshǔ yuánsù</td><td id=\"m_pinyin_1\">děng chéngfèn</td><td id=\"m_pinyin_2\"></td><td id=\"m_pinyin_3\">zhèxiē</td><td id=\"m_pinyin_4\">bù dōu shì</td><td id=\"m_pinyin_5\">wùzhì cúnzài de dōngxi</td><td id=\"m_pinyin_6\">ma</td><td id=\"m_pinyin_7\"></td></tr><tr class=\"row-nghia\"><td id=\"m_nghia_0\">và vi lượng <font color=\"#ec4899\">kim loại</font> nguyên tố</td><td id=\"m_nghia_1\"><font color=\"#a855f7\">v.v. </font>thành phần</td><td id=\"m_nghia_2\"></td><td id=\"m_nghia_3\">những thứ này</td><td id=\"m_nghia_4\"><font color=\"#ec4899\">không phải </font>đều<font color=\"#f97316\"> là</font></td><td id=\"m_nghia_5\">vật chất tồn tại về <font color=\"#f97316\">những thứ</font></td><td id=\"m_nghia_6\">sao?</td><td id=\"m_nghia_7\"></td></tr></tbody></table><br></span><span style=\"color: rgb(100, 116, 139); font-size: 10px; font-weight: bold;\">Tạm Dịch:</span></p><p style=\"margin-top: 0px;\"><b style=\"\"><font color=\"#000000\">và vi lượng kim loại nguyên tố v.v. thành phần, những thứ này không phải đều </font><font color=\"#f97316\">là</font><font color=\"#000000\">&nbsp;[vật chất tồn tại] </font><font color=\"#64748b\">về</font><font color=\"#000000\"> </font><font color=\"#f97316\">những thứ</font><font color=\"#000000\"> sao?</font></b></p>\n        <p style=\"margin-top: 5px;\">\n          <span style=\"font-size: 10px; font-weight: bold; color: #64748b;\"> Bản dịch trong sách:</span><br>\n          <span style=\"font-size: 16px; font-weight: bold; color: #000000;\">nguyên tố kim loại vi lượng; những thứ ấy chẳng phải tồn tại vật chất là gì?</span>\n        </p>\n      </div>",
    tableData: [{"hanzi":"和微量金屬元素","audio":"[(he2)(wei1)(liang4)(jin1)(shu3)(yuan2)(su4)]","pinyin":"hé wēiliàng jīnshǔ yuánsù","yueyin":"(hứa)(guây- li:ang`)(chin- shủ)(doán su`)","nghia":"và vi lượng kim loại nguyên tố"},{"hanzi":"等成份","audio":"[(deng3)(cheng2)(fen4)]","pinyin":"děng chéngfèn","yueyin":"(tẩng)(tr'ấng fân`)","nghia":"v.v. thành phần"},{"hanzi":"這些","audio":"[(zhe4)(xie1)]","pinyin":"zhèxiē","yueyin":"(trưa` xi:ê-)","nghia":"những thứ này"},{"hanzi":"不都是","audio":"[(bu4)(dou1)(shi4)]","pinyin":"bù dōu shì","yueyin":"(pu`)(tâu-)(shi*`)","nghia":"không phải đều là"},{"hanzi":"物質存在的東西","audio":"[(wu4)(zhi4)(cun2)(zai4)(de)(dong1)(xi)]","pinyin":"wùzhì cúnzài de dōngxi","yueyin":"(u` tri*`)(s'uấn zai`)(tơ)(tung- xi)","nghia":"vật chất tồn tại về những thứ"},{"hanzi":"嗎","audio":"[(ma)]","pinyin":"ma","yueyin":"(ma)","nghia":"sao?"}]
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