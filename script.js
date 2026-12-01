$(document).ready(function () {
    
    const $themeBtn = $("#themeToggle");
    if (localStorage.getItem("theme") === "dark") {
        $("body").addClass("dark-mode");
        $themeBtn.find("i").attr("class", "bi bi-sun-fill");
    }

    $themeBtn.on("click", function () {
        $("body").toggleClass("dark-mode");
        const isDark = $("body").hasClass("dark-mode");
        $themeBtn.find("i").attr("class", isDark ? "bi bi-sun-fill" : "bi bi-moon-stars-fill");
        localStorage.setItem("theme", isDark ? "dark" : "light");
    });


    $(".filter-btn").on("click", function () {
        const selected = ($(this).data("filter") || "all").toLowerCase();
        $(".filter-btn").removeClass("active");
        $(this).addClass("active");

        let visible = 0;
        $(".project-item").each(function () {
            const match = selected === "all" || ($(this).data("category") || "").toLowerCase() === selected;
            if (match) {
                $(this).fadeIn(200);
                visible++;
            } else {
                $(this).hide();
            }
        });
        $("#noProjectsMessage").prop("hidden", visible > 0);
    });

    
    $("#projectModal").on("show.bs.modal", function (event) {
        const $btn = $(event.relatedTarget);
        if (!$btn.length) return;

        $("#modalTitle").text($btn.data("title") || "");
        $("#modalCategory").text($btn.data("category") || "");
        $("#modalDescription").text($btn.data("description") || "");

        const $techContainer = $("#modalTechContainer").empty();
        String($btn.data("tech") || "").split(",").forEach(function (tech) {
            const clean = tech.trim();
            if (clean) {
                $("<span>").addClass("tech-badge").text(clean).appendTo($techContainer);
            }
        });
    });


    const $form = $("#contactForm");
    const $feedback = $("#formFeedback");
    const rules = [
        { $el: $("#contactName"), fn: (v) => v.length >= 2, msg: "Please enter at least 2 characters." },
        { $el: $("#contactEmail"), fn: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), msg: "Please enter a valid email address." },
        { $el: $("#contactSubject"), fn: (v) => v.length >= 3, msg: "Please enter a subject with at least 3 characters." },
        { $el: $("#contactMessage"), fn: (v) => v.length >= 10, msg: "Please enter a message with at least 10 characters." }
    ];

    function checkField($input, fn, msg) {
        const valid = fn($.trim($input.val()));
        const $msgEl = $input.siblings(".field-message");
        $input.toggleClass("is-valid", valid).toggleClass("is-invalid", !valid);
        $msgEl.attr("class", "field-message " + (valid ? "success" : "error"))
              .text(valid ? "Looks good!" : msg);
        return valid;
    }

    rules.forEach(({ $el, fn, msg }) => {
        $el.on("input", function () {
            checkField($el, fn, msg);
            $feedback.text("").attr("class", "form-feedback");
        });
    });

    $form.on("submit", function (e) {
        e.preventDefault();
        const allOk = rules.map(({ $el, fn, msg }) => checkField($el, fn, msg)).every(Boolean);

        if (allOk) {
            $feedback.attr("class", "form-feedback success").text("Thank you! Your message has been sent successfully.");
            this.reset();
            rules.forEach(({ $el }) => {
                $el.removeClass("is-valid is-invalid").siblings(".field-message").attr("class", "field-message").text("");
            });
        } else {
            $feedback.attr("class", "form-feedback error").text("Please correct the highlighted fields before submitting.");
        }
    });

    
    $(window).on("scroll", function () {
        const scrollPos = $(window).scrollTop() + 140;
        $("main section[id]").each(function () {
            const top = $(this).offset().top;
            const bottom = top + $(this).outerHeight();
            if (scrollPos >= top && scrollPos < bottom) {
                const id = $(this).attr("id");
                $(".nav-link").removeClass("active").filter(`[href="#${id}"]`).addClass("active");
            }
        });
    });

    $("#currentYear").text(new Date().getFullYear());
});