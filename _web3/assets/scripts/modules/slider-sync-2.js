export default function sliderSync2() {


    
    var options = {  

    };

    if (matchMedia('screen and (min-width: 768px)').matches) {
        options.prevNextButtons =  false;
        options.pageDots =  false;
        options.wrapAround =  true;
        options.adaptiveHeight =  false;
        options.fade = false;
        options.autoPlay = false;
        options.draggable =  true;
    }


    if (matchMedia('screen and (max-width: 767px)').matches) {
        options.prevNextButtons =  false;
        options.pageDots =  false;
        options.wrapAround =  true;
        options.contain =  true;
        //options.groupCells = 1;
        options.adaptiveHeight =  true;
        options.fade = false;
        options.autoPlay = false;
        options.draggable =  true;
    }

    // 2nd carousel, navigation
    var $JSsliderMain2 = $('.JSsliderMain2').flickity(options);



    var options2 = {  
               
    };

    if (matchMedia('screen and (min-width: 768px)').matches) {
        options2.prevNextButtons = false;
        options2.pageDots = false;
        options2.wrapAround = true;
        options2.groupCells = 1;
        options2.asNavFor = ".JSsliderMain2";
        options2.cellAlign = 'left';
        options2.draggable = true;
        options2.autoPlay = 7000;
    }


    if (matchMedia('screen and (max-width: 767px)').matches) {
        options2.prevNextButtons = false;
        options2.pageDots = false;
        options2.wrapAround = true;
        options2.groupCells = 1;
        options2.contain =  true;
        options2.asNavFor = ".JSsliderMain2";
        options2.cellAlign = 'center';
        options2.draggable = true;
    }

    // 2nd carousel, navigation
    var $JSsliderSync2 = $('.JSsliderSync2').flickity(options2);





    // Flickity instance
    var JSslider2 = $JSsliderMain2.data('flickity');
    // elements
    var $JSsliderNavGroup2 = $('.JSsliderNavGroup2');
    var $JSsliderNavItem2 = $JSsliderNavGroup2.find('li');

    // update selected cellButtons
    $JSsliderMain2.on('select.flickity', function() {
        $JSsliderNavItem2.filter('.is-selected')
            .removeClass('is-selected')
            .addClass('is-removed');
            // remove all is-removed classes after 1 second
            setTimeout(function() {
                $JSsliderNavItem2.removeClass('is-removed');
            }, 800);


        $JSsliderNavItem2.eq(JSslider2.selectedIndex)
            .addClass('is-selected')
            // remove all .is-removed classes after 1 second
            .removeClass('is-removed');
    });

    // select cell on button click
    $JSsliderNavGroup2.on('click', 'li', function() {
        var index = $(this).index();
        $JSsliderMain2.flickity('select', index);
    });


    // Add this event listener
    $JSsliderSync2.on('select.flickity', function() {
        var index = $JSsliderSync2.data('flickity').selectedIndex;
        if ($JSsliderMain2.data('flickity').selectedIndex !== index) {
            $JSsliderMain2.flickity('select', index);
        }
    });


    // previous
    $('.JSsliderNavPrev2').on( 'click', function() {
        $JSsliderMain2.flickity('previous');
        $JSsliderMain2.flickity('pausePlayer');
    });
    // next
    $('.JSsliderNavNext2').on( 'click', function() {
        $JSsliderMain2.flickity('next');
        $JSsliderMain2.flickity('pausePlayer');
    });

// Add 'flickity-is-transitioning' class during a transition

// jQuery
    $JSsliderMain2.on( 'change.flickity', function( event, index ) {
        $('[data-function="slider-sync-2"]').addClass('flickity-is-transitioning');
        setTimeout(() => {
            $('[data-function="slider-sync-2"]').removeClass('flickity-is-transitioning');
        },700 );
    });



    
}