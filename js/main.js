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

    // Floating WhatsApp Live Chat button
    if (!$('.whatsapp-float-btn').length) {
        var whatsappBtn =
            '<button type="button" class="whatsapp-float-btn" data-whatbot-chat-open aria-label="Live Chat Support">' +
            '<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">' +
            '<path d="M16.004 3C8.832 3 3 8.832 3 16.004c0 2.29.6 4.525 1.74 6.494L3 29l6.678-1.71A12.94 12.94 0 0 0 16.004 29C23.176 29 29 23.176 29 16.004S23.176 3 16.004 3zm0 23.62c-2.01 0-3.98-.54-5.7-1.56l-.41-.24-3.96 1.01 1.06-3.86-.27-.4A10.57 10.57 0 0 1 5.38 16.004C5.38 10.14 10.14 5.38 16.004 5.38c5.864 0 10.624 4.76 10.624 10.624 0 5.864-4.76 10.616-10.624 10.616zm5.825-7.95c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.71.16-.21.32-.82 1.04-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.36-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.15 3.09 1.31 3.3c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.68.76.24 1.46.21 2.01.13.61-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37z"/>' +
            '</svg>' +
            '</button>';
        $('body').append(whatsappBtn);
    }

    $(document).on('click', '.whatsapp-float-btn, .btn-live-chat', function (e) {
        e.preventDefault();
        if (typeof window.openLiveChatWidget === 'function') {
            window.openLiveChatWidget();
        }
    });
});

window.openLiveChatWidget = function () {
    var scriptSrc = 'https://inbox.thewhatbot.com/webchat.js';
    if (!document.querySelector('script[src="' + scriptSrc + '"]')) {
        var script = document.createElement('script');
        script.src = scriptSrc;
        script.setAttribute('data-widget', '2Yl44bD9SUU2tiIV');
        script.async = true;
        document.body.appendChild(script);
    }

    if (window.thewhatbot && typeof window.thewhatbot.open === 'function') {
        window.thewhatbot.open();
        return;
    }

    if (window.WebChat && typeof window.WebChat.open === 'function') {
        window.WebChat.open();
        return;
    }

    var launcher = document.querySelector(
        '[data-thewhatbot-launcher], .thewhatbot-launcher, #thewhatbot-launcher, iframe[src*="thewhatbot"]'
    );
    if (launcher && typeof launcher.click === 'function') {
        launcher.click();
    }
};
