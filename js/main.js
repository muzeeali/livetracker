$(document).ready(function () {
    // Mobile navigation toggle
    $('.nav-toggle').on('click', function () {
        var $toggle = $(this);
        var $nav = $('.main-nav');
        var isOpen = $nav.hasClass('open');

        if (isOpen) {
            $nav.stop(true, true).slideUp(220, function () {
                $nav.removeClass('open').css('display', '');
            });
            $toggle.attr('aria-expanded', 'false');
        } else {
            $nav.stop(true, true).slideDown(220, function () {
                $nav.addClass('open').css('display', '');
            });
            $toggle.attr('aria-expanded', 'true');
        }
    });

    // Dropdown toggle on mobile/tablet
    $('.has-dropdown > a').on('click', function (e) {
        var isMobile = window.innerWidth <= 1024 || $('.nav-toggle').is(':visible');
        var href = $(this).attr('href');

        if (isMobile || href === '#') {
            e.preventDefault();
            var $parent = $(this).parent('.has-dropdown');
            $parent.siblings('.has-dropdown').removeClass('open');
            $parent.toggleClass('open');
        }
    });

    // Close mobile nav when clicking outside
    $(document).on('click', function (e) {
        if (!$(e.target).closest('.site-header').length) {
            var $nav = $('.main-nav');
            if ($nav.hasClass('open')) {
                $nav.stop(true, true).slideUp(220, function () {
                    $nav.removeClass('open').css('display', '');
                });
            }
            $('.has-dropdown').removeClass('open');
            $('.nav-toggle').attr('aria-expanded', 'false');
        }
    });

    // Reset mobile nav inline styles when resizing to desktop
    $(window).on('resize', function () {
        if (window.innerWidth > 1024) {
            $('.main-nav').removeClass('open').css('display', '');
            $('.has-dropdown').removeClass('open');
            $('.nav-toggle').attr('aria-expanded', 'false');
        }
    });

    // FAQ accordion toggle
    $('.faq-question').attr('aria-expanded', 'false').on('click', function () {
        var $btn = $(this);
        var $item = $btn.closest('.faq-item');
        var isActive = $item.hasClass('active');

        $item.siblings('.faq-item.active').each(function () {
            var $sibling = $(this);
            $sibling.find('.faq-question').attr('aria-expanded', 'false');
            $sibling.removeClass('active').find('.faq-answer').stop(true, true).slideUp(220);
        });

        if (isActive) {
            $btn.attr('aria-expanded', 'false');
            $item.removeClass('active').find('.faq-answer').stop(true, true).slideUp(220);
        } else {
            $btn.attr('aria-expanded', 'true');
            $item.addClass('active').find('.faq-answer').stop(true, true).hide().slideDown(220);
        }
    });

    // Active nav link highlight
    var currentPage = window.location.pathname.split('/').pop() || 'index.html';
    $('.nav-list a').each(function () {
        var linkHref = $(this).attr('href');
        if (linkHref && linkHref === currentPage) {
            $(this).addClass('active');
            $(this).closest('.has-dropdown').addClass('active');
        }
    });

    // Contact form submit handler
    $('#contact-form').on('submit', function (e) {
        e.preventDefault();
        var $form = $(this);
        var name = $.trim($form.find('input[name="name"]').val()) || 'there';
        var email = $.trim($form.find('input[name="email"]').val());
        var message = $.trim($form.find('textarea[name="message"]').val());
        var $status = $('#contact-status');

        if (!$status.length) {
            $status = $('<div id="contact-status" class="contact-status" role="status" aria-live="polite"></div>');
            $form.append($status);
        }

        if (!email || !message) {
            $status
                .empty()
                .removeClass('success')
                .addClass('error-msg')
                .text('Please fill in both your email address and message before submitting.');
            return;
        }

        $status
            .removeClass('error-msg')
            .empty()
            .append(
                $('<div class="success-msg"></div>').text(
                    'Thank you, ' + name + '! Your message has been received. Our Live Tracker support team will get back to you shortly.'
                )
            );

        $form[0].reset();
    });
});
