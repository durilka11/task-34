$(window).on('load', function(){
    initMobileMenu();
    initPopup();
    initScrollUpButton();
    goLink();
});

$(window).on('scroll', function() {
    toggleScrollUpButton();
});

function toggleScrollUpButton() {
    var TOP_OFFSET = 0;
    if ($('html').scrollTop() > $(window).height() - TOP_OFFSET) {
        $('#scrollUpArrow').addClass('visible');
    }
    else {
        $('#scrollUpArrow').removeClass('visible');
    }
}

function initMobileMenu() {
    $('#menuButton').on('click', function() {
        $('#menuButton').toggleClass('active');
        $('#menuContainer').toggleClass('active');
    });
}

function initPopup() {
    $('#subscribePopupButton').click(function() {
        $('#overlay').addClass('visible');
        $('#popupWindow').addClass('visible');
    });

    $('#closeButton').click(function() {
        $('#overlay').removeClass('visible');
        $('#popupWindow').removeClass('visible');
    });

    $('#popupWindow').click(function(event){
        if (event.target.id == 'popupWindow') {
            $('#overlay').removeClass('visible');
            $('#popupWindow').removeClass('visible');
        }
    });
}

function initScrollUpButton() {
    $('#scrollUpArrow').click(function() {
        var topOffset = $('#about').offset().top;   
        $('html').animate({
            scrollTop: topOffset
        }, 1000);
    });
}

function goLink() {
    $(document).ready(function() {
        // Плавный переход при клике на ссылку
        $('.menu_link').click(function(event) {
            event.preventDefault(); // Отменяем стандартное действие ссылки
            var targetId = $(this).attr('href'); // Получаем идентификатор целевого блока
            var offset = $(targetId).offset().top; // Получаем отступ целевого блока от верха страницы
            $('html, body').animate({ scrollTop: offset }, 2000); // Плавно скроллим к целевому блоку
        });
    });
        
}