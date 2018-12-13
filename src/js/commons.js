/*!
 * Commons
 * 4552929+kosiakMD@users.noreply.github.com
 * Anton Kosiak <4552929+kosiakMD@users.noreply.github.com>
 */ 
"use strict"
// 
;var console_info = [ "%c МКХ-10 mkh10.com.ua %c Developed by KosiakMD %c https://fb.com/kosiakMD %c"+
	// '\nhttp://vk.com/kosiakMD',
	"background: #000000; color: #7EBE45",
	"background: #000000; color: #ffffff",
	"color: blue", ""];
console.log.apply(console, console_info);

//-------------- PROTOTYPES and Classes
Function.prototype.method = function(methodName, f) {
	return this.prototype[methodName] = f;
};
var bind = Function.prototype.call.bind(Function.prototype.bind);
Function.method("after", function () {
	/**
	 * @var onReady - это наша ф-ция, которая будет выпонлятся по завершению всех вызовов
	 * @var after	 - это хэш функций, которые должны быть выполнены.
	 *	 именно его свойства мы передаём как колбеки (process.fs и process.db)
	 * @var ready - здесь мы будем хранить ответы каждой функции и когда все ключи,
	 *	 которые есть в after будут и тут - значит, пора вызывать onReady
	 */
	// function asyncFsAccess(a)
	// function asyncDbAccess(b)
	// var process = processFsAndDb.after('fs', 'db');
	log("^ use: AFTER with NEEDS: ", arguments)
	var onReady = this, after = {}, ready = {};
	var checkReady = function () {
		for (var i in after) if (!(i in ready)) return;
		console.log(typeof onReady)
		onReady(ready);
	};
	for (var i = 0, l = arguments.length; i < l; i++) {
		(function (key) {
			after[key] = function () {
				ready[key] = arguments;
				checkReady();
			};
		})(arguments[i]);
	}
	ready = {};
	return after;
});
// 
//-------------- Var Easy Functions
var callback = {
		success : function(data){
			// console.log(data);
			console.log(1, 'success'/*, JSON.parse(data)*/);
			//if (name) { window[name] = JSON.parse(data) }
		},
		error : function(data){
			console.log(2, 'error', data);
		}
	},
	G = Global = function(){
		return console.log(this);
	}
	/*setGlobal = (function(global) {
		return function(value) {
			global.someVarName = value;
		}
	}(this)),
	readGlobal = (function(global) {
		return function() {
			return global.someVarName;
		}
	}(this)),*/;

// 
//-------------- Commons
function byID(id){return document.getElementById(id)};
function parse(json){return !!arguments[0] ? JSON.parse(json) : ""};
function encode(json){return JSON.stringify(json)};
// function log(arg){return console.log(arguments)};
function log(){try {return console.log.apply(console, arguments);} catch (_error) {} };
function timer (callback, time){setTimeout(callback, time);};
function online(){return navigator.onLine;};
function counter(){//main count function
	var n = 0;
	return {
		count : function(){ return n++; },
		reset : function(){ n = 0 }
	};
};
function memorySizeOf(obj) {
	var bytes = 0;

	function sizeOf(obj) {
		if(obj !== null && obj !== undefined) {
			switch(typeof obj) {
			case 'number':
				bytes += 8;
				break;
			case 'string':
				bytes += obj.length * 2;
				break;
			case 'boolean':
				bytes += 4;
				break;
			case 'object':
				var objClass = Object.prototype.toString.call(obj).slice(8, -1);
				if(objClass === 'Object' || objClass === 'Array') {
					for(var key in obj) {
						if(!obj.hasOwnProperty(key)) continue;
						sizeOf(obj[key]);
					}
				} else bytes += obj.toString().length * 2;
				break;
			}
		}
		return bytes;
	};

	function formatByteSize(bytes) {
		if(bytes < 1024) return bytes + " bytes";
		else if(bytes < 1048576) return(bytes / 1024).toFixed(3) + " KiB";
		else if(bytes < 1073741824) return(bytes / 1048576).toFixed(3) + " MiB";
		else return(bytes / 1073741824).toFixed(3) + " GiB";
	};

	return formatByteSize(sizeOf(obj));
};

// Real Screen Resize (include iOS Safari)
/*(function($, window){
	jQuery.event.special.realresize = {//$.extend( {}, $.event.special.realresize, {
		setup: function( data, namespaces, eventHandle){
			// console.log(arguments)
			// eventHandle.apply( this, arguments );
			var el = $(this);
			// el.bind( this, $.event.special.realresize.handler );
			el.data('width', $(window).width())
			console.log(this,el.data('width'))
		},
		teardown : function(namespaces) {
			// $(this).unbind( this, $.event.special.realresize.handler );
		},
		handle: function( event, data){
			console.log('=========handle', event, data);
		},
		handler: function( event ) {
			console.log('=========handleR');
			var el = $(this);
			var elWidth = el.data('width');
			$( window ).resize(function(){
				// when real resize (for Safari) by Width
				if( $(window).width() != elWidth ){
					$.event.dispatch.apply(this, arguments);
					$(window).trigger( 'realresize' );
					// remember new Width
					el.data('width', $(window).width());
				}
			});
		},
		add: function( handleObj ) {
			console.log(handleObj)
			// Save a reference to the bound event handler.
			var old_handler = handleObj.handler;

			handleObj.handler = function( event ) {
				// Modify event object, adding the .orientation property.
				event.orientation = get_orientation();

				// Call the originally-bound event handler and return its result.
				return old_handler.apply( this, arguments );
			};
		}
	}//);
}(jQuery));*/

// Real Change Size Event (for iOS Safari)
// 		with no Trigger if Saidebar hides
// windowWidth( width ) - take Width as 'width' and save 
// 		or return the last One if no argument
(function($){
	function windowWidth( width ){ return width ? this.width = width : this.width; }
	windowWidth( $(window).width() );
	$( window ).resize(function(){
		// when real resize (for Safari) by Width
		if( $(window).width() != windowWidth() ){
			// remember new Width
			windowWidth( $(window).width() );
			return $(window).trigger( 'realresize' );
		}
	});
}(jQuery));

// screen.getOrientation() - return the Orientation is NOW
(function(){
	console.log(this)
	!screen.getOrientation &&
	(screen.getOrientation = function( func ) {
		return ( screen.width / screen.height < 1 ) ? 'portrait' : 'landscape';
	})
}(window));
// add method to jQuery "getOrientation()"
// $.getOrientation() - return the Orientation is NOW
jQuery.extend({
	getOrientation: function( func ) {
		return ( screen.width / screen.height < 1 ) ? 'portrait' : 'landscape';
	}
});
// Change Orientation Event - orientationchange
// 		width Shape Became Event Trigers:
// 		on Portait and on Landscape - onportrait, onlandscape
// getOrientation() - return the Orientation is NOW
// orientation( prop ) - take Orientation as 'prop' and save 
// 		or return the last One if no argument
(function($){
	function getOrientation(){ return ( screen.width / screen.height < 1 ) ? 'portrait' : 'landscape'; }
	function orientation( prop ){ return prop ? this.prop = prop : this.prop; }
	$( window ).on('realresize', function(){
		console.log(orientation(), getOrientation());
		var off = orientation(),
				on = getOrientation();
		off !== on 
			&& $(window).trigger( { type : 'orientationchange', from: off, to: on } ) 
			&& $(window).trigger( 'orientation' + getOrientation() );
		orientation( getOrientation() );
	});
}(jQuery));
// $( window ).on('orientationchange onportrait onlandscape', function(e){ console.log(e) });
//-------------- jQuery method extends
jQuery.fn.extend({
	manipulate: function( func ) {
		return this.each(function() {
			func.apply(this);
		});
	}
});

jQuery.fn.extend({
	toggleFunc: function( func1, func2, func3 ){
		var data = $(this).data();
		// read status from element 'data'
		// or assign it '0'
		var status = data.toggleStatus || 0;
		// case more then one funciton
		// in array [func1, func2, ...]
		if( $.isArray(func1) ){
			// console.log("array", func1)
			var funcs = func1;
			var count = data.toggleCount || ( data.toggleCount = funcs.length );
			$.proxy( funcs[ status ], this )();
			data.toggleStatus = ( ++status == count) ? 0 : status;
			func2 && func2.apply( $(this) );
		// if only 2 functions
		// merge in array []
		}else{
			var funcs = [func1, func2];
			$.proxy( funcs[ status ], this )();
			data.toggleStatus = ( status + 1 ) % 2;
			func3 && func3.apply( $(this) );
		}
		return this;
	}
});

(function($){
	$.fn.clickToggle = function(func1, func2) {
		var funcs = [func1, func2];
		this.data('toggleclicked', 0);
		this.click(function() {
			var data = $(this).data();
			var tc = data.toggleclicked;
			$.proxy(funcs[tc], this)();
			data.toggleclicked = (tc + 1) % 2;
		});
		return this;
	};
}(jQuery));
// 
// orientationchange
(function( $, window ) {
	var win = $( window ),
		event_name = "orientationchange",
		get_orientation,
		last_orientation,
		initial_orientation_is_landscape,
		initial_orientation_is_default,
		portrait_map = { "0": true, "180": true },
		ww, wh, landscape_threshold;

	// It seems that some device/browser vendors use window.orientation values 0 and 180 to
	// denote the "default" orientation. For iOS devices, and most other smart-phones tested,
	// the default orientation is always "portrait", but in some Android and RIM based tablets,
	// the default orientation is "landscape". The following code attempts to use the window
	// dimensions to figure out what the current orientation is, and then makes adjustments
	// to the to the portrait_map if necessary, so that we can properly decode the
	// window.orientation value whenever get_orientation() is called.
	//
	// Note that we used to use a media query to figure out what the orientation the browser
	// thinks it is in:
	//
	//     initial_orientation_is_landscape = $.mobile.media("all and (orientation: landscape)");
	//
	// but there was an iPhone/iPod Touch bug beginning with iOS 4.2, up through iOS 5.1,
	// where the browser *ALWAYS* applied the landscape media query. This bug does not
	// happen on iPad.

	if ( $.support.orientation ) {

		// Check the window width and height to figure out what the current orientation
		// of the device is at this moment. Note that we've initialized the portrait map
		// values to 0 and 180, *AND* we purposely check for landscape so that if we guess
		// wrong, , we default to the assumption that portrait is the default orientation.
		// We use a threshold check below because on some platforms like iOS, the iPhone
		// form-factor can report a larger width than height if the user turns on the
		// developer console. The actual threshold value is somewhat arbitrary, we just
		// need to make sure it is large enough to exclude the developer console case.

		ww = window.innerWidth || win.width();
		wh = window.innerHeight || win.height();
		landscape_threshold = 50;

		initial_orientation_is_landscape = ww > wh && ( ww - wh ) > landscape_threshold;

		// Now check to see if the current window.orientation is 0 or 180.
		initial_orientation_is_default = portrait_map[ window.orientation ];

		// If the initial orientation is landscape, but window.orientation reports 0 or 180, *OR*
		// if the initial orientation is portrait, but window.orientation reports 90 or -90, we
		// need to flip our portrait_map values because landscape is the default orientation for
		// this device/browser.
		if ( ( initial_orientation_is_landscape && initial_orientation_is_default ) || ( !initial_orientation_is_landscape && !initial_orientation_is_default ) ) {
			portrait_map = { "-90": true, "90": true };
		}
	}

	$.event.special.orientationchange = $.extend( {}, $.event.special.orientationchange, {
		setup: function() {
			// If the event is supported natively, return false so that jQuery
			// will bind to the event using DOM methods.
			if ( $.support.orientation && !$.event.special.orientationchange.disabled ) {
				return false;
			}

			// Get the current orientation to avoid initial double-triggering.
			last_orientation = get_orientation();

			// Because the orientationchange event doesn't exist, simulate the
			// event by testing window dimensions on resize.
			win.bind( "throttledresize", handler );
		},
		teardown: function() {
			// If the event is not supported natively, return false so that
			// jQuery will unbind the event using DOM methods.
			if ( $.support.orientation && !$.event.special.orientationchange.disabled ) {
				return false;
			}

			// Because the orientationchange event doesn't exist, unbind the
			// resize event handler.
			win.unbind( "throttledresize", handler );
		},
		add: function( handleObj ) {
			// Save a reference to the bound event handler.
			var old_handler = handleObj.handler;

			handleObj.handler = function( event ) {
				// Modify event object, adding the .orientation property.
				event.orientation = get_orientation();

				// Call the originally-bound event handler and return its result.
				return old_handler.apply( this, arguments );
			};
		}
	});

	// If the event is not supported natively, this handler will be bound to
	// the window resize event to simulate the orientationchange event.
	function handler() {
		// Get the current orientation.
		var orientation = get_orientation();

		if ( orientation !== last_orientation ) {
			// The orientation has changed, so trigger the orientationchange event.
			last_orientation = orientation;
			win.trigger( event_name );
		}
	}

	// Get the current page orientation. This method is exposed publicly, should it
	// be needed, as jQuery.event.special.orientationchange.orientation()
	$.event.special.orientationchange.orientation = get_orientation = function() {
		var isPortrait = true, elem = document.documentElement;

		// prefer window orientation to the calculation based on screensize as
		// the actual screen resize takes place before or after the orientation change event
		// has been fired depending on implementation (eg android 2.3 is before, iphone after).
		// More testing is required to determine if a more reliable method of determining the new screensize
		// is possible when orientationchange is fired. (eg, use media queries + element + opacity)
		if ( $.support.orientation ) {
			// if the window orientation registers as 0 or 180 degrees report
			// portrait, otherwise landscape
			isPortrait = portrait_map[ window.orientation ];
		} else {
			isPortrait = elem && elem.clientWidth / elem.clientHeight < 1.1;
		}

		return isPortrait ? "portrait" : "landscape";
	};

	$.fn[ event_name ] = function( fn ) {
		return fn ? this.bind( event_name, fn ) : this.trigger( event_name );
	};

	// jQuery < 1.8
	if ( $.attrFn ) {
		$.attrFn[ event_name ] = true;
	}

}( jQuery, this ));
