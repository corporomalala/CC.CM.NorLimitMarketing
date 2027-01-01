export function tabs() {
    /*TABS*/

    $(".tab_container .tab_content").hide();
    $(".tab_container .tab_content[rel^='tab1']").show();
    $(".tabs-holder .tabs li[rel^='tab1']").addClass('active');
    $(".tab_drawer_heading[rel^='tab1']").addClass('d_active');


    /* if in tab mode */
    $("ul.tabs li").click(function() {
        
        // $('html, body').animate({
        //     scrollTop: $(this).closest(".tabs-holder").offset().top -170
        // }, 500);


        var activeTab = $(this).attr("rel");



        $(this).closest(".tabs-holder").find(".tab_container .tab_content").hide();
        $(this).closest(".tabs-holder").find(".tab_container .tab_content[rel^='" + activeTab + "']").fadeIn();

        $("#" + activeTab).fadeIn();

        $(this).siblings().removeClass("active");
        $(this).addClass("active");

        $(this).closest(".tabs-holder").find(".tab_container .tab_content .tab_drawer_heading").removeClass("d_active");
        $(this).closest(".tabs-holder").find(".tab_container .tab_content .tab_drawer_heading[rel^='" + activeTab + "']").addClass("d_active");
        
        setTimeout(() => {
            ScrollTrigger.refresh();
        }, 600);
        
    });
    /* if in drawer mode */
    $(".tab_drawer_heading").click(function() {

        var d_activeTab = $(this).attr("rel");

        $(this).next().slideToggle();
        $(this).toggleClass("d_active");
        $("ul.tabs li").removeClass("active");
        $("ul.tabs li[rel^='" + d_activeTab + "']").addClass("active");

        setTimeout(() => {
            ScrollTrigger.refresh();
        }, 600);

    });
}