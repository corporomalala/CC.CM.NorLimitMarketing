export default function sliderSimple() {

    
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
        options.cellAlign = 'left'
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
    var $JSsliderSimple1 = $('.JSsliderSimple1').flickity(options);





    var options2 = {  
               
    };

    if (matchMedia('screen and (min-width: 768px)').matches) {
        options2.prevNextButtons = false;
        options2.pageDots = false;
        options2.wrapAround = true;
        options2.groupCells = 1;
        options2.asNavFor = ".JSsliderSimple1";
        options2.cellAlign = 'left';
        options2.draggable = false;
    }


    if (matchMedia('screen and (max-width: 767px)').matches) {
        options2.prevNextButtons = false;
        options2.pageDots = false;
        options2.wrapAround = true;
        options2.groupCells = 1;
        options2.contain =  true;
        options2.asNavFor = ".JSsliderSimple1";
        options2.cellAlign = 'center';
        options2.draggable = true;
    }

    // 2nd carousel, navigation
    var $JSsliderSimple2 = $('.JSsliderSimple2').flickity(options2);



    // Add this event listener
    $JSsliderSimple2.on('select.flickity', function() {
        var index = $JSsliderSimple2.data('flickity').selectedIndex;
        // Only select the slide in $JSsliderSimple1 if it's not already selected
        if ($JSsliderSimple1.data('flickity').selectedIndex !== index) {
            $JSsliderSimple1.flickity('select', index);
        }
    });



    // Flickity instance
    var JSsliderS1 = $JSsliderSimple1.data('flickity');
    // elements
    var $JSsliderSimpleNavGroup1 = $('.JSsliderSimpleNavGroup1');
    var $JSsliderSimpleNavItem1 = $JSsliderSimpleNavGroup1.find('li');

    // update selected cellButtons
    $JSsliderSimple1.on( 'select.flickity', function() {

        $JSsliderSimpleNavItem1.filter('.is-selected')
            .removeClass('is-selected');

        $JSsliderSimpleNavItem1.eq( JSsliderS1.selectedIndex )
            .addClass('is-selected');
    });
    // select cell on button click
    $JSsliderSimpleNavGroup1.on( 'click', 'li', function() {
        var index2 = $(this).index();
        $JSsliderSimple1.flickity( 'select', index2 );
        $JSsliderSimple1.flickity('pausePlayer');
    });
    // previous
    $('.JSsliderSimpleNavPrev1').on( 'click', function() {
        $JSsliderSimple1.flickity('previous');
    });
    // next
    $('.JSsliderSimpleNavNext1').on( 'click', function() {
        $JSsliderSimple1.flickity('next');
    });
}