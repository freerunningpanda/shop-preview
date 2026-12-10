/* Crypto-Only Checkout: "Copy" buttons next to amount and address. */
( function () {
	function copy( text, btn ) {
		var done = function () {
			btn.textContent = 'Copied';
			btn.classList.add( 'is-done' );
			setTimeout( function () {
				btn.textContent = 'Copy';
				btn.classList.remove( 'is-done' );
			}, 1500 );
		};
		if ( navigator.clipboard && window.isSecureContext ) {
			navigator.clipboard.writeText( text ).then( done );
			return;
		}
		var ta = document.createElement( 'textarea' );
		ta.value = text;
		document.body.appendChild( ta );
		ta.select();
		document.execCommand( 'copy' );
		document.body.removeChild( ta );
		done();
	}

	document.querySelectorAll( '.coc-payment [data-copy]' ).forEach( function ( el ) {
		var btn = document.createElement( 'button' );
		btn.type = 'button';
		btn.className = 'coc-copy';
		btn.textContent = 'Copy';
		btn.addEventListener( 'click', function () {
			copy( el.getAttribute( 'data-copy' ), btn );
		} );
		el.insertAdjacentElement( 'afterend', btn );
	} );
} )();
