(function () {
    // Shortcuts for selecting one element ($) or multiple elements ($$).
    var $ = function (selector) {
        return document.querySelector(selector);
    };

    var $$ = function (selector) {
        return [].slice.call(document.querySelectorAll(selector));
    };

    // Theme settings. Index 0 is the default hero theme, 1–4 are the 4 looks.
    var T = [
        {
            bg: '#FAF7F4',
            ink: '#141414',
            acc: '#A6192E',
            acc2: '#C89D54',
            name: 'Ruby Woo Velvet'
        },
        {
           bg: '#740404',
            ink: '#DFC7B0',
            acc: '#f99a9a',
            acc2: '#f76262',
            name: 'Ruby Woo Velvet',
            dot: '#d67886'
        },
        {
            bg: '#F6EEF8',
            ink: '#2A1236',
            acc: '#D81B60',
            acc2: '#7B2CBF',
            name: 'Electric Magenta',
            dot: '#D81B60'
        },
        {
            bg: '#F9EFE6',
            ink: '#3A1D12',
            acc: '#C85A32',
            acc2: '#D4AF37',
            name: 'Sunlit Terracotta',
            dot: '#C85A32'
        },
        

        {
            bg: '#1e0e0e',
            ink: '#DFC7B0',
            acc: '#C9A55C',
            acc2: '#6F3E2A',
            name: 'Espresso & Mocha',
            dot: '#6F3E2A'
        }

    ];

    // Content for the 4 looks.
    var L = [
        {
            n: 'Ruby Woo Velvet',
            d: 'Classic, unapologetic, sharp as a tailored shoulder. One crimson mouth against silk-pale skin tones and nothing else needs to speak.',
            p: [
                ['lip', 'Retro Matte Lipstick', 'Ruby Woo', 'Matte', '#A6192E', 'Press from the center of the lips outward, then blot once for a velvet finish.'],
                ['pen', 'Lip Pencil', 'Cherry', 'Satin liner', '#7A1020', 'Line the edge first so the red stays exactly where you drew it.'],
                ['tube', 'Hyper Real Serumizer', 'Skin prep', 'Glow serum', '#E9D9C8', 'Press into cheekbones before foundation for skin that looks lit from within.']
            ]
        },
        {
            n: 'Electric Magenta & Amethyst',
            d: 'Playful, artistic and a little bit runway. Fuchsia lips, violet shimmer and pigment that catches the light every time you laugh.',
            p: [
                ['lip', 'MACximal Silky Matte', 'Candy Yum-Yum', 'Matte', '#D81B60', 'Dab on the center and blend out with a finger for a stained, pop-bright edge.'],
                ['pan', 'Dazzleshadow Extreme', 'Violet shimmer', 'Foiled shadow', '#7B2CBF', 'Press on with a fingertip, then tap on top of lids for a wet, prismatic shine.'],
                ['comp', 'Extra Dimension Skinfinish', 'Show Gold', 'Highlighter', '#D4AF37', 'Sweep across the high points of the cheekbones with a fluffy brush.']
            ]
        },
        {
            n: 'Sunlit Terracotta & Amber',
            d: 'Ethereal, dewy and sun-drenched. The soft glow of late afternoon light on skin, copper on the cheeks and a sheer petal-warm lip.',
            p: [
                ['lip', 'Lustreglass Lipstick', 'See Sheer', 'Lustreglass', '#E8A58C', 'Glide on bare lips for a glassy, barely-there wash of warm color.'],
                ['comp', 'Mineralize Skinfinish', 'Soft & Gentle', 'Highlighter', '#E9C2A0', 'Dust over cheeks, brow bones and the bridge of the nose.'],
                ['tube', 'Studio Radiance Face & Body', 'Radiant base', 'Sheer foundation', '#C85A32', 'Blend lightly over face and collarbones for an even, golden finish.']
            ]
        },
   
        {
            n: 'Espresso & Mocha',
            d: 'Rich, grounding, and effortlessly luxurious. Deep cocoa tones and warm undertones for an elevated, moody finish.',
            p: [
                ['lip', 'Lustreglass Lipstick', 'See Sheer', 'Lustreglass', '#783f09', 'Glide on bare lips for a glassy, barely-there wash of warm color.'],
                ['comp', 'Mineralize Skinfinish', 'Soft & Gentle', 'Highlighter', '#E9C2A0', 'Dust over cheeks, brow bones and the bridge of the nose.'],
                ['tube', 'Studio Radiance Face & Body', 'Radiant base', 'Sheer foundation', '#d06138', 'Blend lightly over face and collarbones for an even, golden finish.']
            ]
        }
        

    ];

    // Creates one product card from the product data array.
    function prod(x, i) {
        return '<button class="prod" style="--c:' + x[4] +
            ';--rot:' + [-3, 2, 4, -2, 1][i % 5 ] +
            'deg;--d:' + (i * .14) + 's" data-n="' + x[1] +
            '" data-s="' + x[2] +
            '" data-f="' + x[3] +
            '" data-x="' + x[5] + '">' +
            '<span class="ic i-' + x[0] + '"></span>' +
            '<span class="smear"></span>' +
            '<b>' + x[1] + '</b>' +
            '<em>' + x[2] + ' · ' + x[3] + '</em>' +
            '</button>';
    }

    // Generate looks and insert them into the #looks container.
    $('#looks').innerHTML = L.map(function (look, index) {
        var lookNumber = index + 1;
        var decoration = '';

        if (lookNumber === 1) {
            decoration = '<svg viewBox="0 0 120 100" style="position:absolute;right:-4%;top:14%;width:44%;opacity:.07">' +
                '<path d="M10 50C25 20 45 18 60 32C75 18 95 20 110 50C95 80 75 88 60 88C45 88 25 80 10 50Z" fill="#A6192E"/>' +
                '</svg>';
        } else if (lookNumber === 2) {
            decoration = '<div class="dust">' +
                Array(16).join('<i style="left:0%;top:0%;--c:#D81B60"></i>') +
                '</div>';
        }

        return '<section class="look" id="look' + lookNumber + '" data-t="' + lookNumber + '">' +
            '<div class="lbg" id="bg' + lookNumber + '">' + decoration + '</div>' +
            '<div class="wrap lk">' +
                '<figure class="ptr">' +
                    '<img src="images/model-' + lookNumber + '.png" alt="' + look.n + ' look" onerror="this.remove()">' +
                    
                    '<figcaption class="swl">' + look.p[0][2] + '<br>' + look.p[0][3] + '</figcaption>' +
                '</figure>' +
                '<div class="info">' +
                    '<i class="tag">Look 0' + lookNumber + '</i>' +
                    '<h2>' + look.n + '</h2>' +
                    '<p>' + look.d + '</p>' +
                    '<div class="tray">' + look.p.map(prod).join('') + '</div>' +
                    '<div class="note">Tap a product to see its shade, finish and how to wear it.</div>' +
                '</div>' +
            '</div>' +
        '</section>';
    }).join('');

    // Add the decorative background for look 3.
    $('#look3 .lbg').style.background =
        'radial-gradient(circle at 12% 18%,rgba(255,190,120,.55),transparent 45%),' +
        'radial-gradient(circle at 88% 72%,rgba(212,175,55,.35),transparent 50%)';

    /* Product card interactions */
    $$('.prod').forEach(function (product) {
        product.addEventListener('click', function () {
            var tray = product.parentNode;

            [].forEach.call(tray.children, function (card) {
                card.classList.remove('on');
            });

            product.classList.add('on');

            tray.parentNode.querySelector('.note').innerHTML =
                '<b>' + product.dataset.n + '</b>, ' +
                product.dataset.s + ', ' +
                product.dataset.f + '. ' +
                product.dataset.x;
        });
    });

    /* Image hotspot interactions */
    $$('.hot').forEach(function (hotspot) {
        hotspot.addEventListener('click', function () {
            hotspot.parentNode.classList.toggle('on');
        });
    });

    /* Decorative particles follow the cursor in look 2 */
    var dust = $$('.dust i');

    dust.forEach(function (particle, index) {
        particle.style.left = (Math.random() * 100) + '%';
        particle.style.top = (Math.random() * 100) + '%';
        particle.dataset.k = (Math.random() * 30 + 8) * (index % 2 ? 1 : -1);
    });

    $('#look2').addEventListener('mousemove', function (event) {
        var rect = this.getBoundingClientRect();
        var x = (event.clientX - rect.left) / rect.width - .5;
        var y = (event.clientY - rect.top) / rect.height - .5;

        dust.forEach(function (particle) {
            particle.style.transform =
                'translate(' + x * particle.dataset.k * 3 + 'px,' +
                y * particle.dataset.k * 3 + 'px)';
        });
    });

    /* Theme engine */
    var dock = $('#dock');
    var currentTheme = -1;
    var bloom = $('#bloom');

    // Create the 4 floating navigation dots.
    dock.innerHTML = [1, 2, 3, 4].map(function (i) {
        return '<button class="dn" data-i="' + i +
            '" style="--c:' + T[i].dot +
            '" aria-label="' + T[i].name +
            '"><span>' + T[i].name + '</span></button>';
    }).join('');

    // Apply the selected theme by updating the CSS custom properties.
    function setTheme(index) {
        if (index === currentTheme) return;

        currentTheme = index;

        var theme = T[index];
        var rootStyle = document.documentElement.style;

        ['bg', 'ink', 'acc', 'acc2'].forEach(function (key) {
            rootStyle.setProperty('--' + key, theme[key]);
        });

        $$('.dn').forEach(function (dot) {
            dot.classList.toggle('on', +dot.dataset.i === index);
        });
    }

    // Clicking a navigation dot changes the theme and scrolls to that look.
    $$('.dn').forEach(function (dot) {
        dot.addEventListener('click', function () {
            var index = +dot.dataset.i;
            var rect = dot.getBoundingClientRect();
            var x = rect.left + rect.width / 2;
            var y = rect.top + rect.height / 2;

            bloom.style.background = T[index].bg;

            if (bloom.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
                bloom.animate(
                    [
                        { clipPath: 'circle(0 at ' + x + 'px ' + y + 'px)' },
                        { clipPath: 'circle(150% at ' + x + 'px ' + y + 'px)' }
                    ],
                    {
                        duration: 900,
                        easing: 'cubic-bezier(.22,1,.36,1)'
                    }
                );
            }

            setTheme(index);
            var targetSection = $('#look' + index);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Automatically change the theme as each section reaches the center area.
    var themeObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                setTheme(+entry.target.dataset.t);
            }
        });
    }, {
        rootMargin: '-45% 0px -45% 0px'
    });

    $$('[data-t]').forEach(function (section) {
        themeObserver.observe(section);
    });

    // Reveal product cards when their look section enters the viewport.
    var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('in');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: .25
    });

    $$('.look').forEach(function (section) {
        revealObserver.observe(section);
    });

    setTheme(0);

    /* Video chapter label */
    var film = $('#film');
    var chapter = $('#chap');

    var chapterNames = [
        'Ruby Woo Velvet',
        'Electric Magenta',
        'Sunlit Terracotta',
        'Scarlet Glow'
    ];

    if (film && chapter) {
        film.addEventListener('timeupdate', function () {
            if (!film.duration) return;

            var index = Math.min(3, Math.floor(film.currentTime / film.duration * 4));
            chapter.textContent = 'Look 0' + (index + 1) + ' — ' + chapterNames[index];
        });
    }

    /* Hero decorative elements move at different speeds while scrolling */
    var strokes = $('#strokes');
    var flicks = $('#flicks');

    if (strokes && flicks) {
        addEventListener('scroll', function () {
            var y = scrollY;

            if (y < 1400) {
                strokes.style.transform = 'translateY(' + (-y * .18) + 'px)';
                flicks.style.transform = 'translateY(' + (y * .1) + 'px)';
            }
        }, {
            passive: true
        });
    }

    /* RSVP form demonstration */
    var rf = $('#rf');
    if (rf) {
        rf.addEventListener('submit', function (event) {
            event.preventDefault();
            this.style.display = 'none';
            $('#thanks').style.display = 'block';
        });
    }
})();