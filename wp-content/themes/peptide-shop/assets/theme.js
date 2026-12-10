( function () {
	var toggle = document.querySelector( '.nav-toggle' );
	var nav = document.querySelector( '.main-nav' );
	if ( toggle && nav ) {
		toggle.addEventListener( 'click', function () {
			var open = nav.classList.toggle( 'is-open' );
			toggle.setAttribute( 'aria-expanded', open ? 'true' : 'false' );
		} );
	}
	var st = document.querySelector( '.search-toggle' );
	var box = document.querySelector( '.header-search' );
	if ( st && box ) {
		st.addEventListener( 'click', function () {
			box.hidden = ! box.hidden;
			if ( ! box.hidden ) {
				var input = box.querySelector( 'input[type="search"]' );
				if ( input ) input.focus();
			}
		} );
	}
	var top = document.querySelector( '.to-top' );
	if ( top ) {
		window.addEventListener( 'scroll', function () {
			top.classList.toggle( 'is-visible', window.scrollY > 600 );
		}, { passive: true } );
		top.addEventListener( 'click', function ( e ) {
			e.preventDefault();
			window.scrollTo( { top: 0, behavior: 'smooth' } );
		} );
	}
} )();
