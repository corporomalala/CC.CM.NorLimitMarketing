export default function accordion() {
    $('.accordion.accordion-active > li:first-child').addClass('active').find('.accordion-item').slideDown();
    $('.accordion li > a').click(function(j) {
        var dropDown = $(this).parent().closest('li').find('.accordion-item');
        var activeLi = $(this).parent();
        $(activeLi).toggleClass('active');
        $('.accordion li').not(activeLi).removeClass('active');
        $('.accordion-item').not(dropDown).slideUp(300);
        dropDown.stop(false, true).slideToggle(300);
        j.preventDefault();
        setTimeout(() => {
            //ScrollTrigger.refresh();
        }, 300);
        
    });
}