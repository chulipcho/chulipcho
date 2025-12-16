$(function(){

    //메뉴
    $("nav>ul>li").mouseenter(function(){
        $(this).find(".sub").stop().slideDown();
    })
    $("nav>ul>li").mouseleave(function(){
        $(".sub").stop().slideUp();
    })

    //키보드 메뉴이벤트
    $("nav>ul>li").focusin(function(){
        $(this).find(".sub").slideDown();
        $(this).addClass("on")
    })
    $(".sub li:last-child").focusout(function(){
        $(".sub").slideUp()
        $("nav>ul>li").removeClass("on")
    })


})