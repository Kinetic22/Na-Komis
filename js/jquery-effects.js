$(document).ready(function () {
  console.log("jQuery підключено успішно");
  //селектори
  const $cards = $(".news-card");
  const $pageTitle = $("#pageTitle");
  const $buttons = $(".read-more");
  console.log("Карток:", $cards.length);
  //те саме js
  console.log("querySelectorAll:", document.querySelectorAll(".news-card").length);
  console.log("querySelector:", document.querySelector("#pageTitle").textContent);
  console.log("Заголовок:", $pageTitle.text());
  $("#newscount").html("Новин на сторінці: <strong>" + $cards.length + "</strong>");
  //обрана картка
  function message(text) {
    $("#statusMessage").stop(true, true).text(text).fadeIn(250).delay(1200).fadeOut(350);
  }
  //виділення
  $cards.off("click.news").on("click.news", function () {
    $cards.not(this).removeClass("selected");
    $(this).toggleClass("selected");
    if ($(this).hasClass("selected")) {
      message("Вибрано: " + $(this).find(".card-title").text());
    }
  });
  //перехід на автомобілі
  $buttons.off("click.news").on("click.news", function () {
    console.log("Перехід на сторінку:", $(this).attr("href"));
  });
  //наведення картки
  $cards.off("mouseenter.news mouseleave.news")
    .on("mouseenter.news", function () {
      $(this).addClass("hovered");
    })
    .on("mouseleave.news", function () {
      $(this).removeClass("hovered");
    });
  const $extraInfo = $("#extraInfo").hide();
  $("#toggleInfo").off("click.news").on("click.news", function () {
    const btn = $(this);
    // опен блок темний 
    btn.toggleClass("open");
    $extraInfo.stop(true, true).fadeToggle(300, function () {
      const isVisible = $extraInfo.is(":visible");
      btn.text(isVisible ? "Сховати" : "Детальніше");
    });
  });
});
