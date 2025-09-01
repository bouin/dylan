console.log('Say Hello to the dev: dhackiewicz@gmail.com');

document.addEventListener('DOMContentLoaded', function() {

    // Menu
    const burgerBtn = document.getElementById('burger-btn');
    const navMenu = document.getElementById('navbar-default');
    const lines = burgerBtn.querySelectorAll('.burger-line');

    burgerBtn.addEventListener('click', function() {
        if (this.classList.contains('active')) {
            // Return to burger state
            lines[0].style.transform = 'translateY(-8px) rotate(0deg)';
            lines[1].style.transform = 'translateY(4px) rotate(0deg)';
            lines.forEach(line => {
                line.classList.remove('bg-black');
                line.classList.add('bg-white');
            });
            navMenu.classList.add('invisible', 'opacity-0');
            document.body.classList.remove('overflow-hidden');
        } else {
            // Transform to X
            lines[0].style.transform = 'translateY(0) rotate(45deg)';
            lines[1].style.transform = 'translateY(0) rotate(-45deg)';
            lines.forEach(line => {
                line.classList.remove('bg-white');
                line.classList.add('bg-black');
            });
            navMenu.classList.remove('invisible', 'opacity-0');
            document.body.classList.add('overflow-hidden');
        }
        this.classList.toggle('active');
    });

    // Function to set menu item widths
    function setMenuItemWidths() {
        // Only run for screens wider than 768px
        if (window.innerWidth >= 768) {
            
            const menuItems = document.querySelectorAll('.menu-item');
            
            menuItems.forEach(item => {
                
                // Reset width first to get true content width
                item.style.width = 'auto';
                const currentWidth = item.offsetWidth;
                item.style.display = 'inline-block';
                // Only add padding if width is greater than 40px
                    if (currentWidth > 41) {
                        item.style.width = `${currentWidth + 40}px`;
                    } 
            });
        } else {
            const menuItems = document.querySelectorAll('.menu-item');
            menuItems.forEach(item => {
            
            // Reset width first to get true content width
            item.style.width = 'auto';
            });
        }
    }

    // Initial call
    setMenuItemWidths();

    // Add resize listener
    window.addEventListener('resize', function() {
        setMenuItemWidths();
    });


    document.querySelectorAll('a[href*="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href').split('#')[1];
            const target = document.getElementById(targetId);

            if (target) {
                // Close menu if it's open
                const burgerBtn = document.getElementById('burger-btn');
                if (burgerBtn.classList.contains('active')) {
                    // Trigger the burger button click to close menu
                    burgerBtn.click();
                }

                window.scrollTo({
                    top: target.offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add scroll event listener for fixed navigation
    window.addEventListener('scroll', function() {
        const nav = document.querySelector('nav');
        if (window.scrollY > 800) {
            nav.classList.add('fixus');
        } else {
            nav.classList.remove('fixus');
        }
    });


    // Get all menu items with hash links
    document.querySelectorAll('a[href*="/#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const hash = this.getAttribute('href').split('/#')[1];

            // If we're not on homepage, redirect to homepage with hash
            if (window.location.pathname !== '/') {
                window.location.href = '/#' + hash;
            } else {
                // If we're on homepage, just scroll to element
                const target = document.getElementById(hash);
                if (target) {
                    window.scrollTo({
                        top: target.offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Utility functions
    function debounce(func, wait) {
        let timeout;
        return function() {
            clearTimeout(timeout);
            timeout = setTimeout(() => func(), wait);
        };
    }

    // Menu overlap check functionality
    function initMenuOverlapCheck() {
        const nav = document.getElementById('navbar-my-nav');
        const whiteElements = document.querySelectorAll('.makemewhite');
        const menuToCheck = document.querySelector('.checkwiththis');

        function checkOverlap() {

            const menuRect = menuToCheck.getBoundingClientRect();
            let isOverlapping = false;

            whiteElements.forEach(element => {
                const elementRect = element.getBoundingClientRect();
                if (!(menuRect.right < elementRect.left ||
                    menuRect.left > elementRect.right ||
                    menuRect.bottom < elementRect.top ||
                    menuRect.top > elementRect.bottom)) {
                    isOverlapping = true;
                }
            });

            if (isOverlapping) {
                nav.classList.add('whitemenu');
            } else {
                nav.classList.remove('whitemenu');
            }
        }

        window.addEventListener('scroll', checkOverlap);
        window.addEventListener('resize', debounce(checkOverlap, 150));
        checkOverlap();
    }

    initMenuOverlapCheck();

    function initNavbarBreakpointHandler() {
        const navbar = document.getElementById('navbar-default');
        let resizeTimer;
        let wasInMobile = window.innerWidth < 768;

        window.addEventListener('resize', function() {
            const isInMobile = window.innerWidth < 768;
            
            // Only hide during mobile-to-desktop or desktop-to-mobile transition
            if (wasInMobile !== isInMobile) {
                navbar.style.display = 'none';
                
                clearTimeout(resizeTimer);
                
                resizeTimer = setTimeout(function() {
                    navbar.style.display = '';
                }, 600);
            }
            
            wasInMobile = isInMobile;
        });
    }
     
    initNavbarBreakpointHandler();
    

});

