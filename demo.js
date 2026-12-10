/* Static preview: stands in for everything that needs the server. */
( function () {
	var css = document.createElement( 'style' );
	css.textContent =
		'.demo-toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:99999;' +
		'background:#111;color:#fff;padding:12px 18px;border-radius:8px;font:15px/1.4 Lato,sans-serif;' +
		'box-shadow:0 6px 24px rgba(0,0,0,.25);max-width:90vw;text-align:center;opacity:0;transition:opacity .2s}' +
		'.demo-toast.is-on{opacity:1}.coc-payment[hidden]{display:none!important}';
	document.head.appendChild( css );

	var toastEl, toastTimer;
	function toast( msg ) {
		if ( ! toastEl ) {
			toastEl = document.createElement( 'div' );
			toastEl.className = 'demo-toast';
			document.body.appendChild( toastEl );
		}
		toastEl.textContent = msg;
		toastEl.classList.add( 'is-on' );
		clearTimeout( toastTimer );
		toastTimer = setTimeout( function () {
			toastEl.classList.remove( 'is-on' );
		}, 3200 );
	}

	function checkout( form ) {
		var bad = [];
		form.querySelectorAll( '.validate-required' ).forEach( function ( row ) {
			var f = row.querySelector( 'input, select, textarea' );
			if ( ! f || row.offsetParent === null ) {
				return;
			}
			var ok = f.type === 'checkbox' ? f.checked : f.value.trim() !== '';
			if ( ok && row.classList.contains( 'validate-email' ) ) {
				ok = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test( f.value.trim() );
			}
			row.classList.toggle( 'woocommerce-invalid', ! ok );
			row.classList.toggle( 'woocommerce-invalid-required-field', ! ok );
			if ( ! ok ) {
				bad.push( row );
			}
		} );
		var old = document.querySelector( '.demo-errors' );
		if ( old ) {
			old.remove();
		}
		if ( bad.length ) {
			var ul = document.createElement( 'ul' );
			ul.className = 'woocommerce-error demo-errors';
			ul.setAttribute( 'role', 'alert' );
			ul.innerHTML = '<li>Please fill in the required fields.</li>';
			form.parentNode.insertBefore( ul, form );
			ul.scrollIntoView( { behavior: 'smooth', block: 'center' } );
			return;
		}
		var coin = form.querySelector( 'input[name="coc_coin"]:checked' );
		var btn = form.querySelector( '#place_order' );
		if ( btn ) {
			btn.disabled = true;
			btn.style.opacity = '.6';
		}
		location.href = form.getAttribute( 'data-demo-thanks' ) + ( coin ? '?coin=' + coin.value : '' );
	}

	function onSubmit( e ) {
		var form = e.target;
		if ( ! form || form.tagName !== 'FORM' ) {
			return;
		}
		if ( form.classList.contains( 'cart' ) ) {
			return; // Buy with Crypto: plain link to the checkout snapshot.
		}
		e.preventDefault();
		if ( form.hasAttribute( 'data-demo-thanks' ) ) {
			checkout( form );
		} else if ( form.classList.contains( 'coc-txid-form' ) ) {
			var input = form.querySelector( 'input[name="coc_txid"]' );
			var p = document.createElement( 'p' );
			p.className = 'coc-ok';
			p.innerHTML = 'Thank you! We received your transaction ID: <code></code>. We will confirm the payment shortly.';
			p.querySelector( 'code' ).textContent = input ? input.value : '';
			form.replaceWith( p );
		} else {
			toast( 'Preview only: search, filters, sign-in and forms work on the live site.' );
		}
	}

	if ( window.jQuery ) {
		// A jQuery handler also catches forms that WooCommerce submits with .trigger('submit').
		window.jQuery( document ).on( 'submit', 'form', onSubmit );
	} else {
		document.addEventListener( 'submit', onSubmit );
	}

	// Checkout: the toggles that WooCommerce's checkout script normally handles.
	if ( document.querySelector( 'form[data-demo-thanks]' ) ) {
		var ship = document.getElementById( 'ship-to-different-address-checkbox' );
		var shipBox = document.querySelector( '.woocommerce-checkout .shipping_address' );
		if ( ship && shipBox ) {
			var syncShip = function () {
				shipBox.style.display = ship.checked ? '' : 'none';
			};
			ship.addEventListener( 'change', syncShip );
			syncShip();
		}
		[ [ '.showlogin', 'form.woocommerce-form-login' ], [ '.showcoupon', 'form.checkout_coupon' ] ].forEach( function ( pair ) {
			var link = document.querySelector( pair[ 0 ] );
			var target = document.querySelector( pair[ 1 ] );
			if ( link && target ) {
				link.addEventListener( 'click', function ( e ) {
					e.preventDefault();
					target.style.display = target.style.display === 'none' ? '' : 'none';
				} );
			}
		} );
	}

	// Order received: show the payment box for the coin picked at checkout.
	var boxes = document.querySelectorAll( '.coc-payment[data-coin]' );
	if ( boxes.length ) {
		var want = new URLSearchParams( location.search ).get( 'coin' );
		var match = want && document.querySelector( '.coc-payment[data-coin="' + want + '"]' );
		if ( match ) {
			boxes.forEach( function ( b ) {
				b.hidden = b !== match;
			} );
		}
	}
} )();
