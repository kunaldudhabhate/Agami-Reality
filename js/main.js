$(document).ready(function () {
    $(window).load(function(){

        $('html, body').animate({scrollTop: 0},50);
        $("#preload").delay(250).fadeOut(400, function(){
            //yt_init();
        }); 

        //$('html, body').scrollTop(0);
        var trace = console.log.bind(console);
        var win_hgt = $(window).height();
        var cc_height = $('.criss-cross').height()/2;

        cc_height = cc_height + (cc_height*0.1);
        $(' .criss-cross').css('top', (-1)*cc_height+'px');
        $('.living-space.filler').css('top',(cc_height-win_hgt));

        $('.logo').click(function(){
            trace(' Click');
            page_mover(0);
        })
        $('.navigation ul li').click(function(){
            switch($(this).html()){
                case 'About':
                    page_mover($('#about').position().top);
                    break;
                case 'Team':
                    page_mover($('#team').position().top-55);
                    break;

                case 'Current Projects':
                    page_mover($('#projects').position().top);
                    break;

                case 'Contact':
                    page_mover($('#contact').position().top-55);
                    break;

            }

        })

        function page_mover(offset_val){
            $('html, body').animate({scrollTop: offset_val}, 600);
        }

        $('.scroll-down, #img_logo').click(function(){
            page_mover(win_hgt);
        });

        $('.sub_nav li').click(function(){
            $('.sub_nav li').removeClass('helNeueBold');
            $(this).addClass('helNeueBold');
            $('.about-copy').hide();
            $('.about-copy:eq('+$(this).index()+') ').show();

            $('#about').css('background-image', 'url(images/about_bg_'+$(this).index()+'.jpg)')
        })

        $('.sub_nav li:first-child').trigger('click');


        $('.prev-tl').click(function(){
            $(this).hide();
            $('.next-tl').show();
            $('.about-copy .time-line ul li').show();
            $('.about-copy .time-line ul li:eq(3), .about-copy .time-line ul li:eq(4)').hide();

        })
        $('.prev-tl').trigger('click');

        $('.next-tl').click(function(){
            $(this).hide();
            $('.prev-tl').show();
            $('.about-copy .time-line ul li').show();
            $('.about-copy .time-line ul li:eq(0), .about-copy .time-line ul li:eq(1)').hide();

        })

        $('.about-copy .time-line ul li').mouseenter(function(){
            $(this).children('.tl-desc').show();
            $(this).children('.tl-year').css('color', '#fff');
            $(this).children('.tl-year').css('font-size', '14px');
        }).mouseleave(function(){
            $(this).children('.tl-desc').hide();
            $(this).children('.tl-year').css('color', '');
            $(this).children('.tl-year').css('font-size', '');
        })

        $('.ac-tab ul li').mouseenter(function(){
            $('.ac-tab-content p:eq('+$(this).index()+') ').show();
        }).mouseleave(function(){
            $('.ac-tab-content p').hide();
        })
        $('.ac-tab ul li').trigger('click');
        $('.tmi').click(function(){
            $('.tmi').removeClass('active');
            $(this).addClass('active');
            $('#tm-details .tmd').hide();
            switch($(this).index()){
                case 0:
                    $('#tm-details .tmd:eq(0)').show();
                    break;
                case 2:
                    $('#tm-details .tmd:eq(1)').show();
                    break;

                case 3:
                    $('#tm-details .tmd:eq(2)').show();
                    break;

                case 5:
                    $('#tm-details .tmd:eq(3)').show();
                    break;
            }
        })
        $('#projects ul li').click(function(){
            $('#pro-details-wrapper').fadeIn(300);
            $('.project').hide();
            $('.project:eq('+$(this).index()+')').show();
        })
        $('.close_btn').click(function(){
            $('#pro-details-wrapper').fadeOut(300);
        })
        $('.bullets-wrapper').empty();
        $('#pro-details-wrapper').find('.project .img-slider .wrapper').each(function(){

            var _this = $(this);

            if($(this).children('img').length > 1){

                for(var i=0; i<$(this).children('img').length;i++){

                    var bull_item = $('<div/>');
                    bull_item.addClass('bull')
                    bull_item.appendTo()
                    //trace(_this.parent().children('.bullets-wrapper').attr('class'));
                    _this.parent().children('.bullets-wrapper').append(bull_item);
                    bull_item.click(function(){
                        $(this).parent().siblings('.wrapper').children('img').hide();
                        $(this).parent().siblings('.wrapper').children('img:eq('+$(this).index()+')').show();
                    });
                }
            }

        });
        function deactivate_nav_link(){
            $('.navigation ul li').removeClass('active_section');
        }
        var test_length = $('.testimonial-wrapper .testi').length;
        $('.q-bullets-wrapper').empty();
        for(var i=0; i<test_length; i++){
            var testi_div = $('<div/>');
            testi_div.addClass('q-bullet');
            testi_div.appendTo('.q-bullets-wrapper');
            testi_div.click(function(){
                show_testimonial($(this).index());
            })
        }
        $('.q-bullet:eq(0)').trigger('click');
        function show_testimonial(t_ind){
            $('.testimonial-wrapper .testi').css('left', t_ind*(-100) +'%');
            $('.q-bullet').removeClass('active_q_bullet');
            $('.q-bullet:eq('+t_ind+')').addClass('active_q_bullet');
        }
        var testi_interval = setInterval(next_testi, 8000);
        var curr_testimonial = 0;
        function next_testi(){
            curr_testimonial++;
            if(curr_testimonial>(test_length-1)){
                curr_testimonial = 0;
            }
            $('.q-bullet:eq('+curr_testimonial+')').trigger('click');
        }

        $(window).resize(function(){
            doc_hgt = $(window).height();
            cc_height = (-1) * $('.criss-cross').height()/2;
            cc_height = cc_height + (cc_height*0.1);
            $(' .criss-cross').css('top', cc_height+'px');
        })

        $(window).scroll(function(){
            var scr_val = $(window).scrollTop();
            var liv_offset =  Math.round(scr_val - cc_height +  (cc_height-win_hgt));
            if(scr_val >= cc_height && liv_offset<=1){
                $('.living-space.filler').css('top', liv_offset);
                //$('.vision-quote.filler').css('top', liv_offset);

                if(scr_val-cc_height>(win_hgt*0.4)){
                    $('header').fadeIn(300);   
                }else{
                    $('header').fadeOut(300);
                }
            }

            if(scr_val<win_hgt){
                $('header').css('top', win_hgt - scr_val);
                $('#landing-screen').css('top', scr_val);    
            }else{
                $('header').css('top', 0);
            }


            clearTimeout($.data(this, 'scrollTimer'));

            $.data(this, 'scrollTimer', setTimeout(function() {
                deactivate_nav_link();

                if(scr_val < win_hgt*1.2){
                    $('.navigation ul li:eq(0)').addClass('active_section');
                }
                if(scr_val < win_hgt*4.0 && scr_val > win_hgt*3.0 ){
                    $('.navigation ul li:eq(1)').addClass('active_section');
                }
                if(scr_val < win_hgt*5.0 && scr_val > win_hgt*4.1){
                    $('.navigation ul li:eq(2)').addClass('active_section');
                }
                if(scr_val < win_hgt*6 && scr_val > win_hgt*5.65){
                    $('.navigation ul li:eq(3)').addClass('active_section');
                }
            }, 150));
        });

        $('#send_btn').click(function(){
            if($('#name_ip').val()!='' && IsEmail( $('#mail_ip').val())!=false && $('#msg_ip').val()!=""){
                $.ajax({
                    type: "POST",
                    url: "enquiry.php",
                    data: { name: $('#name_ip').val(), email:$('#mail_ip').val(), message:$('#msg_ip').val()},
                    //dataType: 'json',
                    success : function(response){
                        console.log('success : ' + response);
                        if(response){
                            alert( "Thank you for contacting us. We will get back to you soon.");

                            $('#name_ip').val('');
                            $('#mail_ip').val('');
                            $('#msg_ip').val('');
                        }else{
                            alert( "Unable to send. Please try again" );	
                        }	
                    }
                })
            }else{
                alert('All fields are mandatory');
            }
        });

        function IsEmail(email) {
            var regex = /^([a-zA-Z0-9_\.\-\+])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;
            if(!regex.test(email)) {
                return false;
            }else{
                return true;
            }
        }

    });
    
    $('.disclaimer_btn').click(function(e){
        e.preventDefault();
        $('.project').hide();
        $('#pro-details-wrapper').fadeIn(300);
        $('#disclaimer').fadeIn(300);
    });

    $('#realty_content > p').slimScroll({
        height: '220px',
        distance: '0px',
        railVisible: true,
        alwaysVisible: true
    });
    
    $('#group_content > p').slimScroll({
        height: '220px',
        distance: '0px',
        railVisible: true,
        alwaysVisible: true
    });
});


