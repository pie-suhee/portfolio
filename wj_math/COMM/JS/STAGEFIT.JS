/*
 * STAGEFIT.JS
 * 페이지를 1920x1080 고정 무대(iframe)에 띄우고, 화면 크기에 맞춰 비율 그대로 축소/확대한다.
 * - 모바일/태블릿/작은 창에서도 1920x1080 화면과 동일한 레이아웃으로 보인다.
 * - <head> 안, viewport meta 바로 다음에 "동기" 스크립트로 넣어야 한다. (async/defer 금지)
 * - iframe 안(window.name === "wj-stage")에서는 아무 동작도 하지 않는다.
 */
(function () {
  var STAGE_NAME = "wj-stage";
  var STAGE_W = 1920;
  var STAGE_H = 1080;
  var BG = "#f8ebe8";

  // 무대 안에서 로드된 경우: 원래 페이지 그대로 실행
  if (window.name === STAGE_NAME) return;

  // 바깥 페이지: 이후 원본 마크업은 실행하지 않고 텍스트로 흡수
  document.write('<plaintext style="display:none">');

  document.addEventListener("DOMContentLoaded", function () {
    var style = document.createElement("style");
    style.textContent =
      "html,body{margin:0;padding:0;width:100%;height:100%;overflow:hidden;background:" + BG + ";}" +
      "#wj-stage{position:absolute;left:50%;top:50%;width:" + STAGE_W + "px;height:" + STAGE_H + "px;" +
      "margin:-" + STAGE_H / 2 + "px 0 0 -" + STAGE_W / 2 + "px;border:0;display:block;" +
      "transform-origin:50% 50%;background:" + BG + ";}";
    document.head.appendChild(style);

    var frame = document.createElement("iframe");
    frame.id = STAGE_NAME;
    frame.name = STAGE_NAME;
    frame.setAttribute("allow", "autoplay; fullscreen");
    frame.setAttribute("allowfullscreen", "");
    frame.setAttribute("scrolling", "no");
    frame.src = location.href;

    document.body.innerHTML = "";
    document.body.appendChild(frame);

    function fit() {
      var vw = window.visualViewport ? window.visualViewport.width : window.innerWidth;
      var vh = window.visualViewport ? window.visualViewport.height : window.innerHeight;
      var scale = Math.min(vw / STAGE_W, vh / STAGE_H);
      frame.style.transform = "scale(" + scale + ")";
    }

    fit();
    window.addEventListener("resize", fit);
    window.addEventListener("orientationchange", function () {
      setTimeout(fit, 200);
    });
    if (window.visualViewport) window.visualViewport.addEventListener("resize", fit);

    frame.addEventListener("load", function () {
      try { frame.focus(); } catch (e) {}
    });
  });
})();
