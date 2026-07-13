$(document).ready(function () {

    /******************* */
    $('.spinner-wrapper .spinner').fadeOut(10000);
    $('.spinner-wrapper').fadeOut(7000);
    /******************* */

    // document.onreadystatechange = function() {
    //     if (document.readyState === "complete") {
    //         $("#panel_left").addClass("panel_left");
    //         $("#panel_right").addClass("panel_right");
    //         $("#loader").addClass("loaded-circle");
    //         $("#loader-img").addClass("loaded-img");
    //         $("#preloader").addClass("loaded-img");
    //     }
    // }


    $(function () {
        $("ul.dropdown-menu [data-toggle='dropdown']").on("click", function (event) {
            event.preventDefault();
            event.stopPropagation();

            $(this).siblings().toggleClass("show");


            if (!$(this).next().hasClass('show')) {
                $(this).parents('.dropdown-menu').first().find('.show').removeClass("show");
            }
            $(this).parents('li.nav-item.dropdown.show').on('hidden.bs.dropdown', function (e) {
                $('.dropdown-submenu .show').removeClass("show");
            });

        });
    });


    $(document).on("click", function (event) {
        if ($(this).width() <= 991) {
            var $trigger = $(".navbar");
            if ($trigger !== event.target && !$trigger.has(event.target).length) {
                $("#navbarContent").removeClass('show');
                $('.navbar-toggler').addClass("collapsed");

            }
        }
    });

    // Scroll top
    var scrollButton = $(".scroll_top");
    $(window).scroll(function () {
        $(this).scrollTop() > 500 ? scrollButton.show() : scrollButton.hide();
    });

    scrollButton.click(function () {
        $("html,body").animate({ scrollTop: 0 }, 1000);
    });


    $('[data-toggle="tooltip"]').tooltip();

    $('.search_box_popup .search_input').focus(function(){
        $('.search_box_popup .search_btn').css({
            'visibility':'visible',
            'opacity':'1'
        })
        $(this).css('margin-bottom','20px');
    })


    $('#SearchHeader').click(function(){
        $(".search-box").slideToggle();
        $('.search-box i').css('color','#E2283D')
    })

    $(document).on("click", function (event) {
        var $trigger = $("#SearchHeader");
        var $triggerInput = $(".search-box input");
        var $triggerIcon = $('.search-box i');
        if ($trigger[0] !== event.target && !$trigger.has(event.target).length && $triggerInput[0] !== event.target && $triggerIcon[0] !== event.target ) {
            if($(".search-box").show()) {
                $(".search-box").hide();
            }
        }
    });

     /* Add Another Adrress Toggle */
     $('#Addresses').change(function () {
        if ($(this).val() == "another") {
            $('#newaddress').css('display', 'block');
        }
        else {
            $('#newaddress').css('display', 'none');
        }
    });


    
    $('#MyAddresses .Add_address .add_btn').click(function () {
        var newAddress = $('#newAddress').val();
        $(`<div class="address_Link"><a href="#">${newAddress}</a></div>`).appendTo(".myAdresses");
        $('#newAddress').val("");
        $('#MyAddresses .Add_address').css('display','none');
        $('#MyAddresses .plusIcon i').removeClass('fa-minus').addClass('fa-plus');
    });



    $('#MyAddresses .plusIcon i').click(function(){
        $('#MyAddresses .plusIcon i').toggleClass('fa-minus');
        $('#MyAddresses .Add_address').slideToggle();
    });

    $(".ToolsTabs").hover(function () {
        $('.arrowLeftTab,.arrowRightTab').css({
            'opacity': '1',
            'visibility' : 'visible'
        });
    }, function () {
        $('.arrowLeftTab,.arrowRightTab').css({
            'opacity': '0',
            'visibility' : 'hidden'
        });
    });

    $('.arrowLeftTab').click(function() {
        event.preventDefault();
        $('.ToolsTabs').animate({
          scrollLeft: "-=400px"
        }, "slow");
    });
      
    $('.arrowRightTab').click(function() {
        event.preventDefault();
        $('.ToolsTabs').animate({
         scrollLeft: "+=400px"
        }, "slow");
    });

    $('.minus-btn').on('click', function(e) {
        e.preventDefault();
        var $this = $(this);
        var $input = $this.closest('div').find('input');
        var value = parseInt($input.val());
     
        if (value > 1) {
            value = value - 1;
        } else {
            value = 0;
        }
     
        $input.val(value);
        
    });
     
    $('.plus-btn').on('click', function(e) {
        e.preventDefault();
        var $this = $(this);
        var $input = $this.closest('div').find('input');
        var value = parseInt($input.val());
    
        if (value < 100) {
            value = value + 1;
        } else {
            value =100;
        }
    
        $input.val(value);
    });

    $('#ViewVedio').on('hide.bs.modal', function (e) {
        var ModalBody = $("#ViewVedio").find('.PopUpVedio')[0];
        ModalBody.pause();
    })


    $('#FilterBtn').click(function(){
        $('.Filter_Mobile').slideToggle();
    })

    $(window).resize(function(){
        if($(this).width() >= 768){
            $('.Filter_Mobile').css('display','block');
        }
        else {
            $('.Filter_Mobile').css('display','none');
        }
    });

});

function ShowVideo(url,title) {
    var ViewVedioModal = $("#ViewVedio");
    var ModalBody = ViewVedioModal.find('.PopUpVedio');
    var ModalTitle = ViewVedioModal.find('.modal-title');
    ModalBody.attr("src", url);
    ModalTitle.html(title);
    // ViewVedioModal.modal({
    //     backdrop: 'static',
    //     keyboard: false
    // });
    ViewVedioModal.modal("show");
}

function CloseVideo() {
    var ViewVedioModal = $("#ViewVedio");
    var ModalBody = ViewVedioModal.find('.PopUpVedio')[0];
    ModalBody.pause();
    ViewVedioModal.modal("hide");

}


 


